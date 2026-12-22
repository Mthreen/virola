// ==========================================================
// VIROLA - charts.js
// Pengaturan Chart.js bersama agar semua grafik seragam.
// ==========================================================

import Chart from 'chart.js/auto';

Chart.defaults.font.family = "'Plus Jakarta Sans', system-ui, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#475569';
Chart.defaults.borderColor = '#e2e8f0';
Chart.defaults.plugins.legend.labels.boxWidth = 12;
Chart.defaults.plugins.legend.labels.boxHeight = 12;
Chart.defaults.maintainAspectRatio = false;

export const COLORS = {
  blue: '#2563eb',
  blueSoft: 'rgba(37, 99, 235, 0.15)',
  navy: '#173468',
  sky: '#60a5fa',
  green: '#059669',
  amber: '#d97706',
  red: '#dc2626',
  slate: '#94a3b8'
};

/** Membuat grafik pada <canvas>; mengembalikan instance Chart. */
export function makeChart(canvas, config) {
  return new Chart(canvas, config);
}

export { Chart };
