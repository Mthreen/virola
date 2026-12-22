// ==========================================================
// Halaman Dashboard
// Semua angka dihitung dari data database milik pengguna.
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, fmt, relativeTime, loadingBlock, errorBlock, emptyState } from '../components/ui.js';
import { CHAPTERS } from '../data/chapters.js';
import { displayName } from '../services/authService.js';
import { loadLearnerData, computeInsights, MASTERY } from '../services/analyticsService.js';

function greeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Selamat pagi';
  if (h < 15) return 'Selamat siang';
  if (h < 18) return 'Selamat sore';
  return 'Selamat malam';
}

function stat(iconName, value, label) {
  return `<div class="card pad-sm"><div class="stat"><div class="stat-icon">${icon(iconName)}</div><div><div class="stat-value">${value}</div><div class="stat-label">${label}</div></div></div></div>`;
}

export default async function render({ root }) {
  root.innerHTML = loadingBlock('Memuat dashboard...');
  let ins;
  try {
    ins = computeInsights(await loadLearnerData());
  } catch (e) {
    root.innerHTML = errorBlock(e);
    return;
  }
  const name = displayName().split(' ')[0];
  const isNew = ins.activities.length === 0;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1>${greeting()}, ${esc(name)}!</h1>
        <p>${isNew ? 'Selamat datang di VIROLA. Mulailah dengan menetapkan target belajar, lalu pelajari Bab 1.' : 'Berikut ringkasan perjalanan belajar fisika Anda.'}</p>
      </div>
      <div class="row">
        <a class="btn btn-outline" href="/refleksi?tab=target">${icon('flag')} Target belajar</a>
        <a class="btn btn-primary" href="${ins.recommendations[0]?.href || '/materi'}">${icon('play')} Lanjut belajar</a>
      </div>
    </div>

    <div class="grid grid-3 mb-6">
      ${stat('layers', CHAPTERS.length, 'Total bab fisika')}
      ${stat('trending', `${fmt(ins.overallProgress, 0)}%`, 'Progres belajar keseluruhan')}
      ${stat('book', `${ins.materialsDone}/${ins.totalMaterials}`, 'Sub-materi selesai')}
      ${stat('flask', `${ins.labsDone}/9`, `Praktikum diselesaikan (${ins.practicalCount} laporan)`)}
      ${stat('quiz', ins.quizCount, 'Kuis telah dikerjakan')}
      ${stat('award', ins.avgScore === null ? '–' : fmt(ins.avgScore, 1), 'Nilai rata-rata kuis')}
    </div>

    <div class="grid grid-2">
      <div class="card">
        <div class="card-header"><h3>${icon('compass')} Rekomendasi belajar berikutnya</h3></div>
        <ul class="list">${ins.recommendations
          .slice(0, 4)
          .map(
            (r) => `<li class="list-item"><div class="list-icon">${icon(r.icon)}</div><div class="list-body"><div class="list-title">${esc(r.title)}</div><div class="list-meta">${esc(r.text)}</div></div><a class="btn btn-outline btn-sm" href="${r.href}">${esc(r.action)}</a></li>`
          )
          .join('')}</ul>
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('clock')} Aktivitas pembelajaran terbaru</h3><a class="small" href="/statistik#riwayat">Semua</a></div>
        ${
          ins.activities.length
            ? `<ul class="list">${ins.activities
                .slice(0, 6)
                .map((a) => `<li class="list-item"><div class="list-icon ${a.type === 'kuis' ? 'amber' : a.type === 'praktikum' ? 'green' : ''}">${icon(a.icon)}</div><div class="list-body"><a class="list-title" style="color:inherit" href="${a.href}">${esc(a.title)}</a><div class="list-meta">${esc(a.meta || '')} · ${relativeTime(a.at)}</div></div></li>`)
                .join('')}</ul>`
            : emptyState({ iconName: 'clock', title: 'Belum ada aktivitas', text: 'Aktivitas akan muncul setelah Anda menyelesaikan materi, praktikum, kuis, atau refleksi.' })
        }
      </div>
    </div>

    <div class="grid grid-2 mt-6">
      <div class="card">
        <div class="card-header"><h3>${icon('layers')} Progres per bab</h3><a class="small" href="/statistik">Statistik lengkap</a></div>
        ${ins.chapters
          .map(
            (c) => `<div class="mb-4">
            <div class="row-between small"><a href="/materi/${c.chapter.slug}" style="color:inherit;font-weight:600">Bab ${c.chapter.id}. ${esc(c.chapter.title)}</a><span class="row" style="gap:6px"><span class="badge ${MASTERY[c.status].badge}">${MASTERY[c.status].label}</span><strong>${fmt(c.progressPct, 0)}%</strong></span></div>
            <div class="progress mt-2"><span style="width:${c.progressPct}%"></span></div>
          </div>`
          )
          .join('')}
        <p class="hint mb-0">Progres bab = rata-rata dari (bagian sub-materi selesai, praktikum disimpan, kuis dikerjakan).</p>
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('flag')} Target aktif</h3><a class="small" href="/refleksi?tab=target">Kelola</a></div>
        ${
          ins.activeGoals.length
            ? `<ul class="list">${ins.activeGoals
                .slice(0, 5)
                .map((g) => `<li class="list-item"><div class="list-icon">${icon('target')}</div><div class="list-body"><div class="list-title">${esc(g.title)}</div><div class="list-meta">${g.target_date ? `Tenggat ${new Date(g.target_date).toLocaleDateString('id-ID')}` : 'Tanpa tenggat'}${g.target_score !== null ? ` · target nilai ${g.target_score}` : ''}</div></div></li>`)
                .join('')}</ul>`
            : emptyState({ iconName: 'flag', title: 'Belum ada target aktif', text: 'Fase perencanaan: tetapkan apa yang ingin Anda capai minggu ini.', actionHref: '/refleksi?tab=target', actionText: 'Buat target' })
        }
        <div class="alert mt-4">${icon('bulb')}<div>Anda telah menulis <strong>${ins.reflectionsCount}</strong> refleksi. Refleksi rutin membantu menemukan strategi belajar yang paling efektif.</div></div>
      </div>
    </div>`;
}
