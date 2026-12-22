// ==========================================================
// Lab Bab 9 - Peluruhan Radioaktif dan Waktu Paruh
// Model: setiap inti meluruh secara acak dan independen dengan
// peluang λΔt pada setiap langkah waktu (proses stokastik).
// Waktu paruh dibuat beberapa detik agar dapat diamati; isotop
// nyata memiliki waktu paruh dari mikrodetik hingga miliaran tahun.
// ==========================================================

import { clear, text, PALETTE } from './draw.js';
import { fmt } from '../components/ui.js';

function newNuclei(n) {
  return Array.from({ length: n }, () => ({ decayed: false, flash: 0 }));
}

export default {
  slug: 'peluruhan-radioaktif',
  chapterId: 9,
  title: 'Peluruhan Radioaktif dan Waktu Paruh',
  goal: 'Mengamati sifat acak peluruhan inti, menentukan waktu paruh dari data, dan membandingkan hasil simulasi dengan hukum peluruhan N = N₀(½)^(t/T½).',
  params: [
    { key: 'N0', label: 'Jumlah inti mula-mula N₀', type: 'range', min: 100, max: 900, step: 100, value: 400 },
    { key: 'T', label: 'Waktu paruh T½', type: 'range', min: 2, max: 20, step: 1, value: 5, unit: 's' }
  ],
  resetStateOn: ['N0', 'T'],
  createState(p) {
    return { t: 0, nuclei: newNuclei(p.N0), N: p.N0, history: [{ x: 0, y: p.N0 }], lastHist: 0, recentDecays: [] };
  },
  step(state, p, dt) {
    const lambda = Math.LN2 / p.T;
    const prob = 1 - Math.exp(-lambda * dt);
    let decays = 0;
    state.nuclei.forEach((n) => {
      if (n.flash > 0) n.flash = Math.max(0, n.flash - dt);
      if (!n.decayed && Math.random() < prob) {
        n.decayed = true;
        n.flash = 0.6;
        decays += 1;
      }
    });
    state.t += dt;
    state.N -= decays;
    state.recentDecays.push({ t: state.t, n: decays });
    state.recentDecays = state.recentDecays.filter((d) => state.t - d.t <= 1);
    if (state.t - state.lastHist >= 0.25) {
      state.history.push({ x: state.t, y: state.N });
      state.lastHist = state.t;
    }
    if (state.N <= 0 || state.t >= 6 * p.T) {
      state.history.push({ x: state.t, y: state.N });
      return 'done';
    }
    return null;
  },
  compute(p, state) {
    const lambda = Math.LN2 / p.T;
    const t = state.t || 0;
    const counted = state.recentDecays?.reduce((s, d) => s + d.n, 0) || 0;
    return {
      t,
      N: state.N,
      Nteori: p.N0 * Math.pow(0.5, t / p.T),
      lambda,
      A: lambda * state.N,
      Ameas: counted,
      halfLives: t / p.T,
      decayed: p.N0 - state.N
    };
  },
  readouts: [
    { key: 't', label: 'Waktu t', unit: 's', fmt: (v) => fmt(v, 2) },
    { key: 'N', label: 'Inti belum meluruh (simulasi)', fmt: (v) => fmt(v, 0) },
    { key: 'Nteori', label: 'Inti belum meluruh (teori)', fmt: (v) => fmt(v, 1) },
    { key: 'lambda', label: 'Konstanta peluruhan λ = 0,693/T½', unit: '1/s', fmt: (v) => fmt(v, 4) },
    { key: 'A', label: 'Aktivitas teori A = λN', unit: 'Bq', fmt: (v) => fmt(v, 2) },
    { key: 'Ameas', label: 'Peluruhan terhitung (1 detik terakhir)', fmt: (v) => fmt(v, 0) },
    { key: 'halfLives', label: 'Jumlah waktu paruh berlalu', fmt: (v) => fmt(v, 2) }
  ],
  columns: [
    { key: 't', label: 't (s)', src: 'r', fmt: (v) => fmt(v, 2) },
    { key: 'N', label: 'N simulasi', src: 'r', fmt: (v) => fmt(v, 0) },
    { key: 'Nteori', label: 'N teori', src: 'r', fmt: (v) => fmt(v, 1) },
    { key: 'A', label: 'A (Bq)', src: 'r', fmt: (v) => fmt(v, 2) }
  ],
  chart: {
    live: true,
    build(p, r, rows, state) {
      const curve = [];
      const tMax = 6 * p.T;
      for (let t = 0; t <= tMax; t += tMax / 60) curve.push({ x: t, y: p.N0 * Math.pow(0.5, t / p.T) });
      return {
        xLabel: 'Waktu t (s)',
        yLabel: 'Jumlah inti belum meluruh N',
        xMin: 0,
        xMax: tMax,
        yMin: 0,
        hint: 'Garis biru: hukum peluruhan (teori). Garis oranye: hasil simulasi acak. Garis putus-putus menandai setiap kelipatan waktu paruh.',
        datasets: [
          { label: 'Teori N₀(½)^(t/T½)', data: curve, showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
          { label: 'Simulasi', data: state.history.slice(), showLine: true, pointRadius: 0, borderColor: '#d97706', borderWidth: 2 },
          { label: 'Waktu paruh', data: [1, 2, 3, 4, 5].flatMap((k) => [{ x: k * p.T, y: 0 }, { x: k * p.T, y: p.N0 }, { x: NaN, y: NaN }]), showLine: true, pointRadius: 0, borderColor: 'rgba(100,116,139,0.5)', borderDash: [4, 4], borderWidth: 1, spanGaps: false },
          { label: 'Data tercatat', data: rows.map((d) => ({ x: d.t, y: d.N })), pointRadius: 5, backgroundColor: '#16a34a' }
        ]
      };
    }
  },
  draw(ctx, w, h, p, r, state) {
    clear(ctx, w, h, false);
    const n = state.nuclei.length;
    const cols = Math.ceil(Math.sqrt((n * (w - 40)) / (h - 90)));
    const rowsN = Math.ceil(n / cols);
    const cell = Math.min((w - 40) / cols, (h - 90) / rowsN);
    const ox = (w - cols * cell) / 2;
    const oy = 60;
    state.nuclei.forEach((nu, i) => {
      const x = ox + (i % cols) * cell + cell / 2;
      const y = oy + Math.floor(i / cols) * cell + cell / 2;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(2, cell * 0.36), 0, Math.PI * 2);
      if (nu.flash > 0) ctx.fillStyle = `rgba(253, 224, 71, ${0.4 + nu.flash})`;
      else ctx.fillStyle = nu.decayed ? 'rgba(71, 85, 105, 0.55)' : '#22c55e';
      ctx.fill();
    });
    text(ctx, `t = ${fmt(r.t, 1)} s   |   N = ${r.N} dari ${p.N0}`, 16, 26, { size: 14, weight: 700 });
    text(ctx, '● hijau: belum meluruh   ● abu-abu: sudah meluruh   ● kuning: baru saja meluruh', 16, 46, { size: 11, color: PALETTE.muted });
  }
};
