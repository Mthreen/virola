// ==========================================================
// VIROLA - preferences.js
// Preferensi tampilan yang disimpan di perangkat (localStorage):
// ukuran teks dan pengurangan animasi.
// ==========================================================

const KEY = 'virola.preferences';
const DEFAULTS = { fontScale: 1, reduceMotion: false };

export function getPreferences() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return { ...DEFAULTS };
  }
}

export function savePreferences(prefs) {
  const merged = { ...getPreferences(), ...prefs };
  try {
    localStorage.setItem(KEY, JSON.stringify(merged));
  } catch {
    /* penyimpanan lokal tidak tersedia: preferensi hanya berlaku sesi ini */
  }
  applyPreferences(merged);
  return merged;
}

export function applyPreferences(prefs = getPreferences()) {
  document.documentElement.style.setProperty('--font-scale', String(prefs.fontScale));
  document.documentElement.classList.toggle('reduce-motion', !!prefs.reduceMotion);
}
