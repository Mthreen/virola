// ==========================================================
// Lab Bab 5 - Spektrum dan Gelombang Elektromagnetik
// Model: gelombang bidang di ruang hampa, c = 3 × 10⁸ m/s.
// Panjang gelombang pada animasi DISKALAKAN (logaritmik) karena
// rentang sebenarnya dari km hingga pikometer.
// ==========================================================

import { C_LIGHT, H, E_CHARGE, MU0 } from './constants.js';
import { clear, text, PALETTE, wavelengthToColor } from './draw.js';
import { sci } from '../components/ui.js';

const BANDS = [
  { name: 'Gelombang radio', maxLambda: Infinity, minLambda: 0.3, color: '#1e40af' },
  { name: 'Gelombang mikro', maxLambda: 0.3, minLambda: 1e-3, color: '#2563eb' },
  { name: 'Inframerah', maxLambda: 1e-3, minLambda: 700e-9, color: '#b91c1c' },
  { name: 'Cahaya tampak', maxLambda: 700e-9, minLambda: 400e-9, color: '#22c55e' },
  { name: 'Ultraviolet', maxLambda: 400e-9, minLambda: 10e-9, color: '#7c3aed' },
  { name: 'Sinar-X', maxLambda: 10e-9, minLambda: 1e-11, color: '#475569' },
  { name: 'Sinar gamma', maxLambda: 1e-11, minLambda: 0, color: '#0f172a' }
];

function bandOf(lambda) {
  return BANDS.find((b) => lambda < b.maxLambda && lambda >= b.minLambda) || BANDS[BANDS.length - 1];
}

function lambdaText(l) {
  if (l >= 1) return `${sci(l, 3)} m`;
  if (l >= 1e-3) return `${sci(l * 1000, 3)} mm`;
  if (l >= 1e-6) return `${sci(l * 1e6, 3)} μm`;
  if (l >= 1e-9) return `${sci(l * 1e9, 3)} nm`;
  return `${sci(l * 1e12, 3)} pm`;
}

const LOG_MIN = 4;
const LOG_MAX = 21;

export default {
  slug: 'spektrum-em',
  chapterId: 5,
  title: 'Spektrum Gelombang Elektromagnetik',
  goal: 'Menyelidiki hubungan frekuensi, panjang gelombang, dan energi foton di sepanjang spektrum elektromagnetik serta hubungan amplitudo medan listrik, medan magnet, dan intensitas.',
  params: [
    { key: 'logf', label: 'Frekuensi f (log₁₀ Hz)', type: 'range', min: LOG_MIN, max: LOG_MAX, step: 0.05, value: 14.75, fmt: (v) => `10^${String(v).replace('.', ',')}`, unit: 'Hz' },
    { key: 'Em', label: 'Amplitudo medan listrik Eₘ', type: 'range', min: 1, max: 1000, step: 1, value: 100, unit: 'V/m' }
  ],
  createState() {
    return { t: 0 };
  },
  step(state, p, dt) {
    state.t += dt;
  },
  compute(p) {
    const f = Math.pow(10, p.logf);
    const lambda = C_LIGHT / f;
    const EJ = H * f;
    return {
      f,
      lambda,
      EJ,
      EeV: EJ / E_CHARGE,
      band: bandOf(lambda).name,
      Bm: p.Em / C_LIGHT,
      I: (p.Em * p.Em) / (2 * MU0 * C_LIGHT)
    };
  },
  readouts: [
    { key: 'band', label: 'Jenis gelombang' },
    { key: 'f', label: 'Frekuensi f', unit: 'Hz' },
    { key: 'lambda', label: 'Panjang gelombang λ = c/f', fmt: (v) => lambdaText(v) },
    { key: 'EeV', label: 'Energi foton E = hf', fmt: (v, r) => `${sci(v)} eV <span class="xsmall">(${sci(r.EJ)} J)</span>` },
    { key: 'Bm', label: 'Amplitudo medan magnet Bₘ = Eₘ/c', unit: 'T' },
    { key: 'I', label: 'Intensitas rata-rata', unit: 'W/m²' }
  ],
  columns: [
    { key: 'band', label: 'Jenis', src: 'r' },
    { key: 'f', label: 'f (Hz)', src: 'r' },
    { key: 'lambda', label: 'λ (m)', src: 'r' },
    { key: 'EeV', label: 'E foton (eV)', src: 'r' }
  ],
  chart: {
    build(p, r, rows) {
      const curve = [];
      for (let lf = LOG_MIN; lf <= LOG_MAX; lf += 0.5) {
        const f = Math.pow(10, lf);
        curve.push({ x: C_LIGHT / f, y: (H * f) / E_CHARGE });
      }
      return {
        xLabel: 'Panjang gelombang λ (m)',
        yLabel: 'Energi foton (eV)',
        xLog: true,
        yLog: true,
        hint: 'Kedua sumbu logaritmik. Garis lurus menurun menunjukkan E berbanding terbalik dengan λ (E = hc/λ).',
        datasets: [
          { label: 'Teori E = hc/λ', data: curve, showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
          { label: 'Posisi saat ini', data: [{ x: r.lambda, y: r.EeV }], pointRadius: 7, backgroundColor: '#16a34a' },
          { label: 'Data tercatat', data: rows.map((d) => ({ x: d.lambda, y: d.EeV })), pointRadius: 5, backgroundColor: '#d97706' }
        ]
      };
    }
  },
  draw(ctx, w, h, p, r, state) {
    clear(ctx, w, h, false);
    // ---------- Bilah spektrum ----------
    const bx = 20;
    const bw = w - 40;
    const by = 46;
    const bh = 34;
    const xOfLog = (lf) => bx + ((lf - LOG_MIN) / (LOG_MAX - LOG_MIN)) * bw;
    BANDS.forEach((b) => {
      const fHigh = b.minLambda > 0 ? Math.log10(C_LIGHT / b.minLambda) : LOG_MAX;
      const fLow = Number.isFinite(b.maxLambda) ? Math.log10(C_LIGHT / b.maxLambda) : LOG_MIN;
      const x1 = xOfLog(Math.max(LOG_MIN, fLow));
      const x2 = xOfLog(Math.min(LOG_MAX, fHigh));
      if (b.name === 'Cahaya tampak') {
        const grad = ctx.createLinearGradient(x1, 0, x2, 0);
        grad.addColorStop(0, '#ef4444');
        grad.addColorStop(0.3, '#eab308');
        grad.addColorStop(0.55, '#22c55e');
        grad.addColorStop(0.8, '#3b82f6');
        grad.addColorStop(1, '#8b5cf6');
        ctx.fillStyle = grad;
      } else ctx.fillStyle = b.color;
      ctx.fillRect(x1, by, Math.max(1, x2 - x1), bh);
    });
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.strokeRect(bx, by, bw, bh);
    [
      ['Radio', 6.5],
      ['Mikro', 10],
      ['IR', 13],
      ['UV', 15.9],
      ['Sinar-X', 17.8],
      ['Gamma', 20]
    ].forEach(([n, lf]) => text(ctx, n, xOfLog(lf), by + bh + 16, { align: 'center', size: 11, color: PALETTE.muted }));
    const mx = xOfLog(p.logf);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(mx, by - 2);
    ctx.lineTo(mx - 7, by - 14);
    ctx.lineTo(mx + 7, by - 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(mx - 1, by, 2, bh);
    text(ctx, 'frekuensi bertambah →', w - 20, 24, { align: 'right', size: 11, color: PALETTE.muted });
    text(ctx, r.band, 20, 24, { size: 14, weight: 700 });

    // ---------- Gelombang berjalan (E dan B) ----------
    const axisY = by + bh + 40 + (h - by - bh - 40) / 2;
    const ampE = Math.min(70, (h - axisY) * 0.75);
    const t = (p.logf - LOG_MIN) / (LOG_MAX - LOG_MIN);
    const lamPx = 320 * Math.pow(12 / 320, t); // skala log: 320 px (radio) → 12 px (gamma)
    const shift = state.t * 60;
    const nm = r.lambda * 1e9;
    const eColor = nm >= 380 && nm <= 750 ? wavelengthToColor(nm) : PALETTE.blue;
    ctx.strokeStyle = 'rgba(148,163,184,0.4)';
    ctx.beginPath();
    ctx.moveTo(20, axisY);
    ctx.lineTo(w - 20, axisY);
    ctx.stroke();
    // medan magnet digambar miring (perspektif) tegak lurus E
    ctx.strokeStyle = 'rgba(248,113,113,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 20; x <= w - 20; x += 1.5) {
      const ph = (2 * Math.PI * (x - shift)) / lamPx;
      const s = Math.sin(ph) * ampE * 0.45;
      const px = x + s * 0.5;
      const py = axisY + s * 0.5;
      if (x === 20) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.strokeStyle = eColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 20; x <= w - 20; x += 1.5) {
      const y = axisY - Math.sin((2 * Math.PI * (x - shift)) / lamPx) * ampE;
      if (x === 20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    text(ctx, 'E', 26, axisY - ampE - 6, { size: 13, weight: 700, color: eColor });
    text(ctx, 'B', 44, axisY + ampE * 0.5 + 16, { size: 13, weight: 700, color: PALETTE.red });
    text(ctx, `λ = ${lambdaText(r.lambda).replace('<sup>', '^').replace('</sup>', '')}  (panjang gelombang pada gambar diskalakan)`, w - 20, h - 14, { align: 'right', size: 11, color: PALETTE.muted });
  }
};
