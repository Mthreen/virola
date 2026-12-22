// ==========================================================
// Halaman Diagnosis Belajar
// Didasarkan pada jawaban kuis dan aktivitas belajar nyata.
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, fmt, loadingBlock, errorBlock } from '../components/ui.js';
import { makeChart, COLORS } from '../components/charts.js';
import { loadLearnerData, computeInsights, MASTERY, MASTERY_WINDOW } from '../services/analyticsService.js';
import { LEVELS } from '../services/adaptiveEngine.js';

export default async function render({ root }) {
  root.innerHTML = loadingBlock('Menganalisis data belajar...');
  let ins;
  try {
    ins = computeInsights(await loadLearnerData());
  } catch (e) {
    root.innerHTML = errorBlock(e);
    return;
  }
  const count = (s) => ins.chapters.filter((c) => c.status === s).length;
  const hasQuiz = ins.chapters.some((c) => c.answersCount > 0);

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Diagnosis Belajar</h1>
        <p>Diagnosis dihitung dari ${MASTERY_WINDOW} jawaban kuis terakhir pada setiap bab, dilengkapi data materi dan praktikum yang telah diselesaikan.</p>
      </div>
      <a class="btn btn-primary" href="/kuis">${icon('quiz')} Kerjakan kuis</a>
    </div>

    ${!hasQuiz ? `<div class="alert warning mb-6">${icon('info')}<div>Belum ada data kuis. Diagnosis penguasaan bab akan tersedia setelah Anda mengerjakan kuis adaptif. Bagian aktivitas belajar tetap ditampilkan.</div></div>` : ''}

    <div class="grid grid-4 mb-6">
      ${['dikuasai', 'berkembang', 'perlu', 'belum']
        .map((s) => `<div class="card pad-sm mastery-card ${MASTERY[s].css}"><div class="stat-value">${count(s)}</div><div class="stat-label">Bab ${MASTERY[s].label.toLowerCase()}</div></div>`)
        .join('')}
    </div>

    <div class="card mb-6">
      <div class="card-header"><h3>${icon('layers')} Status penguasaan per bab</h3></div>
      <div class="grid grid-3">
        ${ins.chapters
          .map(
            (c) => `<div class="card pad-sm mastery-card ${MASTERY[c.status].css}">
            <div class="row-between"><strong>Bab ${c.chapter.id}. ${esc(c.chapter.title)}</strong></div>
            <span class="badge ${MASTERY[c.status].badge} mt-2">${MASTERY[c.status].label}</span>
            <dl class="kv mt-2 small">
              <dt>Akurasi</dt><dd>${c.accuracy === null ? '–' : `${fmt(c.accuracy, 0)}% (${Math.min(c.answersCount, MASTERY_WINDOW)} jawaban)`}</dd>
              <dt>Level akhir</dt><dd>${c.lastFinalLevel ? LEVELS[c.lastFinalLevel].label : '–'}</dd>
              <dt>Materi</dt><dd>${c.materialsDone}/${c.materialsTotal}</dd>
              <dt>Praktikum</dt><dd>${c.labDone ? 'Sudah' : 'Belum'}</dd>
            </dl>
            <div class="row mt-2" style="gap:6px">
              <a class="btn btn-outline btn-sm" href="/materi/${c.chapter.slug}">Materi</a>
              <a class="btn btn-outline btn-sm" href="/lab/${c.chapter.labSlug}">Lab</a>
              <a class="btn btn-outline btn-sm" href="/kuis/${c.chapter.slug}">Kuis</a>
            </div>
          </div>`
          )
          .join('')}
      </div>
      <p class="hint mt-4 mb-0">Aturan: <strong>Dikuasai</strong> jika akurasi ≥ 75% dan level akhir kuis terakhir minimal sedang; <strong>Berkembang</strong> jika akurasi 50–74% (atau ≥ 75% tetapi level akhir masih mudah); <strong>Perlu penguatan</strong> jika akurasi &lt; 50%.</p>
    </div>

    <div class="grid grid-2 mb-6">
      <div class="card">
        <div class="card-header"><h3>${icon('alert')} Jenis kesalahan yang sering dilakukan</h3></div>
        ${
          ins.skillStats.some((s) => s.total)
            ? `<div class="chart-box short"><canvas id="skill-chart"></canvas></div>
               <ul class="list mt-4">${ins.skillStats
                 .filter((s) => s.wrong > 0)
                 .sort((a, b) => b.rate - a.rate)
                 .map((s) => `<li class="list-item"><div class="list-icon red">${icon('x')}</div><div class="list-body"><div class="list-title">${esc(s.error)}</div><div class="list-meta">${s.wrong} dari ${s.total} soal kategori "${esc(s.label)}" dijawab salah (${fmt(s.rate, 0)}%)</div></div></li>`)
                 .join('') || '<li class="list-item">Belum ada kesalahan tercatat.</li>'}</ul>`
            : '<p class="muted mb-0">Data akan muncul setelah Anda menjawab soal kuis.</p>'
        }
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('book')} Konsep yang perlu dipelajari kembali</h3></div>
        ${
          ins.conceptsToReview.length
            ? `<ul class="list">${ins.conceptsToReview
                .slice(0, 8)
                .map(
                  (c) => `<li class="list-item"><div class="list-icon amber">${icon('book')}</div><div class="list-body"><div class="list-title">${esc(c.material.title)}</div><div class="list-meta">Bab ${c.material.chapter.id} · ${c.wrong}/${c.total} salah (${fmt(c.rate, 0)}%)</div></div><a class="btn btn-outline btn-sm" href="/materi/${c.material.chapter.slug}#sub-${c.material.id}">Pelajari</a></li>`
                )
                .join('')}</ul>`
            : '<p class="muted mb-0">Belum ada konsep dengan tingkat kesalahan ≥ 40%.</p>'
        }
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h3>${icon('compass')} Rekomendasi kegiatan belajar berikutnya</h3></div>
      <ul class="list">${ins.recommendations
        .map((r) => `<li class="list-item"><div class="list-icon">${icon(r.icon)}</div><div class="list-body"><div class="list-title">${esc(r.title)}</div><div class="list-meta">${esc(r.text)}</div></div><a class="btn btn-primary btn-sm" href="${r.href}">${esc(r.action)}</a></li>`)
        .join('')}</ul>
    </div>`;

  const canvas = root.querySelector('#skill-chart');
  let chart = null;
  if (canvas) {
    const stats = ins.skillStats.filter((s) => s.total);
    chart = makeChart(canvas, {
      type: 'bar',
      data: {
        labels: stats.map((s) => s.label),
        datasets: [
          { label: 'Benar', data: stats.map((s) => s.total - s.wrong), backgroundColor: COLORS.green },
          { label: 'Salah', data: stats.map((s) => s.wrong), backgroundColor: COLORS.red }
        ]
      },
      options: { indexAxis: 'y', scales: { x: { stacked: true, title: { display: true, text: 'Jumlah jawaban' }, ticks: { precision: 0 } }, y: { stacked: true } }, plugins: { legend: { position: 'bottom' } } }
    });
  }
  return () => chart && chart.destroy();
}
