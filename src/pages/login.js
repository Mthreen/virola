// ==========================================================
// Halaman Login
// ==========================================================

import { authShell } from '../components/authShell.js';
import { icon } from '../components/icons.js';
import { setBusy, translateAuthError, esc, toast } from '../components/ui.js';
import { setupNoticeHtml } from '../components/setupNotice.js';
import { isSupabaseConfigured } from '../config/supabase.js';
import { signIn } from '../services/authService.js';

export default function render({ root, query, navigate }) {
  const confirmed = query.get('konfirmasi') === '1';
  root.innerHTML = authShell(`
    <a class="btn btn-ghost btn-sm mb-4" href="/">${icon('arrowLeft')} Beranda</a>
    <h1>Masuk ke VIROLA</h1>
    <p class="muted">Lanjutkan perjalanan belajar fisika Anda.</p>
    ${!isSupabaseConfigured ? setupNoticeHtml(true) + '<div class="mb-4"></div>' : ''}
    ${confirmed ? '<div class="form-success">Email berhasil dikonfirmasi. Silakan masuk.</div>' : ''}
    <div id="login-msg"></div>
    <form id="login-form" novalidate>
      <div class="field">
        <label for="email">Email</label>
        <input class="input" id="email" name="email" type="email" autocomplete="email" required placeholder="nama@email.com" />
      </div>
      <div class="field">
        <label for="password">Kata sandi</label>
        <input class="input" id="password" name="password" type="password" autocomplete="current-password" required minlength="6" />
      </div>
      <div class="row-between mb-4">
        <label class="small row" style="gap:6px"><input type="checkbox" id="show-pw" /> Tampilkan kata sandi</label>
        <a class="small" href="/lupa-sandi">Lupa kata sandi?</a>
      </div>
      <button class="btn btn-primary btn-block btn-lg" type="submit" ${isSupabaseConfigured ? '' : 'disabled'}>${icon('login')} Masuk</button>
    </form>
    <p class="center mt-6 small">Belum punya akun? <a href="/daftar">Daftar sekarang</a></p>
  `);

  const form = root.querySelector('#login-form');
  const msg = root.querySelector('#login-msg');
  root.querySelector('#show-pw').addEventListener('change', (e) => {
    root.querySelector('#password').type = e.target.checked ? 'text' : 'password';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.innerHTML = '';
    const email = form.email.value.trim();
    const password = form.password.value;
    if (!email || !password) {
      msg.innerHTML = '<div class="form-error">Email dan kata sandi wajib diisi.</div>';
      return;
    }
    const restore = setBusy(form.querySelector('button[type="submit"]'), 'Masuk...');
    try {
      await signIn({ email, password });
      toast('Berhasil masuk. Selamat belajar!', 'success');
      const next = query.get('next');
      navigate(next && next.startsWith('/') ? next : '/dashboard', { replace: true });
    } catch (err) {
      msg.innerHTML = `<div class="form-error">${esc(translateAuthError(err))}</div>`;
      restore();
    }
  });
}
