// ==========================================================
// Halaman Kuis Adaptif (pilih bab + penjelasan algoritma)
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, fmt, loadingBlock, errorBlock } from '../components/ui.js';
import { CHAPTERS } from '../data/chapters.js';
import { listAttempts } from '../services/quizService.js';
import { initialLevel, LEVELS, QUIZ_LENGTH } from '../services/adaptiveEngine.js';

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
      <div>
        <h1>Kuis Adaptif</h1>
        <p>Pilih bab yang ingin diuji. Setiap sesi berisi ${QUIZ_LENGTH} soal pilihan ganda dengan pembahasan langsung setelah Anda menjawab.</p>
      </div>
      <a class="btn btn-outline" href="/hasil-kuis">${icon('history')} Riwayat kuis</a>
    </div>

    <div class="card mb-6">
      <div class="card-header"><h3>${icon('info')} Cara kerja penyesuaian tingkat kesulitan</h3><span class="badge neutral">Berbasis aturan, bukan AI</span></div>
      <div class="grid grid-3">
        <div><strong>1. Level awal</strong><p class="small muted mb-0">Rata-rata nilai dua kuis terakhir pada bab yang sama: ≥ 80 mulai dari <em>sulit</em>, &lt; 50 mulai dari <em>mudah</em>, selain itu (atau belum pernah) mulai dari <em>sedang</em>.</p></div>
        <div><strong>2. Penyesuaian</strong><p class="small muted mb-0">Dua jawaban benar berturut-turut menaikkan level satu tingkat. Dua jawaban salah berturut-turut menurunkan level satu tingkat. Keputusan tidak pernah diambil dari satu jawaban saja.</p></div>
        <div><strong>3. Penilaian</strong><p class="small muted mb-0">Nilai = persentase jawaban benar. Indeks kemampuan memberi bobot 1, 2, 3 untuk soal mudah, sedang, sulit yang dijawab benar. Kunci jawaban diperiksa di server.</p></div>
      </div>
    </div>

    ${[1, 2]
      .map(
        (sem) => `<div class="semester-title"><h2>Semester ${sem}</h2></div>
      <div class="grid grid-3">${CHAPTERS.filter((c) => c.semester === sem)
        .map((c) => {
          const mine = attempts.filter((a) => a.chapter_id === c.id).sort((a, b) => new Date(b.finished_at) - new Date(a.finished_at));
          const start = initialLevel(mine.map((a) => Number(a.score)));
          return `<div class="card chapter-card">
            <div class="chapter-card-top"><div class="chapter-icon">${icon(c.icon)}</div><span class="badge">Mulai: ${LEVELS[start.level].label}</span></div>
            <h3>Bab ${c.id}: ${esc(c.title)}</h3>
            <p>${mine.length ? `Dikerjakan ${mine.length}× · nilai terakhir <strong>${fmt(Number(mine[0].score), 0)}</strong> · terbaik ${fmt(Math.max(...mine.map((a) => Number(a.score))), 0)}` : 'Belum pernah dikerjakan.'}</p>
            <a class="btn btn-primary" href="/kuis/${c.slug}">${icon('play')} Mulai kuis</a>
          </div>`;
        })
        .join('')}</div>`
      )
      .join('')}`;
}
