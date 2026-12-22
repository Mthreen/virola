// ==========================================================
// Halaman Materi Fisika (daftar sembilan bab)
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, toast } from '../components/ui.js';
import { CHAPTERS } from '../data/chapters.js';
import { isLoggedIn } from '../services/authService.js';
import { listMaterialProgress } from '../services/progressService.js';

export default async function render({ root }) {
  let done = new Set();
  if (isLoggedIn()) {
    try {
      done = new Set((await listMaterialProgress()).map((p) => p.material_id));
    } catch (e) {
      toast(`Progres tidak dapat dimuat: ${e.message}`, 'error');
    }
  }

  const card = (c) => {
    const n = c.materials.filter((m) => done.has(m.id)).length;
    const pct = Math.round((n / c.materials.length) * 100);
    return `<a class="card card-link chapter-card" href="/materi/${c.slug}" data-sem="${c.semester}">
      <div class="chapter-card-top">
        <div class="chapter-icon">${icon(c.icon)}</div>
        <span class="badge ${pct === 100 ? 'success' : 'neutral'}">Bab ${c.id}</span>
      </div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.summary)}</p>
      ${
        isLoggedIn()
          ? `<div><div class="row-between small mb-0"><span class="muted">${n}/${c.materials.length} sub-materi</span><strong>${pct}%</strong></div><div class="progress mt-2"><span style="width:${pct}%"></span></div></div>`
          : `<span class="small muted">${c.materials.length} sub-materi</span>`
      }
    </a>`;
  };

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Materi Fisika</h1>
        <p>Sembilan bab fisika kelas XII disusun berurutan. Setiap bab berisi tujuan pembelajaran, peta konsep, teori, rumus, contoh soal, ilustrasi, praktikum, latihan, dan evaluasi.</p>
      </div>
      <div class="chip-group" role="group" aria-label="Filter semester">
        <button class="chip active" data-f="all">Semua</button>
        <button class="chip" data-f="1">Semester 1</button>
        <button class="chip" data-f="2">Semester 2</button>
      </div>
    </div>
    <div data-sem-block="1"><div class="semester-title"><h2>Semester 1</h2></div><div class="grid grid-3">${CHAPTERS.filter((c) => c.semester === 1).map(card).join('')}</div></div>
    <div data-sem-block="2"><div class="semester-title"><h2>Semester 2</h2></div><div class="grid grid-3">${CHAPTERS.filter((c) => c.semester === 2).map(card).join('')}</div></div>`;

  root.querySelectorAll('[data-f]').forEach((btn) =>
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('active', b === btn));
      root.querySelectorAll('[data-sem-block]').forEach((blk) => {
        blk.style.display = btn.dataset.f === 'all' || blk.dataset.semBlock === btn.dataset.f ? '' : 'none';
      });
    })
  );
}
