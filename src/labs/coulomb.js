// ==========================================================
// Lab Bab 1 - Gaya Coulomb dan Medan Listrik
// Model: dua muatan titik di udara/vakum (k = 9 × 10⁹ N m²/C²).
// Partikel uji positif bergerak searah medan listrik (visualisasi).
// ==========================================================

import { K } from './constants.js';
import { clear, arrow, text, circle, PALETTE, sciCanvas } from './draw.js';
import { fmt, sci } from '../components/ui.js';

function geometry(w, h, p) {
  const scale = (w * 0.7) / 100; // px per cm
  const d = p.r * scale;
  return {
    scale,
    x1: w / 2 - d / 2,
    x2: w / 2 + d / 2,
    y: h / 2,
    rad: Math.max(8, Math.min(18, d * 0.35))
  };
}

function fieldAt(px, py, g, p) {
  let ex = 0;
  let ey = 0;
  [
    [g.x1, p.q1],
    [g.x2, p.q2]
  ].forEach(([cx, q]) => {
    if (q === 0) return;
    const dx = (px - cx) / g.scale / 100;
    const dy = (py - g.y) / g.scale / 100;
    const r2 = dx * dx + dy * dy;
    if (r2 < 1e-8) return;
    const r = Math.sqrt(r2);
    const e = (K * q * 1e-6) / r2;
    ex += (e * dx) / r;
    ey += (e * dy) / r;
  });
  return { ex, ey, mag: Math.hypot(ex, ey) };
}

function chargeColor(q) {
  if (q > 0) return '#ef4444';
  if (q < 0) return '#3b82f6';
  return '#64748b';
}

function spawn(state, g, p, w, h) {
  const pos = [
    [g.x1, p.q1],
    [g.x2, p.q2]
  ].filter(([, q]) => q > 0);
  if (pos.length) {
    const [cx] = pos[Math.floor(Math.random() * pos.length)];
    const a = Math.random() * Math.PI * 2;
    return { x: cx + Math.cos(a) * (g.rad + 4), y: g.y + Math.sin(a) * (g.rad + 4), life: 0 };
  }
  // tidak ada muatan positif: partikel datang dari tepi menuju muatan negatif
  const side = Math.floor(Math.random() * 4);
  const x = side === 0 ? 2 : side === 1 ? w - 2 : Math.random() * w;
  const y = side === 2 ? 2 : side === 3 ? h - 2 : Math.random() * h;
  return { x, y, life: 0 };
}

export default {
  slug: 'gaya-coulomb',
  chapterId: 1,
  title: 'Gaya Coulomb dan Medan Listrik',
  goal: 'Menyelidiki pengaruh besar muatan dan jarak terhadap gaya Coulomb serta mengamati pola medan listrik di sekitar dua muatan.',
  params: [
    { key: 'q1', label: 'Muatan q₁', type: 'range', min: -10, max: 10, step: 0.5, value: 4, unit: 'μC' },
    { key: 'q2', label: 'Muatan q₂', type: 'range', min: -10, max: 10, step: 0.5, value: -6, unit: 'μC' },
    { key: 'r', label: 'Jarak r', type: 'range', min: 5, max: 100, step: 1, value: 30, unit: 'cm' },
    {
      key: 'field',
      label: 'Tampilan medan',
      type: 'select',
      value: 'vektor',
      options: [
        { value: 'vektor', label: 'Vektor medan + partikel uji' },
        { value: 'partikel', label: 'Hanya partikel uji' },
        { value: 'tidak', label: 'Tanpa medan' }
      ]
    }
  ],
  createState() {
    return { particles: [] };
  },
  step(state, p, dt) {
    const { w, h } = state.size || { w: 600, h: 420 };
    const g = geometry(w, h, p);
    if (p.q1 === 0 && p.q2 === 0) {
      state.particles = [];
      return;
    }
    while (state.particles.length < 70) state.particles.push(spawn(state, g, p, w, h));
    state.particles.forEach((pt, i) => {
      const f = fieldAt(pt.x, pt.y, g, p);
      if (f.mag > 0) {
        pt.x += (f.ex / f.mag) * 70 * dt;
        pt.y += (f.ey / f.mag) * 70 * dt;
      }
      pt.life += dt;
      const nearNeg = [
        [g.x1, p.q1],
        [g.x2, p.q2]
      ].some(([cx, q]) => q < 0 && Math.hypot(pt.x - cx, pt.y - g.y) < g.rad);
      if (nearNeg || pt.x < 0 || pt.x > w || pt.y < 0 || pt.y > h || pt.life > 8 || f.mag === 0) {
        state.particles[i] = spawn(state, g, p, w, h);
      }
    });
  },
  compute(p) {
    const q1 = p.q1 * 1e-6;
    const q2 = p.q2 * 1e-6;
    const rm = p.r / 100;
    const F = (K * Math.abs(q1 * q2)) / (rm * rm);
    const prod = q1 * q2;
    const Emid = (K * (q1 - q2)) / ((rm / 2) * (rm / 2));
    return {
      F,
      jenis: prod > 0 ? 'Tolak-menolak' : prod < 0 ? 'Tarik-menarik' : 'Tidak ada gaya',
      Emid,
      Ep: (K * q1 * q2) / rm,
      Vmid: (K * (q1 + q2)) / (rm / 2)
    };
  },
  readouts: [
    { key: 'F', label: 'Gaya Coulomb F', unit: 'N' },
    { key: 'jenis', label: 'Jenis interaksi' },
    { key: 'Emid', label: 'Kuat medan di titik tengah', unit: 'N/C', fmt: (v) => (v === 0 ? '0' : `${sci(Math.abs(v))} ${v > 0 ? '(ke kanan)' : '(ke kiri)'}`) },
    { key: 'Ep', label: 'Energi potensial Eₚ', unit: 'J' },
    { key: 'Vmid', label: 'Potensial di titik tengah', unit: 'V' }
  ],
  columns: [
    { key: 'q1', label: 'q₁ (μC)', src: 'p', fmt: (v) => fmt(v, 1) },
    { key: 'q2', label: 'q₂ (μC)', src: 'p', fmt: (v) => fmt(v, 1) },
    { key: 'r', label: 'r (cm)', src: 'p', fmt: (v) => fmt(v, 0) },
    { key: 'F', label: 'F (N)', src: 'r' }
  ],
  chart: {
    build(p, r, rows) {
      const q = Math.abs(p.q1 * p.q2) * 1e-12;
      const curve = [];
      for (let x = 5; x <= 100; x += 2.5) curve.push({ x, y: (K * q) / Math.pow(x / 100, 2) });
      return {
        xLabel: 'Jarak r (cm)',
        yLabel: 'Gaya F (N)',
        yLog: true,
        hint: 'Garis biru: perhitungan teori untuk q₁ dan q₂ saat ini. Titik: data yang Anda catat. Sumbu F memakai skala logaritmik.',
        datasets: [
          { label: 'Teori F = k|q₁q₂|/r²', data: q > 0 ? curve : [], showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
          { label: 'Data tercatat', data: rows.filter((d) => d.F > 0).map((d) => ({ x: d.r, y: d.F })), pointRadius: 5, backgroundColor: '#d97706' }
        ]
      };
    }
  },
  draw(ctx, w, h, p, r, state) {
    state.size = { w, h };
    clear(ctx, w, h);
    const g = geometry(w, h, p);

    if (p.field === 'vektor' && (p.q1 !== 0 || p.q2 !== 0)) {
      for (let x = 18; x < w; x += 36) {
        for (let y = 18; y < h; y += 36) {
          if (Math.hypot(x - g.x1, y - g.y) < g.rad + 10 || Math.hypot(x - g.x2, y - g.y) < g.rad + 10) continue;
          const f = fieldAt(x, y, g, p);
          if (f.mag === 0) continue;
          const alpha = Math.max(0.12, Math.min(1, (Math.log10(f.mag) - 4) / 3));
          const ux = f.ex / f.mag;
          const uy = f.ey / f.mag;
          arrow(ctx, x - ux * 8, y - uy * 8, x + ux * 8, y + uy * 8, `rgba(147, 197, 253, ${alpha})`, 1.5, 5);
        }
      }
    }
    if (p.field !== 'tidak') {
      (state.particles || []).forEach((pt) => circle(ctx, pt.x, pt.y, 2.2, 'rgba(251, 191, 36, 0.9)'));
    }

    // garis jarak
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = PALETTE.muted;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(g.x1, g.y + 46);
    ctx.lineTo(g.x2, g.y + 46);
    ctx.stroke();
    ctx.setLineDash([]);
    text(ctx, `r = ${fmt(p.r, 0)} cm`, (g.x1 + g.x2) / 2, g.y + 64, { align: 'center', color: PALETTE.muted, size: 12 });

    // panah gaya
    if (r.F > 0) {
      const len = Math.max(14, Math.min(110, 40 + 18 * Math.log10(r.F)));
      const repel = p.q1 * p.q2 > 0;
      const dir1 = repel ? -1 : 1;
      arrow(ctx, g.x1, g.y - g.rad - 14, g.x1 + dir1 * len, g.y - g.rad - 14, PALETTE.green, 3, 10);
      arrow(ctx, g.x2, g.y - g.rad - 14, g.x2 - dir1 * len, g.y - g.rad - 14, PALETTE.green, 3, 10);
      text(ctx, 'F', g.x1 + dir1 * len * 0.5, g.y - g.rad - 22, { align: 'center', color: PALETTE.green, size: 13, weight: 700 });
    }

    // muatan
    [
      [g.x1, p.q1, 'q₁'],
      [g.x2, p.q2, 'q₂']
    ].forEach(([x, q, name]) => {
      circle(ctx, x, g.y, g.rad, chargeColor(q), '#ffffff', 2);
      text(ctx, q > 0 ? '+' : q < 0 ? '−' : '0', x, g.y + 1, { align: 'center', baseline: 'middle', size: g.rad, weight: 800, color: '#fff' });
      text(ctx, `${name} = ${fmt(q, 1)} μC`, x, g.y + g.rad + 20, { align: 'center', size: 12, color: PALETTE.text });
    });

    text(ctx, `F = ${sciCanvas(r.F)} N  (${r.jenis})`, 14, 26, { size: 14, weight: 700 });
  }
};
