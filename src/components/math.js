// ==========================================================
// VIROLA - math.js
// Merender rumus LaTeX menggunakan KaTeX.
// Tulis rumus inline dengan \( ... \) dan rumus blok dengan \[ ... \].
// ==========================================================

import katex from 'katex';
import renderMathInElement from 'katex/contrib/auto-render';
import 'katex/dist/katex.min.css';

/** Merender semua rumus di dalam elemen root. */
export function renderMath(root) {
  if (!root) return;
  renderMathInElement(root, {
    delimiters: [
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false }
    ],
    throwOnError: false
  });
}

/** Merender satu rumus menjadi string HTML. */
export function tex(source, displayMode = false) {
  return katex.renderToString(source, { displayMode, throwOnError: false });
}
