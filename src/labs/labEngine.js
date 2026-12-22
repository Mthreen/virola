// ==========================================================
// VIROLA - labs/labEngine.js
// Mesin laboratorium virtual yang dipakai kesembilan simulasi.
// Menangani: kanvas responsif, kontrol parameter, tombol
// Mulai/Jeda/Reset, hasil pengamatan langsung, tabel data,
// dan grafik. Setiap simulasi cukup mendefinisikan fisikanya.
//
// Definisi simulasi (lihat contoh di file lab lain):
// {
//   params: [{ key, label, type: 'range'|'select', min, max, step, value, unit, options, show(p), resetTable }],
//   createState(p), step(state, p, dt), compute(p, state) -> hasil,
//   readouts: [{ key, label, unit, fmt(value, r, p) }],
//   columns(p) -> [{ key, label, src: 'p'|'r', fmt }],
//   chart: { build(p, r, rows, state) -> { datasets, xLabel, yLabel, xLog, yLog } | null, live },
//   draw(ctx, w, h, p, r, state, ui),
//   resetStateOn: ['key', ...]   // parameter yang memicu reset state
// }
// ==========================================================

import { icon } from '../components/icons.js';
import { esc, sci, toast } from '../components/ui.js';
import { makeChart } from '../components/charts.js';

const MAX_ROWS = 40;

function defaults(params) {
  const p = {};
  params.forEach((d) => (p[d.key] = d.value));
  return p;
}

function displayValue(def, v) {
  if (def.type === 'select') return def.options.find((o) => String(o.value) === String(v))?.label ?? v;
  const s = def.fmt ? def.fmt(v) : String(v).replace('.', ',');
  return def.unit ? `${s} ${def.unit}` : s;
}

export function mountLab(root, lab) {
  let p = defaults(lab.params);
  let state = lab.createState ? lab.createState(p) : {};
  let running = false;
  let rafId = null;
  let lastTs = 0;
  let rows = [];
  let chart = null;
  let lastReadoutUpdate = 0;
  let lastChartUpdate = 0;
  let r = lab.compute(p, state);
  let dpr = window.devicePixelRatio || 1;
  let cssW = 600;
  let cssH = 420;

  root.innerHTML = `
    <div class="lab-grid">
      <div class="stack">
        <div class="card flush">
          <div class="lab-stage">
            <canvas aria-label="Area simulasi ${esc(lab.title)}" role="img"></canvas>
            <span class="lab-stage-status" data-el="status">Siap</span>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><h3>${icon('eye')} Hasil pengamatan langsung</h3></div>
          <div class="readouts" data-el="readouts"></div>
        </div>
      </div>
      <div class="stack">
        <div class="card lab-controls">
          <div class="card-header"><h3>Kontrol eksperimen</h3></div>
          <div data-el="controls"></div>
          <div class="lab-actions mt-4">
            <button class="btn btn-primary" data-act="toggle">${icon('play')} Mulai</button>
            <button class="btn btn-outline" data-act="reset">${icon('reset')} Reset</button>
          </div>
          <button class="btn btn-navy btn-block mt-2" data-act="record">${icon('record')} Catat data ke tabel</button>
          <p class="hint mt-2 mb-0">Ubah parameter, amati hasilnya, lalu tekan <strong>Catat data</strong> untuk mengisi tabel dan grafik.</p>
        </div>
      </div>
    </div>
    <div class="grid grid-2 mt-6">
      <div class="card">
        <div class="card-header"><h3>${icon('table')} Tabel data eksperimen</h3><button class="btn btn-ghost btn-sm" data-act="clear">${icon('trash')} Kosongkan</button></div>
        <div class="table-wrap" data-el="table"></div>
      </div>
      <div class="card">
        <div class="card-header"><h3>${icon('chart')} Grafik</h3></div>
        <div class="chart-box" data-el="chartbox"><canvas data-el="chart"></canvas></div>
        <p class="hint mt-2 mb-0" data-el="charthint"></p>
      </div>
    </div>`;

  const $ = (sel) => root.querySelector(`[data-el="${sel}"]`);
  const canvas = root.querySelector('.lab-stage canvas');
  const ctx = canvas.getContext('2d');
  const toggleBtn = root.querySelector('[data-act="toggle"]');

  // ---------- Kontrol ----------
  function renderControls() {
    const box = $('controls');
    box.innerHTML = lab.params
      .filter((d) => !d.show || d.show(p))
      .map((d) => {
        if (d.type === 'select') {
          return `<div class="field"><label for="prm-${d.key}">${esc(d.label)}</label>
            <select class="select" id="prm-${d.key}" data-key="${d.key}">
              ${d.options.map((o) => `<option value="${esc(o.value)}" ${String(o.value) === String(p[d.key]) ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
            </select></div>`;
        }
        return `<div class="field">
          <div class="param-head"><label for="prm-${d.key}">${esc(d.label)}</label><span class="param-value" data-val="${d.key}">${esc(displayValue(d, p[d.key]))}</span></div>
          <input type="range" id="prm-${d.key}" data-key="${d.key}" min="${d.min}" max="${d.max}" step="${d.step}" value="${p[d.key]}" />
        </div>`;
      })
      .join('');
    box.querySelectorAll('[data-key]').forEach((el) => {
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => onParam(el.dataset.key, el.value));
    });
  }

  function onParam(key, raw) {
    const def = lab.params.find((d) => d.key === key);
    const value = def.type === 'select' ? (typeof def.value === 'number' ? Number(raw) : raw) : Number(raw);
    p = { ...p, [key]: value };
    const label = root.querySelector(`[data-val="${key}"]`);
    if (label) label.textContent = displayValue(def, value);
    if (def.resetTable && rows.length) {
      rows = [];
      toast('Tabel dikosongkan karena mode percobaan berubah.');
    }
    if (lab.resetStateOn && lab.resetStateOn.includes(key)) {
      state = lab.createState(p);
      if (running) pause();
    }
    if (lab.params.some((d) => d.show)) renderControls();
    refreshAll();
  }

  // ---------- Readouts ----------
  function renderReadouts() {
    $('readouts').innerHTML = lab.readouts
      .filter((d) => !d.show || d.show(p))
      .map((d) => {
        const v = r[d.key];
        const shown = d.fmt ? d.fmt(v, r, p) : typeof v === 'number' ? sci(v) : esc(v ?? '–');
        return `<div class="readout"><div class="readout-label">${esc(d.label)}</div><div class="readout-value">${shown}${d.unit ? ` <span class="xsmall">${esc(d.unit)}</span>` : ''}</div></div>`;
      })
      .join('');
  }

  // ---------- Tabel ----------
  function columns() {
    return typeof lab.columns === 'function' ? lab.columns(p) : lab.columns;
  }

  function renderTable() {
    const cols = rows.length ? rows[0].__cols : columns();
    if (!rows.length) {
      $('table').innerHTML = `<p class="muted small" style="padding:14px;margin:0">Belum ada data. Tekan <strong>Catat data ke tabel</strong> setelah mengatur parameter.</p>`;
      return;
    }
    $('table').innerHTML = `<table class="table"><thead><tr><th>No</th>${cols.map((c) => `<th class="num">${esc(c.label)}</th>`).join('')}</tr></thead>
      <tbody>${rows
        .map((row, i) => `<tr><td>${i + 1}</td>${cols.map((c) => `<td class="num">${c.fmt ? c.fmt(row[c.key]) : typeof row[c.key] === 'number' ? sci(row[c.key]) : esc(row[c.key])}</td>`).join('')}</tr>`)
        .join('')}</tbody></table>`;
  }

  function record() {
    if (rows.length >= MAX_ROWS) {
      toast(`Maksimal ${MAX_ROWS} baris data per percobaan.`, 'error');
      return;
    }
    const cols = columns();
    const row = { __cols: cols };
    cols.forEach((c) => {
      const src = c.src === 'p' ? p : r;
      let v = src[c.key];
      if (c.src === 'p') {
        const def = lab.params.find((d) => d.key === c.key);
        if (def?.type === 'select' && typeof def.value !== 'number') v = displayValue(def, v);
      }
      row[c.key] = v;
    });
    rows.push(row);
    renderTable();
    updateChart(true);
    toast('Data dicatat.', 'success', 1500);
  }

  // ---------- Grafik ----------
  function updateChart(force = false) {
    if (!lab.chart) return;
    const spec = lab.chart.build(p, r, rows, state);
    const box = $('chartbox');
    if (!spec) {
      box.style.display = 'none';
      $('charthint').textContent = lab.chart.emptyHint || 'Grafik tidak digunakan pada mode ini.';
      return;
    }
    box.style.display = '';
    $('charthint').textContent = spec.hint || '';
    const config = {
      type: 'scatter',
      data: { datasets: spec.datasets },
      options: {
        animation: false,
        parsing: false,
        responsive: true,
        scales: {
          x: { type: spec.xLog ? 'logarithmic' : 'linear', title: { display: true, text: spec.xLabel }, min: spec.xMin, max: spec.xMax },
          y: { type: spec.yLog ? 'logarithmic' : 'linear', title: { display: true, text: spec.yLabel }, min: spec.yMin, max: spec.yMax, beginAtZero: !spec.yLog && spec.yMin === undefined }
        },
        plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: (c) => `${c.dataset.label}: (${fmtTick(c.parsed.x)}, ${fmtTick(c.parsed.y)})` } } }
      }
    };
    if (!chart || force === 'rebuild') {
      if (chart) chart.destroy();
      chart = makeChart($('chart'), config);
    } else {
      chart.data.datasets = spec.datasets;
      chart.options.scales.x.type = config.options.scales.x.type;
      chart.options.scales.y.type = config.options.scales.y.type;
      chart.options.scales.x.title.text = spec.xLabel;
      chart.options.scales.y.title.text = spec.yLabel;
      chart.options.scales.x.min = spec.xMin;
      chart.options.scales.x.max = spec.xMax;
      chart.options.scales.y.min = spec.yMin;
      chart.options.scales.y.max = spec.yMax;
      chart.update('none');
    }
  }

  function fmtTick(v) {
    if (v === 0) return '0';
    const a = Math.abs(v);
    if (a >= 0.01 && a < 100000) return String(Math.round(v * 1000) / 1000).replace('.', ',');
    return v.toExponential(2).replace('.', ',');
  }

  // ---------- Kanvas ----------
  function resize() {
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(280, rect.width);
    cssH = Math.max(220, rect.height);
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    draw();
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lab.draw(ctx, cssW, cssH, p, r, state, { running });
  }

  function refreshAll() {
    r = lab.compute(p, state);
    renderReadouts();
    draw();
    updateChart();
  }

  // ---------- Animasi ----------
  function frame(ts) {
    if (!running) return;
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
    lastTs = ts;
    let done = false;
    if (lab.step) done = lab.step(state, p, dt) === 'done';
    r = lab.compute(p, state);
    draw();
    if (ts - lastReadoutUpdate > 120) {
      renderReadouts();
      lastReadoutUpdate = ts;
    }
    if (lab.chart?.live && ts - lastChartUpdate > 400) {
      updateChart();
      lastChartUpdate = ts;
    }
    if (done) {
      pause('Selesai');
      renderReadouts();
      updateChart();
      return;
    }
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    running = true;
    lastTs = 0;
    toggleBtn.innerHTML = `${icon('pause')} Jeda`;
    $('status').textContent = 'Berjalan';
    rafId = requestAnimationFrame(frame);
  }

  function pause(label = 'Dijeda') {
    running = false;
    cancelAnimationFrame(rafId);
    toggleBtn.innerHTML = `${icon('play')} Mulai`;
    $('status').textContent = label;
    draw();
  }

  function reset() {
    pause('Siap');
    p = defaults(lab.params);
    state = lab.createState ? lab.createState(p) : {};
    rows = [];
    renderControls();
    renderTable();
    r = lab.compute(p, state);
    renderReadouts();
    draw();
    updateChart('rebuild');
  }

  toggleBtn.addEventListener('click', () => (running ? pause() : start()));
  root.querySelector('[data-act="reset"]').addEventListener('click', reset);
  root.querySelector('[data-act="record"]').addEventListener('click', record);
  root.querySelector('[data-act="clear"]').addEventListener('click', () => {
    rows = [];
    renderTable();
    updateChart();
  });

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);

  renderControls();
  renderReadouts();
  renderTable();
  resize();
  updateChart('rebuild');

  return {
    /** Data yang disimpan ke database saat praktikum disimpan. */
    snapshot() {
      const cols = rows.length ? rows[0].__cols : columns();
      return {
        parameters: Object.fromEntries(lab.params.map((d) => [d.label, displayValue(d, p[d.key])])),
        observations: rows.map((row) => Object.fromEntries(cols.map((c) => [c.label, row[c.key]]))),
        rowCount: rows.length
      };
    },
    destroy() {
      running = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (chart) chart.destroy();
    }
  };
}
