// ==========================================================
// VIROLA - labs/draw.js
// Fungsi gambar kanvas yang dipakai semua simulasi.
// ==========================================================

export const PALETTE = {
  bg: '#071330',
  grid: 'rgba(148, 163, 184, 0.08)',
  text: '#e2e8f0',
  muted: '#94a3b8',
  blue: '#60a5fa',
  blueStrong: '#3b82f6',
  red: '#f87171',
  green: '#34d399',
  amber: '#fbbf24',
  violet: '#a78bfa',
  wire: '#cbd5e1'
};

export function clear(ctx, w, h, withGrid = true) {
  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(0, 0, w, h);
  if (!withGrid) return;
  ctx.strokeStyle = PALETTE.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x < w; x += 32) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
  }
  for (let y = 0; y < h; y += 32) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
  }
  ctx.stroke();
}

export function arrow(ctx, x1, y1, x2, y2, color = PALETTE.blue, width = 2, head = 8) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return;
  const hh = Math.min(head, len * 0.6);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - Math.cos(ang) * hh * 0.6, y2 - Math.sin(ang) * hh * 0.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - hh * Math.cos(ang - 0.45), y2 - hh * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - hh * Math.cos(ang + 0.45), y2 - hh * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fill();
}

export function text(ctx, str, x, y, { color = PALETTE.text, size = 13, align = 'left', weight = 500, baseline = 'alphabetic' } = {}) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px 'Plus Jakarta Sans', system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillText(str, x, y);
}

export function roundRect(ctx, x, y, w, h, r = 8) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill, stroke, lw = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

/** Mengubah panjang gelombang cahaya tampak (nm) menjadi warna RGB perkiraan. */
export function wavelengthToColor(nm, alpha = 1) {
  let r = 0, g = 0, b = 0;
  if (nm >= 380 && nm < 440) { r = -(nm - 440) / 60; b = 1; }
  else if (nm >= 440 && nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm >= 490 && nm < 510) { g = 1; b = -(nm - 510) / 20; }
  else if (nm >= 510 && nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm >= 580 && nm < 645) { r = 1; g = -(nm - 645) / 65; }
  else if (nm >= 645 && nm <= 750) { r = 1; }
  else if (nm < 380) return `rgba(196, 181, 253, ${alpha})`; // ultraviolet (ditampilkan ungu pucat)
  else return `rgba(248, 113, 113, ${alpha * 0.6})`; // inframerah (ditampilkan merah redup)
  let factor = 1;
  if (nm < 420) factor = 0.3 + (0.7 * (nm - 380)) / 40;
  else if (nm > 700) factor = 0.3 + (0.7 * (750 - nm)) / 50;
  const c = (v) => Math.round(255 * Math.pow(v * factor, 0.8));
  return `rgba(${c(r)}, ${c(g)}, ${c(b)}, ${alpha})`;
}

const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

/** Notasi ilmiah untuk teks kanvas, contoh: 4,20 × 10⁻⁵ */
export function sciCanvas(x, digits = 2) {
  if (x === 0) return '0';
  if (!Number.isFinite(x)) return '∞';
  const exp = Math.floor(Math.log10(Math.abs(x)));
  if (exp >= -2 && exp < 4) return String(Math.round(x * 1000) / 1000).replace('.', ',');
  const mant = (x / Math.pow(10, exp)).toFixed(digits).replace('.', ',');
  return `${mant} × 10${String(exp).split('').map((c) => SUP[c]).join('')}`;
}
