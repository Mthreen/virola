// ==========================================================
// Halaman Pengaturan Akun
// ==========================================================

import { icon } from '../components/icons.js';
import { toast, setBusy, translateAuthError, esc, confirmDialog } from '../components/ui.js';
import { getUser, verifyCurrentPassword, updatePassword, signOut } from '../services/authService.js';
import { getPreferences, savePreferences } from '../services/preferences.js';

export default function render({ root, navigate }) {
  const prefs = getPreferences();
  const user = getUser();
  root.innerHTML = `
    <div class="page-header"><div><h1>Pengaturan Akun</h1><p>Keamanan akun dan preferensi tampilan.</p></div></div>
    <div class="grid grid-2">
      <div class="card">
        <div class="card-header"><h3>${icon('lock')} Ubah kata sandi</h3></div>
        <div id="pw-msg"></div>
        <form id="pw-form">
          <div class="field"><label for="current">Kata sandi saat ini</label><input class="input" id="current" type="password" autocomplete="current-password" required /></div>
          <div class="field"><label for="new1">Kata sandi baru</label><input class="input" id="new1" type="password" autocomplete="new-password" minlength="8" required /></div>
          <div class="field"><label for="new2">Ulangi kata sandi baru</label><input class="input" id="new2" type="password" autocomplete="new-password" required /></div>
          <button class="btn btn-primary" type="submit">${icon('save')} Perbarui kata sandi</button>
        </form>
        <p class="hint mt-4 mb-0">Lupa kata sandi saat ini? Keluar lalu gunakan <a href="/lupa-sandi">Lupa kata sandi</a>.</p>
      </div>
      <div class="stack">
        <div class="card">
          <div class="card-header"><h3>${icon('eye')} Preferensi tampilan</h3></div>
          <div class="field"><label for="font">Ukuran teks</label>
            <select class="select" id="font">
              <option value="0.9" ${prefs.fontScale === 0.9 ? 'selected' : ''}>Kecil</option>
              <option value="1" ${prefs.fontScale === 1 ? 'selected' : ''}>Normal</option>
              <option value="1.1" ${prefs.fontScale === 1.1 ? 'selected' : ''}>Besar</option>
              <option value="1.2" ${prefs.fontScale === 1.2 ? 'selected' : ''}>Sangat besar</option>
            </select>
          </div>
          <label class="row small"><input type="checkbox" id="motion" ${prefs.reduceMotion ? 'checked' : ''}/> Kurangi animasi antarmuka</label>
          <p class="hint mt-2 mb-0">Preferensi disimpan di perangkat ini.</p>
        </div>
        <div class="card">
          <div class="card-header"><h3>${icon('shield')} Sesi & akun</h3></div>
          <dl class="kv mb-4"><dt>Email</dt><dd>${esc(user.email)}</dd><dt>ID pengguna</dt><dd class="mono xsmall">${esc(user.id)}</dd></dl>
          <div class="row">
            <button class="btn btn-outline" id="logout">${icon('logout')} Keluar</button>
            <button class="btn btn-danger" id="logout-all">${icon('logout')} Keluar dari semua perangkat</button>
          </div>
        </div>
      </div>
    </div>`;

  const form = root.querySelector('#pw-form');
  const msg = root.querySelector('#pw-msg');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.innerHTML = '';
    const cur = form.querySelector('#current').value;
    const n1 = form.querySelector('#new1').value;
    const n2 = form.querySelector('#new2').value;
    if (n1.length < 8) return (msg.innerHTML = '<div class="form-error">Kata sandi baru minimal 8 karakter.</div>');
    if (n1 !== n2) return (msg.innerHTML = '<div class="form-error">Konfirmasi kata sandi tidak sama.</div>');
    const restore = setBusy(form.querySelector('button'), 'Memperbarui...');
    try {
      await verifyCurrentPassword(cur);
      await updatePassword(n1);
      form.reset();
      msg.innerHTML = '<div class="form-success">Kata sandi berhasil diperbarui.</div>';
    } catch (err) {
      msg.innerHTML = `<div class="form-error">${esc(translateAuthError(err))}</div>`;
    }
    restore();
  });

  root.querySelector('#font').addEventListener('change', (e) => {
    savePreferences({ fontScale: Number(e.target.value) });
    toast('Ukuran teks diperbarui.', 'success');
  });
  root.querySelector('#motion').addEventListener('change', (e) => savePreferences({ reduceMotion: e.target.checked }));

  const doLogout = async (scope) => {
    try {
      await signOut(scope);
      toast('Anda telah keluar.', 'success');
      navigate('/', { replace: true });
    } catch (err) {
      toast(err.message, 'error');
    }
  };
  root.querySelector('#logout').addEventListener('click', () => doLogout('local'));
  root.querySelector('#logout-all').addEventListener('click', async () => {
    const ok = await confirmDialog({ title: 'Keluar dari semua perangkat?', message: 'Semua sesi login di perangkat lain juga akan diakhiri.', confirmText: 'Keluar semua', danger: true });
    if (ok) doLogout('global');
  });
}
