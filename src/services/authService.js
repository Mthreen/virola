// ==========================================================
// VIROLA - authService.js
// Registrasi, login, logout, reset kata sandi, dan profil.
// Menyimpan sesi & profil aktif di memori (store sederhana).
// ==========================================================

import { supabase, db, isSupabaseConfigured } from '../config/supabase.js';

const state = {
  session: null,
  profile: null
};
const listeners = new Set();

function emit(event) {
  listeners.forEach((fn) => fn(event, state));
}

/** Mendaftarkan fungsi yang dipanggil ketika status login berubah. */
export function onAuthChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getSession() {
  return state.session;
}
export function getUser() {
  return state.session?.user || null;
}
export function getProfile() {
  return state.profile;
}
export function isLoggedIn() {
  return !!state.session;
}

/** Dipanggil sekali saat aplikasi dimulai. */
export async function initAuth() {
  if (!isSupabaseConfigured) return;
  supabase.auth.onAuthStateChange((event, session) => {
    state.session = session;
    if (event === 'SIGNED_OUT') state.profile = null;
    // Jangan memanggil Supabase langsung di dalam callback ini
    // (dianjurkan dokumentasi supabase-js); tunda dengan setTimeout.
    setTimeout(async () => {
      if (session && (!state.profile || state.profile.id !== session.user.id)) {
        await loadProfile().catch(() => {});
      }
      emit(event);
    }, 0);
  });
  const { data, error } = await supabase.auth.getSession();
  if (error) console.warn('Gagal membaca sesi:', error.message);
  state.session = data?.session || null;
  if (state.session) await loadProfile().catch(() => {});
}

export async function loadProfile() {
  const user = getUser();
  if (!user) return null;
  const { data, error } = await db().from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (error) throw error;
  state.profile = data || {
    id: user.id,
    full_name: user.user_metadata?.full_name || user.email,
    school: user.user_metadata?.school || '',
    class_name: user.user_metadata?.class_name || ''
  };
  return state.profile;
}

export async function signUp({ fullName, email, password, school, className }) {
  const { data, error } = await db().auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, school, class_name: className },
      emailRedirectTo: `${window.location.origin}/login?konfirmasi=1`
    }
  });
  if (error) throw error;
  return data; // data.session null => perlu konfirmasi email
}

export async function signIn({ email, password }) {
  const { data, error } = await db().auth.signInWithPassword({ email, password });
  if (error) throw error;
  state.session = data.session;
  await loadProfile().catch(() => {});
  return data;
}

export async function signOut(scope = 'local') {
  const { error } = await db().auth.signOut({ scope });
  state.session = null;
  state.profile = null;
  if (error) throw error;
}

export async function sendResetEmail(email) {
  const { error } = await db().auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/atur-ulang-sandi`
  });
  if (error) throw error;
}

export async function updatePassword(newPassword) {
  const { error } = await db().auth.updateUser({ password: newPassword });
  if (error) throw error;
}

/** Memastikan kata sandi lama benar sebelum diganti (dipakai di Pengaturan). */
export async function verifyCurrentPassword(password) {
  const email = getUser()?.email;
  const { error } = await db().auth.signInWithPassword({ email, password });
  if (error) throw new Error('Kata sandi saat ini salah.');
}

export async function updateProfile({ full_name, school, class_name }) {
  const user = getUser();
  const { data, error } = await db()
    .from('profiles')
    .update({ full_name, school, class_name, updated_at: new Date().toISOString() })
    .eq('id', user.id)
    .select()
    .single();
  if (error) throw error;
  state.profile = data;
  emit('PROFILE_UPDATED');
  return data;
}

/** Nama tampilan: profil > metadata > email. */
export function displayName() {
  return state.profile?.full_name || getUser()?.user_metadata?.full_name || getUser()?.email || 'Tamu';
}
