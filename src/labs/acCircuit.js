// ==========================================================
// Lab Bab 4 - Rangkaian RLC Seri (Arus Bolak-Balik)
// Model: komponen ideal (induktor tanpa hambatan kawat,
// kapasitor tanpa kebocoran), sumber sinusoidal ideal.
// Animasi fasor dan gelombang diperlambat agar dapat diamati;
// perbandingan fasenya tetap sesuai perhitungan.
// ==========================================================

import { clear, arrow, text, PALETTE } from './draw.js';
import { fmt } from '../components/ui.js';

function calc(p, f) {
  const w = 2 * Math.PI * f;
  const L = p.L / 1000;
  const C = p.C * 1e-6;
  const XL = w * L;
  const XC = 1 / (w * C);
  const Z = Math.sqrt(p.R * p.R + (XL - XC) ** 2);
  return { XL, XC, Z, Im: p.Vm / Z, phi: Math.atan2(XL - XC, p.R) };
}

export default {
  slug: 'rangkaian-rlc',
  chapterId: 4,
  title: 'Rangkaian RLC Seri dan Resonansi',
  goal: 'Menyelidiki pengaruh frekuensi, hambatan, induktansi, dan kapasitas terhadap impedansi, arus, beda fase, serta menemukan frekuensi resonansi.',
  params: [
    { key: 'Vm', label: 'Tegangan maksimum Vₘ', type: 'range', min: 10, max: 311, step: 1, value: 100, unit: 'V' },
    { key: 'f', label: 'Frekuensi sumber f', type: 'range', min: 10, max: 500, step: 1, value: 50, unit: 'Hz' },
    { key: 'R', label: 'Hambatan R', type: 'range', min: 10, max: 500, step: 5, value: 100, unit: 'Ω' },
    { key: 'L', label: 'Induktansi L', type: 'range', min: 10, max: 1000, step: 10, value: 300, unit: 'mH' },
    { key: 'C', label: 'Kapasitas C', type: 'range', min: 1, max: 100, step: 1, value: 20, unit: 'μF' }
  ],
  createState() {
    return { t: 0 };
  },
  step(state, p, dt) {
    state.t += dt;
  },
  compute(p) {
    const c = calc(p, p.f);
    const f0 = 1 / (2 * Math.PI * Math.sqrt((p.L / 1000) * p.C * 1e-6));
    const Ief = c.Im / Math.SQRT2;
    const diff = c.XL - c.XC;
    return {
      ...c,
      phiDeg: (c.phi * 180) / Math.PI,
      f0,
      Ief,
      Vef: p.Vm / Math.SQRT2,
      cosphi: p.R / c.Z,
      P: Ief * Ief * p.R,
      sifat: Math.abs(diff) < 0.02 * c.Z ? 'Resistif (resonansi)' : diff > 0 ? 'Induktif' : 'Kapasitif'
    };
  },
  readouts: [
    { key: 'XL', label: 'Reaktansi induktif X_L', unit: 'Ω', fmt: (v) => fmt(v, 1) },
    { key: 'XC', label: 'Reaktansi kapasitif X_C', unit: 'Ω', fmt: (v) => fmt(v, 1) },
    { key: 'Z', label: 'Impedansi Z', unit: 'Ω', fmt: (v) => fmt(v, 1) },
    { key: 'Im', label: 'Arus maksimum Iₘ', unit: 'A', fmt: (v) => fmt(v, 3) },
    { key: 'phiDeg', label: 'Sudut fase φ (V terhadap I)', unit: '°', fmt: (v) => fmt(v, 1) },
    { key: 'sifat', label: 'Sifat rangkaian' },
    { key: 'f0', label: 'Frekuensi resonansi f₀', unit: 'Hz', fmt: (v) => fmt(v, 1) },
    { key: 'P', label: 'Daya rata-rata P', unit: 'W', fmt: (v, r) => `${fmt(v, 2)} (cos φ = ${fmt(r.cosphi, 3)})` }
  ],
  columns: [
    { key: 'f', label: 'f (Hz)', src: 'p', fmt: (v) => fmt(v, 0) },
    { key: 'XL', label: 'X_L (Ω)', src: 'r', fmt: (v) => fmt(v, 1) },
    { key: 'XC', label: 'X_C (Ω)', src: 'r', fmt: (v) => fmt(v, 1) },
    { key: 'Z', label: 'Z (Ω)', src: 'r', fmt: (v) => fmt(v, 1) },
    { key: 'Im', label: 'Iₘ (A)', src: 'r', fmt: (v) => fmt(v, 3) }
  ],
  chart: {
    build(p, r, rows) {
      const curve = [];
      for (let f = 10; f <= 500; f += 5) curve.push({ x: f, y: calc(p, f).Im });
      return {
        xLabel: 'Frekuensi f (Hz)',
        yLabel: 'Arus maksimum Iₘ (A)',
        xMin: 0,
        xMax: 500,
        hint: `Kurva resonansi: arus mencapai puncak pada f₀ ≈ ${fmt(r.f0, 1)} Hz, saat X_L = X_C dan Z = R.`,
        datasets: [
          { label: 'Teori Iₘ = Vₘ/Z', data: curve, showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
          { label: 'Frekuensi saat ini', data: [{ x: p.f, y: r.Im }], pointRadius: 7, backgroundColor: '#16a34a' },
          { label: 'Data tercatat', data: rows.map((d) => ({ x: d.f, y: d.Im })), pointRadius: 5, backgroundColor: '#d97706' }
        ]
      };
    }
  },
  draw(ctx, w, h, p, r, state) {
    clear(ctx, w, h);
    const omegaVis = 2 * Math.PI * 0.35; // putaran tampilan (diperlambat)
    const th = omegaVis * state.t;

    // ---------- Diagram fasor ----------
    const pcx = Math.min(w * 0.2, 150);
    const pcy = h * 0.52;
    const R0 = Math.min(pcx - 20, h * 0.36);
    ctx.strokeStyle = 'rgba(148,163,184,0.35)';
    ctx.beginPath();
    ctx.arc(pcx, pcy, R0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pcx - R0 - 6, pcy);
    ctx.lineTo(pcx + R0 + 6, pcy);
    ctx.moveTo(pcx, pcy - R0 - 6);
    ctx.lineTo(pcx, pcy + R0 + 6);
    ctx.stroke();
    // V mendahului I sebesar φ
    const iAmpVis = R0 * Math.min(1, 0.35 + 0.65 * Math.min(1, r.Im / Math.max(0.001, p.Vm / p.R)));
    arrow(ctx, pcx, pcy, pcx + R0 * Math.cos(th), pcy - R0 * Math.sin(th), PALETTE.blue, 3, 10);
    arrow(ctx, pcx, pcy, pcx + iAmpVis * Math.cos(th - r.phi), pcy - iAmpVis * Math.sin(th - r.phi), PALETTE.red, 3, 10);
    text(ctx, 'Diagram fasor', pcx, 26, { align: 'center', size: 13, weight: 700 });
    text(ctx, `φ = ${fmt(r.phiDeg, 1)}°`, pcx, h - 16, { align: 'center', size: 12, color: PALETTE.muted });

    // ---------- Grafik v(t) dan i(t) ----------
    const gx = pcx * 2 + 10;
    const gw = w - gx - 16;
    const gy = h * 0.52;
    const amp = h * 0.32;
    ctx.strokeStyle = 'rgba(148,163,184,0.4)';
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();
    const periods = 2;
    const plot = (color, ampScale, phase, dash) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.setLineDash(dash || []);
      ctx.beginPath();
      for (let i = 0; i <= gw; i += 2) {
        const ang = th - (i / gw) * periods * 2 * Math.PI;
        const y = gy - amp * ampScale * Math.sin(ang - phase);
        if (i === 0) ctx.moveTo(gx + i, y);
        else ctx.lineTo(gx + i, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    plot(PALETTE.blue, 1, 0);
    plot(PALETTE.red, iAmpVis / R0, r.phi, [7, 4]);
    text(ctx, 'v(t)', gx + 6, gy - amp - 6, { size: 12, weight: 700, color: PALETTE.blue });
    text(ctx, 'i(t) (skala relatif)', gx + 50, gy - amp - 6, { size: 12, weight: 700, color: PALETTE.red });
    text(ctx, `${r.sifat}  |  Z = ${fmt(r.Z, 1)} Ω`, gx, 26, { size: 13, weight: 700 });
    text(ctx, 'Animasi diperlambat', gx + gw, h - 16, { align: 'right', size: 11, color: PALETTE.muted });
  }
};
