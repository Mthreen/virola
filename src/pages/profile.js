// ==========================================================
// Halaman Profil Pengguna
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, fmt, initials, formatDate, toast, setBusy, loadingBlock } from '../components/ui.js';
import { getProfile, getUser, updateProfile, loadProfile } from '../services/authService.js';
import { loadLearnerData, computeInsights } from '../services/analyticsService.js';

export default async function render({ root }) {
  root.innerHTML = loadingBlock();
  try {
    await loadProfile();
  } catch (e) {
    toast(`Profil tidak dapat dimuat: ${e.message}`, 'error');
  }
  const profile = getProfile() || {};
  const user = getUser();
  let ins = null;
  try {
    ins = computeInsights(await loadLearnerData());
  } catch (e) {
    toast(`Ringkasan belajar tidak dapat dimuat: ${e.message}`, 'error');
  }

  root.innerHTML = `
    <div class="page-header"><div><h1>Profil Pengguna</h1><p>Informasi akun dan ringkasan capaian belajar Anda.</p></div></div>
    <div class="grid grid-2">
      <div class="card">
        <div class="row mb-4">
          <span class="avatar lg">${esc(initials(profile.full_name || user.email))}</span>
          <div>
            <h2 class="mb-0" id="p-name">${esc(profile.full_name || '-')}</h2>
            <div class="muted small">${esc(user.email)}</div>
            <div class="muted small">Bergabung ${formatDate(profile.created_at || user.created_at)}</div>
          </div>
        </div>
        <form id="profile-form">
          <div class="field"><label for="full_name">Nama lengkap</label><input class="input" id="full_name" value="${esc(profile.full_name || '')}" maxlength="100" required /></div>
          <div class="grid grid-2" style="gap:12px">
            <div class="field"><label for="school">Sekolah</label><input class="input" id="school" value="${esc(profile.school || '')}" maxlength="120" /></div>
            <div class="field"><label for="class_name">Kelas</label><input class="input" id="class_name" value="${esc(profile.class_name || '')}" maxlength="30" /></div>
          </div>
          <div class="field"><label>Email</label><input class="input" value="${esc(user.email)}" disabled /><span class="hint">Email tidak dapat diubah dari halaman ini.</span></div>
          <button class="btn btn-primary" type="submit">${icon('save')} Simpan profil</button>
        </form>
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('award')} Ringkasan capaian</h3><a class="small" href="/statistik">Statistik</a></div>
        ${
          ins
            ? `<div class="row mb-4"><div class="ring" style="--p:${ins.overallProgress}"><span>${fmt(ins.overallProgress, 0)}%</span></div><p class="muted mb-0">Progres keseluruhan dari 9 bab (materi, praktikum, dan kuis).</p></div>
          <dl class="kv">
            <dt>Sub-materi selesai</dt><dd>${ins.materialsDone}/${ins.totalMaterials}</dd>
            <dt>Praktikum diselesaikan</dt><dd>${ins.labsDone}/9</dd>
            <dt>Kuis dikerjakan</dt><dd>${ins.quizCount}</dd>
            <dt>Nilai rata-rata</dt><dd>${ins.avgScore === null ? '–' : fmt(ins.avgScore, 1)}</dd>
            <dt>Bab dikuasai</dt><dd>${ins.chapters.filter((c) => c.status === 'dikuasai').length}/9</dd>
            <dt>Refleksi ditulis</dt><dd>${ins.reflectionsCount}</dd>
            <dt>Target aktif</dt><dd>${ins.activeGoals.length}</dd>
          </dl>`
            : '<p class="muted">Ringkasan tidak tersedia.</p>'
        }
      </div>
    </div>`;

  const form = root.querySelector('#profile-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const full_name = form.querySelector('#full_name').value.trim();
    if (full_name.length < 2) {
      toast('Nama lengkap minimal 2 karakter.', 'error');
      return;
    }
    const restore = setBusy(form.querySelector('button'), 'Menyimpan...');
    try {
      const p = await updateProfile({ full_name, school: form.querySelector('#school').value.trim(), class_name: form.querySelector('#class_name').value.trim() });
      root.querySelector('#p-name').textContent = p.full_name;
      root.querySelector('.avatar.lg').textContent = initials(p.full_name);
      toast('Profil diperbarui.', 'success');
    } catch (err) {
      toast(`Gagal menyimpan: ${err.message}`, 'error');
    }
    restore();
  });
}
