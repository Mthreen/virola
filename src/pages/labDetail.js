// ==========================================================
// Halaman Detail Praktikum
// Tujuan & langkah -> simulasi -> analisis & kesimpulan ->
// simpan ke database -> riwayat praktikum.
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, toast, setBusy, loadingBlock, formatDateTime, confirmDialog } from '../components/ui.js';
import { renderMath } from '../components/math.js';
import { getChapterByLab } from '../data/chapters.js';
import { loadLab, LAB_GUIDES } from '../labs/index.js';
import { mountLab } from '../labs/labEngine.js';
import { isLoggedIn } from '../services/authService.js';
import { savePractical, listPracticals, deletePractical } from '../services/practicalService.js';
import notFound from './notFound.js';

export default async function render(ctx) {
  const { root, params, setTitle } = ctx;
  const chapter = getChapterByLab(params.slug);
  const guide = LAB_GUIDES[params.slug];
  if (!chapter || !guide) return notFound(ctx);
  setTitle(`Praktikum: ${guide.title}`);
  root.innerHTML = loadingBlock('Menyiapkan laboratorium...');
  const lab = await loadLab(params.slug);

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Jejak navigasi"><a href="/lab">Laboratorium</a><span>/</span><span>Bab ${chapter.id}</span></nav>
    <div class="page-header">
      <div>
        <span class="badge navy">Bab ${chapter.id} · ${esc(chapter.title)}</span>
        <h1 class="mt-2">${esc(guide.title)}</h1>
        <p>${esc(lab.goal)}</p>
      </div>
      <a class="btn btn-outline" href="/materi/${chapter.slug}">${icon('book')} Baca materi</a>
    </div>

    <div class="grid grid-2 mb-6">
      <div class="card">
        <div class="card-header"><h3>${icon('list')} Langkah kerja</h3></div>
        <ol class="prose mb-0">${guide.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('bulb')} Penjelasan konsep fisika</h3></div>
        <div class="prose">${guide.theory}</div>
        <details class="mt-2"><summary class="small" style="cursor:pointer;font-weight:600;color:var(--blue-700)">Penyederhanaan model simulasi</summary>
          <ul class="prose small mt-2 mb-0">${guide.model.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
        </details>
      </div>
    </div>

    <div id="lab-root"></div>

    <div class="grid grid-2 mt-6">
      <div class="card">
        <div class="card-header"><h3>${icon('help')} Pertanyaan analisis</h3></div>
        <form id="analysis-form">
          ${guide.questions.map((q, i) => `<div class="field"><label for="q${i}">${i + 1}. ${esc(q)}</label><textarea class="textarea" id="q${i}" maxlength="2000"></textarea></div>`).join('')}
        </form>
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('flag')} Kesimpulan praktikum</h3></div>
        <div class="field">
          <label for="conclusion">Tuliskan kesimpulan berdasarkan data dan grafik Anda</label>
          <textarea class="textarea" id="conclusion" style="min-height:160px" maxlength="3000" placeholder="Contoh: Berdasarkan data, ketika ... maka ... sehingga dapat disimpulkan bahwa ..."></textarea>
        </div>
        ${
          isLoggedIn()
            ? `<button class="btn btn-primary btn-block" id="save-btn">${icon('save')} Simpan hasil praktikum</button>
               <p class="hint mt-2 mb-0">Disimpan: parameter terakhir, tabel data, jawaban analisis, dan kesimpulan.</p>`
            : `<div class="alert">${icon('info')}<div>Anda dapat melakukan praktikum tanpa akun, tetapi hasilnya tidak disimpan. <a href="/login?next=/lab/${params.slug}">Masuk</a> untuk menyimpan.</div></div>`
        }
        <div id="save-msg" class="mt-4"></div>
      </div>
    </div>

    ${isLoggedIn() ? `<div class="card mt-6"><div class="card-header"><h3>${icon('history')} Riwayat praktikum ini</h3></div><div id="history">${loadingBlock()}</div></div>` : ''}`;

  renderMath(root);
  const engine = mountLab(root.querySelector('#lab-root'), lab);

  async function loadHistory() {
    const box = root.querySelector('#history');
    if (!box) return;
    try {
      const items = await listPracticals({ labSlug: params.slug });
      if (!items.length) {
        box.innerHTML = '<p class="muted mb-0">Belum ada hasil praktikum yang disimpan.</p>';
        return;
      }
      box.innerHTML = `<ul class="list">${items
        .map(
          (it) => `<li class="list-item">
          <div class="list-icon green">${icon('flask')}</div>
          <div class="list-body">
            <div class="list-title">${formatDateTime(it.created_at)} · ${(it.observations || []).length} data pengamatan</div>
            <div class="list-meta">${esc((it.conclusion || '').slice(0, 220))}${(it.conclusion || '').length > 220 ? '…' : ''}</div>
            <details class="mt-2"><summary class="small" style="cursor:pointer;color:var(--blue-700);font-weight:600">Lihat data</summary>${observationTable(it.observations)}</details>
          </div>
          <button class="btn btn-ghost btn-sm" data-del="${it.id}" aria-label="Hapus">${icon('trash')}</button>
        </li>`
        )
        .join('')}</ul>`;
      box.querySelectorAll('[data-del]').forEach((b) =>
        b.addEventListener('click', async () => {
          const ok = await confirmDialog({ title: 'Hapus hasil praktikum?', message: 'Data praktikum ini akan dihapus permanen.', confirmText: 'Hapus', danger: true });
          if (!ok) return;
          try {
            await deletePractical(b.dataset.del);
            toast('Hasil praktikum dihapus.', 'success');
            loadHistory();
          } catch (e) {
            toast(e.message, 'error');
          }
        })
      );
    } catch (e) {
      box.innerHTML = `<p class="muted">Riwayat tidak dapat dimuat: ${esc(e.message)}</p>`;
    }
  }

  const saveBtn = root.querySelector('#save-btn');
  if (saveBtn) {
    saveBtn.addEventListener('click', async () => {
      const msg = root.querySelector('#save-msg');
      const snap = engine.snapshot();
      const conclusion = root.querySelector('#conclusion').value.trim();
      if (snap.rowCount === 0) {
        msg.innerHTML = '<div class="form-error">Catat minimal satu data ke tabel sebelum menyimpan.</div>';
        return;
      }
      if (conclusion.length < 10) {
        msg.innerHTML = '<div class="form-error">Tuliskan kesimpulan praktikum (minimal 10 karakter).</div>';
        return;
      }
      const answers = guide.questions.map((q, i) => ({ pertanyaan: q, jawaban: root.querySelector(`#q${i}`).value.trim() }));
      const restore = setBusy(saveBtn, 'Menyimpan...');
      try {
        const saved = await savePractical({
          chapterId: chapter.id,
          labSlug: params.slug,
          parameters: snap.parameters,
          observations: snap.observations,
          answers,
          conclusion
        });
        msg.innerHTML = `<div class="form-success"><strong>Hasil praktikum tersimpan.</strong> Lanjutkan dengan refleksi setelah praktikum.
          <div class="mt-2"><a class="btn btn-primary btn-sm" href="/refleksi?tab=baru&jenis=praktikum&bab=${chapter.id}&praktikum=${saved.id}">${icon('pen')} Tulis refleksi praktikum</a></div></div>`;
        toast('Hasil praktikum tersimpan.', 'success');
        loadHistory();
      } catch (e) {
        msg.innerHTML = `<div class="form-error">Gagal menyimpan: ${esc(e.message)}</div>`;
      }
      restore();
    });
  }

  loadHistory();
  return () => engine.destroy();
}

function observationTable(rows) {
  if (!rows || !rows.length) return '<p class="muted small">Tidak ada data.</p>';
  const cols = Object.keys(rows[0]);
  const cell = (v) => (typeof v === 'number' ? (Math.abs(v) < 0.01 || Math.abs(v) >= 1e5 ? v.toExponential(3) : Math.round(v * 1000) / 1000) : esc(v));
  return `<div class="table-wrap mt-2"><table class="table"><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${cols.map((c) => `<td class="num">${cell(r[c])}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
}
