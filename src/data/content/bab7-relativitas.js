// Bab 7 - Relativitas
const r = String.raw;

export default {
  description: r`Teori relativitas khusus Albert Einstein (1905) mengubah pandangan kita tentang ruang dan waktu. Ketika benda bergerak mendekati kelajuan cahaya, waktu berjalan lebih lambat, panjang memendek, dan massa setara dengan energi. Efek ini nyata: satelit GPS harus dikoreksi agar posisinya tidak meleset, dan muon dari atmosfer dapat mencapai permukaan Bumi.`,
  objectives: [
    'Membedakan relativitas Newton (transformasi Galileo) dengan relativitas khusus Einstein.',
    'Menjelaskan dua postulat relativitas khusus dan makna percobaan Michelson-Morley.',
    'Menghitung dilatasi waktu dan kontraksi panjang menggunakan faktor Lorentz.',
    'Menerapkan penjumlahan kecepatan relativistik.',
    'Menghitung momentum, energi total, energi diam, dan energi kinetik relativistik.'
  ],
  conceptMap: {
    center: 'Relativitas Khusus',
    branches: [
      { label: 'Dasar', children: ['Transformasi Galileo', 'Michelson-Morley', 'Postulat Einstein'] },
      { label: 'Ruang & Waktu', children: ['Faktor Lorentz γ', 'Dilatasi waktu', 'Kontraksi panjang'] },
      { label: 'Kecepatan', children: ['Penjumlahan relativistik', 'Batas kelajuan c'] },
      { label: 'Massa & Energi', children: ['p = γ m₀ v', 'E₀ = m₀ c²', 'Eₖ = (γ − 1) m₀ c²'] }
    ]
  },
  sections: [
    {
      id: 'b7-m1',
      html: r`
<p>Dalam mekanika Newton, waktu bersifat mutlak dan kecepatan dijumlahkan secara biasa (<strong>transformasi Galileo</strong>): jika kereta bergerak dengan kecepatan \(v\) dan penumpang berjalan \(u'\) searah kereta, kecepatannya menurut pengamat di tanah adalah \(u = u' + v\).</p>
<p>Fisikawan abad ke-19 menduga cahaya merambat melalui medium bernama <em>eter</em>. Percobaan <strong>Michelson-Morley</strong> (1887) berusaha mendeteksi gerak Bumi terhadap eter melalui interferensi cahaya, tetapi tidak menemukan perbedaan kelajuan cahaya ke berbagai arah. Hasil ini menunjukkan bahwa eter tidak terdeteksi.</p>
<h3>Postulat Einstein</h3>
<ol>
<li>Hukum-hukum fisika berlaku sama dalam semua kerangka acuan inersial.</li>
<li>Kelajuan cahaya di ruang hampa sama besar (\(c = 3\times10^8\) m/s) bagi semua pengamat, tidak bergantung pada gerak sumber maupun pengamat.</li>
</ol>
<p>Konsekuensinya, dua kejadian yang serentak bagi satu pengamat belum tentu serentak bagi pengamat lain yang bergerak (<strong>relativitas keserentakan</strong>). Seluruh efek relativistik dirangkum oleh <strong>faktor Lorentz</strong>:</p>
\[ \gamma = \frac{1}{\sqrt{1 - \dfrac{v^2}{c^2}}} \ \ge 1 \]`
    },
    {
      id: 'b7-m2',
      html: r`
<p>Selang waktu yang diukur oleh pengamat yang diam relatif terhadap kejadian disebut <strong>waktu proper</strong> \(\Delta t_0\). Pengamat yang bergerak relatif terhadap kejadian mengukur selang waktu yang lebih panjang:</p>
\[ \Delta t = \gamma\,\Delta t_0 = \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} \]
<p>Inilah <strong>dilatasi waktu</strong>: "jam yang bergerak berjalan lebih lambat". Efeknya baru terasa saat \(v\) mendekati \(c\); pada \(v = 0{,}6c\), \(\gamma = 1{,}25\).</p>
<div class="note"><strong>Bukti nyata:</strong> muon yang tercipta di atmosfer atas memiliki umur rata-rata sekitar 2,2 μs dalam kerangka diamnya. Tanpa dilatasi waktu, sebagian besar muon semestinya meluruh sebelum mencapai tanah. Karena bergerak sangat cepat, umurnya menurut pengamat di Bumi jauh lebih panjang sehingga banyak muon terdeteksi di permukaan.</div>
<p>Paradoks kembar: saudara kembar yang bepergian dengan pesawat sangat cepat lalu kembali akan lebih muda daripada kembarannya di Bumi, karena ia mengalami percepatan dan berganti kerangka acuan.</p>`
    },
    {
      id: 'b7-m3',
      html: r`
<p>Panjang benda yang diukur oleh pengamat yang diam relatif terhadap benda disebut <strong>panjang proper</strong> \(L_0\). Pengamat yang melihat benda bergerak mengukur panjang yang lebih pendek <em>hanya pada arah gerak</em>:</p>
\[ L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}} \]
<p>Ukuran yang tegak lurus arah gerak tidak berubah. Akibatnya, luas atau volume benda juga berkurang sebanding dengan faktor \(1/\gamma\) jika hanya satu dimensinya yang sejajar arah gerak.</p>
<h3>Penjumlahan kecepatan relativistik</h3>
<p>Jika benda bergerak dengan kecepatan \(u'\) terhadap kerangka yang bergerak \(v\) terhadap pengamat, maka kecepatan benda menurut pengamat adalah:</p>
\[ u = \frac{u' + v}{1 + \dfrac{u'v}{c^2}} \]
<p>Rumus ini menjamin bahwa hasil penjumlahan tidak pernah melebihi \(c\). Contohnya, jika \(u' = c\) maka \(u = c\) untuk berapa pun nilai \(v\), sesuai postulat kedua.</p>`
    },
    {
      id: 'b7-m4',
      html: r`
<p>Agar hukum kekekalan momentum tetap berlaku, momentum didefinisikan ulang sebagai:</p>
\[ p = \gamma\,m_0\,v \]
<p>Banyak buku SMA menuliskannya sebagai massa relativistik \(m = \gamma m_0\). Fisikawan modern lebih memilih menganggap massa \(m_0\) tetap dan memasukkan \(\gamma\) ke dalam rumus momentum dan energi; kedua cara memberikan hasil hitungan yang sama.</p>
<h3>Kesetaraan massa dan energi</h3>
\[ E_0 = m_0 c^2, \qquad E = \gamma\,m_0 c^2, \qquad E_k = E - E_0 = (\gamma - 1)\,m_0 c^2 \]
<p>Energi total, momentum, dan energi diam dihubungkan oleh \(E^2 = (pc)^2 + (m_0c^2)^2\). Untuk kelajuan kecil, \(E_k\) mendekati rumus klasik \(\tfrac12 m_0 v^2\).</p>
<div class="note">Kesetaraan massa-energi menjelaskan energi yang dilepaskan pada reaksi inti dan pada Matahari (lihat Bab 9). Massa 1 gram setara dengan energi \(9\times10^{13}\) J.</div>`
    }
  ],
  formulas: [
    { name: 'Faktor Lorentz', tex: r`\gamma = \dfrac{1}{\sqrt{1 - v^2/c^2}}`, vars: [['v', 'kecepatan relatif (m/s)'], ['c', '3 × 10⁸ m/s']] },
    { name: 'Dilatasi waktu', tex: r`\Delta t = \gamma\,\Delta t_0`, vars: [['Δt₀', 'waktu proper'], ['Δt', 'waktu menurut pengamat yang bergerak relatif']] },
    { name: 'Kontraksi panjang', tex: r`L = \dfrac{L_0}{\gamma}`, vars: [['L₀', 'panjang proper'], ['L', 'panjang terukur']] },
    { name: 'Penjumlahan kecepatan', tex: r`u = \dfrac{u' + v}{1 + u'v/c^2}`, vars: [["u'", 'kecepatan benda terhadap kerangka bergerak'], ['v', 'kecepatan kerangka']] },
    { name: 'Momentum relativistik', tex: r`p = \gamma m_0 v`, vars: [['m₀', 'massa diam (kg)']] },
    { name: 'Energi relativistik', tex: r`E_0 = m_0c^2, \ E = \gamma m_0 c^2, \ E_k = (\gamma-1)m_0c^2`, vars: [['E₀', 'energi diam (J)'], ['Eₖ', 'energi kinetik (J)']] }
  ],
  examples: [
    {
      question: 'Seorang astronot bergerak dengan kecepatan 0,6c terhadap Bumi. Menurut jam di pesawat, perjalanannya berlangsung 4 tahun. Berapa lama perjalanan itu menurut pengamat di Bumi?',
      solution: r`\[ \gamma = \frac{1}{\sqrt{1 - 0{,}36}} = \frac{1}{0{,}8} = 1{,}25, \qquad \Delta t = \gamma\Delta t_0 = 1{,}25 \times 4 = 5\ \text{tahun} \]`
    },
    {
      question: 'Sebuah batang memiliki panjang proper 10 m dan bergerak sejajar panjangnya dengan kecepatan 0,8c. Berapa panjang batang menurut pengamat diam?',
      solution: r`\[ L = L_0\sqrt{1 - 0{,}64} = 10(0{,}6) = 6\ \text{m} \]`
    },
    {
      question: 'Dua pesawat bergerak saling mendekat, masing-masing dengan kecepatan 0,5c terhadap Bumi. Berapa kecepatan pesawat A menurut pilot pesawat B?',
      solution: r`\[ u = \frac{0{,}5c + 0{,}5c}{1 + (0{,}5)(0{,}5)} = \frac{c}{1{,}25} = 0{,}8c \]<p>Secara klasik hasilnya \(c\), tetapi relativitas memberikan \(0{,}8c\) (lebih kecil dari \(c\)).</p>`
    },
    {
      question: r`Elektron (energi diam 0,511 MeV) bergerak dengan kecepatan 0,6c. Hitung energi kinetiknya.`,
      solution: r`\[ E_k = (\gamma - 1)E_0 = (1{,}25 - 1)(0{,}511) \approx 0{,}128\ \text{MeV} \]`
    }
  ],
  illustration: {
    caption: 'Jam cahaya: bagi pengamat di Bumi, pulsa cahaya di pesawat yang bergerak menempuh lintasan miring yang lebih panjang, sehingga satu "detak" jam pesawat tampak lebih lama.',
    svg: `<svg viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jam cahaya dilatasi waktu">
  <g stroke="#0f172a" stroke-width="3"><line x1="40" y1="40" x2="100" y2="40"/><line x1="40" y1="180" x2="100" y2="180"/></g>
  <line x1="70" y1="180" x2="70" y2="40" stroke="#f59e0b" stroke-width="3"/>
  <text x="70" y="212" font-size="12" text-anchor="middle" fill="#334155">Kerangka pesawat: Δt₀</text>
  <g stroke="#0f172a" stroke-width="3"><line x1="190" y1="40" x2="250" y2="40"/><line x1="190" y1="180" x2="250" y2="180"/><line x1="300" y1="40" x2="360" y2="40"/><line x1="300" y1="180" x2="360" y2="180"/><line x1="410" y1="40" x2="470" y2="40"/><line x1="410" y1="180" x2="470" y2="180"/></g>
  <path d="M220 180 L330 40 L440 180" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <line x1="200" y1="205" x2="460" y2="205" stroke="#2563eb" stroke-width="2" marker-end="url(#ar7)"/>
  <defs><marker id="ar7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2563eb"/></marker></defs>
  <text x="330" y="225" font-size="12" text-anchor="middle" fill="#334155">Kerangka Bumi: Δt = γ Δt₀ (lintasan lebih panjang)</text>
</svg>`
  },
  exercises: [
    { question: 'Pada kecepatan berapa faktor Lorentz bernilai 2?', options: ['0,5c', '0,75c', '≈ 0,87c', '0,99c'], answer: 2, explanation: r`\(\gamma = 2 \Rightarrow 1 - v^2/c^2 = 1/4 \Rightarrow v = \frac{\sqrt3}{2}c \approx 0{,}87c\).` },
    { question: 'Energi yang setara dengan massa 1 gram adalah ...', options: [r`\(3\times10^5\) J`, r`\(9\times10^{13}\) J`, r`\(9\times10^{16}\) J`, r`\(3\times10^{8}\) J`], answer: 1, explanation: r`\(E = mc^2 = (10^{-3})(3\times10^8)^2 = 9\times10^{13}\) J.` },
    { question: 'Postulat kedua Einstein menyatakan bahwa ...', options: ['Massa benda selalu tetap', 'Kelajuan cahaya di ruang hampa sama bagi semua pengamat', 'Waktu bersifat mutlak', 'Eter merupakan medium cahaya'], answer: 1, explanation: 'Postulat kedua: kelajuan cahaya di ruang hampa sama untuk semua pengamat inersial, tidak bergantung pada gerak sumber atau pengamat.' }
  ],
  labNote: 'Atur kecepatan pesawat untuk mengamati dilatasi waktu, kontraksi panjang, dan pertambahan energi relativistik.'
};
