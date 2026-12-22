// ==========================================================
// VIROLA - authShell.js
// Kerangka dua kolom untuk halaman login, registrasi, dan
// reset kata sandi.
// ==========================================================

import { icon, logo } from './icons.js';

export function authShell(innerHtml) {
  return `
  <div class="auth-wrap">
    <aside class="auth-aside">
      <a class="brand" href="/">${logo(44)}<span><span class="brand-name">VIROLA</span><span class="brand-sub">Virtual Physics Lab &amp; Adaptive Assessment</span></span></a>
      <div>
        <h2>Belajar fisika kelas XII dengan bereksperimen dan merefleksikan diri.</h2>
        <ul>
          <li>${icon('flask')}<span>Sembilan laboratorium virtual interaktif, dari gaya Coulomb hingga peluruhan radioaktif.</span></li>
          <li>${icon('quiz')}<span>Kuis adaptif berbasis aturan yang transparan: tingkat kesulitan menyesuaikan performa Anda.</span></li>
          <li>${icon('pen')}<span>Siklus belajar mandiri: tetapkan target, pantau kemajuan, dan refleksikan hasil.</span></li>
        </ul>
      </div>
      <p class="small" style="color:#94a3b8;margin:0">Data belajar Anda bersifat pribadi dan hanya dapat diakses oleh akun Anda.</p>
    </aside>
    <main class="auth-main">
      <div class="auth-card">${innerHtml}</div>
    </main>
  </div>`;
}
