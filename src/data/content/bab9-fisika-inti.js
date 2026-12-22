// Bab 9 - Fisika Inti dan Radioaktivitas
const r = String.raw;

export default {
  description: r`Inti atom berukuran sekitar seratus ribu kali lebih kecil daripada atomnya, tetapi menyimpan energi yang sangat besar. Bab ini membahas struktur inti, energi ikat, peluruhan radioaktif dan waktu paruh, serta reaksi fisi dan fusi yang menjadi sumber energi reaktor nuklir dan bintang. Dibahas pula pemanfaatan radioisotop di bidang kesehatan, arkeologi, dan industri beserta prinsip keselamatannya.`,
  objectives: [
    'Menjelaskan struktur inti atom, notasi nuklida, isotop, isobar, dan isoton.',
    'Menghitung defek massa, energi ikat inti, dan energi ikat per nukleon.',
    'Menjelaskan jenis-jenis peluruhan radioaktif serta menuliskan persamaan peluruhan.',
    'Menggunakan hukum peluruhan untuk menghitung sisa zat, waktu paruh, dan aktivitas.',
    'Menganalisis reaksi fisi dan fusi, energi reaksi, serta pemanfaatan dan bahaya radioisotop.'
  ],
  conceptMap: {
    center: 'Fisika Inti',
    branches: [
      { label: 'Struktur Inti', children: ['Proton & neutron', 'Notasi ᴬ_Z X', 'Gaya inti kuat'] },
      { label: 'Energi Ikat', children: ['Defek massa Δm', 'E = Δm × 931,5 MeV', 'Energi ikat per nukleon'] },
      { label: 'Radioaktivitas', children: ['α, β, γ', 'Waktu paruh', 'Aktivitas A = λN'] },
      { label: 'Reaksi Inti', children: ['Fisi & reaktor', 'Fusi', 'Radioisotop & proteksi'] }
    ]
  },
  sections: [
    {
      id: 'b9-m1',
      html: r`
<p>Inti atom tersusun atas <strong>proton</strong> (bermuatan positif) dan <strong>neutron</strong> (netral) yang disebut nukleon. Suatu nuklida dinyatakan dengan notasi \({}^{A}_{Z}X\):</p>
<ul>
<li>\(Z\) = nomor atom = jumlah proton.</li>
<li>\(A\) = nomor massa = jumlah proton + neutron, sehingga jumlah neutron \(N = A - Z\).</li>
</ul>
<table>
<tr><th>Istilah</th><th>Ciri</th><th>Contoh</th></tr>
<tr><td>Isotop</td><td>\(Z\) sama, \(A\) berbeda</td><td>\({}^{12}_{6}\text{C}\) dan \({}^{14}_{6}\text{C}\)</td></tr>
<tr><td>Isobar</td><td>\(A\) sama, \(Z\) berbeda</td><td>\({}^{14}_{6}\text{C}\) dan \({}^{14}_{7}\text{N}\)</td></tr>
<tr><td>Isoton</td><td>jumlah neutron sama</td><td>\({}^{13}_{6}\text{C}\) dan \({}^{14}_{7}\text{N}\)</td></tr>
</table>
<p>Jari-jari inti kira-kira \(R = R_0 A^{1/3}\) dengan \(R_0 \approx 1{,}2\times10^{-15}\) m. Proton-proton di dalam inti saling tolak secara listrik, tetapi inti tetap stabil karena adanya <strong>gaya inti kuat</strong>: gaya tarik yang sangat kuat, berjangkauan sangat pendek (sekitar ukuran inti), dan bekerja antara semua nukleon tanpa memandang muatannya.</p>`
    },
    {
      id: 'b9-m2',
      html: r`
<p>Massa inti selalu sedikit lebih kecil daripada jumlah massa nukleon penyusunnya ketika terpisah. Selisihnya disebut <strong>defek massa</strong>:</p>
\[ \Delta m = \left[Z\,m_p + (A - Z)\,m_n\right] - m_\text{inti} \]
<p>Massa yang "hilang" berubah menjadi energi ikat sesuai \(E = \Delta m\,c^2\). Dengan satuan massa atom (sma), 1 sma setara 931,5 MeV (beberapa buku membulatkan menjadi 931 MeV):</p>
\[ E_\text{ikat} = \Delta m \times 931{,}5\ \text{MeV/sma} \]
<p>Energi ikat adalah energi minimum untuk memecah inti menjadi nukleon-nukleon bebasnya. Ukuran kestabilan inti adalah <strong>energi ikat per nukleon</strong> \(E_\text{ikat}/A\). Nilainya paling besar di sekitar besi-56 (sekitar 8,8 MeV per nukleon).</p>
<div class="note">Inti berat (misalnya uranium) melepaskan energi bila dibelah menjadi inti sedang (<strong>fisi</strong>). Inti sangat ringan (misalnya hidrogen) melepaskan energi bila digabung (<strong>fusi</strong>). Keduanya bergerak menuju energi ikat per nukleon yang lebih besar.</div>`
    },
    {
      id: 'b9-m3',
      html: r`
<p>Radioaktivitas adalah pemancaran radiasi secara spontan oleh inti tidak stabil, ditemukan oleh Henri Becquerel (1896) dan diteliti lebih lanjut oleh Marie dan Pierre Curie.</p>
<table>
<tr><th>Sinar</th><th>Hakikat</th><th>Perubahan inti</th><th>Daya ionisasi / tembus</th></tr>
<tr><td>Alfa (α)</td><td>inti helium \({}^4_2\text{He}\)</td><td>\(A - 4,\ Z - 2\)</td><td>ionisasi terbesar, tembus terkecil (tertahan kertas)</td></tr>
<tr><td>Beta minus (β⁻)</td><td>elektron \({}^{\ 0}_{-1}e\)</td><td>\(A\) tetap, \(Z + 1\)</td><td>sedang (tertahan aluminium beberapa mm)</td></tr>
<tr><td>Gamma (γ)</td><td>foton berenergi tinggi</td><td>\(A\) dan \(Z\) tetap</td><td>ionisasi terkecil, tembus terbesar (dikurangi timbal/beton tebal)</td></tr>
</table>
<p>Contoh: \({}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}\). Pada setiap persamaan, jumlah nomor massa dan nomor atom di kedua ruas harus sama.</p>
<h3>Hukum peluruhan</h3>
<p>Peluruhan bersifat acak untuk tiap inti, tetapi untuk jumlah inti yang besar berlaku:</p>
\[ N = N_0\,e^{-\lambda t} = N_0\left(\tfrac12\right)^{t/T_{1/2}}, \qquad T_{1/2} = \frac{\ln 2}{\lambda} \approx \frac{0{,}693}{\lambda} \]
<p><strong>Waktu paruh</strong> \(T_{1/2}\) adalah waktu yang diperlukan agar separuh inti meluruh. <strong>Aktivitas</strong> (laju peluruhan) \(A = \lambda N\), dengan satuan becquerel (1 Bq = 1 peluruhan/s) atau curie (1 Ci = 3,7 × 10¹⁰ Bq). Aktivitas juga berkurang menjadi separuh setiap satu waktu paruh.</p>`
    },
    {
      id: 'b9-m4',
      html: r`
<p>Reaksi inti mematuhi kekekalan nomor massa, nomor atom (muatan), energi, dan momentum. Energi reaksi (nilai Q) dihitung dari selisih massa:</p>
\[ Q = \left(\sum m_\text{reaktan} - \sum m_\text{produk}\right)\times 931{,}5\ \text{MeV} \]
<p>\(Q > 0\) berarti reaksi melepaskan energi (eksotermik).</p>
<h3>Fisi</h3>
<p>Inti \({}^{235}\text{U}\) yang menangkap neutron lambat membelah menjadi dua inti sedang, misalnya \({}^{235}_{92}\text{U} + {}^1_0n \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^1_0n\), dengan energi sekitar 200 MeV per fisi. Neutron yang dihasilkan memicu fisi berikutnya (<strong>reaksi berantai</strong>). Pada reaktor nuklir, reaksi berantai dikendalikan oleh <strong>moderator</strong> (memperlambat neutron), <strong>batang kendali</strong> (menyerap neutron), dan <strong>pendingin</strong>.</p>
<h3>Fusi</h3>
<p>Penggabungan inti ringan, misalnya \({}^2_1\text{H} + {}^3_1\text{H} \rightarrow {}^4_2\text{He} + {}^1_0n + 17{,}6\ \text{MeV}\). Fusi memerlukan suhu jutaan kelvin dan menjadi sumber energi Matahari.</p>
<h3>Pemanfaatan radioisotop dan keselamatan</h3>
<ul>
<li><strong>Kesehatan</strong>: I-131 untuk diagnosis dan terapi kelenjar tiroid, Co-60 untuk radioterapi, Tc-99m untuk pencitraan.</li>
<li><strong>Arkeologi</strong>: penanggalan C-14 (waktu paruh sekitar 5730 tahun) untuk menentukan umur fosil.</li>
<li><strong>Industri & pertanian</strong>: perunut kebocoran pipa, pengukur ketebalan, pemuliaan tanaman, sterilisasi.</li>
</ul>
<p>Radiasi pengion dapat merusak sel dan DNA. Prinsip proteksi radiasi: <strong>waktu</strong> paparan sesingkat mungkin, <strong>jarak</strong> sejauh mungkin, dan <strong>perisai</strong> yang sesuai.</p>`
    }
  ],
  formulas: [
    { name: 'Defek massa', tex: r`\Delta m = [Zm_p + (A-Z)m_n] - m_\text{inti}`, vars: [['Δm', 'defek massa (sma)'], ['mₚ, mₙ', 'massa proton, neutron']] },
    { name: 'Energi ikat', tex: r`E = \Delta m \times 931{,}5\ \text{MeV}`, vars: [['E', 'energi ikat (MeV)'], ['1 sma', '931,5 MeV']] },
    { name: 'Hukum peluruhan', tex: r`N = N_0\left(\tfrac12\right)^{t/T_{1/2}} = N_0 e^{-\lambda t}`, vars: [['N₀', 'jumlah inti mula-mula'], ['T½', 'waktu paruh'], ['λ', 'konstanta peluruhan (1/s)']] },
    { name: 'Waktu paruh', tex: r`T_{1/2} = \dfrac{\ln 2}{\lambda} \approx \dfrac{0{,}693}{\lambda}`, vars: [['ln 2', '≈ 0,693']] },
    { name: 'Aktivitas', tex: r`A = \lambda N`, vars: [['A', 'aktivitas (Bq)']] },
    { name: 'Energi reaksi', tex: r`Q = (\Sigma m_\text{reaktan} - \Sigma m_\text{produk}) \times 931{,}5\ \text{MeV}`, vars: [['Q', 'energi reaksi (MeV)']] }
  ],
  examples: [
    {
      question: r`Hitung energi ikat inti \({}^4_2\text{He}\) jika massa atom \({}^1\text{H}\) = 1,007825 sma, massa neutron = 1,008665 sma, dan massa atom \({}^4\text{He}\) = 4,002603 sma.`,
      solution: r`
\[ \Delta m = 2(1{,}007825) + 2(1{,}008665) - 4{,}002603 = 0{,}030377\ \text{sma} \]
\[ E = 0{,}030377 \times 931{,}5 \approx 28{,}3\ \text{MeV}, \qquad \frac{E}{A} \approx 7{,}07\ \text{MeV/nukleon} \]
<p>Massa atom hidrogen dipakai (bukan massa proton) agar massa elektron pada kedua ruas saling menghilangkan.</p>`
    },
    {
      question: 'Sebanyak 160 g zat radioaktif memiliki waktu paruh 5 hari. Berapa massa zat yang tersisa setelah 20 hari?',
      solution: r`\[ N = 160\left(\tfrac12\right)^{20/5} = 160 \times \tfrac{1}{16} = 10\ \text{g} \]`
    },
    {
      question: 'Kadar C-14 sebuah fosil tinggal 25% dari kadar pada makhluk hidup. Jika waktu paruh C-14 adalah 5730 tahun, berapa umur fosil tersebut?',
      solution: r`<p>\(25\% = \left(\tfrac12\right)^2\), artinya telah berlalu 2 waktu paruh.</p>\[ t = 2 \times 5730 = 11\,460\ \text{tahun} \]`
    }
  ],
  illustration: {
    caption: 'Kurva peluruhan: setiap satu waktu paruh, jumlah inti yang belum meluruh tinggal separuhnya.',
    svg: `<svg viewBox="0 0 520 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kurva peluruhan radioaktif">
  <line x1="60" y1="200" x2="490" y2="200" stroke="#475569" stroke-width="1.5"/>
  <line x1="60" y1="200" x2="60" y2="20" stroke="#475569" stroke-width="1.5"/>
  <path d="M60 30 C120 105 140 110 160 115 S230 150 260 157 S330 180 360 179 S430 190 460 189" fill="none" stroke="#2563eb" stroke-width="3"/>
  <g stroke="#94a3b8" stroke-dasharray="4 4"><line x1="160" y1="115" x2="160" y2="200"/><line x1="60" y1="115" x2="160" y2="115"/><line x1="260" y1="157" x2="260" y2="200"/><line x1="60" y1="157" x2="260" y2="157"/><line x1="360" y1="179" x2="360" y2="200"/><line x1="60" y1="179" x2="360" y2="179"/></g>
  <g font-size="12" fill="#334155"><text x="30" y="34">N₀</text><text x="20" y="119">N₀/2</text><text x="20" y="161">N₀/4</text><text x="20" y="183">N₀/8</text>
  <text x="160" y="218" text-anchor="middle">T½</text><text x="260" y="218" text-anchor="middle">2T½</text><text x="360" y="218" text-anchor="middle">3T½</text><text x="480" y="218" text-anchor="middle">t</text></g>
</svg>`
  },
  exercises: [
    { question: 'Inti yang memancarkan partikel alfa akan mengalami perubahan ...', options: ['A tetap, Z bertambah 1', 'A berkurang 4, Z berkurang 2', 'A berkurang 2, Z berkurang 4', 'A dan Z tetap'], answer: 1, explanation: r`Partikel alfa adalah \({}^4_2\text{He}\), sehingga nomor massa berkurang 4 dan nomor atom berkurang 2.` },
    { question: 'Setelah tiga kali waktu paruh, bagian zat radioaktif yang belum meluruh adalah ...', options: ['1/3', '1/6', '1/8', '1/9'], answer: 2, explanation: r`\((1/2)^3 = 1/8\).` },
    { question: 'Sinar radioaktif dengan daya tembus terbesar adalah ...', options: ['Alfa', 'Beta', 'Gamma', 'Semuanya sama'], answer: 2, explanation: 'Gamma berupa foton berenergi tinggi tanpa muatan dan massa, sehingga daya tembusnya paling besar.' }
  ],
  labNote: 'Amati peluruhan acak inti-inti radioaktif dan bandingkan dengan kurva teoretis waktu paruh.'
};
