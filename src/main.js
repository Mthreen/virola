// ==========================================================
// VIROLA - main.js (titik masuk aplikasi)
// Memuat gaya, font, inisialisasi autentikasi, lalu router.
// ==========================================================

import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/pages.css';

import { defineRoutes, startRouter, navigate } from './router.js';
import { initAuth, onAuthChange, isLoggedIn } from './services/authService.js';
import { refreshUserChip } from './components/layout.js';
import { applyPreferences } from './services/preferences.js';

defineRoutes([
  { path: '/', title: 'Beranda', layout: 'public', load: () => import('./pages/landing.js') },
  { path: '/login', title: 'Masuk', layout: 'bare', auth: 'guest-only', load: () => import('./pages/login.js') },
  { path: '/daftar', title: 'Registrasi', layout: 'bare', auth: 'guest-only', load: () => import('./pages/register.js') },
  { path: '/lupa-sandi', title: 'Lupa Kata Sandi', layout: 'bare', load: () => import('./pages/forgotPassword.js') },
  { path: '/atur-ulang-sandi', title: 'Atur Ulang Kata Sandi', layout: 'bare', load: () => import('./pages/resetPassword.js') },

  { path: '/dashboard', title: 'Dashboard', layout: 'app', nav: 'dashboard', auth: 'required', load: () => import('./pages/dashboard.js') },
  { path: '/materi', title: 'Materi Fisika', layout: 'app', nav: 'materi', load: () => import('./pages/materials.js') },
  { path: '/materi/:slug', title: 'Detail Materi', layout: 'app', nav: 'materi', load: () => import('./pages/materialDetail.js') },
  { path: '/lab', title: 'Laboratorium Virtual', layout: 'app', nav: 'lab', load: () => import('./pages/labs.js') },
  { path: '/lab/:slug', title: 'Detail Praktikum', layout: 'app', nav: 'lab', load: () => import('./pages/labDetail.js') },
  { path: '/kuis', title: 'Kuis Adaptif', layout: 'app', nav: 'kuis', auth: 'required', load: () => import('./pages/quiz.js') },
  { path: '/kuis/:slug', title: 'Kuis Adaptif', layout: 'app', nav: 'kuis', auth: 'required', load: () => import('./pages/quizRun.js') },
  { path: '/hasil-kuis', title: 'Hasil Kuis', layout: 'app', nav: 'hasil', auth: 'required', load: () => import('./pages/quizHistory.js') },
  { path: '/hasil-kuis/:id', title: 'Hasil Kuis', layout: 'app', nav: 'hasil', auth: 'required', load: () => import('./pages/quizResult.js') },
  { path: '/diagnosis', title: 'Diagnosis Belajar', layout: 'app', nav: 'diagnosis', auth: 'required', load: () => import('./pages/diagnosis.js') },
  { path: '/refleksi', title: 'Refleksi Pembelajaran', layout: 'app', nav: 'refleksi', auth: 'required', load: () => import('./pages/reflection.js') },
  { path: '/statistik', title: 'Statistik Pembelajaran', layout: 'app', nav: 'statistik', auth: 'required', load: () => import('./pages/statistics.js') },
  { path: '/profil', title: 'Profil Pengguna', layout: 'app', nav: 'profil', auth: 'required', load: () => import('./pages/profile.js') },
  { path: '/pengaturan', title: 'Pengaturan Akun', layout: 'app', nav: 'pengaturan', auth: 'required', load: () => import('./pages/settings.js') },
  { path: '*', title: 'Halaman Tidak Ditemukan', layout: 'public', load: () => import('./pages/notFound.js') }
]);

async function boot() {
  applyPreferences();
  const app = document.getElementById('app');
  app.innerHTML = '<div class="loading-block" style="min-height:100vh"><span class="spinner"></span><span>Menyiapkan VIROLA...</span></div>';
  try {
    await initAuth();
  } catch (e) {
    console.error('Inisialisasi autentikasi gagal:', e);
  }

  onAuthChange((event) => {
    if (event === 'PASSWORD_RECOVERY') {
      navigate('/atur-ulang-sandi', { replace: true });
      return;
    }
    if (event === 'PROFILE_UPDATED' || event === 'USER_UPDATED') refreshUserChip();
    if (event === 'SIGNED_OUT' && !isLoggedIn()) {
      const p = window.location.pathname;
      if (!['/', '/login', '/daftar', '/lupa-sandi'].includes(p) && !p.startsWith('/materi') && !p.startsWith('/lab')) {
        navigate('/login', { replace: true });
      }
    }
  });

  startRouter();
}

boot();
