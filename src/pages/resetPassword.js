// ==========================================================
// Halaman Atur Ulang Kata Sandi
// Dibuka dari tautan email reset. supabase-js menukar kode di
// URL menjadi sesi pemulihan secara otomatis.
// ==========================================================

import { authShell } from '../components/authShell.js';
import { icon } from '../components/icons.js';
import { setBusy, translateAuthError, esc, toast } from '../components/ui.js';
import { isSupabaseConfigured } from '../config/supabase.js';
import { isLoggedIn, updatePassword } from '../services/authService.js';

export default function render({ root, navigate }) {
  const ready = isSupabaseConfigured && isLoggedIn();
  root.innerHTML = authShell(`
    <h1>Buat kata sandi baru</h1>
    ${
      ready
        ? '<p class="muted">Masukkan kata sandi baru untuk akun Anda.</p>'
        : `<div class="alert warning">${icon('alert')}<div>Tautan reset tidak valid atau sudah kedaluwarsa. Minta tautan baru melalui halaman <a href="/lupa-sandi">Lupa kata sandi</a>, lalu buka tautan dari email pada browser yang sama.</div></div>`
    }
    <div id="rp-msg" class="mt-4"></div>
    <form id="rp-form" novalidate ${ready ? '' : 'hidden'}>
      <div class="field">
        <label for="password">Kata sandi baru</label>
        <input class="input" id="password" name="password" type="password" autocomplete="new-password" minlength="8" required />
      </div>
      <div class="field">
        <label for="password2">Ulangi kata sandi baru</label>
        <input class="input" id="password2" name="password2" type="password" autocomplete="new-password" required />
      </div>
      <button class="btn btn-primary btn-block btn-lg" type="submit">${icon('lock')} Simpan kata sandi</button>
    </form>
  `);
  const form = root.querySelector('#rp-form');
  const msg = root.querySelector('#rp-msg');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.password.value.length < 8) {
      msg.innerHTML = '<div class="form-error">Kata sandi minimal 8 karakter.</div>';
      return;
    }
    if (form.password.value !== form.password2.value) {
      msg.innerHTML = '<div class="form-error">Konfirmasi kata sandi tidak sama.</div>';
      return;
    }
    const restore = setBusy(form.querySelector('button'), 'Menyimpan...');
    try {
      await updatePassword(form.password.value);
      toast('Kata sandi berhasil diperbarui.', 'success');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      msg.innerHTML = `<div class="form-error">${esc(translateAuthError(err))}</div>`;
      restore();
    }
  });
}
