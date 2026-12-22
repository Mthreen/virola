// ==========================================================
// VIROLA - analyticsService.js
// Mengolah data asli pengguna (progres materi, praktikum,
// kuis, refleksi, target) menjadi ringkasan untuk Dashboard,
// Diagnosis, Statistik, dan Profil. Tidak ada angka palsu:
// semua nilai dihitung dari baris database milik pengguna.
// ==========================================================

import { CHAPTERS, TOTAL_MATERIALS, getMaterialById, getChapterById } from '../data/chapters.js';
import { listMaterialProgress } from './progressService.js';
import { listPracticals } from './practicalService.js';
import { listAttempts, listAllAnswers, SKILLS } from './quizService.js';
import { listReflections, listGoals } from './reflectionService.js';

export const MASTERY = {
  dikuasai: { label: 'Dikuasai', badge: 'success', css: 'dikuasai' },
  berkembang: { label: 'Berkembang', badge: 'warning', css: 'berkembang' },
  perlu: { label: 'Perlu penguatan', badge: 'danger', css: 'perlu' },
  belum: { label: 'Belum ada data kuis', badge: 'neutral', css: 'belum' }
};

/** Jumlah jawaban terakhir per bab yang dipakai untuk menilai penguasaan. */
export const MASTERY_WINDOW = 16;

export async function loadLearnerData() {
  const [progress, practicals, attempts, answers, reflections, goals] = await Promise.all([
    listMaterialProgress(),
    listPracticals(),
    listAttempts(),
    listAllAnswers(),
    listReflections(),
    listGoals()
  ]);
  return { progress, practicals, attempts, answers, reflections, goals };
}

/**
 * Status penguasaan bab (aturan transparan):
 * - belum      : belum ada jawaban kuis pada bab ini
 * - dikuasai   : akurasi >= 75% DAN level akhir kuis terakhir >= sedang
 * - berkembang : akurasi >= 50%
 * - perlu      : akurasi < 50%
 * Akurasi dihitung dari MASTERY_WINDOW jawaban terakhir pada bab tersebut.
 */
export function masteryStatus(accuracy, lastFinalLevel) {
  if (accuracy === null) return 'belum';
  if (accuracy >= 75 && (lastFinalLevel || 0) >= 2) return 'dikuasai';
  if (accuracy >= 50) return 'berkembang';
  return 'perlu';
}

export function computeInsights(data) {
  const { progress, practicals, attempts, answers, reflections, goals } = data;
  const doneMaterials = new Set(progress.map((p) => p.material_id));
  const labsDone = new Set(practicals.map((p) => p.lab_slug));

  const chapters = CHAPTERS.map((c) => {
    const materialsDone = c.materials.filter((m) => doneMaterials.has(m.id)).length;
    const labDone = labsDone.has(c.labSlug);
    const chAttempts = attempts
      .filter((a) => a.chapter_id === c.id)
      .sort((a, b) => new Date(b.finished_at) - new Date(a.finished_at));
    const quizDone = chAttempts.length > 0;
    const chAnswers = answers.filter((a) => a.chapter_id === c.id);
    const recent = chAnswers.slice(-MASTERY_WINDOW);
    const accuracy = recent.length ? (recent.filter((a) => a.is_correct).length / recent.length) * 100 : null;
    const lastFinalLevel = chAttempts[0]?.final_level || null;
    const status = masteryStatus(accuracy, lastFinalLevel);
    const progressPct = ((materialsDone / c.materials.length + (labDone ? 1 : 0) + (quizDone ? 1 : 0)) / 3) * 100;
    return {
      chapter: c,
      materialsDone,
      materialsTotal: c.materials.length,
      labDone,
      quizCount: chAttempts.length,
      lastScore: chAttempts[0] ? Number(chAttempts[0].score) : null,
      bestScore: chAttempts.length ? Math.max(...chAttempts.map((a) => Number(a.score))) : null,
      avgScore: chAttempts.length ? chAttempts.reduce((s, a) => s + Number(a.score), 0) / chAttempts.length : null,
      answersCount: chAnswers.length,
      accuracy,
      lastFinalLevel,
      status,
      progressPct,
      nextMaterial: c.materials.find((m) => !doneMaterials.has(m.id)) || null
    };
  });

  const overallProgress = chapters.reduce((s, c) => s + c.progressPct, 0) / chapters.length;
  const avgScore = attempts.length ? attempts.reduce((s, a) => s + Number(a.score), 0) / attempts.length : null;

  // ---- Jenis kesalahan (berdasarkan kategori keterampilan soal) ----
  const skillStats = Object.keys(SKILLS).map((key) => {
    const all = answers.filter((a) => a.skill === key);
    const wrong = all.filter((a) => !a.is_correct).length;
    return { key, ...SKILLS[key], total: all.length, wrong, rate: all.length ? (wrong / all.length) * 100 : null };
  });

  // ---- Konsep (sub-materi) yang perlu dipelajari ulang ----
  const byMaterial = new Map();
  answers.forEach((a) => {
    if (!a.material_id) return;
    const s = byMaterial.get(a.material_id) || { total: 0, wrong: 0 };
    s.total += 1;
    if (!a.is_correct) s.wrong += 1;
    byMaterial.set(a.material_id, s);
  });
  const conceptsToReview = [...byMaterial.entries()]
    .map(([id, s]) => ({ material: getMaterialById(id), ...s, rate: (s.wrong / s.total) * 100 }))
    .filter((x) => x.material && x.wrong > 0 && x.rate >= 40)
    .sort((a, b) => b.rate - a.rate || b.wrong - a.wrong);

  // ---- Aktivitas terbaru ----
  const activities = [
    ...progress.map((p) => {
      const m = getMaterialById(p.material_id);
      return { type: 'materi', icon: 'book', at: p.completed_at, title: `Menyelesaikan materi "${m?.title || p.material_id}"`, meta: m?.chapter.title, href: m ? `/materi/${m.chapter.slug}` : '/materi' };
    }),
    ...practicals.map((p) => {
      const c = getChapterById(p.chapter_id);
      return { type: 'praktikum', icon: 'flask', at: p.created_at, title: `Menyimpan hasil praktikum ${c?.title || ''}`, meta: `${(p.observations || []).length} data pengamatan`, href: `/lab/${p.lab_slug}` };
    }),
    ...attempts.map((a) => {
      const c = getChapterById(a.chapter_id);
      return { type: 'kuis', icon: 'quiz', at: a.finished_at, title: `Kuis ${c?.title || ''}: nilai ${Math.round(a.score)}`, meta: `${a.correct_count}/${a.total_questions} benar`, href: `/hasil-kuis/${a.id}` };
    }),
    ...reflections.map((r) => ({ type: 'refleksi', icon: 'pen', at: r.created_at, title: `Menulis refleksi ${r.type}`, meta: `Pemahaman diri ${r.understanding}/5`, href: '/refleksi' })),
    ...goals.map((g) => ({ type: 'target', icon: 'flag', at: g.created_at, title: `Menetapkan target: ${g.title}`, meta: g.status, href: '/refleksi' }))
  ]
    .filter((a) => a.at)
    .sort((a, b) => new Date(b.at) - new Date(a.at));

  const recommendations = buildRecommendations({ chapters, conceptsToReview, attempts, reflections, goals, skillStats });

  return {
    chapters,
    overallProgress,
    materialsDone: doneMaterials.size,
    totalMaterials: TOTAL_MATERIALS,
    labsDone: CHAPTERS.filter((c) => labsDone.has(c.labSlug)).length,
    practicalCount: practicals.length,
    quizCount: attempts.length,
    avgScore,
    skillStats,
    conceptsToReview,
    activities,
    recommendations,
    activeGoals: goals.filter((g) => g.status === 'aktif'),
    reflectionsCount: reflections.length
  };
}

function buildRecommendations({ chapters, conceptsToReview, attempts, reflections, goals, skillStats }) {
  const recs = [];

  if (!goals.some((g) => g.status === 'aktif')) {
    recs.push({ icon: 'flag', title: 'Tetapkan target belajar', text: 'Fase perencanaan (forethought): tuliskan target yang spesifik, misalnya "nilai kuis Kemagnetan ≥ 80 minggu ini".', href: '/refleksi?tab=target', action: 'Buat target' });
  }

  conceptsToReview.slice(0, 2).forEach((c) => {
    recs.push({ icon: 'book', title: `Pelajari ulang: ${c.material.title}`, text: `${c.wrong} dari ${c.total} jawaban pada konsep ini masih salah (${Math.round(c.rate)}%). Baca kembali materinya, lalu ulangi kuis bab ${c.material.chapter.title}.`, href: `/materi/${c.material.chapter.slug}`, action: 'Buka materi' });
  });

  const weak = chapters.filter((c) => c.status === 'perlu');
  weak.slice(0, 1).forEach((c) => {
    if (!c.labDone) recs.push({ icon: 'flask', title: `Lakukan praktikum ${c.chapter.title}`, text: 'Bab ini masih perlu penguatan. Eksperimen virtual membantu menghubungkan rumus dengan fenomena.', href: `/lab/${c.chapter.labSlug}`, action: 'Mulai praktikum' });
  });

  // Langkah berikutnya mengikuti urutan kurikulum
  const next = chapters.find((c) => c.progressPct < 100);
  if (next) {
    if (next.nextMaterial) recs.push({ icon: 'book', title: `Lanjutkan ${next.chapter.title}`, text: `Sub-materi berikutnya: "${next.nextMaterial.title}".`, href: `/materi/${next.chapter.slug}`, action: 'Lanjut belajar' });
    else if (!next.labDone) recs.push({ icon: 'flask', title: `Praktikum ${next.chapter.title}`, text: 'Materi sudah selesai. Uji pemahaman melalui laboratorium virtual.', href: `/lab/${next.chapter.labSlug}`, action: 'Buka lab' });
    else if (next.quizCount === 0) recs.push({ icon: 'quiz', title: `Kerjakan kuis ${next.chapter.title}`, text: 'Materi dan praktikum sudah selesai. Saatnya evaluasi melalui kuis adaptif.', href: `/kuis/${next.chapter.slug}`, action: 'Mulai kuis' });
  }

  const kuisReflections = reflections.filter((r) => r.type === 'kuis').length;
  if (attempts.length > kuisReflections) {
    recs.push({ icon: 'pen', title: 'Refleksikan hasil kuis', text: `Ada ${attempts.length - kuisReflections} kuis yang belum direfleksikan. Refleksi membantu menemukan strategi belajar yang lebih efektif.`, href: '/refleksi?tab=baru&jenis=kuis', action: 'Tulis refleksi' });
  }

  const worstSkill = skillStats.filter((s) => s.total >= 4 && s.rate >= 50).sort((a, b) => b.rate - a.rate)[0];
  if (worstSkill) {
    recs.push({ icon: 'bulb', title: `Latih: ${worstSkill.label}`, text: `${Math.round(worstSkill.rate)}% jawaban pada kategori ini masih salah. ${skillTip(worstSkill.key)}`, href: '/diagnosis', action: 'Lihat diagnosis' });
  }

  if (recs.length === 0) {
    recs.push({ icon: 'award', title: 'Pertahankan capaian', text: 'Semua bab sudah dikerjakan. Ulangi kuis untuk mencapai level sulit secara konsisten.', href: '/kuis', action: 'Pilih kuis' });
  }
  return recs;
}

function skillTip(key) {
  return {
    konsep: 'Tulis ulang definisi dan hubungan sebab-akibat dengan kata-kata sendiri sebelum menghitung.',
    rumus: 'Buat daftar besaran yang diketahui dan ditanya, lalu cocokkan dengan rumus yang memuat besaran tersebut.',
    perhitungan: 'Konversikan semua satuan ke SI dan periksa pangkat sepuluh pada setiap langkah.',
    analisis: 'Perhatikan sumbu dan satuan grafik; tanyakan besaran mana yang berbanding lurus atau terbalik.'
  }[key];
}
