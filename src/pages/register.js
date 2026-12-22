// ==========================================================
// Halaman Registrasi
// ==========================================================

import { authShell } from '../components/authShell.js';
import { icon } from '../components/icons.js';
import { setBusy, translateAuthError, esc, toast } from '../components/ui.js';
import { setupNoticeHtml } from '../components/setupNotice.js';
import { isSupabaseConfigured } from '../config/supabase.js';
import { signUp } from '../services/authService.js';

export default function render({ root, navigate }) {
  root.innerHTML = authShell(`
    <a class="btn btn-ghost btn-sm mb-4" href="/">${icon('arrowLeft')} Beranda</a>
    <h1>Buat akun siswa</h1>
    <p class="muted">Simpan progres materi, hasil praktikum, kuis, dan refleksi Anda.</p>
    ${!isSupabaseConfigured ? setupNoticeHtml(true) + '<div class="mb-4"></div>' : ''}
    <div id="reg-msg"></div>
    <form id="reg-form" novalidate>
      <div class="field">
        <label for="fullName">Nama lengkap</label>
        <input class="input" id="fullName" name="fullName" autocomplete="name" required maxlength="100" />
      </div>
      <div class="grid grid-2" style="gap:12px">
        <div class="field">
          <label for="school">Sekolah</label>
          <input class="input" id="school" name="school" maxlength="120" placeholder="Contoh: SMA Negeri 1" />
        </div>
        <div class="field">
          <label for="className">Kelas</label>
          <input class="input" id="className" name="className" maxlength="30" placeholder="Contoh: XII IPA 2" />
        </div>
      </div>
      <div class="field">
        <label for="email">Email</label>
        <input class="input" id="email" name="email" type="email" autocomplete="email" required />
      </div>
      <div class="field">
        <label for="password">Kata sandi</label>
        <input class="input" id="password" name="password" type="password" autocomplete="new-password" required minlength="8" />
        <span class="hint">Minimal 8 karakter. Gunakan kombinasi huruf dan angka.</span>
      </div>
      <div class="field">
        <label for="password2">Ulangi kata sandi</label>
        <input class="input" id="password2" name="password2" type="password" autocomplete="new-password" required />
      </div>
      <button class="btn btn-primary btn-block btn-lg" type="submit" ${isSupabaseConfigured ? '' : 'disabled'}>${icon('user')} Daftar</button>
    </form>
    <p class="center mt-6 small">Sudah punya akun? <a href="/login">Masuk</a></p>
  `);

  const form = root.querySelector('#reg-form');
  const msg = root.querySelector('#reg-msg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.innerHTML = '';
    const data = {
      fullName: form.fullName.value.trim(),
      school: form.school.value.trim(),
      className: form.className.value.trim(),
      email: form.email.value.trim(),
      password: form.password.value
    };
    const errors = [];
    if (data.fullName.length < 2) errors.push('Nama lengkap wajib diisi.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('Format email tidak valid.');
    if (data.password.length < 8) errors.push('Kata sandi minimal 8 karakter.');
    if (data.password !== form.password2.value) errors.push('Konfirmasi kata sandi tidak sama.');
    if (errors.length) {
      msg.innerHTML = `<div class="form-error">${errors.map(esc).join('<br/>')}</div>`;
      return;
    }
    const restore = setBusy(form.querySelector('button[type="submit"]'), 'Mendaftarkan...');
    try {
      const res = await signUp(data);
      if (res.session) {
        toast('Akun berhasil dibuat. Selamat datang!', 'success');
        navigate('/dashboard', { replace: true });
      } else {
        form.reset();
        restore();
        msg.innerHTML = `<div class="form-success"><strong>Pendaftaran berhasil.</strong> Kami mengirim tautan konfirmasi ke <strong>${esc(data.email)}</strong>. Buka email tersebut, klik tautannya, lalu masuk.</div>`;
      }
    } catch (err) {
      msg.innerHTML = `<div class="form-error">${esc(translateAuthError(err))}</div>`;
      restore();
    }
  });
}
