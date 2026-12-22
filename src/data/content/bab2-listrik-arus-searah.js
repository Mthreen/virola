// Bab 2 - Listrik Arus Searah (DC)
const r = String.raw;

export default {
  description: r`Listrik arus searah (direct current, DC) adalah aliran muatan listrik yang arahnya tetap, seperti arus dari baterai, aki, atau panel surya. Bab ini membahas besaran arus dan hambatan, hukum Ohm, cara menganalisis rangkaian seri, paralel, dan majemuk dengan hukum Kirchhoff, serta perhitungan energi dan daya listrik di rumah.`,
  objectives: [
    'Menjelaskan arus listrik, beda potensial, dan hambatan serta faktor yang memengaruhi hambatan kawat.',
    'Menerapkan hukum Ohm pada rangkaian sederhana.',
    'Menghitung hambatan pengganti, arus, dan tegangan pada rangkaian seri dan paralel.',
    'Menggunakan hukum I dan II Kirchhoff untuk menganalisis rangkaian majemuk.',
    'Menghitung energi dan daya listrik serta menjelaskan cara memasang amperemeter dan voltmeter.'
  ],
  conceptMap: {
    center: 'Listrik Arus Searah',
    branches: [
      { label: 'Besaran Dasar', children: ['Arus I = Q/t', 'Beda potensial V', 'Hambatan R = ρL/A'] },
      { label: 'Hukum Ohm', children: ['V = I R', 'GGL & hambatan dalam', 'Tegangan jepit'] },
      { label: 'Rangkaian', children: ['Seri', 'Paralel', 'Hukum Kirchhoff I & II'] },
      { label: 'Energi & Daya', children: ['W = V I t', 'P = V I', 'kWh', 'Amperemeter & voltmeter'] }
    ]
  },
  sections: [
    {
      id: 'b2-m1',
      html: r`
<p><strong>Arus listrik</strong> adalah banyaknya muatan yang mengalir melalui penampang penghantar tiap satuan waktu. Arah arus konvensional searah aliran muatan positif, berlawanan dengan arah gerak elektron.</p>
\[ I = \frac{Q}{t} \]
<p>Muatan dapat mengalir jika ada <strong>beda potensial</strong> (tegangan) antara dua titik. Kemampuan bahan menghambat arus dinyatakan oleh <strong>hambatan</strong> \(R\). Untuk kawat penghantar:</p>
\[ R = \rho\,\frac{L}{A} \]
<p>dengan \(\rho\) hambatan jenis bahan (Ω m), \(L\) panjang kawat, dan \(A\) luas penampang. Hambatan logam juga meningkat terhadap suhu: \(R_T = R_0(1 + \alpha\,\Delta T)\).</p>
<h3>Hukum Ohm</h3>
<p>Georg Simon Ohm menemukan bahwa pada suhu tetap, arus yang melalui penghantar ohmik sebanding dengan beda potensialnya:</p>
\[ V = I\,R \]
<p>Grafik \(V\) terhadap \(I\) untuk penghantar ohmik berupa garis lurus melalui titik asal dengan kemiringan \(R\). Komponen seperti dioda dan lampu filamen tidak sepenuhnya ohmik.</p>`
    },
    {
      id: 'b2-m2',
      html: r`
<h3>Rangkaian seri</h3>
<p>Komponen disusun berderet sehingga hanya ada satu jalur arus. Arus pada setiap hambatan <strong>sama</strong>, sedangkan tegangan terbagi:</p>
\[ R_s = R_1 + R_2 + R_3 + \cdots, \qquad V = V_1 + V_2 + V_3 \]
<h3>Rangkaian paralel</h3>
<p>Komponen disusun bercabang. Tegangan pada setiap cabang <strong>sama</strong>, sedangkan arus terbagi:</p>
\[ \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots, \qquad I = I_1 + I_2 + \cdots \]
<p>Hambatan pengganti paralel selalu lebih kecil daripada hambatan terkecil di cabangnya. Instalasi listrik rumah menggunakan susunan paralel agar setiap alat mendapat tegangan yang sama dan tetap menyala meskipun alat lain dimatikan.</p>
<h3>Sumber tegangan nyata</h3>
<p>Baterai memiliki gaya gerak listrik (GGL) \(\varepsilon\) dan hambatan dalam \(r\). Arus dalam rangkaian dan tegangan jepit (tegangan pada kutub baterai) adalah:</p>
\[ I = \frac{\varepsilon}{R + r}, \qquad V_\text{jepit} = \varepsilon - I r \]`
    },
    {
      id: 'b2-m3',
      html: r`
<p>Rangkaian majemuk yang tidak dapat disederhanakan menjadi seri-paralel dianalisis dengan hukum Kirchhoff.</p>
<h3>Hukum I Kirchhoff (titik cabang)</h3>
<p>Jumlah arus yang masuk titik cabang sama dengan jumlah arus yang keluar. Hukum ini merupakan wujud kekekalan muatan.</p>
\[ \sum I_\text{masuk} = \sum I_\text{keluar} \]
<h3>Hukum II Kirchhoff (loop)</h3>
<p>Dalam rangkaian tertutup, jumlah aljabar GGL dan penurunan tegangan sama dengan nol. Hukum ini merupakan wujud kekekalan energi.</p>
\[ \sum \varepsilon + \sum I R = 0 \]
<p><strong>Langkah analisis:</strong></p>
<ol>
<li>Tentukan arah arus pada tiap cabang dan arah penelusuran tiap loop (bebas dipilih).</li>
<li>Jika arah loop searah arus, \(IR\) bertanda positif; jika berlawanan, negatif.</li>
<li>Jika loop bertemu kutub positif baterai lebih dulu, \(\varepsilon\) bertanda positif; jika bertemu kutub negatif lebih dulu, negatif.</li>
<li>Selesaikan sistem persamaan. Arus bernilai negatif berarti arah sebenarnya berlawanan dengan permisalan.</li>
</ol>`
    },
    {
      id: 'b2-m4',
      html: r`
<p>Energi listrik yang diubah oleh komponen selama selang waktu \(t\) dan dayanya:</p>
\[ W = V I t, \qquad P = \frac{W}{t} = V I = I^2 R = \frac{V^2}{R} \]
<p>PLN menghitung pemakaian energi dalam kilowatt-jam: 1 kWh = 1000 W × 3600 s = 3,6 × 10⁶ J. Spesifikasi alat seperti "100 W/220 V" berarti alat mengonsumsi daya 100 W bila dipasang pada tegangan 220 V. Pada tegangan lain, dayanya \(P_2 = (V_2/V_1)^2 P_1\) karena hambatannya dianggap tetap.</p>
<h3>Alat ukur listrik</h3>
<ul>
<li><strong>Amperemeter</strong> dipasang <strong>seri</strong> dengan komponen dan idealnya berhambatan sangat kecil. Batas ukurnya diperbesar dengan hambatan <em>shunt</em> yang dipasang paralel.</li>
<li><strong>Voltmeter</strong> dipasang <strong>paralel</strong> dengan komponen dan idealnya berhambatan sangat besar. Batas ukurnya diperbesar dengan hambatan <em>multiplier</em> yang dipasang seri.</li>
</ul>`
    }
  ],
  formulas: [
    { name: 'Kuat arus', tex: r`I = \dfrac{Q}{t}`, vars: [['I', 'kuat arus (A)'], ['Q', 'muatan (C)'], ['t', 'waktu (s)']] },
    { name: 'Hambatan kawat', tex: r`R = \rho\,\dfrac{L}{A}`, vars: [['ρ', 'hambatan jenis (Ω m)'], ['L', 'panjang (m)'], ['A', 'luas penampang (m²)']] },
    { name: 'Hukum Ohm', tex: r`V = I R`, vars: [['V', 'tegangan (V)'], ['R', 'hambatan (Ω)']] },
    { name: 'Seri & paralel', tex: r`R_s = \sum R_i, \quad \dfrac{1}{R_p} = \sum \dfrac{1}{R_i}`, vars: [['Rₛ', 'hambatan pengganti seri'], ['Rₚ', 'hambatan pengganti paralel']] },
    { name: 'GGL & hambatan dalam', tex: r`I = \dfrac{\varepsilon}{R + r}, \quad V_\text{jepit} = \varepsilon - I r`, vars: [['ε', 'GGL (V)'], ['r', 'hambatan dalam (Ω)']] },
    { name: 'Hukum Kirchhoff', tex: r`\sum I_\text{masuk} = \sum I_\text{keluar}, \quad \sum\varepsilon + \sum IR = 0`, vars: [['', 'Hukum I: titik cabang; Hukum II: loop tertutup']] },
    { name: 'Energi & daya', tex: r`W = VIt, \quad P = VI = I^2R = \dfrac{V^2}{R}`, vars: [['W', 'energi (J)'], ['P', 'daya (W)']] }
  ],
  examples: [
    {
      question: r`Kawat tembaga (\(\rho = 1{,}7\times10^{-8}\ \Omega\) m) panjangnya 10 m dengan luas penampang 1 mm². Berapa hambatannya?`,
      solution: r`\[ R = \rho\frac{L}{A} = (1{,}7\times10^{-8})\frac{10}{1\times10^{-6}} = 0{,}17\ \Omega \]`
    },
    {
      question: r`Hambatan \(R_1 = 4\ \Omega\) dirangkai seri dengan susunan paralel \(R_2 = 6\ \Omega\) dan \(R_3 = 3\ \Omega\), lalu dihubungkan ke baterai ideal 12 V. Tentukan arus total serta arus pada \(R_2\) dan \(R_3\).`,
      solution: r`
\[ R_p = \frac{6\cdot 3}{6+3} = 2\ \Omega, \qquad R_\text{total} = 4 + 2 = 6\ \Omega, \qquad I = \frac{12}{6} = 2\ \text{A} \]
<p>Tegangan pada susunan paralel: \(V_p = I R_p = 2 \times 2 = 4\) V.</p>
\[ I_2 = \frac{4}{6} \approx 0{,}67\ \text{A}, \qquad I_3 = \frac{4}{3} \approx 1{,}33\ \text{A} \]
<p>Periksa: \(I_2 + I_3 = 2\) A, sesuai hukum I Kirchhoff.</p>`
    },
    {
      question: r`Baterai dengan GGL 12 V dan hambatan dalam 0,5 Ω dihubungkan ke hambatan luar 5,5 Ω. Hitung arus, tegangan jepit, dan daya pada hambatan luar.`,
      solution: r`
\[ I = \frac{\varepsilon}{R + r} = \frac{12}{5{,}5 + 0{,}5} = 2\ \text{A}, \qquad V_\text{jepit} = 12 - (2)(0{,}5) = 11\ \text{V} \]
\[ P = I^2 R = (2)^2 (5{,}5) = 22\ \text{W} \]`
    }
  ],
  illustration: {
    caption: 'Rangkaian campuran: R₁ seri dengan susunan paralel R₂ dan R₃. Amperemeter (A) dipasang seri, voltmeter (V) dipasang paralel.',
    svg: `<svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rangkaian seri paralel">
  <g fill="none" stroke="#0f172a" stroke-width="2.5">
    <path d="M60 60 H200 M260 60 H330 M330 60 V40 H370 M430 40 H460 V60 M330 60 V80 H370 M430 80 H460 V60 M460 60 H480 V200 H60 V145 M60 115 V60"/>
  </g>
  <rect x="200" y="50" width="60" height="20" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="230" y="40" text-anchor="middle" font-size="13" fill="#1e3a8a">R₁</text>
  <rect x="370" y="30" width="60" height="20" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="400" y="24" text-anchor="middle" font-size="13" fill="#1e3a8a">R₂</text>
  <rect x="370" y="70" width="60" height="20" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="400" y="108" text-anchor="middle" font-size="13" fill="#1e3a8a">R₃</text>
  <line x1="40" y1="115" x2="80" y2="115" stroke="#0f172a" stroke-width="3"/>
  <line x1="50" y1="145" x2="70" y2="145" stroke="#0f172a" stroke-width="6"/>
  <text x="92" y="135" font-size="13" fill="#334155">ε = 12 V</text>
  <circle cx="270" cy="200" r="16" fill="#fff" stroke="#059669" stroke-width="2.5"/>
  <text x="270" y="205" text-anchor="middle" font-size="14" font-weight="700" fill="#059669">A</text>
  <path d="M200 60 V130 H222 M254 130 H260 V60" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="238" cy="130" r="16" fill="#fff" stroke="#d97706" stroke-width="2.5"/>
  <text x="238" y="135" text-anchor="middle" font-size="14" font-weight="700" fill="#d97706">V</text>
</svg>`
  },
  exercises: [
    { question: r`Lampu bertuliskan 100 W/220 V. Hambatan filamen lampu tersebut adalah ...`, options: ['2,2 Ω', '220 Ω', '484 Ω', '22 000 Ω'], answer: 2, explanation: r`\(R = V^2/P = 220^2/100 = 48\,400/100 = 484\ \Omega\).` },
    { question: r`Dua hambatan identik \(R\) disusun paralel. Hambatan penggantinya adalah ...`, options: [r`\(2R\)`, r`\(R\)`, r`\(R/2\)`, r`\(R/4\)`], answer: 2, explanation: r`\(\frac{1}{R_p} = \frac1R + \frac1R = \frac2R\), sehingga \(R_p = R/2\).` },
    { question: 'Lampu 100 W menyala 5 jam setiap hari selama 30 hari. Energi yang dipakai adalah ...', options: ['1,5 kWh', '15 kWh', '150 kWh', '0,5 kWh'], answer: 1, explanation: r`\(W = P t = 0{,}1\ \text{kW} \times (5 \times 30)\ \text{jam} = 15\) kWh.` }
  ],
  labNote: 'Bandingkan arus dan tegangan pada rangkaian seri dan paralel, lalu buktikan hukum Ohm melalui data pengukuran.'
};
