// ==========================================================
// Halaman Riwayat Hasil Kuis
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, fmt, formatDateTime, loadingBlock, errorBlock, emptyState } from '../components/ui.js';
import { CHAPTERS, getChapterById } from '../data/chapters.js';
import { listAttempts } from '../services/quizService.js';
import { LEVELS } from '../services/adaptiveEngine.js';

export default async function render({ root }) {
  root.innerHTML = loadingBlock();
  let attempts;
  try {
    attempts = await listAttempts();
  } catch (e) {
    root.innerHTML = errorBlock(e);
    return;
  }

  root.innerHTML = `
    <div class="page-header">
      <div><h1>Hasil Kuis</h1><p>Riwayat seluruh kuis adaptif yang telah Anda selesaikan.</p></div>
      <div class="row">
        <select class="select" id="filter" aria-label="Filter bab" style="width:auto">
          <option value="">Semua bab</option>
          ${CHAPTERS.map((c) => `<option value="${c.id}">Bab ${c.id}: ${esc(c.title)}</option>`).join('')}
        </select>
        <a class="btn btn-primary" href="/kuis">${icon('play')} Kuis baru</a>
      </div>
    </div>
    <div class="card" id="list"></div>`;

  const draw = (chapterId) => {
    const rows = chapterId ? attempts.filter((a) => a.chapter_id === Number(chapterId)) : attempts;
    const box = root.querySelector('#list');
    if (!rows.length) {
      box.innerHTML = emptyState({ iconName: 'quiz', title: 'Belum ada hasil kuis', text: 'Kerjakan kuis adaptif untuk melihat riwayat di sini.', actionHref: '/kuis', actionText: 'Pilih kuis' });
      return;
    }
    box.innerHTML = `<div class="table-wrap"><table class="table">
      <thead><tr><th>Tanggal</th><th>Bab</th><th class="num">Nilai</th><th class="num">Benar</th><th>Level akhir</th><th>Target</th><th></th></tr></thead>
      <tbody>${rows
        .map((a) => {
          const c = getChapterById(a.chapter_id);
          const reached = a.target_score === null ? null : Number(a.score) >= a.target_score;
          return `<tr>
            <td class="nowrap">${formatDateTime(a.finished_at)}</td>
            <td>${esc(c ? `Bab ${c.id}: ${c.title}` : '-')}</td>
            <td class="num"><strong>${fmt(Number(a.score), 0)}</strong></td>
            <td class="num">${a.correct_count}/${a.total_questions}</td>
            <td>${LEVELS[a.final_level]?.label || '-'}</td>
            <td>${reached === null ? '-' : `<span class="badge ${reached ? 'success' : 'warning'}">${reached ? 'Tercapai' : 'Belum'} (${a.target_score})</span>`}</td>
            <td><a class="btn btn-ghost btn-sm" href="/hasil-kuis/${a.id}">Detail ${icon('chevronRight')}</a></td>
          </tr>`;
        })
        .join('')}</tbody></table></div>`;
  };
  draw('');
  root.querySelector('#filter').addEventListener('change', (e) => draw(e.target.value));
}
