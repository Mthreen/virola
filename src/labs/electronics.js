// ==========================================================
// Lab Bab 6 - Elektronika Dasar: LED, Transistor, Gerbang Logika
// Penyederhanaan:
// - LED: model ambang (piecewise linear). Di bawah tegangan maju
//   V_F arus dianggap nol; di atasnya I = (Vs − V_F)/R. Arus bocor
//   bias mundur diabaikan. Nilai V_F adalah perkiraan tipikal.
// - Transistor NPN: V_BE ≈ 0,7 V, V_CE(sat) ≈ 0,2 V, β konstan.
// - Gerbang logika: ideal (0 = rendah, 1 = tinggi).
// ==========================================================

import { clear, arrow, text, circle, roundRect, PALETTE } from './draw.js';
import { fmt } from '../components/ui.js';

const LED = {
  merah: { Vf: 1.8, color: '#ef4444', label: 'Merah (V_F ≈ 1,8 V)' },
  hijau: { Vf: 2.1, color: '#22c55e', label: 'Hijau (V_F ≈ 2,1 V)' },
  biru: { Vf: 3.0, color: '#3b82f6', label: 'Biru (V_F ≈ 3,0 V)' }
};

const GATES = {
  AND: (a, b) => a & b,
  OR: (a, b) => a | b,
  NOT: (a) => (a ? 0 : 1),
  NAND: (a, b) => (a & b ? 0 : 1),
  NOR: (a, b) => (a | b ? 0 : 1),
  XOR: (a, b) => a ^ b
};
const EXPR = { AND: 'Y = A · B', OR: 'Y = A + B', NOT: 'Y = Ā', NAND: 'Y = ‾(A · B)', NOR: 'Y = ‾(A + B)', XOR: 'Y = A ⊕ B' };

const isLed = (p) => p.mode === 'led';
const isTr = (p) => p.mode === 'transistor';
const isLogic = (p) => p.mode === 'logika';

function ledCurrent(Vs, R, Vf, bias) {
  if (bias === 'mundur') return 0;
  return Math.max(0, (Vs - Vf) / R);
}

function transistor(p) {
  const RB = p.RB * 1000;
  const IB = Math.max(0, (p.VBB - 0.7) / RB);
  const ICsat = (p.VCC - 0.2) / p.RC;
  const ICact = p.beta * IB;
  let region = 'Cut-off (saklar terbuka)';
  let IC = 0;
  if (IB > 0) {
    if (ICact >= ICsat) {
      IC = ICsat;
      region = 'Saturasi (saklar tertutup)';
    } else {
      IC = ICact;
      region = 'Aktif (penguat)';
    }
  }
  return { IB, IC, IE: IB + IC, VCE: p.VCC - IC * p.RC, ICsat, region };
}

export default {
  slug: 'elektronika-dasar',
  chapterId: 6,
  title: 'Dioda, LED, Transistor, dan Gerbang Logika',
  goal: 'Mengamati karakteristik LED pada bias maju dan mundur, kerja transistor sebagai saklar dan penguat, serta tabel kebenaran gerbang logika.',
  params: [
    {
      key: 'mode',
      label: 'Percobaan',
      type: 'select',
      value: 'led',
      resetTable: true,
      options: [
        { value: 'led', label: 'Dioda / LED' },
        { value: 'transistor', label: 'Transistor sebagai saklar' },
        { value: 'logika', label: 'Gerbang logika' }
      ]
    },
    { key: 'Vs', label: 'Tegangan sumber Vₛ', type: 'range', min: 0, max: 6, step: 0.1, value: 3, unit: 'V', show: isLed },
    { key: 'R', label: 'Resistor pembatas R', type: 'range', min: 50, max: 1000, step: 10, value: 220, unit: 'Ω', show: isLed },
    { key: 'color', label: 'Warna LED', type: 'select', value: 'merah', show: isLed, options: Object.entries(LED).map(([value, d]) => ({ value, label: d.label })) },
    { key: 'bias', label: 'Arah pemasangan', type: 'select', value: 'maju', show: isLed, options: [{ value: 'maju', label: 'Bias maju' }, { value: 'mundur', label: 'Bias mundur' }] },
    { key: 'VBB', label: 'Tegangan basis V_BB', type: 'range', min: 0, max: 5, step: 0.05, value: 1.5, unit: 'V', show: isTr },
    { key: 'RB', label: 'Hambatan basis R_B', type: 'range', min: 1, max: 100, step: 1, value: 47, unit: 'kΩ', show: isTr },
    { key: 'beta', label: 'Penguatan arus β', type: 'range', min: 20, max: 300, step: 10, value: 100, show: isTr },
    { key: 'VCC', label: 'Tegangan catu V_CC', type: 'range', min: 5, max: 12, step: 0.5, value: 9, unit: 'V', show: isTr },
    { key: 'RC', label: 'Hambatan beban R_C', type: 'range', min: 100, max: 2000, step: 10, value: 470, unit: 'Ω', show: isTr },
    { key: 'gate', label: 'Jenis gerbang', type: 'select', value: 'AND', show: isLogic, options: Object.keys(GATES).map((g) => ({ value: g, label: g })) },
    { key: 'A', label: 'Masukan A', type: 'select', value: 0, show: isLogic, options: [{ value: 0, label: '0 (rendah)' }, { value: 1, label: '1 (tinggi)' }] },
    { key: 'B', label: 'Masukan B', type: 'select', value: 0, show: (p) => isLogic(p) && p.gate !== 'NOT', options: [{ value: 0, label: '0 (rendah)' }, { value: 1, label: '1 (tinggi)' }] }
  ],
  createState() {
    return { t: 0 };
  },
  step(state, p, dt) {
    state.t += dt;
  },
  compute(p) {
    const led = LED[p.color];
    const I = ledCurrent(p.Vs, p.R, led.Vf, p.bias);
    const ledStatus = p.bias === 'mundur' ? 'Mati (bias mundur)' : I <= 0 ? 'Mati (di bawah V_F)' : I > 0.03 ? 'Menyala, arus berlebih (> 30 mA)' : 'Menyala';
    const tr = transistor(p);
    const Y = p.gate === 'NOT' ? GATES.NOT(p.A) : GATES[p.gate](p.A, p.B);
    return {
      I,
      ImA: I * 1000,
      VR: I * p.R,
      VLED: I > 0 ? led.Vf : p.Vs,
      ledStatus,
      ...tr,
      IBuA: tr.IB * 1e6,
      ICmA: tr.IC * 1000,
      Y,
      expr: EXPR[p.gate]
    };
  },
  readouts: [
    { key: 'ImA', label: 'Arus LED', unit: 'mA', fmt: (v) => fmt(v, 2), show: isLed },
    { key: 'VR', label: 'Tegangan resistor', unit: 'V', fmt: (v) => fmt(v, 2), show: isLed },
    { key: 'VLED', label: 'Tegangan pada LED', unit: 'V', fmt: (v) => fmt(v, 2), show: isLed },
    { key: 'ledStatus', label: 'Status LED', show: isLed },
    { key: 'IBuA', label: 'Arus basis I_B', unit: 'μA', fmt: (v) => fmt(v, 1), show: isTr },
    { key: 'ICmA', label: 'Arus kolektor I_C', unit: 'mA', fmt: (v) => fmt(v, 2), show: isTr },
    { key: 'VCE', label: 'Tegangan V_CE', unit: 'V', fmt: (v) => fmt(v, 2), show: isTr },
    { key: 'region', label: 'Daerah kerja', show: isTr },
    { key: 'expr', label: 'Persamaan Boole', show: isLogic },
    { key: 'Y', label: 'Keluaran Y', show: isLogic, fmt: (v) => `${v} (${v ? 'LED menyala' : 'LED mati'})` }
  ],
  columns(p) {
    if (isLed(p))
      return [
        { key: 'Vs', label: 'Vₛ (V)', src: 'p', fmt: (v) => fmt(v, 1) },
        { key: 'R', label: 'R (Ω)', src: 'p', fmt: (v) => fmt(v, 0) },
        { key: 'bias', label: 'Bias', src: 'p' },
        { key: 'ImA', label: 'I (mA)', src: 'r', fmt: (v) => fmt(v, 2) }
      ];
    if (isTr(p))
      return [
        { key: 'VBB', label: 'V_BB (V)', src: 'p', fmt: (v) => fmt(v, 2) },
        { key: 'IBuA', label: 'I_B (μA)', src: 'r', fmt: (v) => fmt(v, 1) },
        { key: 'ICmA', label: 'I_C (mA)', src: 'r', fmt: (v) => fmt(v, 2) },
        { key: 'region', label: 'Daerah', src: 'r' }
      ];
    return [
      { key: 'gate', label: 'Gerbang', src: 'p' },
      { key: 'A', label: 'A', src: 'p', fmt: (v) => String(v) },
      { key: 'B', label: 'B', src: 'p', fmt: (v) => String(v) },
      { key: 'Y', label: 'Y', src: 'r', fmt: (v) => String(v) }
    ];
  },
  chart: {
    emptyHint: 'Mode gerbang logika tidak memakai grafik. Lengkapi tabel kebenaran dengan mencatat keempat kombinasi masukan.',
    build(p, r, rows) {
      if (isLed(p)) {
        const Vf = LED[p.color].Vf;
        const curve = [];
        for (let v = 0; v <= 6; v += 0.1) curve.push({ x: v, y: ledCurrent(v, p.R, Vf, p.bias) * 1000 });
        return {
          xLabel: 'Tegangan sumber Vₛ (V)',
          yLabel: 'Arus LED (mA)',
          xMin: 0,
          xMax: 6,
          hint: `Arus mulai mengalir setelah Vₛ melewati tegangan maju LED (≈ ${fmt(Vf, 1)} V). Pada bias mundur arus praktis nol.`,
          datasets: [
            { label: 'Teori (model ambang)', data: curve, showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
            { label: 'Data tercatat', data: rows.map((d) => ({ x: d.Vs, y: d.ImA })), pointRadius: 5, backgroundColor: '#d97706' }
          ]
        };
      }
      if (isTr(p)) {
        const curve = [];
        for (let v = 0; v <= 5; v += 0.05) curve.push({ x: v, y: transistor({ ...p, VBB: v }).IC * 1000 });
        return {
          xLabel: 'Tegangan basis V_BB (V)',
          yLabel: 'Arus kolektor I_C (mA)',
          xMin: 0,
          xMax: 5,
          hint: 'Tiga daerah terlihat: cut-off (I_C = 0), aktif (naik linear, I_C = βI_B), dan saturasi (mendatar).',
          datasets: [
            { label: 'Teori', data: curve, showLine: true, pointRadius: 0, borderColor: '#2563eb', borderWidth: 2 },
            { label: 'Data tercatat', data: rows.map((d) => ({ x: d.VBB, y: d.ICmA })), pointRadius: 5, backgroundColor: '#d97706' }
          ]
        };
      }
      return null;
    }
  },
  draw(ctx, w, h, p, r, state) {
    clear(ctx, w, h);
    if (isLed(p)) drawLed(ctx, w, h, p, r, state);
    else if (isTr(p)) drawTransistor(ctx, w, h, p, r);
    else drawLogic(ctx, w, h, p, r);
  }
};

function wire(ctx, pts, color = PALETTE.wire, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
}

function resistorBox(ctx, x, y, label, vertical = false) {
  ctx.fillStyle = '#1e293b';
  if (vertical) roundRect(ctx, x - 10, y - 28, 20, 56, 4);
  else roundRect(ctx, x - 28, y - 10, 56, 20, 4);
  ctx.fill();
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, label, vertical ? x + 18 : x, vertical ? y + 4 : y - 16, { align: vertical ? 'left' : 'center', size: 12 });
}

function battery(ctx, x, y, label) {
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(x - 22, y - 14, 44, 28);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 18, y - 7);
  ctx.lineTo(x + 18, y - 7);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 7);
  ctx.lineTo(x + 10, y + 7);
  ctx.stroke();
  text(ctx, label, x - 28, y + 4, { align: 'right', size: 12 });
}

function drawLed(ctx, w, h, p, r, state) {
  const L = w * 0.18;
  const R = w * 0.78;
  const T = h * 0.28;
  const B = h * 0.78;
  wire(ctx, [[L, B], [L, T], [R, T], [R, B], [L, B]]);
  battery(ctx, L, (T + B) / 2, `${fmt(p.Vs, 1)} V`);
  resistorBox(ctx, (L + R) / 2, T, `R = ${p.R} Ω`);
  // LED di sisi kanan
  const ly = (T + B) / 2;
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(R - 24, ly - 26, 48, 52);
  const up = p.bias === 'maju'; // arus konvensional turun di sisi kanan: anoda di atas
  const dir = up ? 1 : -1;
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(R - 16, ly - 14 * dir);
  ctx.lineTo(R + 16, ly - 14 * dir);
  ctx.lineTo(R, ly + 12 * dir);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(R - 16, ly + 13 * dir);
  ctx.lineTo(R + 16, ly + 13 * dir);
  ctx.stroke();
  const led = LED[p.color];
  const bright = Math.min(1, r.I / 0.02);
  if (bright > 0) {
    const grad = ctx.createRadialGradient(R + 40, ly, 2, R + 40, ly, 60);
    grad.addColorStop(0, led.color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.25 + 0.75 * bright;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(R + 40, ly, 60, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  circle(ctx, R + 40, ly, 16, bright > 0 ? led.color : '#334155', '#94a3b8', 2);
  if (bright > 0) {
    arrow(ctx, R + 22, ly - 22, R + 34, ly - 34, led.color, 2, 6);
    arrow(ctx, R + 30, ly - 14, R + 44, ly - 26, led.color, 2, 6);
  }
  // partikel arus
  if (r.I > 0) {
    const pts = [[L, B], [L, T], [R, T], [R, B], [L, B]];
    const total = 2 * (R - L) + 2 * (B - T);
    const n = 18;
    const speed = 30 + 3000 * r.I;
    for (let k = 0; k < n; k++) {
      let s = ((k / n) * total + state.t * speed) % total;
      for (let i = 1; i < pts.length; i++) {
        const seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        if (s <= seg) {
          const t = s / seg;
          circle(ctx, pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t, 3, PALETTE.amber);
          break;
        }
        s -= seg;
      }
    }
  }
  text(ctx, `LED ${p.color}, bias ${p.bias}: ${r.ledStatus}`, 14, 26, { size: 14, weight: 700 });
  text(ctx, `I = ${fmt(r.ImA, 2)} mA`, R + 40, ly + 40, { align: 'center', size: 12, color: PALETTE.amber, weight: 700 });
}

function drawTransistor(ctx, w, h, p, r) {
  const cx = w * 0.55;
  const cy = h * 0.55;
  const top = h * 0.14;
  const bottom = h * 0.9;
  // jalur kolektor: VCC (atas) - RC - beban LED - kolektor
  wire(ctx, [[cx + 22, cy - 22], [cx + 22, top + 40]]);
  wire(ctx, [[cx + 22, cy + 22], [cx + 22, bottom]]);
  wire(ctx, [[cx - 140, bottom], [w * 0.92, bottom]]);
  wire(ctx, [[cx + 22, top + 40], [cx + 22, top], [w * 0.92, top], [w * 0.92, bottom]]);
  battery(ctx, w * 0.92, (top + bottom) / 2, `V_CC ${fmt(p.VCC, 1)} V`);
  resistorBox(ctx, cx + 22, top + 70, `R_C ${p.RC} Ω`, true);
  // beban: lampu yang nyalanya sebanding I_C / I_C(sat)
  const glow = r.ICsat > 0 ? r.IC / r.ICsat : 0;
  const ly = cy - 52;
  circle(ctx, cx + 22, ly, 13, glow > 0.02 ? `rgba(251, 191, 36, ${0.25 + 0.75 * glow})` : '#334155', '#fde68a', 2);
  // basis
  wire(ctx, [[cx - 140, bottom], [cx - 140, cy], [cx - 22, cy]]);
  battery(ctx, cx - 140, (cy + bottom) / 2, `V_BB ${fmt(p.VBB, 2)} V`);
  resistorBox(ctx, cx - 80, cy, `R_B ${p.RB} kΩ`);
  // simbol NPN
  circle(ctx, cx, cy, 30, null, '#94a3b8', 2);
  wire(ctx, [[cx - 22, cy], [cx - 8, cy]], '#e2e8f0', 3);
  wire(ctx, [[cx - 8, cy - 16], [cx - 8, cy + 16]], '#e2e8f0', 4);
  wire(ctx, [[cx - 8, cy - 7], [cx + 22, cy - 22]], '#e2e8f0', 3);
  arrow(ctx, cx - 8, cy + 7, cx + 22, cy + 22, '#e2e8f0', 3, 9);
  text(ctx, 'C', cx + 30, cy - 24, { size: 12, color: PALETTE.muted });
  text(ctx, 'B', cx - 30, cy - 8, { size: 12, color: PALETTE.muted });
  text(ctx, 'E', cx + 30, cy + 32, { size: 12, color: PALETTE.muted });
  text(ctx, `${r.region}`, 14, 26, { size: 14, weight: 700 });
  text(ctx, `I_B = ${fmt(r.IBuA, 1)} μA   I_C = ${fmt(r.ICmA, 2)} mA`, 14, 46, { size: 12, color: PALETTE.amber });
}

function drawLogic(ctx, w, h, p, r) {
  const gx = w * 0.34;
  const gy = h * 0.5;
  const gw = 90;
  const gh = 70;
  const inputs = p.gate === 'NOT' ? [['A', p.A, gy]] : [['A', p.A, gy - 18], ['B', p.B, gy + 18]];
  inputs.forEach(([name, v, y]) => {
    wire(ctx, [[gx - 120, y], [gx, y]], v ? PALETTE.amber : '#475569', 3);
    circle(ctx, gx - 130, y, 12, v ? PALETTE.amber : '#334155', '#94a3b8', 2);
    text(ctx, `${name} = ${v}`, gx - 150, y + 4, { align: 'right', size: 13, weight: 700 });
  });
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (p.gate === 'NOT') {
    ctx.moveTo(gx, gy - gh / 2);
    ctx.lineTo(gx + gw - 12, gy);
    ctx.lineTo(gx, gy + gh / 2);
    ctx.closePath();
  } else if (p.gate === 'AND' || p.gate === 'NAND') {
    ctx.moveTo(gx, gy - gh / 2);
    ctx.lineTo(gx + gw / 2, gy - gh / 2);
    ctx.arc(gx + gw / 2, gy, gh / 2, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(gx, gy + gh / 2);
    ctx.closePath();
  } else {
    ctx.moveTo(gx - 6, gy - gh / 2);
    ctx.quadraticCurveTo(gx + gw * 0.6, gy - gh / 2, gx + gw, gy);
    ctx.quadraticCurveTo(gx + gw * 0.6, gy + gh / 2, gx - 6, gy + gh / 2);
    ctx.quadraticCurveTo(gx + 16, gy, gx - 6, gy - gh / 2);
    if (p.gate === 'XOR') {
      ctx.moveTo(gx - 16, gy - gh / 2);
      ctx.quadraticCurveTo(gx + 6, gy, gx - 16, gy + gh / 2);
    }
  }
  ctx.fill();
  ctx.stroke();
  const inverted = ['NOT', 'NAND', 'NOR'].includes(p.gate);
  let outX = gx + gw;
  if (inverted) {
    circle(ctx, outX + 6, gy, 6, '#1e293b', '#e2e8f0', 2.5);
    outX += 12;
  }
  text(ctx, p.gate, gx + 30, gy + 5, { align: 'center', size: 14, weight: 800 });
  wire(ctx, [[outX, gy], [outX + 80, gy]], r.Y ? PALETTE.amber : '#475569', 3);
  circle(ctx, outX + 96, gy, 16, r.Y ? '#22c55e' : '#334155', '#94a3b8', 2);
  text(ctx, `Y = ${r.Y}`, outX + 96, gy + 36, { align: 'center', size: 13, weight: 700 });

  // tabel kebenaran
  const tx = Math.min(w - 170, outX + 150);
  const rowsT = p.gate === 'NOT' ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
  text(ctx, 'Tabel kebenaran', tx, 40, { size: 13, weight: 700 });
  rowsT.forEach((row, i) => {
    const y = 66 + i * 24;
    const out = p.gate === 'NOT' ? GATES.NOT(row[0]) : GATES[p.gate](row[0], row[1]);
    const active = p.gate === 'NOT' ? row[0] === p.A : row[0] === p.A && row[1] === p.B;
    if (active) {
      ctx.fillStyle = 'rgba(59,130,246,0.35)';
      ctx.fillRect(tx - 6, y - 16, 140, 22);
    }
    text(ctx, `${row.join('   ')}   →   ${out}`, tx, y, { size: 13, color: active ? '#fff' : PALETTE.muted, weight: active ? 700 : 500 });
  });
  text(ctx, EXPR[p.gate], 14, 26, { size: 14, weight: 700 });
}
