// ==========================================================
// Lab Bab 3 - Medan Magnet dan Gaya Lorentz
// Panel kiri : kawat lurus panjang berarus keluar bidang (⊙).
// Panel kanan: partikel bermuatan dalam medan homogen masuk bidang (⊗).
// Penyederhanaan: kawat sangat panjang, medan homogen ideal,
// gerak partikel non-relativistik, gaya berat diabaikan.
// Gerak pada animasi diperlambat; ukuran lintasan diskalakan agar muat.
// ==========================================================

import { MU0, E_CHARGE, M_P, M_E } from './constants.js';
import { clear, arrow, text, circle, PALETTE, sciCanvas } from './draw.js';
import { fmt } from '../components/ui.js';

const PARTICLES = {
  proton: { m: M_P, q: E_CHARGE, label: 'Proton' },
  elektron: { m: M_E, q: -E_CHARGE, label: 'Elektron' },
  alfa: { m: 6.64e-27, q: 2 * E_CHARGE, label: 'Partikel alfa' }
};

function cmText(m) {
  if (m >= 1) return `${fmt(m, 2)} m`;
  if (m >= 0.01) return `${fmt(m * 100, 2)} cm`;
  if (m >= 1e-3) return `${fmt(m * 1000, 2)} mm`;
  return `${fmt(m * 1e6, 1)} μm`;
}

export default {
  slug: 'medan-magnet',
  chapterId: 3,
  title: 'Medan Magnet dan Gaya Lorentz',
  goal: 'Menyelidiki hubungan arus dan jarak terhadap induksi magnetik kawat lurus, serta pengaruh medan magnet pada lintasan partikel bermuatan.',
  params: [
    { key: 'I', label: 'Arus kawat I', type: 'range', min: 1, max: 20, step: 0.5, value: 10, unit: 'A' },
    { key: 'a', label: 'Jarak titik ukur a', type: 'range', min: 1, max: 20, step: 0.5, value: 5, unit: 'cm' },
    {
      key: 'particle',
      label: 'Jenis partikel',
      type: 'select',
      value: 'proton',
      options: Object.entries(PARTICLES).map(([value, d]) => ({ value, label: d.label }))
    },
    { key: 'B', label: 'Medan homogen B (panel kanan)', type: 'range', min: 1, max: 50, step: 1, value: 10, unit: 'mT' },
    { key: 'v', label: 'Kecepatan partikel v', type: 'range', min: 1, max: 20, step: 0.5, value: 5, unit: '× 10⁵ m/s' }
  ],
  createState() {
    return { theta: Math.PI / 2 };
  },
  step(state, p, dt) {
    const q = PARTICLES[p.particle].q;
    state.theta += Math.sign(q) * ((2 * Math.PI) / 4) * dt;
  },
  compute(p) {
    const part = PARTICLES[p.particle];
    const B = p.B / 1000;
    const v = p.v * 1e5;
    const q = Math.abs(part.q);
    return {
      Bw: (MU0 * p.I) / (2 * Math.PI * (p.a / 100)),
      F: q * v * B,
      R: (part.m * v) / (q * B),
      T: (2 * Math.PI * part.m) / (q * B),
      arah: part.q > 0 ? 'Berlawanan arah jarum jam' : 'Searah jarum jam'
    };
  },
  readouts: [
    { key: 'Bw', label: 'Induksi magnetik kawat di titik a', unit: 'T' },
    { key: 'F', label: 'Gaya Lorentz pada partikel', unit: 'N' },
    { key: 'R', label: 'Jari-jari lintasan', fmt: (v) => cmText(v) },
    { key: 'T', label: 'Periode satu putaran', unit: 's' },
    { key: 'arah', label: 'Arah putaran (B masuk bidang)' }
  ],
  columns: [
    { key: 'I', label: 'I (A)', src: 'p', fmt: (v) => fmt(v, 1) },
    { key: 'a', label: 'a (cm)', src: 'p', fmt: (v) => fmt(v, 1) },
    { key: 'Bw', label: 'B kawat (T)', src: 'r' },
    { key: 'R', label: 'R lintasan (m)', src: 'r' }
  ],
  chart: {
    build(p, r, rows) {
      const curve = [];
      for (let a = 1; a <= 20; a += 0.5) curve.push({ x: a, y: (MU0 * p.I) / (2 * Math.PI * (a / 100)) });
      return {
        xLabel: 'Jarak a (cm)',
        yLabel: 'Induksi magnetik B (T)',
        hint: 'Garis biru: B = μ₀I/(2πa) untuk arus saat ini. B berbanding terbalik dengan jarak (bukan kuadrat jarak).',
        datasets: [
          { label: `Teori (I = ${fmt(p.I, 1)} A)`, data: curve, showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
          { label: 'Data tercatat', data: rows.map((d) => ({ x: d.a, y: d.Bw })), pointRadius: 5, backgroundColor: '#d97706' }
        ]
      };
    }
  },
  draw(ctx, w, h, p, r, state) {
    clear(ctx, w, h, false);
    const split = w * 0.5;
    ctx.strokeStyle = 'rgba(148,163,184,0.25)';
    ctx.beginPath();
    ctx.moveTo(split, 10);
    ctx.lineTo(split, h - 10);
    ctx.stroke();

    // ---------- Panel kiri: kawat lurus ----------
    const cx = split / 2;
    const cy = h * 0.56;
    const maxR = Math.min(split * 0.44, h * 0.4);
    const scale = maxR / 20; // px per cm
    for (let k = 1; k <= 6; k++) {
      const aCm = k * 3.2;
      const R = aCm * scale;
      const strength = Math.min(1, p.I / 20) * (1.2 / k + 0.15);
      ctx.strokeStyle = `rgba(96, 165, 250, ${Math.min(0.9, 0.15 + strength)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      [Math.PI / 2, (3 * Math.PI) / 2].forEach((th) => {
        const x = cx + R * Math.cos(th);
        const y = cy - R * Math.sin(th);
        const tx = -Math.sin(th);
        const ty = -Math.cos(th);
        arrow(ctx, x - tx * 5, y - ty * 5, x + tx * 6, y + ty * 6, 'rgba(147,197,253,0.9)', 1.5, 6);
      });
    }
    circle(ctx, cx, cy, 11, '#f59e0b', '#fff', 2);
    circle(ctx, cx, cy, 3, '#fff');
    text(ctx, `I = ${fmt(p.I, 1)} A (keluar bidang ⊙)`, cx, cy + maxR + 24, { align: 'center', size: 12 });

    // titik ukur
    const px = cx + p.a * scale;
    circle(ctx, px, cy, 5, PALETTE.green);
    const blen = Math.max(14, Math.min(60, 20 + 10 * Math.log10(r.Bw / 1e-6)));
    arrow(ctx, px, cy, px, cy - blen, PALETTE.green, 2.5, 8);
    text(ctx, `B = ${sciCanvas(r.Bw)} T`, Math.min(px + 8, split - 120), cy + 18, { size: 12, color: PALETTE.green, weight: 700 });
    text(ctx, 'Kawat lurus (tampak atas)', 14, 24, { size: 13, weight: 700 });

    // ---------- Panel kanan: partikel dalam medan homogen ----------
    for (let x = split + 20; x < w; x += 34) {
      for (let y = 44; y < h; y += 34) {
        text(ctx, '×', x, y, { align: 'center', baseline: 'middle', size: 13, color: 'rgba(148,163,184,0.45)' });
      }
    }
    const ox = split + (w - split) / 2;
    const oy = h * 0.56;
    const Rd = Math.min((w - split) * 0.36, h * 0.36);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(ox, oy, Rd, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    const th = state.theta;
    const x = ox + Rd * Math.cos(th);
    const y = oy - Rd * Math.sin(th);
    const part = PARTICLES[p.particle];
    const s = Math.sign(part.q);
    // kecepatan: tangen; positif berputar berlawanan jarum jam
    const vx = -Math.sin(th) * s;
    const vy = -Math.cos(th) * s;
    arrow(ctx, x, y, x + vx * 42, y + vy * 42, PALETTE.blue, 2.5, 8);
    arrow(ctx, x, y, x + (ox - x) * 0.38, y + (oy - y) * 0.38, PALETTE.green, 2.5, 8);
    circle(ctx, x, y, 9, part.q > 0 ? '#ef4444' : '#3b82f6', '#fff', 2);
    text(ctx, part.q > 0 ? '+' : '−', x, y + 1, { align: 'center', baseline: 'middle', size: 12, weight: 800 });
    text(ctx, 'Partikel dalam B homogen (⊗ masuk bidang)', split + 14, 24, { size: 13, weight: 700 });
    text(ctx, `R = ${cmText(r.R)}  |  v (biru), F Lorentz (hijau)`, split + 14, h - 16, { size: 12, color: PALETTE.muted });
  }
};
