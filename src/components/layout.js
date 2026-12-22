// ==========================================================
// VIROLA - layout.js
// Tiga jenis kerangka halaman:
// 1. App shell  : sidebar navy + topbar (halaman belajar)
// 2. Public     : navbar + footer (landing, info)
// 3. Bare       : tanpa kerangka (login, registrasi)
// ==========================================================

import { icon, logo } from './icons.js';
import { esc, initials, toast } from './ui.js';
import { isLoggedIn, displayName, signOut } from '../services/authService.js';
import { isSupabaseConfigured } from '../config/supabase.js';

const NAV = [
  { group: 'Utama' },
  { key: 'dashboard', href: '/dashboard', label: 'Dashboard', icon: 'home' },
  { group: 'Belajar' },
  { key: 'materi', href: '/materi', label: 'Materi Fisika', icon: 'book' },
  { key: 'lab', href: '/lab', label: 'Laboratorium Virtual', icon: 'flask' },
  { key: 'kuis', href: '/kuis', label: 'Kuis Adaptif', icon: 'quiz' },
  { group: 'Analisis' },
  { key: 'hasil', href: '/hasil-kuis', label: 'Hasil Kuis', icon: 'history' },
  { key: 'diagnosis', href: '/diagnosis', label: 'Diagnosis Belajar', icon: 'activity' },
  { key: 'statistik', href: '/statistik', label: 'Statistik', icon: 'chart' },
  { group: 'Regulasi Diri' },
  { key: 'refleksi', href: '/refleksi', label: 'Refleksi & Target', icon: 'pen' },
  { group: 'Akun' },
  { key: 'profil', href: '/profil', label: 'Profil', icon: 'user' },
  { key: 'pengaturan', href: '/pengaturan', label: 'Pengaturan', icon: 'settings' }
];

function brandHtml(href = '/') {
  return `<a class="brand" href="${href}">${logo(40)}<span><span class="brand-name">VIROLA</span><span class="brand-sub">Virtual Physics Lab &amp; Adaptive Assessment</span></span></a>`;
}

function sidebarHtml() {
  const items = NAV.map((n) =>
    n.group
      ? `<div class="nav-group-label">${n.group}</div>`
      : `<a class="nav-link" data-nav="${n.key}" href="${n.href}">${icon(n.icon)}<span>${n.label}</span></a>`
  ).join('');
  return `
    <aside class="sidebar" id="sidebar" aria-label="Navigasi utama">
      ${brandHtml(isLoggedIn() ? '/dashboard' : '/')}
      <nav>${items}</nav>
      <div class="sidebar-footer">
        <button class="nav-link" id="logout-btn" style="width:100%;border:none;background:none;cursor:pointer;text-align:left;display:${isLoggedIn() ? 'flex' : 'none'}">${icon('logout')}<span>Keluar</span></button>
        <div class="srl-card mt-2">
          <strong>Siklus Belajar Mandiri</strong>
          Rencanakan target → belajar &amp; pantau → refleksikan hasil.
        </div>
      </div>
    </aside>`;
}

function userChipHtml() {
  if (isLoggedIn()) {
    const name = displayName();
    return `<a class="user-chip" href="/profil" title="Profil"><span class="avatar">${esc(initials(name))}</span><span class="user-name">${esc(name.split(' ')[0])}</span></a>`;
  }
  return `<a class="btn btn-primary btn-sm" href="/login">${icon('login')} Masuk</a>`;
}

/** Memasang (atau memakai ulang) kerangka aplikasi; mengembalikan elemen konten. */
export function mountAppShell(app, { nav, title }) {
  let shell = app.querySelector('.app-shell');
  if (!shell || shell.dataset.auth !== String(isLoggedIn())) {
    app.innerHTML = `
      <div class="app-shell" data-auth="${isLoggedIn()}">
        ${sidebarHtml()}
        <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
        <div class="main-area">
          <header class="topbar">
            <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Buka menu">${icon('menu')}</button>
            <div class="topbar-title"></div>
            <div class="topbar-spacer"></div>
            <div id="user-slot"></div>
          </header>
          ${!isLoggedIn() ? `<div class="alert" style="border-radius:0;border-left:0;border-right:0">${icon('info')}<div>Anda sedang dalam <strong>mode tamu</strong>. Materi dan laboratorium dapat dicoba, tetapi progres tidak disimpan. ${isSupabaseConfigured ? '<a href="/login">Masuk</a> atau <a href="/daftar">daftar</a> untuk menyimpan progres.' : 'Supabase belum dikonfigurasi (lihat panduan instalasi).'}</div></div>` : ''}
          <main class="content" id="content" tabindex="-1"></main>
        </div>
      </div>`;
    shell = app.querySelector('.app-shell');
    shell.querySelector('#menu-toggle').addEventListener('click', () => shell.classList.toggle('nav-open'));
    shell.querySelector('#sidebar-backdrop').addEventListener('click', () => shell.classList.remove('nav-open'));
    shell.querySelector('#logout-btn').addEventListener('click', async () => {
      try {
        await signOut();
        toast('Anda telah keluar.', 'success');
      } catch (e) {
        toast(e.message, 'error');
      }
      history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
  }
  shell.classList.remove('nav-open');
  shell.querySelectorAll('.nav-link[data-nav]').forEach((a) => {
    const active = a.dataset.nav === nav;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  shell.querySelector('.topbar-title').textContent = title || '';
  shell.querySelector('#user-slot').innerHTML = userChipHtml();

  const content = shell.querySelector('#content');
  content.innerHTML = '';
  // Mainkan ulang animasi masuk
  content.style.animation = 'none';
  void content.offsetHeight;
  content.style.animation = '';
  return content;
}

/** Memperbarui chip pengguna (misalnya setelah profil diubah). */
export function refreshUserChip() {
  const slot = document.getElementById('user-slot');
  if (slot) slot.innerHTML = userChipHtml();
}

export function mountPublicShell(app) {
  app.innerHTML = `
    <header class="public-nav">
      <div class="public-nav-inner">
        ${brandHtml('/')}
        <nav class="public-links" aria-label="Navigasi publik">
          <a class="plain hide-sm" href="/#fitur">Fitur</a>
          <a class="plain hide-sm" href="/#kurikulum">Kurikulum</a>
          <a class="plain hide-sm" href="/materi">Materi</a>
          <a class="plain hide-sm" href="/lab">Lab Virtual</a>
          ${
            isLoggedIn()
              ? `<a class="btn btn-primary btn-sm" href="/dashboard">Dashboard</a>`
              : `<a class="plain" href="/login">Masuk</a><a class="btn btn-primary btn-sm" href="/daftar">Daftar</a>`
          }
        </nav>
      </div>
    </header>
    <main id="public-main"></main>
    <footer class="public-footer">
      <div class="public-footer-inner">
        <div>
          <strong style="color:#fff;letter-spacing:.08em">VIROLA</strong><br/>
          Virtual Physics Lab &amp; Adaptive Assessment<br/>
          Platform belajar fisika kelas XII SMA/MA.
        </div>
        <div>
          <a href="/materi">Materi</a> &nbsp;·&nbsp; <a href="/lab">Laboratorium</a> &nbsp;·&nbsp; <a href="/kuis">Kuis Adaptif</a>
        </div>
      </div>
    </footer>`;
  return app.querySelector('#public-main');
}

export function mountBare(app) {
  app.innerHTML = '<div id="bare-root"></div>';
  return app.querySelector('#bare-root');
}
