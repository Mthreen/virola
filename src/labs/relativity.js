// ==========================================================
// Lab Bab 7 - Relativitas Khusus
// Model: pesawat bergerak lurus beraturan terhadap Bumi
// (kerangka inersial), c = 3 × 10⁸ m/s. Percepatan diabaikan.
// Waktu pada animasi berjalan 1 detik simulasi per 1 detik nyata
// menurut jam Bumi.
// ==========================================================

import { C_LIGHT, M_E, M_P, E_CHARGE } from './constants.js';
import { clear, text, roundRect, circle, PALETTE } from './draw.js';
import { fmt, sci } from '../components/ui.js';

const BODIES = {
  elektron: { m: M_E, label: 'Elektron' },
  proton: { m: M_P, label: 'Proton' },
  benda: { m: 1, label: 'Benda 1 kg' }
};

const gammaOf = (beta) => 1 / Math.sqrt(1 - beta * beta);

function clock(ctx, x, y, R, seconds, label, color) {
  circle(ctx, x, y, R, '#0f172a', color, 3);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.strokeStyle = 'rgba(226,232,240,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.sin(a) * (R - 8), y - Math.cos(a) * (R - 8));
    ctx.lineTo(x + Math.sin(a) * (R - 3), y - Math.cos(a) * (R - 3));
    ctx.stroke();
  }
  const a = ((seconds % 60) / 60) * Math.PI * 2;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.sin(a) * (R - 10), y - Math.cos(a) * (R - 10));
  ctx.stroke();
  text(ctx, label, x, y + R + 18, { align: 'center', size: 12, weight: 700 });
  text(ctx, `${fmt(seconds, 2)} s`, x, y + R + 36, { align: 'center', size: 13, color, weight: 700 });
}

export default {
  slug: 'relativitas-khusus',
  chapterId: 7,
  title: 'Dilatasi Waktu, Kontraksi Panjang, dan Energi Relativistik',
  goal: 'Menyelidiki pengaruh kecepatan relatif terhadap faktor Lorentz, selang waktu, panjang benda, dan energi relativistik.',
  params: [
    { key: 'beta', label: 'Kecepatan v (dalam c)', type: 'range', min: 0, max: 0.99, step: 0.01, value: 0.6, unit: 'c' },
    { key: 'dt0', label: 'Waktu proper Δt₀', type: 'range', min: 1, max: 100, step: 1, value: 10, unit: 's' },
    { key: 'L0', label: 'Panjang proper pesawat L₀', type: 'range', min: 10, max: 200, step: 5, value: 100, unit: 'm' },
    { key: 'body', label: 'Benda untuk perhitungan energi', type: 'select', value: 'elektron', options: Object.entries(BODIES).map(([value, d]) => ({ value, label: d.label })) }
  ],
  createState() {
    return { t: 0 };
  },
  step(state, p, dt) {
    state.t += dt;
  },
  compute(p, state) {
    const g = gammaOf(p.beta);
    const m0 = BODIES[p.body].m;
    const v = p.beta * C_LIGHT;
    const E0 = m0 * C_LIGHT * C_LIGHT;
    return {
      gamma: g,
      dt: g * p.dt0,
      L: p.L0 / g,
      p: g * m0 * v,
      E0,
      E: g * E0,
      Ek: (g - 1) * E0,
      EkClassic: 0.5 * m0 * v * v,
      tEarth: state.t,
      tShip: state.t / g
    };
  },
  readouts: [
    { key: 'gamma', label: 'Faktor Lorentz γ', fmt: (v) => fmt(v, 4) },
    { key: 'dt', label: 'Δt menurut pengamat Bumi', unit: 's', fmt: (v) => fmt(v, 2) },
    { key: 'L', label: 'Panjang pesawat menurut Bumi', unit: 'm', fmt: (v) => fmt(v, 2) },
    { key: 'p', label: 'Momentum relativistik', unit: 'kg m/s' },
    { key: 'Ek', label: 'Energi kinetik relativistik', fmt: (v, r, p) => `${sci(v)} J${p.body !== 'benda' ? ` <span class="xsmall">(${sci(v / E_CHARGE / 1e6)} MeV)</span>` : ''}` },
    { key: 'EkClassic', label: 'Energi kinetik klasik ½m₀v² (pembanding)', unit: 'J' },
    { key: 'E0', label: 'Energi diam E₀ = m₀c²', unit: 'J' }
  ],
  columns: [
    { key: 'beta', label: 'v (c)', src: 'p', fmt: (v) => fmt(v, 2) },
    { key: 'gamma', label: 'γ', src: 'r', fmt: (v) => fmt(v, 4) },
    { key: 'dt', label: 'Δt (s)', src: 'r', fmt: (v) => fmt(v, 2) },
    { key: 'L', label: 'L (m)', src: 'r', fmt: (v) => fmt(v, 2) },
    { key: 'Ek', label: 'Eₖ (J)', src: 'r' }
  ],
  chart: {
    build(p, r, rows) {
      const curve = [];
      for (let b = 0; b <= 0.99; b += 0.01) curve.push({ x: b, y: gammaOf(b) });
      return {
        xLabel: 'Kecepatan v/c',
        yLabel: 'Faktor Lorentz γ',
        xMin: 0,
        xMax: 1,
        hint: 'γ hampir 1 untuk kecepatan rendah dan melonjak tajam saat v mendekati c.',
        datasets: [
          { label: 'γ = 1/√(1 − v²/c²)', data: curve, showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
          { label: 'Kecepatan saat ini', data: [{ x: p.beta, y: r.gamma }], pointRadius: 7, backgroundColor: '#16a34a' },
          { label: 'Data tercatat', data: rows.map((d) => ({ x: d.beta, y: d.gamma })), pointRadius: 5, backgroundColor: '#d97706' }
        ]
      };
    }
  },
  draw(ctx, w, h, p, r, state) {
    clear(ctx, w, h);
    const R = Math.min(52, h * 0.13);
    clock(ctx, w * 0.25, R + 34, R, r.tEarth, 'Jam di Bumi', PALETTE.blue);
    clock(ctx, w * 0.62, R + 34, R, r.tShip, 'Jam pesawat (diamati dari Bumi)', PALETTE.amber);
    text(ctx, `γ = ${fmt(r.gamma, 3)}`, w - 16, 26, { align: 'right', size: 15, weight: 800 });

    // pesawat
    const laneY = h * 0.72;
    const maxLen = Math.min(w * 0.5, 320);
    const restPx = (p.L0 / 200) * maxLen;
    const lenPx = restPx / r.gamma;
    const travel = w + restPx;
    const x = ((state.t * (40 + 260 * p.beta)) % travel) - restPx + lenPx / 2;
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = 'rgba(148,163,184,0.6)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, 20, laneY - 50, restPx, 26, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    text(ctx, `Panjang proper L₀ = ${fmt(p.L0, 0)} m`, 20, laneY - 58, { size: 11, color: PALETTE.muted });

    ctx.fillStyle = '#cbd5e1';
    roundRect(ctx, x, laneY - 13, lenPx, 26, 10);
    ctx.fill();
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.moveTo(x + lenPx, laneY - 13);
    ctx.lineTo(x + lenPx + Math.max(8, 18 / r.gamma), laneY);
    ctx.lineTo(x + lenPx, laneY + 13);
    ctx.closePath();
    ctx.fill();
    if (state.t > 0) {
      ctx.fillStyle = 'rgba(251,146,60,0.8)';
      ctx.beginPath();
      ctx.moveTo(x, laneY - 8);
      ctx.lineTo(x - 18, laneY);
      ctx.lineTo(x, laneY + 8);
      ctx.closePath();
      ctx.fill();
    }
    text(ctx, `Panjang terukur dari Bumi L = ${fmt(r.L, 1)} m`, 20, laneY + 36, { size: 12, color: PALETTE.text, weight: 600 });
    text(ctx, `v = ${fmt(p.beta, 2)} c  →`, w - 16, laneY + 36, { align: 'right', size: 12, color: PALETTE.muted });
  }
};
