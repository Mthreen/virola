// ==========================================================
// Halaman Statistik Pembelajaran
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, formatDate, formatDateTime, loadingBlock, errorBlock, emptyState } from '../components/ui.js';
import { makeChart, COLORS } from '../components/charts.js';
import { CHAPTERS, getChapterById } from '../data/chapters.js';
import { loadLearnerData, computeInsights } from '../services/analyticsService.js';

export default async function render({ root }) {
  root.innerHTML = loadingBlock('Memuat statistik...');
  let data;
  let ins;
  try {
    data = await loadLearnerData();
    ins = computeInsights(data);
  } catch (e) {
    root.innerHTML = errorBlock(e);
    return;
  }
  const attempts = [...data.attempts].sort((a, b) => new Date(a.finished_at) - new Date(b.finished_at));

  // indeks kemampuan per percobaan dari jawaban tersimpan
  const abilityByAttempt = {};
  data.answers.forEach((a) => {
    const s = (abilityByAttempt[a.attempt_id] ||= { pts: 0, n: 0 });
    s.pts += a.is_correct ? a.difficulty : 0;
    s.n += 1;
  });
  const ability = (id) => (abilityByAttempt[id] ? (abilityByAttempt[id].pts / (3 * abilityByAttempt[id].n)) * 100 : null);
  const rolling = attempts.map((_, i) => {
    const win = attempts.slice(Math.max(0, i - 2), i + 1);
    return win.reduce((s, a) => s + Number(a.score), 0) / win.length;
  });
  const labels = attempts.map((a, i) => `#${i + 1} ${formatDate(a.finished_at)}`);

  root.innerHTML = `
    <div class="page-header">
      <div><h1>Statistik Pembelajaran</h1><p>Seluruh grafik dibuat dari riwayat aktivitas Anda yang tersimpan di database.</p></div>
    </div>

    <div class="grid grid-2 mb-6">
      <div class="card">
        <div class="card-header"><h3>${icon('trending')} Perkembangan nilai kuis</h3></div>
        ${attempts.length ? '<div class="chart-box"><canvas id="c-score"></canvas></div>' : emptyState({ iconName: 'quiz', title: 'Belum ada kuis', text: 'Grafik muncul setelah kuis pertama selesai.', actionHref: '/kuis', actionText: 'Mulai kuis' })}
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('layers')} Progres per bab</h3></div>
        <div class="chart-box"><canvas id="c-progress"></canvas></div>
      </div>
    </div>

    <div class="grid grid-2 mb-6">
      <div class="card">
        <div class="card-header"><h3>${icon('chart')} Perbandingan performa antarbab</h3></div>
        ${attempts.length ? '<div class="chart-box"><canvas id="c-compare"></canvas></div><p class="hint mt-2 mb-0">Nilai rata-rata kuis dan akurasi jawaban terbaru per bab. Bab tanpa kuis tidak memiliki batang.</p>' : '<p class="muted mb-0">Belum ada data kuis untuk dibandingkan.</p>'}
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('activity')} Perkembangan kemampuan dari waktu ke waktu</h3></div>
        ${attempts.length ? '<div class="chart-box"><canvas id="c-ability"></canvas></div><p class="hint mt-2 mb-0">Rata-rata bergerak = rata-rata 3 nilai kuis terakhir. Indeks kemampuan memberi bobot pada tingkat kesulitan soal yang dijawab benar.</p>' : '<p class="muted mb-0">Belum ada data kuis.</p>'}
      </div>
    </div>

    <div class="card" id="riwayat">
      <div class="card-header"><h3>${icon('history')} Riwayat aktivitas</h3><span class="small muted">${ins.activities.length} aktivitas</span></div>
      ${
        ins.activities.length
          ? `<div class="table-wrap"><table class="table"><thead><tr><th>Waktu</th><th>Jenis</th><th>Aktivitas</th><th>Keterangan</th></tr></thead><tbody>${ins.activities
              .slice(0, 50)
              .map((a) => `<tr><td class="nowrap">${formatDateTime(a.at)}</td><td><span class="badge neutral">${esc(a.type)}</span></td><td><a href="${a.href}">${esc(a.title)}</a></td><td>${esc(a.meta || '')}</td></tr>`)
              .join('')}</tbody></table></div>`
          : '<p class="muted mb-0">Belum ada aktivitas.</p>'
      }
    </div>`;

  const charts = [];
  const shortNames = CHAPTERS.map((c) => `Bab ${c.id}`);

  charts.push(
    makeChart(root.querySelector('#c-progress'), {
      type: 'bar',
      data: { labels: shortNames, datasets: [{ label: 'Progres (%)', data: ins.chapters.map((c) => Math.round(c.progressPct)), backgroundColor: COLORS.blue, borderRadius: 6 }] },
      options: { scales: { y: { min: 0, max: 100, title: { display: true, text: '%' } } }, plugins: { legend: { display: false }, tooltip: { callbacks: { title: (i) => CHAPTERS[i[0].dataIndex].title } } } }
    })
  );

  if (attempts.length) {
    charts.push(
      makeChart(root.querySelector('#c-score'), {
        type: 'line',
        data: {
          labels,
          datasets: [
            { label: 'Nilai', data: attempts.map((a) => Number(a.score)), borderColor: COLORS.blue, backgroundColor: COLORS.blueSoft, fill: true, tension: 0.25, pointRadius: 4 },
            { label: 'Target', data: attempts.map((a) => a.target_score), borderColor: COLORS.amber, borderDash: [6, 4], pointRadius: 3, spanGaps: true }
          ]
        },
        options: { scales: { y: { min: 0, max: 100 } }, plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { afterLabel: (c) => getChapterById(attempts[c.dataIndex].chapter_id)?.title } } } }
      })
    );
    charts.push(
      makeChart(root.querySelector('#c-compare'), {
        type: 'bar',
        data: {
          labels: shortNames,
          datasets: [
            { label: 'Rata-rata nilai', data: ins.chapters.map((c) => (c.avgScore === null ? null : Math.round(c.avgScore))), backgroundColor: COLORS.navy, borderRadius: 4 },
            { label: 'Akurasi terbaru (%)', data: ins.chapters.map((c) => (c.accuracy === null ? null : Math.round(c.accuracy))), backgroundColor: COLORS.sky, borderRadius: 4 }
          ]
        },
        options: { scales: { y: { min: 0, max: 100 } }, plugins: { legend: { position: 'bottom' } } }
      })
    );
    charts.push(
      makeChart(root.querySelector('#c-ability'), {
        type: 'line',
        data: {
          labels,
          datasets: [
            { label: 'Rata-rata bergerak nilai', data: rolling.map((v) => Math.round(v * 10) / 10), borderColor: COLORS.green, tension: 0.3, pointRadius: 3 },
            { label: 'Indeks kemampuan', data: attempts.map((a) => (ability(a.id) === null ? null : Math.round(ability(a.id)))), borderColor: COLORS.navy, tension: 0.3, pointRadius: 3 }
          ]
        },
        options: { scales: { y: { min: 0, max: 100 } }, plugins: { legend: { position: 'bottom' } } }
      })
    );
  }
  return () => charts.forEach((c) => c.destroy());
}
