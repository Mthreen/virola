// ==========================================================
// Halaman Hasil Kuis (satu percobaan)
// Nilai, perbandingan target, analisis benar/salah, jalur
// level, rekomendasi materi, pembahasan, ajakan refleksi.
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, fmt, formatDateTime, loadingBlock, errorBlock } from '../components/ui.js';
import { renderMath } from '../components/math.js';
import { getChapterById, getMaterialById } from '../data/chapters.js';
import { getAttempt, getAttemptReview, SKILLS } from '../services/quizService.js';
import { LEVELS, abilityIndex } from '../services/adaptiveEngine.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export default async function render({ root, params, query }) {
  root.innerHTML = loadingBlock('Memuat hasil kuis...');
  let attempt;
  let review;
  try {
    [attempt, review] = await Promise.all([getAttempt(params.id), getAttemptReview(params.id)]);
  } catch (e) {
    root.innerHTML = errorBlock(e);
    return;
  }
  if (!attempt) {
    root.innerHTML = `<div class="alert warning">${icon('alert')}<div>Hasil kuis tidak ditemukan atau bukan milik akun Anda. <a href="/hasil-kuis">Kembali ke riwayat</a>.</div></div>`;
    return;
  }
  const chapter = getChapterById(attempt.chapter_id);
  const score = Number(attempt.score);
  const ability = abilityIndex(review.map((r) => ({ level: r.difficulty, correct: r.is_correct })));
  const target = attempt.target_score;
  const wrong = review.filter((r) => !r.is_correct);

  const bySkill = Object.keys(SKILLS)
    .map((k) => {
      const items = review.filter((r) => r.skill === k);
      return { k, total: items.length, correct: items.filter((r) => r.is_correct).length };
    })
    .filter((s) => s.total > 0);
  const byLevel = [1, 2, 3].map((l) => {
    const items = review.filter((r) => r.difficulty === l);
    return { l, total: items.length, correct: items.filter((r) => r.is_correct).length };
  });
  const recMaterials = [...new Set(wrong.map((r) => r.material_id).filter(Boolean))].map(getMaterialById).filter(Boolean);

  root.innerHTML = `
    <nav class="breadcrumb"><a href="/hasil-kuis">Hasil Kuis</a><span>/</span><span>${formatDateTime(attempt.finished_at || attempt.started_at)}</span></nav>
    ${attempt.status !== 'selesai' ? `<div class="alert warning mb-4">${icon('alert')}<div>Kuis ini belum diselesaikan, sehingga nilainya belum dihitung.</div></div>` : ''}
    ${query.get('baru') ? `<div class="alert success mb-4">${icon('award')}<div><strong>Kuis selesai!</strong> Tinjau pembahasan, lalu tuliskan refleksi untuk menutup siklus belajar.</div></div>` : ''}
    <div class="grid grid-2 mb-6">
      <div class="card">
        <div class="score-hero">
          <div class="ring" style="--p:${score}"><span>${fmt(score, 0)}</span></div>
          <div>
            <span class="badge navy">Bab ${chapter.id}</span>
            <h1 class="mt-2" style="font-size:1.4rem">${esc(chapter.title)}</h1>
            <dl class="kv">
              <dt>Jawaban benar</dt><dd>${attempt.correct_count} dari ${attempt.total_questions}</dd>
              <dt>Indeks kemampuan</dt><dd>${fmt(ability, 0)} / 100</dd>
              <dt>Level awal → akhir</dt><dd>${LEVELS[attempt.start_level]?.label} → ${LEVELS[attempt.final_level]?.label || '-'}</dd>
              <dt>Target nilai</dt><dd>${target === null ? '-' : `${target} ${score >= target ? '<span class="badge success">Tercapai</span>' : '<span class="badge warning">Belum tercapai</span>'}`}</dd>
            </dl>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('trending')} Jalur adaptasi level</h3></div>
        <div class="row" style="gap:6px">${review
          .map(
            (r, i) => `<div class="center" title="Soal ${i + 1}: ${LEVELS[r.difficulty].label}, ${r.is_correct ? 'benar' : 'salah'}">
              <div style="height:${r.difficulty * 18}px;width:26px;border-radius:6px;background:${r.is_correct ? '#10b981' : '#ef4444'};margin:0 auto"></div>
              <div class="xsmall muted">${i + 1}</div></div>`
          )
          .join('')}</div>
        <p class="small muted mt-2 mb-0">Tinggi batang = level soal (mudah, sedang, sulit). Hijau = benar, merah = salah.</p>
        <hr class="divider" />
        <div class="grid grid-3" style="gap:8px">${byLevel
          .map((b) => `<div class="readout"><div class="readout-label">${LEVELS[b.l].label}</div><div class="readout-value">${b.total ? `${b.correct}/${b.total}` : '-'}</div></div>`)
          .join('')}</div>
      </div>
    </div>

    <div class="grid grid-2 mb-6">
      <div class="card">
        <div class="card-header"><h3>${icon('activity')} Analisis jawaban</h3></div>
        ${
          bySkill.length
            ? `<div class="table-wrap"><table class="table"><thead><tr><th>Kategori keterampilan</th><th class="num">Benar</th><th class="num">Salah</th></tr></thead><tbody>${bySkill
                .map((s) => `<tr><td>${esc(SKILLS[s.k].label)}</td><td class="num">${s.correct}</td><td class="num">${s.total - s.correct}</td></tr>`)
                .join('')}</tbody></table></div>`
            : '<p class="muted">Tidak ada data.</p>'
        }
        ${
          wrong.length
            ? `<p class="small mt-4 mb-0"><strong>Jenis kesalahan yang muncul:</strong> ${[...new Set(wrong.map((r) => SKILLS[r.skill]?.error))].filter(Boolean).map(esc).join('; ')}.</p>`
            : '<p class="small mt-4 mb-0">Semua jawaban benar. Pertahankan dan coba lagi untuk mencapai level sulit secara konsisten.</p>'
        }
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('book')} Rekomendasi materi</h3></div>
        ${
          recMaterials.length
            ? `<ul class="list">${recMaterials
                .map((m) => `<li class="list-item"><div class="list-icon amber">${icon('book')}</div><div class="list-body"><div class="list-title">${esc(m.title)}</div><div class="list-meta">Bab ${m.chapter.id}: ${esc(m.chapter.title)}</div></div><a class="btn btn-outline btn-sm" href="/materi/${m.chapter.slug}#sub-${m.id}">Pelajari</a></li>`)
                .join('')}</ul>`
            : '<p class="muted mb-0">Tidak ada materi yang perlu diulang dari kuis ini.</p>'
        }
        <div class="row mt-4">
          <a class="btn btn-primary" href="/refleksi?tab=baru&jenis=kuis&bab=${chapter.id}&kuis=${attempt.id}">${icon('pen')} Tulis refleksi kuis</a>
          <a class="btn btn-outline" href="/kuis/${chapter.slug}">${icon('reset')} Ulangi kuis</a>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h3>${icon('list')} Pembahasan soal</h3></div>
      ${review
        .map(
          (r, i) => `<div class="review-item">
          <div class="row-between mb-0"><strong>Soal ${i + 1}</strong><span class="row" style="gap:6px"><span class="badge neutral">${LEVELS[r.difficulty].label}</span><span class="badge ${r.is_correct ? 'success' : 'danger'}">${r.is_correct ? 'Benar' : 'Salah'}</span></span></div>
          <div class="question-text mt-2" style="font-size:1rem">${r.question}</div>
          <div class="exercise-options">${r.options
            .map((o, j) => `<div class="option-btn ${j === r.correct_index ? 'correct' : j === r.selected_index ? 'wrong' : ''}"><span class="option-letter">${LETTERS[j]}</span><span>${o}</span></div>`)
            .join('')}</div>
          <div class="feedback ${r.is_correct ? 'ok' : 'no'}"><strong>Pembahasan:</strong> ${r.explanation}</div>
        </div>`
        )
        .join('')}
    </div>`;
  renderMath(root);
}
