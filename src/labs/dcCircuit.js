// ==========================================================
// Lab Bab 2 - Rangkaian Arus Searah (Seri dan Paralel)
// Model: baterai ideal (tanpa hambatan dalam), kabel tanpa
// hambatan, amperemeter dan voltmeter ideal.
// Titik kuning = arah arus konvensional (kecepatan ∝ arus).
// ==========================================================

import { clear, text, roundRect, PALETTE } from './draw.js';
import { fmt } from '../components/ui.js';

function layout(w, h, mode) {
  const L = Math.max(50, w * 0.1);
  const R = w - Math.max(40, w * 0.08);
  const T = h * 0.2;
  const B = h * 0.85;
  if (mode === 'seri') {
    return {
      L, R, T, B,
      paths: [{ id: 'main', pts: [[L, B], [L, T], [R, T], [R, B], [L, B]] }],
      resistors: [0.3, 0.52, 0.74].map((f, i) => ({ i, x: L + (R - L) * f, y: T, horiz: true }))
    };
  }
  const X1 = L + (R - L) * 0.28;
  const X2 = L + (R - L) * 0.78;
  const ys = [T, T + (B - T) * 0.33, T + (B - T) * 0.62];
  return {
    L, R, T, B, X1, X2, ys,
    paths: [
      { id: 'in', pts: [[L, B], [L, T], [X1, T]] },
      ...ys.map((y, i) => ({ id: `b${i}`, pts: [[X1, T], [X1, y], [X2, y], [X2, T]] })),
      { id: 'out', pts: [[X2, T], [R, T], [R, B], [L, B]] }
    ],
    resistors: ys.map((y, i) => ({ i, x: (X1 + X2) / 2, y, horiz: true }))
  };
}

function pathLength(pts) {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return s;
}

function pointAt(pts, s) {
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (s <= seg) {
      const t = seg ? s / seg : 0;
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
    }
    s -= seg;
  }
  return pts[pts.length - 1];
}

function currentOf(id, r) {
  if (id === 'main' || id === 'in' || id === 'out') return r.I;
  return r[`I${Number(id.slice(1)) + 1}`];
}

export default {
  slug: 'rangkaian-dc',
  chapterId: 2,
  title: 'Rangkaian Seri dan Paralel',
  goal: 'Membuktikan hukum Ohm serta membandingkan pembagian arus dan tegangan pada rangkaian seri dan paralel.',
  params: [
    {
      key: 'mode',
      label: 'Susunan hambatan',
      type: 'select',
      value: 'seri',
      resetTable: false,
      options: [
        { value: 'seri', label: 'Seri' },
        { value: 'paralel', label: 'Paralel' }
      ]
    },
    { key: 'V', label: 'Tegangan baterai V', type: 'range', min: 1, max: 24, step: 0.5, value: 12, unit: 'V' },
    { key: 'R1', label: 'Hambatan R₁', type: 'range', min: 1, max: 100, step: 1, value: 10, unit: 'Ω' },
    { key: 'R2', label: 'Hambatan R₂', type: 'range', min: 1, max: 100, step: 1, value: 20, unit: 'Ω' },
    { key: 'R3', label: 'Hambatan R₃', type: 'range', min: 1, max: 100, step: 1, value: 30, unit: 'Ω' }
  ],
  createState() {
    return { offset: 0 };
  },
  step(state, p, dt) {
    state.offset = (state.offset || 0) + dt;
  },
  compute(p) {
    const Rs = [p.R1, p.R2, p.R3];
    if (p.mode === 'seri') {
      const Rt = Rs.reduce((a, b) => a + b, 0);
      const I = p.V / Rt;
      return { Rt, I, I1: I, I2: I, I3: I, V1: I * p.R1, V2: I * p.R2, V3: I * p.R3, P: p.V * I };
    }
    const Rt = 1 / Rs.reduce((a, b) => a + 1 / b, 0);
    const [I1, I2, I3] = Rs.map((R) => p.V / R);
    const I = I1 + I2 + I3;
    return { Rt, I, I1, I2, I3, V1: p.V, V2: p.V, V3: p.V, P: p.V * I };
  },
  readouts: [
    { key: 'Rt', label: 'Hambatan pengganti', unit: 'Ω', fmt: (v) => fmt(v, 2) },
    { key: 'I', label: 'Arus total (amperemeter)', unit: 'A', fmt: (v) => fmt(v, 3) },
    { key: 'V1', label: 'Tegangan R₁ / arus R₁', fmt: (v, r) => `${fmt(v, 2)} V / ${fmt(r.I1, 3)} A` },
    { key: 'V2', label: 'Tegangan R₂ / arus R₂', fmt: (v, r) => `${fmt(v, 2)} V / ${fmt(r.I2, 3)} A` },
    { key: 'V3', label: 'Tegangan R₃ / arus R₃', fmt: (v, r) => `${fmt(v, 2)} V / ${fmt(r.I3, 3)} A` },
    { key: 'P', label: 'Daya total', unit: 'W', fmt: (v) => fmt(v, 2) }
  ],
  columns: [
    { key: 'mode', label: 'Susunan', src: 'p' },
    { key: 'V', label: 'V (V)', src: 'p', fmt: (v) => fmt(v, 1) },
    { key: 'Rt', label: 'R total (Ω)', src: 'r', fmt: (v) => fmt(v, 2) },
    { key: 'I', label: 'I (A)', src: 'r', fmt: (v) => fmt(v, 3) }
  ],
  chart: {
    build(p, r, rows) {
      return {
        xLabel: 'Tegangan V (V)',
        yLabel: 'Arus I (A)',
        xMin: 0,
        hint: 'Garis biru: I = V / R_total untuk susunan saat ini. Catat beberapa data dengan tegangan berbeda; kemiringan grafik sama dengan 1/R_total.',
        datasets: [
          { label: `Teori (R total = ${fmt(r.Rt, 2)} Ω)`, data: [{ x: 0, y: 0 }, { x: 24, y: 24 / r.Rt }], showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
          { label: 'Data tercatat', data: rows.map((d) => ({ x: d.V, y: d.I })), pointRadius: 5, backgroundColor: '#d97706' }
        ]
      };
    }
  },
  draw(ctx, w, h, p, r, state) {
    clear(ctx, w, h);
    const g = layout(w, h, p.mode);

    // kabel
    ctx.strokeStyle = PALETTE.wire;
    ctx.lineWidth = 3;
    g.paths.forEach((path) => {
      ctx.beginPath();
      path.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    });

    // baterai di sisi kiri
    const by = (g.T + g.B) / 2;
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(g.L - 22, by - 16, 44, 32);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(g.L - 20, by - 8);
    ctx.lineTo(g.L + 20, by - 8);
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(g.L - 11, by + 8);
    ctx.lineTo(g.L + 11, by + 8);
    ctx.stroke();
    text(ctx, '+', g.L + 26, by - 4, { size: 14, weight: 700, color: PALETTE.red });
    text(ctx, `${fmt(p.V, 1)} V`, g.L + 26, by + 18, { size: 12, color: PALETTE.text });

    // partikel arus
    if (r.I > 0) {
      g.paths.forEach((path) => {
        const I = currentOf(path.id, r);
        const len = pathLength(path.pts);
        const n = Math.max(2, Math.floor(len / 28));
        const speed = Math.max(6, Math.min(220, 45 * I));
        for (let k = 0; k < n; k++) {
          const s = ((k / n) * len + (state.offset || 0) * speed) % len;
          const [x, y] = pointAt(path.pts, s);
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fillStyle = PALETTE.amber;
          ctx.fill();
        }
      });
    }

    // resistor
    const Rs = [p.R1, p.R2, p.R3];
    const Ps = [r.V1 * r.I1, r.V2 * r.I2, r.V3 * r.I3];
    const Pmax = Math.max(...Ps, 1e-9);
    g.resistors.forEach((res) => {
      const glow = Ps[res.i] / Pmax;
      const bw = Math.min(70, w * 0.11);
      ctx.fillStyle = `rgba(251, ${Math.round(146 - 80 * glow)}, 60, ${0.25 + 0.6 * glow})`;
      roundRect(ctx, res.x - bw / 2, res.y - 11, bw, 22, 5);
      ctx.fill();
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 2;
      ctx.stroke();
      text(ctx, `R${res.i + 1} = ${Rs[res.i]} Ω`, res.x, res.y - 18, { align: 'center', size: 12, weight: 700 });
      text(ctx, `${fmt([r.V1, r.V2, r.V3][res.i], 2)} V`, res.x, res.y + 28, { align: 'center', size: 11, color: PALETTE.amber });
    });

    // amperemeter di kabel bawah
    const ax = (g.L + g.R) / 2;
    ctx.fillStyle = PALETTE.bg;
    ctx.beginPath();
    ctx.arc(ax, g.B, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.green;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    text(ctx, 'A', ax, g.B + 1, { align: 'center', baseline: 'middle', size: 14, weight: 800, color: PALETTE.green });
    text(ctx, `I = ${fmt(r.I, 3)} A`, ax, g.B + 34, { align: 'center', size: 13, weight: 700, color: PALETTE.green });

    text(ctx, `Rangkaian ${p.mode}  |  R total = ${fmt(r.Rt, 2)} Ω`, 14, 26, { size: 14, weight: 700 });
  }
};
