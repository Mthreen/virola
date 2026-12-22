// ==========================================================
// Halaman Laboratorium Virtual (daftar praktikum)
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, toast } from '../components/ui.js';
import { CHAPTERS } from '../data/chapters.js';
import { LAB_GUIDES } from '../labs/index.js';
import { isLoggedIn } from '../services/authService.js';
import { listPracticals } from '../services/practicalService.js';

export default async function render({ root }) {
  let counts = {};
  if (isLoggedIn()) {
    try {
      (await listPracticals()).forEach((p) => (counts[p.lab_slug] = (counts[p.lab_slug] || 0) + 1));
    } catch (e) {
      toast(`Riwayat praktikum tidak dapat dimuat: ${e.message}`, 'error');
    }
  }

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Laboratorium Virtual</h1>
        <p>Setiap praktikum memiliki area simulasi, kontrol parameter, tombol mulai dan reset, hasil pengamatan langsung, tabel data, grafik, penjelasan konsep, pertanyaan analisis, dan kesimpulan.</p>
      </div>
    </div>
    <div class="grid grid-3">
      ${CHAPTERS.map((c) => {
        const g = LAB_GUIDES[c.labSlug];
        const n = counts[c.labSlug] || 0;
        return `<a class="card card-link chapter-card" href="/lab/${c.labSlug}">
          <div class="chapter-card-top">
            <div class="chapter-icon">${icon(c.icon)}</div>
            ${isLoggedIn() ? `<span class="badge ${n ? 'success' : 'neutral'}">${n ? `${n}× disimpan` : 'Belum dikerjakan'}</span>` : `<span class="badge neutral">Bab ${c.id}</span>`}
          </div>
          <span class="xsmall muted">Bab ${c.id} · ${esc(c.title)}</span>
          <h3>${esc(g.title)}</h3>
          <p>${esc(g.steps[0])}</p>
          <span class="small" style="color:var(--blue-700);font-weight:600">Mulai praktikum ${icon('arrowRight')}</span>
        </a>`;
      }).join('')}
    </div>`;
}
