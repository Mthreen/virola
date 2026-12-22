// Bab 5 - Gelombang Elektromagnetik
const r = String.raw;

export default {
  description: r`Cahaya, gelombang radio, sinyal Wi-Fi, sinar-X, dan radiasi gamma adalah anggota satu keluarga: gelombang elektromagnetik (EM). Semuanya merambat dengan kelajuan cahaya dan hanya berbeda frekuensi serta panjang gelombangnya. Bab ini membahas hakikat gelombang EM, spektrumnya, energi yang dibawanya, serta manfaat dan bahayanya.`,
  objectives: [
    'Menjelaskan hipotesis Maxwell dan sifat-sifat gelombang elektromagnetik.',
    'Menggunakan hubungan c = λf untuk menghitung panjang gelombang atau frekuensi.',
    'Mengurutkan spektrum elektromagnetik berdasarkan frekuensi, panjang gelombang, dan energi.',
    'Menghitung intensitas gelombang EM serta energi foton.',
    'Menganalisis penerapan dan dampak setiap jenis gelombang elektromagnetik.'
  ],
  conceptMap: {
    center: 'Gelombang Elektromagnetik',
    branches: [
      { label: 'Hakikat', children: ['Hipotesis Maxwell', 'Percobaan Hertz', 'Gelombang transversal'] },
      { label: 'Spektrum', children: ['Radio → gamma', 'Cahaya tampak', 'c = λ f'] },
      { label: 'Energi', children: ['Intensitas I = P/A', 'E dan B', 'Energi foton E = hf'] },
      { label: 'Penerapan', children: ['Komunikasi', 'Medis', 'Dampak radiasi'] }
    ]
  },
  sections: [
    {
      id: 'b5-m1',
      html: r`
<p>James Clerk Maxwell (1864) menyatukan kelistrikan dan kemagnetan. Ia menyatakan bahwa <strong>medan listrik yang berubah menimbulkan medan magnet</strong>, dan sebaliknya <strong>medan magnet yang berubah menimbulkan medan listrik</strong>. Keduanya saling membangkitkan dan merambat sebagai gelombang elektromagnetik. Heinrich Hertz (1887) membuktikannya secara eksperimen dengan rangkaian percikan bunga api.</p>
<p>Maxwell menghitung kelajuan gelombang ini dari konstanta listrik dan magnet:</p>
\[ c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} \approx 3\times10^8\ \text{m/s} \]
<p>Nilai ini sama dengan kelajuan cahaya, sehingga cahaya disimpulkan sebagai gelombang elektromagnetik.</p>
<h3>Sifat gelombang EM</h3>
<ul>
<li>Merupakan gelombang <strong>transversal</strong>: \(\vec{E}\), \(\vec{B}\), dan arah rambat saling tegak lurus.</li>
<li><strong>Tidak memerlukan medium</strong>, dapat merambat di ruang hampa.</li>
<li>Tidak bermuatan, sehingga <strong>tidak dibelokkan</strong> oleh medan listrik maupun medan magnet.</li>
<li>Dapat mengalami pemantulan, pembiasan, interferensi, difraksi, dan <strong>polarisasi</strong>.</li>
<li>Kelajuannya di ruang hampa \(c = \lambda f\), dan perbandingan amplitudonya \(E_m = c\,B_m\).</li>
</ul>`
    },
    {
      id: 'b5-m2',
      html: r`
<p>Spektrum elektromagnetik adalah urutan gelombang EM berdasarkan frekuensi atau panjang gelombangnya. Semakin besar frekuensi, semakin kecil panjang gelombang dan semakin besar energi fotonnya.</p>
<table>
<tr><th>Jenis</th><th>Kisaran panjang gelombang (perkiraan)</th><th>Sumber/contoh</th></tr>
<tr><td>Gelombang radio</td><td>&gt; 30 cm (hingga ribuan meter)</td><td>Pemancar radio & TV</td></tr>
<tr><td>Gelombang mikro</td><td>1 mm – 30 cm</td><td>Radar, oven microwave, Wi-Fi</td></tr>
<tr><td>Inframerah</td><td>700 nm – 1 mm</td><td>Benda panas, remote TV</td></tr>
<tr><td>Cahaya tampak</td><td>≈ 400 nm (ungu) – 700 nm (merah)</td><td>Matahari, lampu</td></tr>
<tr><td>Ultraviolet</td><td>10 – 400 nm</td><td>Matahari, lampu UV</td></tr>
<tr><td>Sinar-X</td><td>0,01 – 10 nm</td><td>Tabung sinar-X</td></tr>
<tr><td>Sinar gamma</td><td>&lt; 0,01 nm</td><td>Inti radioaktif</td></tr>
</table>
<div class="note">Batas antar-jenis gelombang tidak tajam dan sedikit berbeda antarbuku. Yang penting adalah <strong>urutannya</strong>: radio – mikro – inframerah – tampak – ultraviolet – sinar-X – gamma (frekuensi makin besar).</div>
<p>Urutan warna cahaya tampak dari frekuensi terkecil: merah, jingga, kuning, hijau, biru, nila, ungu.</p>`
    },
    {
      id: 'b5-m3',
      html: r`
<p>Gelombang EM membawa energi. Energi per satuan waktu per satuan luas yang tegak lurus arah rambat disebut <strong>intensitas</strong> (W/m²). Untuk sumber titik yang memancar ke segala arah:</p>
\[ I = \frac{P}{4\pi r^2} \]
<p>Intensitas rata-rata juga dapat dinyatakan dari amplitudo medan listrik dan magnetnya:</p>
\[ \bar{I} = \frac{E_m B_m}{2\mu_0} = \frac{E_m^2}{2\mu_0 c} = \frac{c\,B_m^2}{2\mu_0} \]
<p>Dalam pandangan kuantum (dibahas lebih dalam pada Bab 8), gelombang EM terdiri atas paket energi bernama <strong>foton</strong> dengan energi:</p>
\[ E = h f = \frac{hc}{\lambda}, \qquad h = 6{,}63\times10^{-34}\ \text{J s} \]
<p>Inilah sebabnya ultraviolet, sinar-X, dan gamma lebih berbahaya: tiap fotonnya membawa energi cukup besar untuk mengionisasi atom dan merusak DNA.</p>`
    },
    {
      id: 'b5-m4',
      html: r`
<table>
<tr><th>Jenis</th><th>Penerapan</th><th>Dampak/kewaspadaan</th></tr>
<tr><td>Radio</td><td>Siaran radio/TV, komunikasi, radioastronomi</td><td>Relatif aman pada daya rendah</td></tr>
<tr><td>Mikro</td><td>Radar, oven microwave, telepon seluler, satelit, Wi-Fi</td><td>Daya tinggi memanaskan jaringan</td></tr>
<tr><td>Inframerah</td><td>Remote, kamera termal, fisioterapi, serat optik</td><td>Paparan kuat menyebabkan luka bakar</td></tr>
<tr><td>Cahaya tampak</td><td>Penglihatan, fotosintesis, laser, fotografi</td><td>Laser kuat merusak retina</td></tr>
<tr><td>Ultraviolet</td><td>Sterilisasi, pembentukan vitamin D, deteksi uang palsu</td><td>Kulit terbakar, risiko kanker kulit, katarak</td></tr>
<tr><td>Sinar-X</td><td>Rontgen, CT scan, pemeriksaan bagasi, kristalografi</td><td>Radiasi pengion; dosis harus dibatasi</td></tr>
<tr><td>Gamma</td><td>Radioterapi kanker, sterilisasi alat medis, pengawetan makanan</td><td>Sangat pengion dan sangat tembus</td></tr>
</table>
<p>Prinsip proteksi radiasi pengion: <strong>batasi waktu paparan, jaga jarak dari sumber, dan gunakan pelindung</strong> (misalnya timbal untuk sinar-X).</p>`
    }
  ],
  formulas: [
    { name: 'Kelajuan gelombang EM', tex: r`c = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}} = \lambda f`, vars: [['c', '3 × 10⁸ m/s'], ['λ', 'panjang gelombang (m)'], ['f', 'frekuensi (Hz)']] },
    { name: 'Hubungan amplitudo', tex: r`E_m = c\,B_m`, vars: [['Eₘ', 'amplitudo medan listrik (V/m)'], ['Bₘ', 'amplitudo medan magnet (T)']] },
    { name: 'Intensitas sumber titik', tex: r`I = \dfrac{P}{4\pi r^2}`, vars: [['I', 'intensitas (W/m²)'], ['P', 'daya sumber (W)'], ['r', 'jarak (m)']] },
    { name: 'Intensitas rata-rata', tex: r`\bar I = \dfrac{E_m^2}{2\mu_0 c}`, vars: [['μ₀', '4π × 10⁻⁷ Wb/A m']] },
    { name: 'Energi foton', tex: r`E = hf = \dfrac{hc}{\lambda}`, vars: [['h', '6,63 × 10⁻³⁴ J s'], ['E', 'energi foton (J); 1 eV = 1,6 × 10⁻¹⁹ J']] }
  ],
  examples: [
    {
      question: 'Stasiun radio FM memancar pada frekuensi 100 MHz. Berapa panjang gelombangnya?',
      solution: r`\[ \lambda = \frac{c}{f} = \frac{3\times10^8}{100\times10^6} = 3\ \text{m} \]`
    },
    {
      question: r`Amplitudo medan listrik suatu gelombang EM adalah 600 V/m. Tentukan amplitudo medan magnet dan intensitas rata-ratanya.`,
      solution: r`
\[ B_m = \frac{E_m}{c} = \frac{600}{3\times10^8} = 2\times10^{-6}\ \text{T} \]
\[ \bar I = \frac{E_m^2}{2\mu_0 c} = \frac{(600)^2}{2(4\pi\times10^{-7})(3\times10^8)} \approx 477\ \text{W/m}^2 \]`
    },
    {
      question: 'Hitung energi foton cahaya hijau dengan panjang gelombang 500 nm dalam joule dan elektronvolt.',
      solution: r`
\[ E = \frac{hc}{\lambda} = \frac{(6{,}63\times10^{-34})(3\times10^8)}{5\times10^{-7}} \approx 3{,}98\times10^{-19}\ \text{J} \]
\[ E = \frac{3{,}98\times10^{-19}}{1{,}6\times10^{-19}} \approx 2{,}49\ \text{eV} \]`
    }
  ],
  illustration: {
    caption: 'Spektrum elektromagnetik: dari kiri ke kanan frekuensi dan energi foton bertambah, panjang gelombang berkurang.',
    svg: `<svg viewBox="0 0 520 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spektrum elektromagnetik">
  <defs><linearGradient id="vis5" x1="0" x2="1"><stop offset="0" stop-color="#ef4444"/><stop offset=".2" stop-color="#f97316"/><stop offset=".4" stop-color="#eab308"/><stop offset=".6" stop-color="#22c55e"/><stop offset=".8" stop-color="#3b82f6"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>
  <rect x="20" y="60" width="95" height="40" fill="#1e3a8a"/><rect x="115" y="60" width="70" height="40" fill="#1e40af"/><rect x="185" y="60" width="70" height="40" fill="#7f1d1d"/>
  <rect x="255" y="60" width="40" height="40" fill="url(#vis5)"/><rect x="295" y="60" width="70" height="40" fill="#5b21b6"/><rect x="365" y="60" width="70" height="40" fill="#334155"/><rect x="435" y="60" width="65" height="40" fill="#0f172a"/>
  <g font-size="11" fill="#fff" text-anchor="middle" font-weight="600"><text x="67" y="85">Radio</text><text x="150" y="85">Mikro</text><text x="220" y="85">Inframerah</text><text x="330" y="85">UV</text><text x="400" y="85">Sinar-X</text><text x="467" y="85">Gamma</text></g>
  <text x="275" y="118" font-size="11" fill="#334155" text-anchor="middle">Tampak</text>
  <path d="M20 140 C40 120 60 160 80 140 S120 120 140 140" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M380 140 q4 -14 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="20" y="40" font-size="12" fill="#334155">λ besar, f kecil</text>
  <text x="500" y="40" font-size="12" fill="#334155" text-anchor="end">λ kecil, f & energi besar</text>
  <line x1="150" y1="175" x2="380" y2="175" stroke="#334155" stroke-width="1.5" marker-end="url(#ar5)"/>
  <defs><marker id="ar5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#334155"/></marker></defs>
  <text x="265" y="168" font-size="11" fill="#334155" text-anchor="middle">frekuensi bertambah</text>
</svg>`
  },
  exercises: [
    { question: 'Urutan gelombang EM dari frekuensi terkecil ke terbesar yang benar adalah ...', options: ['Sinar-X, ultraviolet, inframerah, radio', 'Radio, inframerah, ultraviolet, sinar-X', 'Inframerah, radio, sinar-X, ultraviolet', 'Ultraviolet, radio, inframerah, gamma'], answer: 1, explanation: 'Frekuensi bertambah dari radio → mikro → inframerah → tampak → ultraviolet → sinar-X → gamma.' },
    { question: 'Pernyataan berikut BUKAN sifat gelombang elektromagnetik adalah ...', options: ['Dapat merambat di ruang hampa', 'Merupakan gelombang transversal', 'Dibelokkan oleh medan magnet', 'Dapat mengalami polarisasi'], answer: 2, explanation: 'Gelombang EM tidak bermuatan sehingga tidak dibelokkan oleh medan listrik maupun medan magnet.' },
    { question: 'Gelombang mikro berfrekuensi 3 GHz memiliki panjang gelombang ...', options: ['1 m', '10 cm', '1 cm', '1 mm'], answer: 1, explanation: r`\(\lambda = c/f = 3\times10^8 / 3\times10^9 = 0{,}1\) m = 10 cm.` }
  ],
  labNote: 'Jelajahi spektrum elektromagnetik dan hubungan frekuensi, panjang gelombang, serta energi foton.'
};
