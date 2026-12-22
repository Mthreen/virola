// ==========================================================
// Halaman Pengerjaan Kuis Adaptif
// Alur: perencanaan target -> soal -> pembahasan -> ... -> hasil
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, toast, setBusy, loadingBlock, errorBlock } from '../components/ui.js';
import { renderMath } from '../components/math.js';
import { getChapterBySlug } from '../data/chapters.js';
import { fetchQuestionPool, recentChapterScores, startAttempt, submitAnswer, finishAttempt } from '../services/quizService.js';
import { initialLevel, createSession, updateAfterAnswer, pickQuestion, LEVELS, QUIZ_LENGTH } from '../services/adaptiveEngine.js';
import notFound from './notFound.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export default async function render(ctx) {
  const { root, params, navigate, setTitle } = ctx;
  const chapter = getChapterBySlug(params.slug);
  if (!chapter) return notFound(ctx);
  setTitle(`Kuis: ${chapter.title}`);
  root.innerHTML = loadingBlock('Menyiapkan bank soal...');

  let pool;
  let scores;
  try {
    [pool, scores] = await Promise.all([fetchQuestionPool(chapter.id), recentChapterScores(chapter.id)]);
  } catch (e) {
    root.innerHTML = errorBlock(e);
    return;
  }
  if (!pool.length) {
    root.innerHTML = `<div class="alert warning">${icon('alert')}<div><strong>Bank soal bab ini kosong.</strong><p>Jalankan file <code>supabase/02_seed_content.sql</code> di Supabase SQL Editor untuk mengisi soal, lalu muat ulang halaman ini.</p></div></div>`;
    return;
  }

  const start = initialLevel(scores);
  let attemptId = null;
  let session = null;
  let current = null;
  let selected = null;
  const used = new Set();
  let inProgress = false;

  const beforeUnload = (e) => {
    if (inProgress) {
      e.preventDefault();
      e.returnValue = '';
    }
  };
  window.addEventListener('beforeunload', beforeUnload);

  // ---------- Layar perencanaan (forethought) ----------
  root.innerHTML = `
    <div class="quiz-shell">
      <nav class="breadcrumb"><a href="/kuis">Kuis</a><span>/</span><span>Bab ${chapter.id}</span></nav>
      <div class="card">
        <span class="badge navy">Bab ${chapter.id}</span>
        <h1 class="mt-2">Kuis Adaptif: ${esc(chapter.title)}</h1>
        <p class="muted">${QUIZ_LENGTH} soal pilihan ganda. Pembahasan muncul setelah setiap jawaban.</p>
        <div class="alert mb-4">${icon('compass')}<div><strong>Level awal: ${LEVELS[start.level].label}.</strong> ${esc(start.reason)}</div></div>
        <h3>Rencanakan sebelum mulai</h3>
        <div class="grid grid-2" style="gap:12px">
          <div class="field">
            <label for="target">Target nilai saya (0–100)</label>
            <input class="input" id="target" type="number" min="0" max="100" step="5" value="75" />
            <span class="hint">Target akan dibandingkan dengan nilai akhir pada halaman hasil.</span>
          </div>
          <div class="field">
            <label>Strategi yang akan saya gunakan</label>
            <div class="small muted">Baca soal dengan teliti, tuliskan besaran yang diketahui, periksa satuan, lalu pilih jawaban. Jangan terburu-buru: pembahasan selalu tersedia setelah menjawab.</div>
          </div>
        </div>
        <button class="btn btn-primary btn-lg" id="start-btn">${icon('play')} Mulai kuis</button>
      </div>
    </div>`;

  root.querySelector('#start-btn').addEventListener('click', async (e) => {
    const target = Math.max(0, Math.min(100, Number(root.querySelector('#target').value) || 0));
    const restore = setBusy(e.currentTarget, 'Memulai...');
    try {
      attemptId = await startAttempt({ chapterId: chapter.id, startLevel: start.level, targetScore: target });
      session = createSession(start.level);
      inProgress = true;
      nextQuestion();
    } catch (err) {
      restore();
      toast(`Kuis tidak dapat dimulai: ${err.message}`, 'error');
    }
  });

  function nextQuestion() {
    current = pickQuestion(pool, session.level, used);
    if (!current || session.history.length >= QUIZ_LENGTH) {
      finish();
      return;
    }
    used.add(current.id);
    selected = null;
    const num = session.history.length + 1;
    const total = Math.min(QUIZ_LENGTH, pool.length);
    root.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-top">
          <div><strong>Soal ${num} dari ${total}</strong> <span class="muted small">· Bab ${chapter.id}</span></div>
          <div class="row" style="gap:8px">
            <span class="small muted">Level</span>
            <div class="level-meter" aria-label="Level ${LEVELS[session.level].label}">${[1, 2, 3].map((l) => `<span class="${l <= session.level ? 'on' : ''}"></span>`).join('')}</div>
            <span class="badge ${current.difficulty === 3 ? 'danger' : current.difficulty === 2 ? 'warning' : 'success'}">${LEVELS[current.difficulty].label}</span>
          </div>
        </div>
        <div class="progress mb-4"><span style="width:${((num - 1) / total) * 100}%"></span></div>
        <div class="card">
          <div class="question-text">${current.question}</div>
          <div class="exercise-options" id="options">
            ${current.options.map((o, i) => `<button class="option-btn" data-i="${i}"><span class="option-letter">${LETTERS[i]}</span><span>${o}</span></button>`).join('')}
          </div>
          <div id="feedback"></div>
          <div class="row-between mt-4">
            <span class="small muted" id="hint-text">Pilih satu jawaban, lalu tekan Kirim.</span>
            <button class="btn btn-primary" id="submit-btn" disabled>${icon('check')} Kirim jawaban</button>
          </div>
        </div>
      </div>`;
    renderMath(root);
    const opts = root.querySelectorAll('[data-i]');
    opts.forEach((b) =>
      b.addEventListener('click', () => {
        selected = Number(b.dataset.i);
        opts.forEach((o) => o.classList.toggle('selected', o === b));
        root.querySelector('#submit-btn').disabled = false;
      })
    );
    root.querySelector('#submit-btn').addEventListener('click', submit);
  }

  async function submit(e) {
    const btn = e.currentTarget;
    if (selected === null) return;
    const restore = setBusy(btn, 'Memeriksa...');
    let res;
    try {
      res = await submitAnswer({ attemptId, questionId: current.id, selectedIndex: selected });
    } catch (err) {
      restore();
      toast(`Jawaban gagal dikirim: ${err.message}`, 'error');
      return;
    }
    const opts = root.querySelectorAll('[data-i]');
    opts.forEach((o) => {
      o.disabled = true;
      const i = Number(o.dataset.i);
      o.classList.remove('selected');
      if (i === res.correct_index) o.classList.add('correct');
      else if (i === selected) o.classList.add('wrong');
    });
    const upd = updateAfterAnswer(session, { questionId: current.id, level: current.difficulty, correct: res.is_correct });
    session = upd.session;
    const fb = root.querySelector('#feedback');
    fb.innerHTML = `<div class="feedback ${res.is_correct ? 'ok' : 'no'}"><strong>${res.is_correct ? 'Jawaban benar!' : `Jawaban belum tepat. Kunci: ${LETTERS[res.correct_index]}.`}</strong><div class="mt-2 prose">${res.explanation}</div></div>
      ${upd.message ? `<div class="alert mt-2">${icon(upd.changed === 'naik' ? 'trending' : 'info')}<div>${esc(upd.message)}</div></div>` : ''}`;
    renderMath(fb);
    const last = session.history.length >= Math.min(QUIZ_LENGTH, pool.length);
    btn.disabled = false;
    btn.innerHTML = last ? `${icon('flag')} Lihat hasil` : `Soal berikutnya ${icon('arrowRight')}`;
    root.querySelector('#hint-text').textContent = res.is_correct ? 'Bagus! Lanjutkan.' : 'Pelajari pembahasan sebelum lanjut.';
    btn.replaceWith(btn.cloneNode(true));
    root.querySelector('#submit-btn').addEventListener('click', () => (last ? finish() : nextQuestion()));
  }

  async function finish() {
    root.innerHTML = loadingBlock('Menghitung hasil...');
    try {
      await finishAttempt({ attemptId, finalLevel: session.level });
      inProgress = false;
      navigate(`/hasil-kuis/${attemptId}?baru=1`, { replace: true });
    } catch (err) {
      root.innerHTML = errorBlock(err);
    }
  }

  return () => window.removeEventListener('beforeunload', beforeUnload);
}
