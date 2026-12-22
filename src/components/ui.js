// ==========================================================
// VIROLA - ui.js
// Fungsi bantu antarmuka: escape HTML, format angka/tanggal,
// toast, dialog konfirmasi, state kosong & memuat.
// ==========================================================

import { icon } from './icons.js';

/** Mengamankan teks dari input pengguna sebelum dimasukkan ke HTML. */
export function esc(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const nf = (digits) =>
  new Intl.NumberFormat('id-ID', { maximumFractionDigits: digits, minimumFractionDigits: 0 });

/** Format angka gaya Indonesia (koma desimal). */
export function fmt(x, digits = 2) {
  if (x === null || x === undefined || Number.isNaN(x)) return '–';
  if (!Number.isFinite(x)) return '∞';
  return nf(digits).format(x);
}

/**
 * Format notasi ilmiah: 1,23 × 10⁻⁵ (HTML dengan <sup>).
 * Angka di antara 0,01 dan 10000 ditampilkan biasa.
 */
export function sci(x, digits = 3) {
  if (x === null || x === undefined || Number.isNaN(x)) return '–';
  if (!Number.isFinite(x)) return '∞';
  if (x === 0) return '0';
  const abs = Math.abs(x);
  if (abs >= 0.01 && abs < 10000) return fmt(x, digits);
  const exp = Math.floor(Math.log10(abs));
  const mant = x / Math.pow(10, exp);
  return `${fmt(mant, digits)} × 10<sup>${exp}</sup>`;
}

export function formatDate(iso) {
  if (!iso) return '–';
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatDateTime(iso) {
  if (!iso) return '–';
  return new Date(iso).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function relativeTime(iso) {
  if (!iso) return '';
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return 'baru saja';
  if (diff < 3600) return `${Math.floor(diff / 60)} menit lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)} hari lalu`;
  return formatDate(iso);
}

export function initials(name) {
  if (!name) return '?';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

// ---------- Toast ----------
export function toast(message, type = 'info', ms = 3500) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.setAttribute('role', 'status');
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => el.remove(), ms);
}

// ---------- Dialog konfirmasi ----------
export function confirmDialog({ title, message, confirmText = 'Ya, lanjutkan', cancelText = 'Batal', danger = false }) {
  return new Promise((resolve) => {
    const root = document.getElementById('modal-root');
    root.innerHTML = `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal">
          <h3 id="modal-title">${esc(title)}</h3>
          <p class="muted">${esc(message)}</p>
          <div class="modal-actions">
            <button class="btn btn-outline" data-act="cancel">${esc(cancelText)}</button>
            <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-act="ok">${esc(confirmText)}</button>
          </div>
        </div>
      </div>`;
    const close = (val) => {
      root.innerHTML = '';
      document.removeEventListener('keydown', onKey);
      resolve(val);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close(false);
    };
    document.addEventListener('keydown', onKey);
    root.querySelector('[data-act="ok"]').addEventListener('click', () => close(true));
    root.querySelector('[data-act="cancel"]').addEventListener('click', () => close(false));
    root.querySelector('.modal-backdrop').addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop')) close(false);
    });
    root.querySelector('[data-act="ok"]').focus();
  });
}

// ---------- State tampilan ----------
export function loadingBlock(text = 'Memuat data...') {
  return `<div class="loading-block"><span class="spinner"></span><span>${esc(text)}</span></div>`;
}

export function emptyState({ iconName = 'info', title, text, actionHref, actionText }) {
  return `<div class="empty">
    ${icon(iconName)}
    <h3>${esc(title)}</h3>
    <p>${esc(text)}</p>
    ${actionHref ? `<a class="btn btn-primary" href="${actionHref}">${esc(actionText)}</a>` : ''}
  </div>`;
}

export function errorBlock(err) {
  const msg = err?.message || String(err);
  return `<div class="alert danger">${icon('alert')}<div><strong>Terjadi kesalahan.</strong><p>${esc(msg)}</p></div></div>`;
}

/** Mengubah tombol menjadi status memuat; mengembalikan fungsi pemulih. */
export function setBusy(button, busyText = 'Memproses...') {
  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML = `<span class="spinner"></span> ${esc(busyText)}`;
  return () => {
    button.disabled = false;
    button.innerHTML = original;
  };
}

/** Terjemahan pesan galat Supabase Auth yang umum ke bahasa Indonesia. */
export function translateAuthError(err) {
  const m = (err?.message || '').toLowerCase();
  if (m.includes('invalid login credentials')) return 'Email atau kata sandi salah.';
  if (m.includes('email not confirmed')) return 'Email belum dikonfirmasi. Buka email Anda dan klik tautan konfirmasi dari Supabase.';
  if (m.includes('user already registered')) return 'Email ini sudah terdaftar. Silakan masuk atau gunakan fitur lupa kata sandi.';
  if (m.includes('password should be at least')) return 'Kata sandi terlalu pendek (minimal 6 karakter, disarankan 8 atau lebih).';
  if (m.includes('rate limit')) return 'Terlalu banyak permintaan. Tunggu beberapa menit lalu coba lagi.';
  if (m.includes('failed to fetch') || m.includes('network')) return 'Tidak dapat terhubung ke server Supabase. Periksa koneksi internet dan isi file .env.';
  if (m.includes('same password') || m.includes('different from the old')) return 'Kata sandi baru harus berbeda dari kata sandi lama.';
  return err?.message || 'Terjadi kesalahan yang tidak diketahui.';
}
