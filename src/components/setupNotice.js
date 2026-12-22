// ==========================================================
// VIROLA - setupNotice.js
// Ditampilkan ketika file .env belum diisi. Website TIDAK
// berpura-pura terhubung ke database sebelum dikonfigurasi.
// ==========================================================

import { icon } from './icons.js';
import { esc } from './ui.js';

export function setupNoticeHtml(compact = false) {
  return `
    <div class="alert warning">
      ${icon('alert')}
      <div>
        <strong>Database Supabase belum dikonfigurasi.</strong>
        <p>Fitur akun, penyimpanan progres, kuis adaptif, diagnosis, refleksi, dan statistik membutuhkan Supabase.
        ${compact ? '' : 'Materi dan laboratorium virtual tetap bisa dicoba dalam mode tamu.'}</p>
        ${
          compact
            ? ''
            : `<ol style="margin:0;padding-left:1.2em">
          <li>Buat project di <a href="https://supabase.com" target="_blank" rel="noopener">supabase.com</a>.</li>
          <li>Jalankan <code>supabase/01_schema.sql</code> lalu <code>supabase/02_seed_content.sql</code> di SQL Editor.</li>
          <li>Salin <code>.env.example</code> menjadi <code>.env</code>, isi <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_PUBLISHABLE_KEY</code>.</li>
          <li>Hentikan server (Ctrl + C) lalu jalankan lagi <code>npm run dev</code>.</li>
        </ol>
        <p class="mt-2 mb-0">Panduan lengkap: <code>docs/01-PANDUAN-INSTALASI.md</code>.</p>`
        }
      </div>
    </div>`;
}

export function setupNoticePage(root, pageTitle) {
  root.innerHTML = `
    <section class="section" style="max-width:820px">
      <p class="eyebrow">${esc(pageTitle || 'Halaman')}</p>
      <h1>Halaman ini membutuhkan akun</h1>
      <p class="muted">Halaman <strong>${esc(pageTitle)}</strong> menampilkan data pribadi Anda yang disimpan di database.</p>
      ${setupNoticeHtml()}
      <div class="row mt-6">
        <a class="btn btn-primary" href="/materi">${icon('book')} Buka Materi</a>
        <a class="btn btn-outline" href="/lab">${icon('flask')} Coba Laboratorium</a>
      </div>
    </section>`;
}
