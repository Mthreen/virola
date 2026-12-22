// ==========================================================
// Halaman Lupa Kata Sandi (mengirim email reset)
// ==========================================================

import { authShell } from '../components/authShell.js';
import { icon } from '../components/icons.js';
import { setBusy, translateAuthError, esc } from '../components/ui.js';
import { setupNoticeHtml } from '../components/setupNotice.js';
import { isSupabaseConfigured } from '../config/supabase.js';
import { sendResetEmail } from '../services/authService.js';

export default function render({ root }) {
  root.innerHTML = authShell(`
    <a class="btn btn-ghost btn-sm mb-4" href="/login">${icon('arrowLeft')} Kembali ke login</a>
    <h1>Lupa kata sandi</h1>
    <p class="muted">Masukkan email akun Anda. Kami akan mengirim tautan untuk membuat kata sandi baru.</p>
    ${!isSupabaseConfigured ? setupNoticeHtml(true) + '<div class="mb-4"></div>' : ''}
    <div id="fp-msg"></div>
    <form id="fp-form" novalidate>
      <div class="field">
        <label for="email">Email</label>
        <input class="input" id="email" name="email" type="email" autocomplete="email" required />
      </div>
      <button class="btn btn-primary btn-block btn-lg" type="submit" ${isSupabaseConfigured ? '' : 'disabled'}>${icon('mail')} Kirim tautan reset</button>
    </form>
  `);
  const form = root.querySelector('#fp-form');
  const msg = root.querySelector('#fp-msg');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.innerHTML = '<div class="form-error">Format email tidak valid.</div>';
      return;
    }
    const restore = setBusy(form.querySelector('button'), 'Mengirim...');
    try {
      await sendResetEmail(email);
      msg.innerHTML = `<div class="form-success">Jika <strong>${esc(email)}</strong> terdaftar, tautan reset kata sandi telah dikirim. Periksa juga folder spam.</div>`;
    } catch (err) {
      msg.innerHTML = `<div class="form-error">${esc(translateAuthError(err))}</div>`;
    }
    restore();
  });
}
