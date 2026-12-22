// ==========================================================
// VIROLA - Konfigurasi klien Supabase
// Nilai diambil dari file .env (lihat .env.example).
// Hanya publishable key (sb_publishable_...) atau anon key lama
// yang boleh dipakai di frontend. JANGAN memakai secret/service_role key.
// ==========================================================

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim();
// Pakai publishable key bila diisi; jika tidak, pakai anon key (project lama).
const SUPABASE_KEY =
  [import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, import.meta.env.VITE_SUPABASE_ANON_KEY]
    .map((k) => (k || '').trim())
    .find((k) => k && !k.startsWith('isi-dengan')) || '';

function looksConfigured(url, key) {
  if (!url || !key) return false;
  if (!/^https?:\/\/[^\s]+$/.test(url)) return false;
  // Nilai contoh dari .env.example dianggap belum dikonfigurasi
  if (url.includes('xxxxxxxx')) return false;
  // Pengaman: kunci rahasia tidak boleh berada di frontend
  if (key.startsWith('sb_secret_')) {
    console.error('VIROLA: secret key terdeteksi di .env. Gunakan publishable key, bukan secret key.');
    return false;
  }
  return true;
}

/** true jika .env sudah berisi URL dan key Supabase. */
export const isSupabaseConfigured = looksConfigured(SUPABASE_URL, SUPABASE_KEY);

/** Klien Supabase, atau null jika belum dikonfigurasi. */
export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: {
        flowType: 'pkce',
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

/** Dipakai oleh layanan data: melempar galat jelas bila Supabase belum siap. */
export function db() {
  if (!supabase) {
    throw new Error('Supabase belum dikonfigurasi. Isi file .env sesuai panduan, lalu jalankan ulang "npm run dev".');
  }
  return supabase;
}
