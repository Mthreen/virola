// ==========================================================
// Halaman Detail Materi (satu bab)
// Struktur: deskripsi, tujuan, peta konsep, materi, rumus,
// contoh soal, ilustrasi, praktikum, latihan, evaluasi.
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, toast, setBusy, loadingBlock } from '../components/ui.js';
import { renderMath, tex } from '../components/math.js';
import { conceptMapHtml } from '../components/conceptMap.js';
import { CHAPTERS, getChapterBySlug, loadChapterContent } from '../data/chapters.js';
import { isLoggedIn } from '../services/authService.js';
import { listMaterialProgress, markMaterialDone, unmarkMaterial } from '../services/progressService.js';
import { createReflection } from '../services/reflectionService.js';
import notFound from './notFound.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export default async function render(ctx) {
  const { root, params, setTitle } = ctx;
  const chapter = getChapterBySlug(params.slug);
  if (!chapter) return notFound(ctx);
  setTitle(`Bab ${chapter.id}: ${chapter.title}`);
  root.innerHTML = loadingBlock('Memuat materi...');

  const content = await loadChapterContent(chapter.id);
  let done = new Set();
  if (isLoggedIn()) {
    try {
      done = new Set((await listMaterialProgress()).map((p) => p.material_id));
    } catch (e) {
      toast(`Progres tidak dapat dimuat: ${e.message}`, 'error');
    }
  }

  const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prev = CHAPTERS[idx - 1];
  const next = CHAPTERS[idx + 1];
  const toc = [
    ['deskripsi', 'Deskripsi bab'],
    ['tujuan', 'Tujuan pembelajaran'],
    ['peta-konsep', 'Peta konsep'],
    ['materi', 'Materi & teori'],
    ['rumus', 'Rumus penting'],
    ['contoh', 'Contoh soal'],
    ['ilustrasi', 'Ilustrasi'],
    ['praktikum', 'Praktikum virtual'],
    ['latihan', 'Latihan soal'],
    ['evaluasi', 'Evaluasi pemahaman']
  ];

  const progressHtml = () => {
    const n = chapter.materials.filter((m) => done.has(m.id)).length;
    const pct = Math.round((n / chapter.materials.length) * 100);
    return `<div class="row-between small"><span class="muted">Progres sub-materi</span><strong>${n}/${chapter.materials.length} (${pct}%)</strong></div><div class="progress mt-2"><span style="width:${pct}%"></span></div>`;
  };

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Jejak navigasi"><a href="/materi">Materi</a><span>/</span><span>Bab ${chapter.id}</span></nav>
    <div class="page-header">
      <div>
        <span class="badge navy">Semester ${chapter.semester} · Bab ${chapter.id}</span>
        <h1 class="mt-2">${esc(chapter.title)}</h1>
        <p>${esc(chapter.summary)}</p>
      </div>
      <div class="row">
        <a class="btn btn-outline" href="/lab/${chapter.labSlug}">${icon('flask')} Praktikum</a>
        <a class="btn btn-primary" href="/kuis/${chapter.slug}">${icon('quiz')} Kuis adaptif</a>
      </div>
    </div>
    <div class="material-layout">
      <aside class="toc card pad-sm" aria-label="Daftar isi">
        ${toc.map(([id, label]) => `<a href="#${id}" data-toc="${id}">${label}</a>`).join('')}
        ${isLoggedIn() ? `<div class="mt-4" id="toc-progress">${progressHtml()}</div>` : ''}
      </aside>
      <div class="stack">
        <section class="card section-block" id="deskripsi">
          <h2>Deskripsi bab</h2>
          <p class="prose mb-0">${content.description}</p>
        </section>

        <section class="card section-block" id="tujuan">
          <h2>Tujuan pembelajaran</h2>
          <p class="muted small">Setelah mempelajari bab ini, Anda diharapkan mampu:</p>
          <ul class="objectives">${content.objectives.map((o) => `<li>${icon('checkCircle')}<span>${esc(o)}</span></li>`).join('')}</ul>
        </section>

        <section class="card section-block concept-map" id="peta-konsep">
          <h2>Peta konsep</h2>
          ${conceptMapHtml(content.conceptMap)}
        </section>

        <div class="section-block" id="materi">
          ${chapter.materials
            .map((m, i) => {
              const sec = content.sections.find((s) => s.id === m.id);
              return `<section class="card ${i ? 'mt-4' : ''}" id="sub-${m.id}">
                <div class="section-title-row">
                  <div><span class="xsmall muted">Sub-materi ${chapter.id}.${i + 1}</span><h2>${esc(m.title)}</h2></div>
                  ${
                    isLoggedIn()
                      ? `<button class="btn btn-sm ${done.has(m.id) ? 'btn-outline' : 'btn-primary'}" data-mark="${m.id}">${done.has(m.id) ? `${icon('checkCircle')} Selesai` : `${icon('check')} Tandai selesai`}</button>`
                      : ''
                  }
                </div>
                <div class="prose">${sec ? sec.html : ''}</div>
              </section>`;
            })
            .join('')}
        </div>

        <section class="card section-block" id="rumus">
          <h2>Rumus penting</h2>
          <div class="grid grid-2">
            ${content.formulas
              .map(
                (f) => `<div class="formula-card"><h4>${esc(f.name)}</h4>${tex(f.tex, true)}<ul class="formula-vars">${f.vars
                  .map(([s, d]) => `<li>${s ? `<strong>${esc(s)}</strong> = ` : ''}${esc(d)}</li>`)
                  .join('')}</ul></div>`
              )
              .join('')}
          </div>
        </section>

        <section class="card section-block" id="contoh">
          <h2>Contoh soal dan pembahasan</h2>
          ${content.examples
            .map(
              (ex, i) => `<div class="example"><div class="example-q"><strong>Contoh ${i + 1}.</strong> <span class="prose">${ex.question}</span></div>
              <details><summary>Lihat pembahasan</summary><div class="example-a prose">${ex.solution}</div></details></div>`
            )
            .join('')}
        </section>

        <section class="card section-block" id="ilustrasi">
          <h2>Ilustrasi</h2>
          <figure class="illustration" style="margin:0">${content.illustration.svg}<figcaption>${esc(content.illustration.caption)}</figcaption></figure>
        </section>

        <section class="card section-block" id="praktikum">
          <div class="row-between">
            <div>
              <h2>Praktikum virtual terkait</h2>
              <p class="muted mb-0">${esc(content.labNote)}</p>
            </div>
            <a class="btn btn-primary" href="/lab/${chapter.labSlug}">${icon('flask')} Buka laboratorium</a>
          </div>
        </section>

        <section class="card section-block" id="latihan">
          <h2>Latihan soal</h2>
          <p class="muted small">Latihan mandiri ini langsung memberi umpan balik dan tidak memengaruhi nilai kuis.</p>
          ${content.exercises
            .map(
              (ex, i) => `<div class="exercise" data-ex="${i}">
                <div class="prose"><strong>${i + 1}.</strong> ${ex.question}</div>
                <div class="exercise-options">${ex.options
                  .map((o, j) => `<button class="option-btn" data-opt="${j}"><span class="option-letter">${LETTERS[j]}</span><span>${o}</span></button>`)
                  .join('')}</div>
                <div class="ex-feedback"></div>
              </div>`
            )
            .join('')}
        </section>

        <section class="card section-block" id="evaluasi">
          <h2>Evaluasi pemahaman</h2>
          <p class="muted">Evaluasi diri (fase refleksi) membantu Anda menyadari bagian yang sudah dan belum dipahami. Setelah itu, uji pemahaman melalui kuis adaptif.</p>
          ${
            isLoggedIn()
              ? `<form id="self-eval">
              <div class="field"><span class="label">Seberapa paham Anda dengan bab ini? (1 = belum paham, 5 = sangat paham)</span>
                <div class="rating">${[1, 2, 3, 4, 5].map((n) => `<input type="radio" name="understanding" id="u${n}" value="${n}" ${n === 3 ? 'checked' : ''}/><label for="u${n}">${n}</label>`).join('')}</div>
              </div>
              <div class="grid grid-2" style="gap:12px">
                <div class="field"><label for="learned">Konsep yang sudah saya pahami</label><textarea class="textarea" id="learned" maxlength="2000"></textarea></div>
                <div class="field"><label for="difficulties">Bagian yang masih sulit</label><textarea class="textarea" id="difficulties" maxlength="2000"></textarea></div>
              </div>
              <div class="field"><label for="strategy">Rencana belajar berikutnya</label><textarea class="textarea" id="strategy" maxlength="2000" placeholder="Contoh: mengulang contoh soal 2 lalu mengerjakan kuis."></textarea></div>
              <div class="row"><button class="btn btn-primary" type="submit">${icon('save')} Simpan evaluasi diri</button><a class="btn btn-outline" href="/kuis/${chapter.slug}">${icon('quiz')} Kerjakan kuis adaptif</a></div>
            </form>`
              : `<div class="alert">${icon('info')}<div>Masuk untuk menyimpan evaluasi diri dan mengerjakan kuis adaptif. <a href="/login?next=/materi/${chapter.slug}">Masuk sekarang</a>.</div></div>`
          }
        </section>

        <div class="row-between">
          ${prev ? `<a class="btn btn-outline" href="/materi/${prev.slug}">${icon('arrowLeft')} Bab ${prev.id}: ${esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a class="btn btn-outline" href="/materi/${next.slug}">Bab ${next.id}: ${esc(next.title)} ${icon('arrowRight')}</a>` : ''}
        </div>
      </div>
    </div>`;

  renderMath(root);

  // ---- Tandai sub-materi selesai ----
  root.querySelectorAll('[data-mark]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.mark;
      const restore = setBusy(btn, 'Menyimpan...');
      try {
        if (done.has(id)) {
          await unmarkMaterial(id);
          done.delete(id);
        } else {
          await markMaterialDone(id);
          done.add(id);
          toast('Sub-materi ditandai selesai.', 'success');
        }
        restore();
        btn.className = `btn btn-sm ${done.has(id) ? 'btn-outline' : 'btn-primary'}`;
        btn.innerHTML = done.has(id) ? `${icon('checkCircle')} Selesai` : `${icon('check')} Tandai selesai`;
        const tp = root.querySelector('#toc-progress');
        if (tp) tp.innerHTML = progressHtml();
      } catch (e) {
        restore();
        toast(`Gagal menyimpan: ${e.message}`, 'error');
      }
    })
  );

  // ---- Latihan soal interaktif ----
  root.querySelectorAll('[data-ex]').forEach((box) => {
    const ex = content.exercises[Number(box.dataset.ex)];
    box.querySelectorAll('[data-opt]').forEach((opt) =>
      opt.addEventListener('click', () => {
        const chosen = Number(opt.dataset.opt);
        box.querySelectorAll('[data-opt]').forEach((o) => {
          o.disabled = true;
          const j = Number(o.dataset.opt);
          if (j === ex.answer) o.classList.add('correct');
          else if (j === chosen) o.classList.add('wrong');
        });
        const fb = box.querySelector('.ex-feedback');
        fb.innerHTML = `<div class="feedback ${chosen === ex.answer ? 'ok' : 'no'}"><strong>${chosen === ex.answer ? 'Benar!' : `Belum tepat. Jawaban: ${LETTERS[ex.answer]}.`}</strong> ${ex.explanation}
          <div class="mt-2"><button class="btn btn-ghost btn-sm" data-retry>${icon('reset')} Coba lagi</button></div></div>`;
        renderMath(fb);
        fb.querySelector('[data-retry]').addEventListener('click', () => {
          box.querySelectorAll('[data-opt]').forEach((o) => {
            o.disabled = false;
            o.classList.remove('correct', 'wrong');
          });
          fb.innerHTML = '';
        });
      })
    );
  });

  // ---- Evaluasi diri ----
  const form = root.querySelector('#self-eval');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const restore = setBusy(form.querySelector('button[type="submit"]'), 'Menyimpan...');
      try {
        await createReflection({
          type: 'materi',
          chapterId: chapter.id,
          understanding: Number(form.understanding.value),
          learned: form.learned.value.trim(),
          difficulties: form.difficulties.value.trim(),
          strategy: form.strategy.value.trim()
        });
        form.reset();
        toast('Evaluasi diri tersimpan di riwayat refleksi.', 'success');
      } catch (err) {
        toast(`Gagal menyimpan: ${err.message}`, 'error');
      }
      restore();
    });
  }

  // ---- Sorot daftar isi sesuai posisi gulir ----
  const links = root.querySelectorAll('[data-toc]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.dataset.toc === en.target.id));
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  );
  toc.forEach(([id]) => {
    const el = root.querySelector(`#${id}`);
    if (el) observer.observe(el);
  });
  return () => observer.disconnect();
}
