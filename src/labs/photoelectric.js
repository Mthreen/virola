// ==========================================================
// Lab Bab 8 - Efek Fotolistrik
// Model dan penyederhanaan:
// - Persamaan Einstein: hf = W₀ + Eₖ,maks.
// - Nilai fungsi kerja logam adalah nilai pendekatan (sumber
//   berbeda dapat memberikan angka sedikit berbeda).
// - Energi kinetik elektron yang lepas dianggap tersebar merata
//   antara 0 dan Eₖ,maks. Arus fotolistrik dinyatakan dalam
//   satuan relatif: sebanding dengan intensitas, dan pada
//   tegangan penghambat hanya elektron dengan Eₖ > e|V| yang
//   mencapai anoda.
// ==========================================================

import { C_LIGHT, H, E_CHARGE } from './constants.js';
import { clear, text, circle, PALETTE, wavelengthToColor } from './draw.js';
import { fmt } from '../components/ui.js';

const METALS = {
  sesium: { W0: 2.14, label: 'Sesium (W₀ ≈ 2,14 eV)' },
  kalium: { W0: 2.3, label: 'Kalium (W₀ ≈ 2,30 eV)' },
  natrium: { W0: 2.28, label: 'Natrium (W₀ ≈ 2,28 eV)' },
  kalsium: { W0: 2.87, label: 'Kalsium (W₀ ≈ 2,87 eV)' },
  seng: { W0: 4.33, label: 'Seng (W₀ ≈ 4,33 eV)' },
  tembaga: { W0: 4.7, label: 'Tembaga (W₀ ≈ 4,70 eV)' }
};

function geom(w, h) {
  return { lampX: w * 0.12, lampY: h * 0.14, cx: w * 0.34, ax: w * 0.84, top: h * 0.34, bot: h * 0.8 };
}

export default {
  slug: 'efek-fotolistrik',
  chapterId: 8,
  title: 'Efek Fotolistrik',
  goal: 'Menyelidiki pengaruh panjang gelombang (frekuensi), intensitas cahaya, dan jenis logam terhadap terlepasnya elektron, energi kinetik maksimum, dan potensial henti.',
  params: [
    { key: 'lambda', label: 'Panjang gelombang cahaya λ', type: 'range', min: 100, max: 800, step: 5, value: 400, unit: 'nm' },
    { key: 'intensity', label: 'Intensitas cahaya', type: 'range', min: 0, max: 100, step: 5, value: 60, unit: '%' },
    { key: 'metal', label: 'Logam katoda', type: 'select', value: 'natrium', options: Object.entries(METALS).map(([value, d]) => ({ value, label: d.label })) },
    { key: 'V', label: 'Tegangan anoda–katoda V', type: 'range', min: -5, max: 5, step: 0.05, value: 0, unit: 'V' }
  ],
  createState() {
    return { photons: [], electrons: [], spawn: 0 };
  },
  step(state, p, dt) {
    const g = state.g;
    if (!g) return;
    const W0 = METALS[p.metal].W0;
    const Ef = (H * C_LIGHT) / (p.lambda * 1e-9) / E_CHARGE;
    const Ekmax = Ef - W0;
    state.spawn += (p.intensity / 100) * 28 * dt;
    while (state.spawn >= 1) {
      state.spawn -= 1;
      const ty = g.top + Math.random() * (g.bot - g.top);
      const dx = g.cx - g.lampX;
      const dy = ty - g.lampY;
      const d = Math.hypot(dx, dy);
      state.photons.push({ x: g.lampX, y: g.lampY, vx: (dx / d) * 340, vy: (dy / d) * 340, ty });
    }
    state.photons = state.photons.filter((ph) => {
      ph.x += ph.vx * dt;
      ph.y += ph.vy * dt;
      if (ph.x >= g.cx) {
        if (Ekmax > 0) state.electrons.push({ x: g.cx + 6, y: ph.ty, Ek: Ekmax * Math.random(), dir: 1 });
        return false;
      }
      return true;
    });
    const span = g.ax - g.cx;
    state.electrons = state.electrons.filter((e) => {
      const KE = e.Ek + (p.V * (e.x - g.cx)) / span; // energi kinetik (eV) pada posisi x
      if (KE <= 0.001 && e.dir === 1) e.dir = -1;
      const speed = 40 + 170 * Math.sqrt(Math.max(0.02, KE));
      e.x += e.dir * speed * dt;
      if (e.x >= g.ax) return false; // terkumpul di anoda
      if (e.x <= g.cx) return false; // kembali ke katoda
      return true;
    });
  },
  compute(p) {
    const W0 = METALS[p.metal].W0;
    const f = C_LIGHT / (p.lambda * 1e-9);
    const Ef = (H * f) / E_CHARGE;
    const Ekmax = Math.max(0, Ef - W0);
    const emits = Ef > W0;
    const f0 = (W0 * E_CHARGE) / H;
    const Isat = emits ? p.intensity / 100 : 0;
    const frac = p.V >= 0 ? 1 : Ekmax > 0 ? Math.max(0, 1 - Math.abs(p.V) / Ekmax) : 0;
    return {
      f,
      f14: f / 1e14,
      Ef,
      W0,
      f0,
      Ekmax,
      V0: Ekmax,
      emits,
      status: emits ? (p.intensity > 0 ? 'Elektron terlepas' : 'Tidak ada cahaya') : 'Tidak ada elektron terlepas (f < f₀)',
      I: Isat * frac,
      lambda0: (H * C_LIGHT) / (W0 * E_CHARGE) * 1e9
    };
  },
  readouts: [
    { key: 'status', label: 'Pengamatan' },
    { key: 'f', label: 'Frekuensi cahaya f', unit: 'Hz' },
    { key: 'Ef', label: 'Energi foton hf', unit: 'eV', fmt: (v) => fmt(v, 3) },
    { key: 'f0', label: 'Frekuensi ambang f₀', unit: 'Hz', fmt: (v, r) => `${(v / 1e14).toFixed(2).replace('.', ',')} × 10<sup>14</sup> <span class="xsmall">(λ₀ ≈ ${fmt(r.lambda0, 0)} nm)</span>` },
    { key: 'Ekmax', label: 'Energi kinetik maksimum', unit: 'eV', fmt: (v) => fmt(v, 3) },
    { key: 'V0', label: 'Potensial henti V₀', unit: 'V', fmt: (v) => fmt(v, 3) },
    { key: 'I', label: 'Arus fotolistrik (satuan relatif)', fmt: (v) => fmt(v, 3) }
  ],
  columns: [
    { key: 'lambda', label: 'λ (nm)', src: 'p', fmt: (v) => fmt(v, 0) },
    { key: 'f14', label: 'f (× 10¹⁴ Hz)', src: 'r', fmt: (v) => fmt(v, 3) },
    { key: 'Ef', label: 'hf (eV)', src: 'r', fmt: (v) => fmt(v, 3) },
    { key: 'Ekmax', label: 'Eₖ maks (eV)', src: 'r', fmt: (v) => fmt(v, 3) },
    { key: 'metal', label: 'Logam', src: 'p' }
  ],
  chart: {
    build(p, r, rows) {
      const f0 = r.f0 / 1e14;
      const fEnd = C_LIGHT / 100e-9 / 1e14;
      return {
        xLabel: 'Frekuensi f (× 10¹⁴ Hz)',
        yLabel: 'Energi kinetik maksimum (eV)',
        xMin: 0,
        xMax: 31,
        yMin: 0,
        hint: 'Garis biru: Eₖ = h(f − f₀) untuk logam terpilih. Kemiringan garis = konstanta Planck h; perpotongan dengan sumbu f = frekuensi ambang f₀.',
        datasets: [
          { label: `Teori (${p.metal})`, data: [{ x: f0, y: 0 }, { x: fEnd, y: ((H * (fEnd - f0) * 1e14) / E_CHARGE) }], showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
          { label: 'Posisi saat ini', data: [{ x: r.f14, y: r.Ekmax }], pointRadius: 7, backgroundColor: '#16a34a' },
          { label: 'Data tercatat', data: rows.map((d) => ({ x: d.f14, y: d.Ekmax })), pointRadius: 5, backgroundColor: '#d97706' }
        ]
      };
    }
  },
  draw(ctx, w, h, p, r, state) {
    clear(ctx, w, h);
    const g = geom(w, h);
    state.g = g;
    const lightColor = wavelengthToColor(p.lambda, 0.9);

    // tabung vakum
    ctx.strokeStyle = 'rgba(148,163,184,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse((g.cx + g.ax) / 2, (g.top + g.bot) / 2, (g.ax - g.cx) / 2 + 40, (g.bot - g.top) / 2 + 30, 0, 0, Math.PI * 2);
    ctx.stroke();
    // katoda & anoda
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(g.cx - 8, g.top, 8, g.bot - g.top);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(g.ax, g.top, 8, g.bot - g.top);
    text(ctx, 'Katoda', g.cx - 4, g.bot + 18, { align: 'center', size: 11, color: PALETTE.muted });
    text(ctx, 'Anoda', g.ax + 4, g.bot + 18, { align: 'center', size: 11, color: PALETTE.muted });

    // lampu
    circle(ctx, g.lampX, g.lampY, 16, p.intensity > 0 ? lightColor : '#334155', '#e2e8f0', 2);
    text(ctx, `λ = ${p.lambda} nm${p.lambda < 380 ? ' (UV)' : p.lambda > 750 ? ' (IR)' : ''}`, g.lampX + 24, g.lampY + 5, { size: 12, weight: 700 });

    // foton & elektron
    (state.photons || []).forEach((ph) => circle(ctx, ph.x, ph.y, 3, lightColor));
    (state.electrons || []).forEach((e) => circle(ctx, e.x, e.y, 3.5, e.dir > 0 ? '#60a5fa' : '#f87171'));

    // rangkaian luar
    const wy = h - 26;
    ctx.strokeStyle = PALETTE.wire;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(g.cx - 4, g.bot);
    ctx.lineTo(g.cx - 4, wy);
    ctx.lineTo(g.ax + 4, wy);
    ctx.lineTo(g.ax + 4, g.bot);
    ctx.stroke();
    const mid = (g.cx + g.ax) / 2;
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(mid - 70, wy - 14, 140, 28);
    text(ctx, `V = ${fmt(p.V, 2)} V`, mid - 30, wy + 4, { align: 'center', size: 12, weight: 700, color: p.V < 0 ? PALETTE.red : PALETTE.green });
    circle(ctx, mid + 40, wy, 13, PALETTE.bg, PALETTE.green, 2);
    text(ctx, 'A', mid + 40, wy + 1, { align: 'center', baseline: 'middle', size: 12, weight: 800, color: PALETTE.green });

    text(ctx, r.status, w - 14, 24, { align: 'right', size: 13, weight: 700, color: r.emits ? PALETTE.green : PALETTE.red });
    text(ctx, `Eₖ maks = ${fmt(r.Ekmax, 2)} eV  |  I = ${fmt(r.I, 2)} (relatif)`, w - 14, 44, { align: 'right', size: 12, color: PALETTE.muted });
  }
};
