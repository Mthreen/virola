// Bab 8 - Gejala Kuantum
const r = String.raw;

export default {
  description: r`Pada awal abad ke-20, beberapa eksperimen tidak dapat dijelaskan oleh fisika klasik: spektrum radiasi benda panas, efek fotolistrik, dan hamburan sinar-X. Penjelasannya membutuhkan gagasan baru bahwa energi cahaya terkuantisasi dalam foton, dan partikel seperti elektron juga bersifat gelombang. Gagasan inilah yang melahirkan sel surya, mikroskop elektron, dan laser.`,
  objectives: [
    'Menjelaskan radiasi benda hitam menggunakan hukum Stefan-Boltzmann, hukum pergeseran Wien, dan hipotesis Planck.',
    'Menganalisis efek fotolistrik menggunakan persamaan Einstein serta menghitung fungsi kerja, frekuensi ambang, dan energi kinetik maksimum.',
    'Menjelaskan efek Compton sebagai bukti momentum foton.',
    'Menghitung panjang gelombang de Broglie partikel.',
    'Menjelaskan dualisme gelombang-partikel dan penerapannya dalam teknologi.'
  ],
  conceptMap: {
    center: 'Gejala Kuantum',
    branches: [
      { label: 'Benda Hitam', children: ['Stefan-Boltzmann', 'Pergeseran Wien', 'Kuantum Planck E = hf'] },
      { label: 'Efek Fotolistrik', children: ['Fungsi kerja W₀', 'Frekuensi ambang', 'Potensial henti'] },
      { label: 'Efek Compton', children: ['Momentum foton p = h/λ', 'Pergeseran Δλ', 'Sinar-X'] },
      { label: 'Dualisme', children: ['de Broglie λ = h/mv', 'Difraksi elektron', 'Model atom Bohr'] }
    ]
  },
  sections: [
    {
      id: 'b8-m1',
      html: r`
<p>Benda hitam adalah benda ideal yang menyerap seluruh radiasi yang mengenainya dan merupakan pemancar sempurna. Daya radiasi benda bersuhu \(T\) dinyatakan oleh <strong>hukum Stefan-Boltzmann</strong>:</p>
\[ P = e\,\sigma\,A\,T^4, \qquad \sigma = 5{,}67\times10^{-8}\ \text{W/m}^2\text{K}^4 \]
<p>dengan \(e\) emisivitas (\(e = 1\) untuk benda hitam). Panjang gelombang dengan intensitas maksimum bergeser ke nilai lebih kecil ketika suhu naik (<strong>hukum pergeseran Wien</strong>):</p>
\[ \lambda_\text{maks}\,T = 2{,}898\times10^{-3}\ \text{m K} \]
<p>Itulah sebabnya besi yang dipanaskan berpijar merah, lalu kuning, lalu keputihan. Teori klasik Rayleigh-Jeans meramalkan intensitas tak terhingga pada panjang gelombang pendek (<em>bencana ultraviolet</em>). Max Planck (1900) memecahkannya dengan hipotesis bahwa energi osilator hanya dapat bernilai kelipatan bulat dari kuantum energi:</p>
\[ E = n\,h\,f, \qquad n = 1, 2, 3, \ldots \]`
    },
    {
      id: 'b8-m2',
      html: r`
<p>Efek fotolistrik adalah terlepasnya elektron dari permukaan logam ketika disinari cahaya. Hasil eksperimennya bertentangan dengan teori gelombang klasik:</p>
<ul>
<li>Elektron hanya terlepas jika frekuensi cahaya melebihi <strong>frekuensi ambang</strong> \(f_0\), seterang apa pun cahayanya.</li>
<li>Energi kinetik maksimum elektron bergantung pada frekuensi, <strong>bukan</strong> pada intensitas.</li>
<li>Intensitas yang lebih besar hanya menambah <strong>jumlah</strong> elektron (arus fotolistrik).</li>
<li>Elektron terlepas hampir seketika, tanpa jeda waktu.</li>
</ul>
<p>Einstein (1905) menjelaskan bahwa cahaya terdiri atas foton berenergi \(hf\). Satu foton memberikan seluruh energinya kepada satu elektron:</p>
\[ hf = W_0 + E_{k,\text{maks}}, \qquad W_0 = h f_0, \qquad E_{k,\text{maks}} = e\,V_0 \]
<p>\(W_0\) adalah fungsi kerja logam (energi minimum untuk melepaskan elektron) dan \(V_0\) potensial henti. Grafik \(E_{k,\text{maks}}\) terhadap \(f\) berupa garis lurus dengan kemiringan \(h\) yang memotong sumbu frekuensi di \(f_0\).</p>
<div class="note">Penerapan: sel surya, sensor cahaya otomatis, tabung fotomultiplier, dan kamera digital.</div>`
    },
    {
      id: 'b8-m3',
      html: r`
<p>Arthur Compton (1923) menembakkan sinar-X ke elektron dan mendapati sinar-X yang terhambur memiliki panjang gelombang lebih besar. Hasil ini hanya dapat dijelaskan jika foton diperlakukan sebagai partikel yang memiliki <strong>momentum</strong>:</p>
\[ p = \frac{h}{\lambda} \]
<p>Dengan hukum kekekalan energi dan momentum pada tumbukan foton-elektron, diperoleh pergeseran Compton:</p>
\[ \Delta\lambda = \lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta) \]
<p>dengan \(\theta\) sudut hamburan dan \(h/(m_e c) \approx 2{,}43\times10^{-12}\) m (panjang gelombang Compton).</p>
<h3>Produksi sinar-X</h3>
<p>Sinar-X dihasilkan ketika elektron berkecepatan tinggi (dipercepat beda potensial \(V\)) diperlambat oleh target logam. Panjang gelombang terpendek yang mungkin terjadi ketika seluruh energi elektron berubah menjadi satu foton:</p>
\[ \lambda_\text{min} = \frac{hc}{eV} \]`
    },
    {
      id: 'b8-m4',
      html: r`
<p>Louis de Broglie (1924) membalik gagasan Einstein: jika gelombang dapat bersifat partikel, maka partikel juga dapat bersifat gelombang, dengan panjang gelombang:</p>
\[ \lambda = \frac{h}{p} = \frac{h}{m v} \]
<p>Untuk elektron yang dipercepat dari keadaan diam oleh beda potensial \(V\): \(\lambda = \dfrac{h}{\sqrt{2 m e V}}\). Davisson dan Germer (1927) membuktikannya melalui difraksi elektron pada kristal nikel. Sifat gelombang elektron dimanfaatkan pada <strong>mikroskop elektron</strong>, yang daya pisahnya jauh lebih tinggi daripada mikroskop cahaya karena panjang gelombang elektron sangat kecil.</p>
<h3>Model atom Bohr</h3>
<p>Kuantisasi juga menjelaskan spektrum garis atom hidrogen. Elektron hanya boleh berada pada orbit tertentu dengan energi:</p>
\[ E_n = -\frac{13{,}6}{n^2}\ \text{eV} \]
<p>Saat elektron berpindah dari tingkat energi tinggi ke rendah, atom memancarkan foton dengan energi \(hf = E_\text{awal} - E_\text{akhir}\).</p>
<p><strong>Dualisme gelombang-partikel</strong>: cahaya dan materi sama-sama menunjukkan sifat gelombang (interferensi, difraksi) dan sifat partikel (efek fotolistrik, Compton), bergantung pada eksperimen yang dilakukan.</p>`
    }
  ],
  formulas: [
    { name: 'Stefan-Boltzmann', tex: r`P = e\sigma A T^4`, vars: [['P', 'daya radiasi (W)'], ['σ', '5,67 × 10⁻⁸ W/m² K⁴'], ['T', 'suhu mutlak (K)']] },
    { name: 'Pergeseran Wien', tex: r`\lambda_\text{maks} T = 2{,}898\times10^{-3}\ \text{m K}`, vars: [['λ_maks', 'panjang gelombang intensitas maksimum (m)']] },
    { name: 'Energi foton', tex: r`E = hf = \dfrac{hc}{\lambda}`, vars: [['h', '6,63 × 10⁻³⁴ J s']] },
    { name: 'Efek fotolistrik', tex: r`hf = W_0 + E_{k,\text{maks}}, \ \ E_{k,\text{maks}} = eV_0`, vars: [['W₀', 'fungsi kerja = h f₀'], ['V₀', 'potensial henti (V)']] },
    { name: 'Efek Compton', tex: r`\Delta\lambda = \dfrac{h}{m_e c}(1-\cos\theta)`, vars: [['θ', 'sudut hamburan'], ['m_e', '9,1 × 10⁻³¹ kg']] },
    { name: 'Panjang gelombang de Broglie', tex: r`\lambda = \dfrac{h}{mv} = \dfrac{h}{\sqrt{2meV}}`, vars: [['m', 'massa partikel (kg)'], ['V', 'beda potensial pemercepat (V)']] }
  ],
  examples: [
    {
      question: 'Permukaan Matahari bersuhu sekitar 5800 K. Pada panjang gelombang berapa intensitas radiasinya maksimum?',
      solution: r`\[ \lambda_\text{maks} = \frac{2{,}898\times10^{-3}}{5800} \approx 5{,}0\times10^{-7}\ \text{m} = 500\ \text{nm} \]<p>Nilai ini berada di daerah cahaya tampak (hijau-biru).</p>`
    },
    {
      question: 'Cahaya dengan panjang gelombang 400 nm menyinari logam yang fungsi kerjanya 2,0 eV. Tentukan energi kinetik maksimum elektron, potensial henti, dan frekuensi ambang logam.',
      solution: r`
\[ E_\text{foton} = \frac{hc}{\lambda} = \frac{(6{,}63\times10^{-34})(3\times10^8)}{4\times10^{-7}} \approx 4{,}97\times10^{-19}\ \text{J} \approx 3{,}11\ \text{eV} \]
\[ E_{k,\text{maks}} = 3{,}11 - 2{,}0 = 1{,}11\ \text{eV}, \qquad V_0 = 1{,}11\ \text{V} \]
\[ f_0 = \frac{W_0}{h} = \frac{2{,}0 \times 1{,}6\times10^{-19}}{6{,}63\times10^{-34}} \approx 4{,}83\times10^{14}\ \text{Hz} \]`
    },
    {
      question: 'Elektron dipercepat dari keadaan diam oleh beda potensial 100 V. Hitung panjang gelombang de Broglie-nya.',
      solution: r`\[ \lambda = \frac{h}{\sqrt{2meV}} = \frac{6{,}63\times10^{-34}}{\sqrt{2(9{,}1\times10^{-31})(1{,}6\times10^{-19})(100)}} \approx 1{,}23\times10^{-10}\ \text{m} \]<p>Nilainya sekitar 0,12 nm, seorde dengan jarak antaratom dalam kristal, sehingga elektron dapat terdifraksi oleh kristal.</p>`
    }
  ],
  illustration: {
    caption: 'Efek fotolistrik: foton dengan frekuensi di atas frekuensi ambang melepaskan elektron dari permukaan logam.',
    svg: `<svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Efek fotolistrik">
  <defs><marker id="ar8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1d4ed8"/></marker></defs>
  <rect x="60" y="160" width="400" height="40" fill="#94a3b8"/>
  <text x="260" y="186" font-size="13" text-anchor="middle" fill="#fff" font-weight="700">Logam (fungsi kerja W₀)</text>
  <g fill="none" stroke="#7c3aed" stroke-width="2.5">
    <path d="M70 20 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" transform="rotate(40 70 20)"/>
    <path d="M150 10 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" transform="rotate(40 150 10)"/>
    <path d="M230 0 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" transform="rotate(40 230 0)"/>
  </g>
  <text x="70" y="70" font-size="12" fill="#6d28d9">foton hf</text>
  <g fill="#2563eb"><circle cx="300" cy="150" r="7"/><circle cx="360" cy="150" r="7"/></g>
  <line x1="300" y1="140" x2="350" y2="70" stroke="#1d4ed8" stroke-width="2" marker-end="url(#ar8)"/>
  <line x1="360" y1="140" x2="440" y2="90" stroke="#1d4ed8" stroke-width="2" marker-end="url(#ar8)"/>
  <text x="400" y="60" font-size="12" fill="#1e3a8a">elektron, Eₖ = hf − W₀</text>
</svg>`
  },
  exercises: [
    { question: 'Pada efek fotolistrik, jika intensitas cahaya diperbesar (frekuensi tetap dan di atas ambang), maka ...', options: ['Energi kinetik elektron bertambah', 'Jumlah elektron yang terlepas bertambah', 'Fungsi kerja logam berkurang', 'Frekuensi ambang naik'], answer: 1, explanation: 'Intensitas lebih besar berarti lebih banyak foton, sehingga lebih banyak elektron terlepas. Energi kinetik maksimum hanya bergantung pada frekuensi.' },
    { question: 'Jika suhu mutlak benda hitam dijadikan dua kali semula, daya radiasinya menjadi ...', options: ['2 kali', '4 kali', '8 kali', '16 kali'], answer: 3, explanation: r`\(P \propto T^4\), sehingga \(2^4 = 16\) kali.` },
    { question: 'Jika kecepatan sebuah partikel dijadikan dua kali semula, panjang gelombang de Broglie-nya menjadi ...', options: ['Dua kali', 'Setengah kali', 'Empat kali', 'Tetap'], answer: 1, explanation: r`\(\lambda = h/(mv)\) berbanding terbalik dengan \(v\).` }
  ],
  labNote: 'Selidiki pengaruh panjang gelombang, intensitas, dan jenis logam terhadap efek fotolistrik.'
};
