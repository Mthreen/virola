// ==========================================================
// Landing Page VIROLA
// ==========================================================

import { icon } from '../components/icons.js';
import { CHAPTERS } from '../data/chapters.js';
import { isLoggedIn } from '../services/authService.js';

const FEATURES = [
  { icon: 'book', title: 'Materi terstruktur', text: 'Sembilan bab fisika kelas XII lengkap dengan tujuan pembelajaran, peta konsep, rumus, contoh soal, dan latihan.' },
  { icon: 'flask', title: 'Laboratorium virtual', text: 'Sembilan simulasi interaktif dengan kontrol parameter, tabel data, grafik, dan pertanyaan analisis.' },
  { icon: 'quiz', title: 'Kuis adaptif', text: 'Tingkat kesulitan soal menyesuaikan performa Anda melalui aturan yang transparan dan dapat dijelaskan.' },
  { icon: 'activity', title: 'Diagnosis belajar', text: 'Lihat bab yang sudah dikuasai, jenis kesalahan yang sering terjadi, dan konsep yang perlu diulang.' },
  { icon: 'pen', title: 'Refleksi & target', text: 'Rencanakan target, catat kesulitan, dan refleksikan hasil praktikum maupun kuis secara privat.' },
  { icon: 'chart', title: 'Statistik kemajuan', text: 'Grafik perkembangan nilai dan progres per bab yang dihitung dari aktivitas belajar Anda sendiri.' }
];

function heroAnimation(canvas) {
  const ctx = canvas.getContext('2d');
  let raf;
  let t = 0;
  let last = 0;
  const loop = (ts) => {
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
    last = ts;
    t += dt;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#071330';
    ctx.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.47;
    // orbit atom
    [0, Math.PI / 3, -Math.PI / 3].forEach((rot, i) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = 'rgba(147,197,253,0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(w, h) * 0.38, Math.min(w, h) * 0.13, 0, 0, Math.PI * 2);
      ctx.stroke();
      const a = t * (1.2 + i * 0.25) + i * 2;
      ctx.fillStyle = '#93c5fd';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * Math.min(w, h) * 0.38, Math.sin(a) * Math.min(w, h) * 0.13, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 30);
    g.addColorStop(0, '#60a5fa');
    g.addColorStop(1, 'rgba(37,99,235,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fill();
    // gelombang
    ctx.strokeStyle = 'rgba(96,165,250,0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const y = h * 0.88 + Math.sin((x - t * 80) / 28) * 12;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(raf);
}

export default function render({ root }) {
  const sem = (s) => CHAPTERS.filter((c) => c.semester === s);
  root.innerHTML = `
    <section class="hero">
      <div class="hero-inner">
        <div>
          <span class="hero-eyebrow">${icon('atom')} Fisika Kelas XII SMA/MA</span>
          <h1>Belajar fisika dengan <span>bereksperimen</span>, diuji secara <span>adaptif</span>.</h1>
          <p class="lead">VIROLA (Virtual Physics Lab &amp; Adaptive Assessment) memadukan materi terstruktur, laboratorium virtual, kuis adaptif, dan refleksi diri dalam satu siklus belajar mandiri.</p>
          <div class="row">
            ${
              isLoggedIn()
                ? `<a class="btn btn-primary btn-lg" href="/dashboard">${icon('home')} Buka Dashboard</a>`
                : `<a class="btn btn-primary btn-lg" href="/daftar">${icon('user')} Daftar gratis</a><a class="btn btn-light btn-lg" href="/login">${icon('login')} Masuk</a>`
            }
            <a class="btn btn-ghost btn-lg" style="color:#e2e8f0" href="/lab">${icon('flask')} Coba lab tanpa akun</a>
          </div>
        </div>
        <div class="hero-visual">
          <canvas id="hero-canvas" aria-hidden="true"></canvas>
          <div class="hero-visual-caption">Ilustrasi animasi atom dan gelombang. Simulasi sebenarnya tersedia di Laboratorium Virtual.</div>
        </div>
      </div>
    </section>

    <section class="section lift" id="fitur" style="padding-top:0">
      <div class="grid grid-3">
        ${FEATURES.map((f) => `<div class="card feature-card"><div class="stat-icon">${icon(f.icon)}</div><h3>${f.title}</h3><p>${f.text}</p></div>`).join('')}
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="section-head">
        <p class="eyebrow">Self-Regulated Learning</p>
        <h2>Tiga fase belajar mandiri</h2>
        <p>VIROLA dirancang mengikuti siklus regulasi diri: merencanakan, melaksanakan sambil memantau, lalu merefleksikan hasil.</p>
      </div>
      <div class="srl-steps">
        <div class="card srl-step"><h3>Forethought: perencanaan</h3><p class="muted mb-0">Tetapkan target belajar yang spesifik, misalnya bab yang ingin dikuasai dan nilai kuis yang ingin dicapai.</p></div>
        <div class="card srl-step"><h3>Performance: pelaksanaan</h3><p class="muted mb-0">Pelajari materi, lakukan praktikum virtual, kerjakan kuis adaptif, dan pantau progres di dashboard.</p></div>
        <div class="card srl-step"><h3>Self-reflection: refleksi</h3><p class="muted mb-0">Evaluasi pemahaman diri, catat kesulitan, dan tentukan strategi belajar berikutnya berdasarkan diagnosis.</p></div>
      </div>
    </section>

    <section class="section" id="kurikulum" style="padding-top:0">
      <div class="section-head">
        <p class="eyebrow">Kurikulum</p>
        <h2>Sembilan bab fisika kelas XII</h2>
        <p>Setiap bab memiliki materi lengkap, praktikum virtual, dan bank soal kuis adaptif.</p>
      </div>
      <div class="semester-title"><h2>Semester 1</h2></div>
      <div class="chapter-strip">${sem(1).map((c) => `<a class="chapter-pill card-link" href="/materi/${c.slug}"><span class="chapter-num">${c.id}</span>${c.title}</a>`).join('')}</div>
      <div class="semester-title"><h2>Semester 2</h2></div>
      <div class="chapter-strip">${sem(2).map((c) => `<a class="chapter-pill card-link" href="/materi/${c.slug}"><span class="chapter-num">${c.id}</span>${c.title}</a>`).join('')}</div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="grid grid-2">
        <div class="card">
          <p class="eyebrow">Transparan</p>
          <h3>Bagaimana kuis adaptif bekerja?</h3>
          <ul class="prose mb-0">
            <li>Soal dibagi menjadi tiga level: mudah, sedang, dan sulit.</li>
            <li>Dua jawaban benar berturut-turut menaikkan level; dua jawaban salah berturut-turut menurunkan level.</li>
            <li>Level awal ditentukan dari nilai kuis sebelumnya pada bab yang sama.</li>
            <li>Sistem ini berbasis aturan yang dapat ditelusuri, <strong>bukan</strong> kecerdasan buatan.</li>
          </ul>
        </div>
        <div class="card">
          <p class="eyebrow">Privasi</p>
          <h3>Data belajar milik Anda</h3>
          <p class="prose mb-0">Progres, hasil kuis, catatan praktikum, dan refleksi disimpan di database dengan Row Level Security, sehingga setiap pengguna hanya dapat membaca dan mengubah datanya sendiri. Kunci jawaban kuis tidak dikirim ke browser sebelum Anda menjawab.</p>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="cta-band">
        <div>
          <h2>Siap memulai eksperimen pertama?</h2>
          <p>Mulai dari Bab 1: Listrik Statis, lalu uji pemahaman dengan kuis adaptif.</p>
        </div>
        <a class="btn btn-light btn-lg" href="/materi/listrik-statis">${icon('arrowRight')} Mulai belajar</a>
      </div>
    </section>`;

  return heroAnimation(root.querySelector('#hero-canvas'));
}
