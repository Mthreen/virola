// ==========================================================
// Halaman Refleksi Pembelajaran (Self-Regulated Learning)
// Tab: Target belajar (forethought) | Refleksi baru (self-reflection)
//      | Riwayat refleksi
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, toast, setBusy, formatDate, formatDateTime, loadingBlock, errorBlock, emptyState, confirmDialog } from '../components/ui.js';
import { CHAPTERS, getChapterById } from '../data/chapters.js';
import { listReflections, createReflection, deleteReflection, listGoals, createGoal, setGoalStatus, deleteGoal } from '../services/reflectionService.js';

const TYPES = {
  umum: { label: 'Refleksi umum', prompts: ['Apa yang saya pelajari minggu ini?', 'Apa yang menghambat belajar saya?', 'Apa yang akan saya lakukan berbeda?'] },
  materi: { label: 'Setelah mempelajari materi', prompts: ['Konsep apa yang sudah saya pahami?', 'Bagian mana yang masih membingungkan?', 'Bagaimana cara saya mengatasinya?'] },
  praktikum: { label: 'Setelah praktikum', prompts: ['Apa temuan utama dari data dan grafik saya?', 'Apakah hasil sesuai dengan teori? Jika tidak, mengapa?', 'Apa yang ingin saya selidiki lebih lanjut?'] },
  kuis: { label: 'Setelah kuis', prompts: ['Soal jenis apa yang sudah saya kuasai?', 'Mengapa saya salah pada soal tertentu?', 'Strategi apa yang akan saya pakai pada kuis berikutnya?'] }
};
const STATUS = { aktif: ['Aktif', ''], tercapai: ['Tercapai', 'success'], dibatalkan: ['Dibatalkan', 'neutral'] };

export default async function render({ root, query }) {
  root.innerHTML = loadingBlock();
  let goals;
  let reflections;
  try {
    [goals, reflections] = await Promise.all([listGoals(), listReflections()]);
  } catch (e) {
    root.innerHTML = errorBlock(e);
    return;
  }
  let tab = ['target', 'baru', 'riwayat'].includes(query.get('tab')) ? query.get('tab') : 'baru';
  const pre = {
    type: TYPES[query.get('jenis')] ? query.get('jenis') : 'umum',
    chapterId: Number(query.get('bab')) || '',
    quizAttemptId: query.get('kuis') || null,
    practicalAttemptId: query.get('praktikum') || null
  };

  const chapterOptions = (sel) => `<option value="">Tidak spesifik bab</option>${CHAPTERS.map((c) => `<option value="${c.id}" ${Number(sel) === c.id ? 'selected' : ''}>Bab ${c.id}: ${esc(c.title)}</option>`).join('')}`;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Refleksi Pembelajaran</h1>
        <p>Siklus Self-Regulated Learning: <strong>rencanakan</strong> target (forethought), <strong>laksanakan dan pantau</strong> belajar (performance), lalu <strong>refleksikan</strong> hasilnya (self-reflection). Semua catatan bersifat privat.</p>
      </div>
    </div>
    <div class="tabs" role="tablist">
      <button class="tab" role="tab" data-tab="target">${icon('flag')} Target belajar</button>
      <button class="tab" role="tab" data-tab="baru">${icon('pen')} Refleksi baru</button>
      <button class="tab" role="tab" data-tab="riwayat">${icon('history')} Riwayat refleksi</button>
    </div>
    <div id="tab-body"></div>`;

  const body = root.querySelector('#tab-body');

  function setTab(t) {
    tab = t;
    root.querySelectorAll('[data-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === t);
      b.setAttribute('aria-selected', b.dataset.tab === t);
    });
    if (t === 'target') drawGoals();
    else if (t === 'baru') drawForm();
    else drawHistory();
  }
  root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));

  // ---------- Target belajar ----------
  function drawGoals() {
    body.innerHTML = `
      <div class="grid grid-2">
        <div class="card">
          <div class="card-header"><h3>Tetapkan target baru</h3><span class="badge">Forethought</span></div>
          <p class="small muted">Target yang baik bersifat spesifik, terukur, dan memiliki tenggat, misalnya "Menguasai rangkaian RLC dengan nilai kuis ≥ 80 sebelum Jumat".</p>
          <form id="goal-form">
            <div class="field"><label for="g-title">Target</label><input class="input" id="g-title" required maxlength="160" /></div>
            <div class="grid grid-2" style="gap:12px">
              <div class="field"><label for="g-ch">Bab terkait</label><select class="select" id="g-ch">${chapterOptions('')}</select></div>
              <div class="field"><label for="g-score">Target nilai kuis (opsional)</label><input class="input" id="g-score" type="number" min="0" max="100" /></div>
            </div>
            <div class="field"><label for="g-date">Tenggat (opsional)</label><input class="input" id="g-date" type="date" /></div>
            <div class="field"><label for="g-desc">Catatan tujuan pembelajaran</label><textarea class="textarea" id="g-desc" maxlength="2000" placeholder="Mengapa target ini penting dan langkah apa yang akan saya lakukan?"></textarea></div>
            <button class="btn btn-primary" type="submit">${icon('plus')} Simpan target</button>
          </form>
        </div>
        <div class="card">
          <div class="card-header"><h3>Daftar target</h3></div>
          <div id="goal-list"></div>
        </div>
      </div>`;
    drawGoalList();
    const form = body.querySelector('#goal-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = form.querySelector('#g-title').value.trim();
      if (title.length < 3) {
        toast('Tuliskan target minimal 3 karakter.', 'error');
        return;
      }
      const scoreRaw = form.querySelector('#g-score').value;
      const restore = setBusy(form.querySelector('button'), 'Menyimpan...');
      try {
        const g = await createGoal({
          title,
          description: form.querySelector('#g-desc').value.trim(),
          chapterId: Number(form.querySelector('#g-ch').value) || null,
          targetDate: form.querySelector('#g-date').value || null,
          targetScore: scoreRaw === '' ? null : Math.max(0, Math.min(100, Number(scoreRaw)))
        });
        goals.unshift(g);
        form.reset();
        drawGoalList();
        toast('Target tersimpan.', 'success');
      } catch (err) {
        toast(err.message, 'error');
      }
      restore();
    });
  }

  function drawGoalList() {
    const box = body.querySelector('#goal-list');
    if (!goals.length) {
      box.innerHTML = emptyState({ iconName: 'flag', title: 'Belum ada target', text: 'Target pertama Anda akan muncul di sini.' });
      return;
    }
    box.innerHTML = `<ul class="list">${goals
      .map((g) => {
        const ch = getChapterById(g.chapter_id);
        const [label, cls] = STATUS[g.status];
        return `<li class="list-item">
          <div class="list-icon ${g.status === 'tercapai' ? 'green' : ''}">${icon(g.status === 'tercapai' ? 'checkCircle' : 'target')}</div>
          <div class="list-body">
            <div class="list-title">${esc(g.title)} <span class="badge ${cls}">${label}</span></div>
            <div class="list-meta">${ch ? `Bab ${ch.id} · ` : ''}${g.target_score !== null ? `Target nilai ${g.target_score} · ` : ''}${g.target_date ? `Tenggat ${formatDate(g.target_date)} · ` : ''}Dibuat ${formatDate(g.created_at)}</div>
            ${g.description ? `<div class="small mt-2">${esc(g.description)}</div>` : ''}
            <div class="row mt-2" style="gap:6px">
              ${g.status === 'aktif' ? `<button class="btn btn-outline btn-sm" data-goal="${g.id}" data-act="tercapai">${icon('check')} Tercapai</button><button class="btn btn-ghost btn-sm" data-goal="${g.id}" data-act="dibatalkan">Batalkan</button>` : `<button class="btn btn-ghost btn-sm" data-goal="${g.id}" data-act="aktif">Aktifkan lagi</button>`}
              <button class="btn btn-ghost btn-sm" data-goal="${g.id}" data-act="hapus">${icon('trash')} Hapus</button>
            </div>
          </div>
        </li>`;
      })
      .join('')}</ul>`;
    box.querySelectorAll('[data-goal]').forEach((b) =>
      b.addEventListener('click', async () => {
        const id = b.dataset.goal;
        const act = b.dataset.act;
        try {
          if (act === 'hapus') {
            if (!(await confirmDialog({ title: 'Hapus target?', message: 'Target ini akan dihapus permanen.', confirmText: 'Hapus', danger: true }))) return;
            await deleteGoal(id);
            goals = goals.filter((g) => g.id !== id);
          } else {
            await setGoalStatus(id, act);
            const g = goals.find((x) => x.id === id);
            g.status = act;
            if (act === 'tercapai') toast('Selamat! Target tercapai. Jangan lupa menulis refleksi.', 'success');
          }
          drawGoalList();
        } catch (err) {
          toast(err.message, 'error');
        }
      })
    );
  }

  // ---------- Refleksi baru ----------
  function drawForm() {
    const linked = pre.quizAttemptId ? 'Refleksi ini akan ditautkan ke hasil kuis yang baru Anda kerjakan.' : pre.practicalAttemptId ? 'Refleksi ini akan ditautkan ke hasil praktikum yang baru Anda simpan.' : '';
    body.innerHTML = `
      <div class="grid grid-2">
        <div class="card">
          <div class="card-header"><h3>Tulis refleksi</h3><span class="badge">Self-reflection</span></div>
          ${linked ? `<div class="alert mb-4">${icon('info')}<div>${linked}</div></div>` : ''}
          <form id="ref-form">
            <div class="grid grid-2" style="gap:12px">
              <div class="field"><label for="r-type">Jenis refleksi</label><select class="select" id="r-type">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}" ${pre.type === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
              <div class="field"><label for="r-ch">Bab</label><select class="select" id="r-ch">${chapterOptions(pre.chapterId)}</select></div>
            </div>
            <div class="field"><span class="label">Evaluasi pemahaman diri (1 = belum paham, 5 = sangat paham)</span>
              <div class="rating">${[1, 2, 3, 4, 5].map((n) => `<input type="radio" name="understanding" id="ru${n}" value="${n}" ${n === 3 ? 'checked' : ''}/><label for="ru${n}">${n}</label>`).join('')}</div>
            </div>
            <div class="field"><label for="r-learned" id="l1"></label><textarea class="textarea" id="r-learned" maxlength="3000"></textarea></div>
            <div class="field"><label for="r-diff" id="l2"></label><textarea class="textarea" id="r-diff" maxlength="3000"></textarea></div>
            <div class="field"><label for="r-strat" id="l3"></label><textarea class="textarea" id="r-strat" maxlength="3000"></textarea></div>
            <button class="btn btn-primary" type="submit">${icon('save')} Simpan refleksi</button>
          </form>
        </div>
        <div class="card">
          <div class="card-header"><h3>${icon('bulb')} Panduan refleksi</h3></div>
          <div class="prose">
            <p>Refleksi yang efektif tidak hanya menilai "benar atau salah", tetapi juga menjelaskan <strong>mengapa</strong> hasilnya demikian dan <strong>apa langkah berikutnya</strong>.</p>
            <ul>
              <li>Hubungkan hasil dengan strategi yang Anda gunakan.</li>
              <li>Sebutkan konsep atau rumus secara spesifik.</li>
              <li>Tulis strategi yang konkret dan dapat dilakukan.</li>
            </ul>
            <p class="mb-0">Bandingkan juga dengan <a href="/diagnosis">diagnosis belajar</a> dan <a href="/refleksi?tab=target">target</a> yang telah Anda buat.</p>
          </div>
        </div>
      </div>`;
    const form = body.querySelector('#ref-form');
    const setPrompts = () => {
      const p = TYPES[form.querySelector('#r-type').value].prompts;
      form.querySelector('#l1').textContent = p[0];
      form.querySelector('#l2').textContent = p[1];
      form.querySelector('#l3').textContent = p[2];
    };
    setPrompts();
    form.querySelector('#r-type').addEventListener('change', setPrompts);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const learned = form.querySelector('#r-learned').value.trim();
      const difficulties = form.querySelector('#r-diff').value.trim();
      const strategy = form.querySelector('#r-strat').value.trim();
      if (!learned && !difficulties && !strategy) {
        toast('Isi minimal satu kolom refleksi.', 'error');
        return;
      }
      const type = form.querySelector('#r-type').value;
      const restore = setBusy(form.querySelector('button'), 'Menyimpan...');
      try {
        const r = await createReflection({
          type,
          chapterId: Number(form.querySelector('#r-ch').value) || null,
          quizAttemptId: type === 'kuis' ? pre.quizAttemptId : null,
          practicalAttemptId: type === 'praktikum' ? pre.practicalAttemptId : null,
          understanding: Number(form.understanding.value),
          learned,
          difficulties,
          strategy
        });
        reflections.unshift(r);
        pre.quizAttemptId = null;
        pre.practicalAttemptId = null;
        toast('Refleksi tersimpan.', 'success');
        setTab('riwayat');
      } catch (err) {
        toast(err.message, 'error');
        restore();
      }
    });
  }

  // ---------- Riwayat ----------
  function drawHistory(filter = '') {
    const items = filter ? reflections.filter((r) => r.type === filter) : reflections;
    body.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>Riwayat refleksi</h3>
          <select class="select" id="r-filter" style="width:auto"><option value="">Semua jenis</option>${Object.entries(TYPES).map(([k, v]) => `<option value="${k}" ${filter === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select>
        </div>
        ${
          items.length
            ? items
                .map((r) => {
                  const ch = getChapterById(r.chapter_id);
                  const pr = TYPES[r.type]?.prompts || TYPES.umum.prompts;
                  return `<div class="review-item">
                <div class="row-between"><div><strong>${esc(TYPES[r.type]?.label || r.type)}</strong>${ch ? ` <span class="badge neutral">Bab ${ch.id}</span>` : ''} <span class="badge">Pemahaman ${r.understanding}/5</span></div>
                  <div class="row" style="gap:6px"><span class="small muted">${formatDateTime(r.created_at)}</span><button class="btn btn-ghost btn-sm" data-del="${r.id}" aria-label="Hapus">${icon('trash')}</button></div></div>
                ${r.quiz_attempt_id ? `<div class="small mt-2"><a href="/hasil-kuis/${r.quiz_attempt_id}">Lihat hasil kuis terkait</a></div>` : ''}
                ${r.learned ? `<p class="small mt-2 mb-0"><strong>${esc(pr[0])}</strong><br/>${esc(r.learned)}</p>` : ''}
                ${r.difficulties ? `<p class="small mt-2 mb-0"><strong>${esc(pr[1])}</strong><br/>${esc(r.difficulties)}</p>` : ''}
                ${r.strategy ? `<p class="small mt-2 mb-0"><strong>${esc(pr[2])}</strong><br/>${esc(r.strategy)}</p>` : ''}
              </div>`;
                })
                .join('')
            : emptyState({ iconName: 'pen', title: 'Belum ada refleksi', text: 'Tulis refleksi setelah belajar, praktikum, atau kuis.' })
        }
      </div>`;
    body.querySelector('#r-filter').addEventListener('change', (e) => drawHistory(e.target.value));
    body.querySelectorAll('[data-del]').forEach((b) =>
      b.addEventListener('click', async () => {
        if (!(await confirmDialog({ title: 'Hapus refleksi?', message: 'Catatan refleksi ini akan dihapus permanen.', confirmText: 'Hapus', danger: true }))) return;
        try {
          await deleteReflection(b.dataset.del);
          reflections = reflections.filter((r) => r.id !== b.dataset.del);
          drawHistory(filter);
          toast('Refleksi dihapus.', 'success');
        } catch (err) {
          toast(err.message, 'error');
        }
      })
    );
  }

  setTab(tab);
}
