// ==========================================================
// VIROLA - router.js
// Router sisi klien berbasis History API (URL rapi tanpa #).
// - Mencocokkan pola seperti /materi/:slug
// - Penjaga akses (login wajib / khusus tamu)
// - Memuat halaman secara dinamis (lazy) dan memanggil cleanup
// ==========================================================

import { isSupabaseConfigured } from './config/supabase.js';
import { isLoggedIn } from './services/authService.js';
import { mountAppShell, mountPublicShell, mountBare } from './components/layout.js';
import { setupNoticePage } from './components/setupNotice.js';
import { errorBlock } from './components/ui.js';

let routes = [];
let cleanup = null;
let renderToken = 0;
let currentKey = '';

export function defineRoutes(list) {
  routes = list.map((r) => ({ ...r, regex: toRegex(r.path) }));
}

function toRegex(path) {
  if (path === '*') return /.*/;
  const keys = [];
  const pattern = path
    .replace(/\/+$/, '')
    .replace(/:([a-zA-Z_]+)/g, (_, k) => {
      keys.push(k);
      return '([^/]+)';
    });
  const re = new RegExp(`^${pattern || ''}/?$`);
  re.keys = keys;
  return re;
}

function match(pathname) {
  for (const route of routes) {
    const m = pathname.match(route.regex);
    if (m) {
      const params = {};
      (route.regex.keys || []).forEach((k, i) => (params[k] = decodeURIComponent(m[i + 1])));
      return { route, params };
    }
  }
  return null;
}

/** Pindah halaman tanpa memuat ulang browser. */
export function navigate(to, { replace = false } = {}) {
  if (replace) history.replaceState({}, '', to);
  else history.pushState({}, '', to);
  render();
}

/** Memuat ulang halaman aktif (misalnya setelah data berubah). */
export function refresh() {
  currentKey = '';
  render();
}

function scrollToHash(hash) {
  if (!hash) {
    window.scrollTo(0, 0);
    return;
  }
  const el = document.getElementById(hash.slice(1));
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function render() {
  const url = new URL(window.location.href);
  const key = url.pathname + url.search;
  if (key === currentKey) {
    // Hanya hash yang berubah: cukup gulir.
    scrollToHash(url.hash);
    return;
  }
  currentKey = key;
  const token = ++renderToken;
  const app = document.getElementById('app');
  const found = match(url.pathname) || match('*');
  const { route, params } = found;

  // ---- Penjaga akses ----
  if (route.auth === 'required') {
    if (!isSupabaseConfigured) {
      runCleanup();
      const root = mountPublicShell(app);
      setupNoticePage(root, route.title);
      document.title = `${route.title} - VIROLA`;
      return;
    }
    if (!isLoggedIn()) {
      const next = encodeURIComponent(url.pathname + url.search);
      navigate(`/login?next=${next}`, { replace: true });
      return;
    }
  }
  if (route.auth === 'guest-only' && isLoggedIn()) {
    navigate('/dashboard', { replace: true });
    return;
  }

  runCleanup();

  let root;
  if (route.layout === 'app') root = mountAppShell(app, { nav: route.nav, title: route.title });
  else if (route.layout === 'public') root = mountPublicShell(app);
  else root = mountBare(app);

  document.title = route.title ? `${route.title} - VIROLA` : 'VIROLA - Virtual Physics Lab & Adaptive Assessment';

  try {
    const mod = await route.load();
    if (token !== renderToken) return; // sudah pindah halaman lagi
    const result = await mod.default({
      root,
      params,
      query: url.searchParams,
      navigate,
      refresh,
      setTitle: (t) => {
        document.title = `${t} - VIROLA`;
        const el = document.querySelector('.topbar-title');
        if (el) el.textContent = t;
      }
    });
    if (token !== renderToken) {
      if (typeof result === 'function') result();
      return;
    }
    cleanup = typeof result === 'function' ? result : null;
    scrollToHash(url.hash);
  } catch (err) {
    console.error(err);
    if (token === renderToken) root.innerHTML = `<div class="content">${errorBlock(err)}</div>`;
  }
}

function runCleanup() {
  if (cleanup) {
    try {
      cleanup();
    } catch (e) {
      console.warn(e);
    }
    cleanup = null;
  }
}

export function startRouter() {
  // Tangkap klik tautan internal agar tidak memuat ulang halaman
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || !href.startsWith('/') || href.startsWith('//')) return;
    if (a.target === '_blank' || a.hasAttribute('download') || a.dataset.external !== undefined) return;
    e.preventDefault();
    const target = new URL(href, window.location.origin);
    const sameDoc = target.pathname + target.search === window.location.pathname + window.location.search;
    if (sameDoc && target.hash) {
      history.pushState({}, '', href);
      scrollToHash(target.hash);
      return;
    }
    navigate(href);
  });
  window.addEventListener('popstate', render);
  render();
}
