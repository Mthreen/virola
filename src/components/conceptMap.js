// ==========================================================
// VIROLA - conceptMap.js
// Peta konsep sederhana: konsep inti -> cabang -> sub-konsep.
// ==========================================================

import { esc } from './ui.js';

export function conceptMapHtml(map) {
  return `<div class="cmap" role="img" aria-label="Peta konsep ${esc(map.center)}">
    <div class="cmap-center">${esc(map.center)}</div>
    <div class="cmap-branches">
      ${map.branches
        .map((b) => `<div class="cmap-branch"><strong>${esc(b.label)}</strong>${b.children.map((c) => `<span>${esc(c)}</span>`).join('')}</div>`)
        .join('')}
    </div>
  </div>`;
}
