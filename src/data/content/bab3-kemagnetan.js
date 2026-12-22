// Bab 3 - Kemagnetan
const r = String.raw;

export default {
  description: r`Arus listrik menghasilkan medan magnet, dan perubahan medan magnet dapat menghasilkan arus listrik. Hubungan timbal balik ini menjadi dasar kerja motor listrik, generator pembangkit listrik, transformator, MRI di rumah sakit, hingga kereta maglev.`,
  objectives: [
    'Menjelaskan medan magnet di sekitar kawat berarus dan menentukan arahnya dengan kaidah tangan kanan.',
    'Menghitung induksi magnetik pada kawat lurus, kawat melingkar, solenoida, dan toroida.',
    'Menghitung gaya Lorentz pada kawat berarus dan muatan bergerak, serta jari-jari lintasan partikel bermuatan.',
    'Menerapkan hukum Faraday dan hukum Lenz untuk menentukan GGL induksi.',
    'Menganalisis prinsip kerja generator dan transformator beserta efisiensinya.'
  ],
  conceptMap: {
    center: 'Kemagnetan',
    branches: [
      { label: 'Medan Magnet oleh Arus', children: ['Percobaan Oersted', 'Kaidah tangan kanan', 'Kawat, lingkaran, solenoida'] },
      { label: 'Gaya Lorentz', children: ['F = B I L sin θ', 'F = q v B sin θ', 'Gerak melingkar partikel'] },
      { label: 'Induksi Elektromagnetik', children: ['Fluks Φ = B A cos θ', 'Hukum Faraday', 'Hukum Lenz'] },
      { label: 'Penerapan', children: ['Motor listrik', 'Generator', 'Transformator'] }
    ]
  },
  sections: [
    {
      id: 'b3-m1',
      html: r`
<p>Pada 1820, Hans Christian Oersted mengamati jarum kompas menyimpang di dekat kawat berarus. Ini membuktikan bahwa <strong>arus listrik menghasilkan medan magnet</strong>. Arah medan ditentukan dengan <strong>kaidah tangan kanan</strong>: ibu jari menunjuk arah arus, lipatan empat jari menunjukkan arah garis medan yang melingkari kawat.</p>
<p>Besar induksi magnetik \(B\) (satuan tesla, T) untuk beberapa bentuk penghantar, dengan \(\mu_0 = 4\pi\times10^{-7}\) Wb/A m:</p>
<table>
<tr><th>Penghantar</th><th>Induksi magnetik</th></tr>
<tr><td>Kawat lurus panjang, jarak \(a\)</td><td>\(B = \dfrac{\mu_0 I}{2\pi a}\)</td></tr>
<tr><td>Pusat kawat melingkar (N lilitan, jari-jari \(a\))</td><td>\(B = \dfrac{\mu_0 N I}{2a}\)</td></tr>
<tr><td>Tengah solenoida (panjang \(L\))</td><td>\(B = \dfrac{\mu_0 N I}{L}\); di ujung: \(\tfrac12\) nilainya</td></tr>
<tr><td>Sumbu toroida (jari-jari \(r\))</td><td>\(B = \dfrac{\mu_0 N I}{2\pi r}\)</td></tr>
</table>
<p>Semua rumus tersebut diturunkan dari hukum Biot-Savart. Perhatikan bahwa medan kawat lurus berbanding lurus dengan arus dan berbanding terbalik dengan jarak (bukan kuadrat jarak).</p>`
    },
    {
      id: 'b3-m2',
      html: r`
<p>Kawat berarus atau muatan bergerak di dalam medan magnet mengalami <strong>gaya Lorentz</strong>:</p>
\[ F = B\,I\,L\sin\theta \qquad\text{dan}\qquad F = q\,v\,B\sin\theta \]
<p>dengan \(\theta\) sudut antara arah arus (atau kecepatan) dan medan magnet. Arah gaya tegak lurus terhadap arus dan medan sekaligus, ditentukan dengan kaidah telapak tangan kanan: ibu jari = arah arus/kecepatan muatan positif, empat jari = arah \(B\), telapak tangan mendorong = arah \(F\). Untuk elektron, arah gaya berlawanan.</p>
<h3>Gerak partikel bermuatan</h3>
<p>Jika partikel masuk tegak lurus medan homogen, gaya Lorentz berperan sebagai gaya sentripetal sehingga lintasannya melingkar:</p>
\[ qvB = \frac{mv^2}{R} \quad\Rightarrow\quad R = \frac{mv}{qB} \]
<p>Prinsip ini dipakai pada spektrometer massa dan siklotron.</p>
<h3>Dua kawat sejajar</h3>
<p>Dua kawat sejajar berarus saling memberikan gaya per satuan panjang \(\dfrac{F}{L} = \dfrac{\mu_0 I_1 I_2}{2\pi a}\). Arus searah menghasilkan gaya tarik-menarik; arus berlawanan arah menghasilkan gaya tolak-menolak.</p>`
    },
    {
      id: 'b3-m3',
      html: r`
<p>Fluks magnetik menyatakan banyaknya garis medan yang menembus suatu bidang: \(\Phi = B A \cos\theta\) (satuan weber, Wb), dengan \(\theta\) sudut antara \(B\) dan garis normal bidang.</p>
<p>Michael Faraday menemukan bahwa <strong>perubahan fluks magnetik</strong> pada kumparan menimbulkan GGL induksi:</p>
\[ \varepsilon = -N\,\frac{\Delta\Phi}{\Delta t} \]
<p>Tanda negatif adalah <strong>hukum Lenz</strong>: arus induksi selalu menimbulkan medan magnet yang <em>melawan perubahan</em> fluks penyebabnya. Fluks dapat berubah karena perubahan \(B\), luas \(A\), atau sudut \(\theta\).</p>
<p>Kawat sepanjang \(L\) yang bergerak dengan kecepatan \(v\) memotong medan \(B\) secara tegak lurus menghasilkan GGL \(\varepsilon = B L v\).</p>
<div class="note">Induktansi diri: kumparan yang arusnya berubah menimbulkan GGL pada dirinya sendiri, \(\varepsilon = -L\,\dfrac{\Delta I}{\Delta t}\). Konsep ini penting pada rangkaian AC di bab berikutnya.</div>`
    },
    {
      id: 'b3-m4',
      html: r`
<h3>Generator</h3>
<p>Generator mengubah energi gerak menjadi energi listrik. Kumparan \(N\) lilitan berluas \(A\) yang diputar dengan kecepatan sudut \(\omega\) dalam medan \(B\) menghasilkan GGL sinusoidal:</p>
\[ \varepsilon = N B A \omega \sin \omega t, \qquad \varepsilon_\text{maks} = N B A \omega \]
<h3>Transformator</h3>
<p>Transformator mengubah tegangan bolak-balik berdasarkan induksi bersama antara kumparan primer dan sekunder. Untuk trafo ideal:</p>
\[ \frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s} \]
<ul>
<li><strong>Step-up</strong>: \(N_s > N_p\), tegangan dinaikkan (dipakai di pembangkit sebelum transmisi).</li>
<li><strong>Step-down</strong>: \(N_s < N_p\), tegangan diturunkan (adaptor, gardu distribusi).</li>
</ul>
<p>Trafo nyata kehilangan sebagian energi (arus pusar, histeresis, panas pada kumparan). Efisiensinya:</p>
\[ \eta = \frac{P_s}{P_p}\times 100\% = \frac{V_s I_s}{V_p I_p}\times 100\% \]
<p>Transmisi listrik jarak jauh memakai tegangan tinggi agar arusnya kecil, sehingga daya yang hilang sebagai panas (\(P = I^2 R\)) pada kabel menjadi kecil.</p>`
    }
  ],
  formulas: [
    { name: 'Kawat lurus panjang', tex: r`B = \dfrac{\mu_0 I}{2\pi a}`, vars: [['B', 'induksi magnetik (T)'], ['μ₀', '4π × 10⁻⁷ Wb/A m'], ['a', 'jarak dari kawat (m)']] },
    { name: 'Solenoida (tengah)', tex: r`B = \dfrac{\mu_0 N I}{L}`, vars: [['N', 'jumlah lilitan'], ['L', 'panjang solenoida (m)']] },
    { name: 'Gaya Lorentz', tex: r`F = BIL\sin\theta = qvB\sin\theta`, vars: [['F', 'gaya (N)'], ['L', 'panjang kawat dalam medan (m)'], ['v', 'kecepatan muatan (m/s)']] },
    { name: 'Jari-jari lintasan', tex: r`R = \dfrac{mv}{qB}`, vars: [['R', 'jari-jari (m)'], ['m', 'massa partikel (kg)']] },
    { name: 'Hukum Faraday', tex: r`\varepsilon = -N\dfrac{\Delta\Phi}{\Delta t}, \quad \Phi = BA\cos\theta`, vars: [['ε', 'GGL induksi (V)'], ['Φ', 'fluks magnetik (Wb)']] },
    { name: 'Generator', tex: r`\varepsilon_\text{maks} = NBA\omega`, vars: [['ω', 'kecepatan sudut (rad/s)']] },
    { name: 'Transformator', tex: r`\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p}, \quad \eta = \dfrac{P_s}{P_p}\times100\%`, vars: [['p, s', 'primer, sekunder'], ['η', 'efisiensi']] }
  ],
  examples: [
    {
      question: r`Kawat lurus panjang dialiri arus 10 A. Tentukan induksi magnetik di titik yang berjarak 5 cm dari kawat.`,
      solution: r`\[ B = \frac{\mu_0 I}{2\pi a} = \frac{(4\pi\times10^{-7})(10)}{2\pi(0{,}05)} = 4\times10^{-5}\ \text{T} \]`
    },
    {
      question: r`Proton (\(m = 1{,}67\times10^{-27}\) kg, \(q = 1{,}6\times10^{-19}\) C) bergerak 2 × 10⁶ m/s tegak lurus medan magnet 0,5 T. Hitung gaya Lorentz dan jari-jari lintasannya.`,
      solution: r`
\[ F = qvB = (1{,}6\times10^{-19})(2\times10^{6})(0{,}5) = 1{,}6\times10^{-13}\ \text{N} \]
\[ R = \frac{mv}{qB} = \frac{(1{,}67\times10^{-27})(2\times10^{6})}{(1{,}6\times10^{-19})(0{,}5)} \approx 4{,}2\times10^{-2}\ \text{m} \]`
    },
    {
      question: r`Fluks magnetik pada kumparan 200 lilitan berubah dari 0,03 Wb menjadi 0,01 Wb dalam 0,1 s. Berapa besar GGL induksinya?`,
      solution: r`\[ |\varepsilon| = N\frac{|\Delta\Phi|}{\Delta t} = 200 \times \frac{0{,}02}{0{,}1} = 40\ \text{V} \]`
    },
    {
      question: r`Transformator memiliki 1000 lilitan primer dan 50 lilitan sekunder, dihubungkan ke 220 V. Jika arus sekunder 2 A dan efisiensi 80%, hitung tegangan sekunder dan arus primer.`,
      solution: r`
\[ V_s = \frac{N_s}{N_p}V_p = \frac{50}{1000}(220) = 11\ \text{V}, \qquad P_s = (11)(2) = 22\ \text{W} \]
\[ P_p = \frac{P_s}{\eta} = \frac{22}{0{,}8} = 27{,}5\ \text{W}, \qquad I_p = \frac{27{,}5}{220} = 0{,}125\ \text{A} \]`
    }
  ],
  illustration: {
    caption: 'Kaidah tangan kanan: arus ke atas pada kawat menghasilkan garis medan magnet melingkar berlawanan arah jarum jam (dilihat dari atas).',
    svg: `<svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Medan magnet di sekitar kawat lurus">
  <defs><marker id="ar3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2563eb"/></marker>
  <marker id="ar3b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#dc2626"/></marker></defs>
  <g fill="none" stroke="#93c5fd" stroke-width="2.2">
    <ellipse cx="260" cy="130" rx="60" ry="18"/>
    <ellipse cx="260" cy="130" rx="105" ry="30"/>
    <ellipse cx="260" cy="130" rx="150" ry="44"/>
  </g>
  <g stroke="#2563eb" stroke-width="2.2" fill="none" marker-end="url(#ar3)">
    <path d="M240 147 L225 146"/><path d="M230 160 L205 158"/><path d="M220 174 L188 171"/>
  </g>
  <line x1="260" y1="230" x2="260" y2="20" stroke="#dc2626" stroke-width="5" marker-end="url(#ar3b)"/>
  <text x="275" y="35" font-size="14" fill="#b91c1c" font-weight="700">I</text>
  <text x="420" y="112" font-size="14" fill="#1d4ed8" font-weight="700">B</text>
</svg>`
  },
  exercises: [
    { question: 'Dua kawat sejajar dialiri arus searah. Kedua kawat akan ...', options: ['Tolak-menolak', 'Tarik-menarik', 'Tidak saling memengaruhi', 'Berputar'], answer: 1, explanation: 'Medan magnet dari satu kawat menghasilkan gaya Lorentz pada kawat lain yang arahnya menuju kawat pertama bila arusnya searah, sehingga keduanya tarik-menarik.' },
    { question: r`Solenoida 1000 lilitan dengan panjang 0,5 m dialiri arus 2 A. Induksi magnetik di tengahnya adalah ...`, options: [r`\(1{,}6\pi\times10^{-3}\) T`, r`\(8\pi\times10^{-4}\) T`, r`\(4\pi\times10^{-3}\) T`, r`\(1{,}6\pi\times10^{-6}\) T`], answer: 0, explanation: r`\(B = \mu_0 N I/L = (4\pi\times10^{-7})(1000)(2)/0{,}5 = 1{,}6\pi\times10^{-3}\) T.` },
    { question: 'Ciri transformator step-down adalah ...', options: ['Nₛ > Nₚ dan Vₛ > Vₚ', 'Nₛ < Nₚ dan Iₛ > Iₚ', 'Nₛ = Nₚ', 'Nₛ < Nₚ dan Iₛ < Iₚ'], answer: 1, explanation: 'Step-down menurunkan tegangan (Nₛ < Nₚ). Pada trafo ideal daya tetap, sehingga arus sekunder lebih besar daripada arus primer.' }
  ],
  labNote: 'Amati pola medan magnet kawat berarus dan lintasan partikel bermuatan akibat gaya Lorentz.'
};
