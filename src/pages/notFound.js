// Halaman 404
import { icon } from '../components/icons.js';

export default function render({ root }) {
  root.innerHTML = `
    <section class="section center" style="min-height:60vh">
      <p class="eyebrow">Galat 404</p>
      <h1>Halaman tidak ditemukan</h1>
      <p class="muted">Alamat yang Anda buka tidak tersedia di VIROLA.</p>
      <div class="row mt-6" style="justify-content:center">
        <a class="btn btn-primary" href="/">${icon('home')} Ke beranda</a>
        <a class="btn btn-outline" href="/materi">${icon('book')} Lihat materi</a>
      </div>
    </section>`;
}
