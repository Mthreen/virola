// Bab 1 - Listrik Statis
// Rumus ditulis dalam LaTeX: \( ... \) inline, \[ ... \] blok.
const r = String.raw;

export default {
  description: r`Listrik statis mempelajari muatan listrik yang diam beserta gaya, medan, dan energi yang ditimbulkannya. Konsep ini menjelaskan fenomena sehari-hari seperti rambut yang tertarik oleh penggaris plastik, sambaran petir, hingga cara kerja kapasitor pada kamera dan defibrilator.`,
  objectives: [
    'Menjelaskan sifat muatan listrik dan hukum kekekalan muatan.',
    'Menghitung gaya Coulomb antara dua atau lebih muatan titik.',
    'Menentukan kuat medan listrik dan menerapkan hukum Gauss secara kualitatif dan kuantitatif sederhana.',
    'Menghitung energi potensial listrik, potensial listrik, dan usaha memindahkan muatan.',
    'Menganalisis kapasitas kapasitor serta rangkaian seri dan paralel kapasitor.'
  ],
  conceptMap: {
    center: 'Listrik Statis',
    branches: [
      { label: 'Muatan Listrik', children: ['Positif & negatif', 'Kekekalan muatan', 'Hukum Coulomb'] },
      { label: 'Medan Listrik', children: ['Kuat medan E = F/q', 'Garis gaya', 'Hukum Gauss'] },
      { label: 'Energi & Potensial', children: ['Energi potensial Ep', 'Potensial V', 'Usaha W = qΔV'] },
      { label: 'Kapasitor', children: ['C = Q/V', 'Keping sejajar', 'Seri & paralel', 'Energi tersimpan'] }
    ]
  },
  sections: [
    {
      id: 'b1-m1',
      html: r`
<p>Muatan listrik adalah sifat dasar partikel. Proton bermuatan positif \(+e\), elektron bermuatan negatif \(-e\), dengan \(e = 1{,}6 \times 10^{-19}\) C. Benda menjadi bermuatan karena kelebihan atau kekurangan elektron, misalnya melalui penggosokan atau induksi. Jumlah muatan total dalam sistem tertutup selalu tetap (<strong>hukum kekekalan muatan</strong>).</p>
<p>Muatan sejenis tolak-menolak, muatan berlawanan jenis tarik-menarik. Charles-Augustin de Coulomb menemukan bahwa besar gaya antara dua muatan titik sebanding dengan hasil kali muatan dan berbanding terbalik dengan kuadrat jaraknya:</p>
\[ F = k\,\frac{|q_1 q_2|}{r^2}, \qquad k = \frac{1}{4\pi\varepsilon_0} \approx 9 \times 10^{9}\ \text{N m}^2/\text{C}^2 \]
<p>Gaya Coulomb adalah besaran <strong>vektor</strong>. Jika ada lebih dari dua muatan, gaya total pada satu muatan diperoleh dengan menjumlahkan vektor gaya dari setiap muatan lain (prinsip superposisi).</p>
<div class="note"><strong>Perhatikan:</strong> karena bergantung pada \(1/r^2\), jika jarak dijadikan dua kali semula, gaya menjadi seperempatnya.</div>`
    },
    {
      id: 'b1-m2',
      html: r`
<p>Medan listrik adalah daerah di sekitar muatan yang masih dipengaruhi gaya listrik. Kuat medan listrik didefinisikan sebagai gaya per satuan muatan uji positif:</p>
\[ \vec{E} = \frac{\vec{F}}{q_0} \quad\Rightarrow\quad E = k\,\frac{|Q|}{r^2} \]
<p>Arah medan menjauhi muatan positif dan menuju muatan negatif. Medan digambarkan dengan <strong>garis gaya listrik</strong>: semakin rapat garisnya, semakin kuat medannya, dan garis tidak pernah berpotongan.</p>
<h3>Fluks dan hukum Gauss</h3>
<p>Fluks listrik \(\Phi\) menyatakan banyaknya garis medan yang menembus suatu permukaan: \(\Phi = E A \cos\theta\). Hukum Gauss menyatakan bahwa fluks total yang menembus permukaan tertutup sebanding dengan muatan yang dilingkupinya:</p>
\[ \Phi = \oint \vec{E}\cdot d\vec{A} = \frac{Q_\text{dalam}}{\varepsilon_0} \]
<p>Hukum Gauss memudahkan perhitungan medan untuk benda simetris. Contoh: pada bola konduktor bermuatan \(Q\) berjari-jari \(R\), medan di dalam bola bernilai nol, sedangkan di luar bola (\(r \ge R\)) sama dengan medan muatan titik \(E = kQ/r^2\). Medan di antara dua keping sejajar bermuatan berlawanan bernilai homogen \(E = \sigma/\varepsilon_0\), dengan \(\sigma = Q/A\) rapat muatan.</p>`
    },
    {
      id: 'b1-m3',
      html: r`
<p>Gaya Coulomb adalah gaya konservatif, sehingga sistem muatan memiliki <strong>energi potensial listrik</strong>:</p>
\[ E_p = k\,\frac{q_1 q_2}{r} \]
<p>Tanda muatan ikut diperhitungkan: \(E_p\) positif untuk muatan sejenis, negatif untuk muatan berlawanan. <strong>Potensial listrik</strong> adalah energi potensial per satuan muatan dan merupakan besaran skalar:</p>
\[ V = \frac{E_p}{q} = k\,\frac{Q}{r} \]
<p>Potensial oleh beberapa muatan dijumlahkan secara aljabar (bukan vektor). Usaha untuk memindahkan muatan \(q\) dari titik A ke titik B sama dengan perubahan energi potensialnya:</p>
\[ W_{A\to B} = q\,(V_B - V_A) = q\,\Delta V \]
<p>Pada medan homogen di antara dua keping, beda potensial dan kuat medan dihubungkan oleh \(V = E\,d\), dengan \(d\) jarak antarkeping. Satuan potensial adalah volt (1 V = 1 J/C).</p>`
    },
    {
      id: 'b1-m4',
      html: r`
<p>Kapasitor adalah komponen penyimpan muatan dan energi listrik, umumnya terdiri atas dua keping konduktor yang dipisahkan bahan isolator (dielektrik). Kapasitas kapasitor:</p>
\[ C = \frac{Q}{V}, \qquad C_{\text{keping sejajar}} = \kappa\,\varepsilon_0\,\frac{A}{d} \]
<p>dengan \(\kappa\) konstanta dielektrik (\(\kappa = 1\) untuk udara/vakum). Satuan kapasitas adalah farad (F); nilai praktis biasanya dalam μF, nF, atau pF.</p>
<h3>Rangkaian kapasitor</h3>
<ul>
<li><strong>Seri:</strong> muatan tiap kapasitor sama, \(\dfrac{1}{C_s} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \cdots\)</li>
<li><strong>Paralel:</strong> tegangan tiap kapasitor sama, \(C_p = C_1 + C_2 + \cdots\)</li>
</ul>
<p>Energi yang tersimpan dalam kapasitor:</p>
\[ W = \tfrac{1}{2} C V^2 = \tfrac{1}{2} Q V = \frac{Q^2}{2C} \]
<div class="note">Kapasitor dipakai pada lampu kilat kamera, defibrilator jantung, penyearah catu daya, dan sensor layar sentuh kapasitif.</div>`
    }
  ],
  formulas: [
    { name: 'Hukum Coulomb', tex: r`F = k\,\dfrac{|q_1 q_2|}{r^2}`, vars: [['F', 'gaya Coulomb (N)'], ['k', '9 × 10⁹ N m²/C²'], ['q₁, q₂', 'muatan (C)'], ['r', 'jarak antarmuatan (m)']] },
    { name: 'Kuat medan listrik', tex: r`E = \dfrac{F}{q_0} = k\,\dfrac{Q}{r^2}`, vars: [['E', 'kuat medan (N/C)'], ['Q', 'muatan sumber (C)'], ['q₀', 'muatan uji (C)']] },
    { name: 'Hukum Gauss', tex: r`\Phi = E A\cos\theta = \dfrac{Q_\text{dalam}}{\varepsilon_0}`, vars: [['Φ', 'fluks listrik (N m²/C)'], ['A', 'luas permukaan (m²)'], ['ε₀', '8,85 × 10⁻¹² C²/N m²']] },
    { name: 'Potensial & energi potensial', tex: r`V = k\,\dfrac{Q}{r}, \quad E_p = k\,\dfrac{q_1 q_2}{r}`, vars: [['V', 'potensial listrik (V)'], ['Eₚ', 'energi potensial (J)']] },
    { name: 'Usaha listrik', tex: r`W = q\,\Delta V`, vars: [['W', 'usaha (J)'], ['ΔV', 'beda potensial (V)']] },
    { name: 'Kapasitor keping sejajar', tex: r`C = \kappa\,\varepsilon_0\,\dfrac{A}{d}, \quad W = \tfrac12 C V^2`, vars: [['C', 'kapasitas (F)'], ['κ', 'konstanta dielektrik'], ['d', 'jarak keping (m)'], ['W', 'energi tersimpan (J)']] }
  ],
  examples: [
    {
      question: r`Dua muatan \(q_1 = +4\ \mu\text{C}\) dan \(q_2 = -6\ \mu\text{C}\) terpisah sejauh 30 cm. Tentukan besar dan jenis gaya Coulomb di antara keduanya.`,
      solution: r`
<p>Diketahui \(q_1 = 4\times10^{-6}\) C, \(|q_2| = 6\times10^{-6}\) C, \(r = 0{,}3\) m.</p>
\[ F = k\frac{|q_1 q_2|}{r^2} = \frac{(9\times10^9)(4\times10^{-6})(6\times10^{-6})}{(0{,}3)^2} = \frac{0{,}216}{0{,}09} = 2{,}4\ \text{N} \]
<p>Karena muatannya berlawanan jenis, gaya bersifat <strong>tarik-menarik</strong> sebesar 2,4 N.</p>`
    },
    {
      question: r`Sebuah muatan titik \(Q = +8\) nC. Tentukan kuat medan listrik di titik P yang berjarak 20 cm dari muatan tersebut.`,
      solution: r`
\[ E = k\frac{Q}{r^2} = \frac{(9\times10^9)(8\times10^{-9})}{(0{,}2)^2} = \frac{72}{0{,}04} = 1800\ \text{N/C} \]
<p>Arah medan di P menjauhi \(Q\) karena \(Q\) bermuatan positif.</p>`
    },
    {
      question: r`Kapasitor keping sejajar berudara memiliki luas keping 200 cm² dan jarak antarkeping 1 mm. Kapasitor dihubungkan ke sumber 100 V. Hitung kapasitas, muatan, dan energi yang tersimpan.`,
      solution: r`
<p>\(A = 2\times10^{-2}\) m², \(d = 10^{-3}\) m.</p>
\[ C = \varepsilon_0\frac{A}{d} = \frac{(8{,}85\times10^{-12})(2\times10^{-2})}{10^{-3}} = 1{,}77\times10^{-10}\ \text{F} = 177\ \text{pF} \]
\[ Q = CV = 1{,}77\times10^{-8}\ \text{C}, \qquad W = \tfrac12 CV^2 = 8{,}85\times10^{-7}\ \text{J} \]`
    }
  ],
  illustration: {
    caption: 'Garis gaya listrik di antara muatan positif dan negatif: garis keluar dari muatan positif dan masuk ke muatan negatif.',
    svg: `<svg viewBox="0 0 520 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Garis gaya listrik dua muatan">
  <defs><marker id="ar1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2563eb"/></marker></defs>
  <g fill="none" stroke="#93c5fd" stroke-width="2" marker-end="url(#ar1)">
    <path d="M168 120 L352 120"/>
    <path d="M160 102 C220 40 300 40 360 102"/>
    <path d="M160 138 C220 200 300 200 360 138"/>
    <path d="M150 92 C200 -10 320 -10 370 92"/>
    <path d="M150 148 C200 250 320 250 370 148"/>
    <path d="M132 120 L60 120"/>
    <path d="M140 100 L80 50"/>
    <path d="M140 140 L80 190"/>
  </g>
  <circle cx="150" cy="120" r="22" fill="#dc2626"/><text x="150" y="128" text-anchor="middle" fill="#fff" font-size="24" font-weight="700">+</text>
  <circle cx="370" cy="120" r="22" fill="#2563eb"/><text x="370" y="127" text-anchor="middle" fill="#fff" font-size="26" font-weight="700">−</text>
  <text x="150" y="168" text-anchor="middle" font-size="13" fill="#334155">+q</text>
  <text x="370" y="168" text-anchor="middle" font-size="13" fill="#334155">−q</text>
</svg>`
  },
  exercises: [
    { question: r`Dua muatan titik saling tarik dengan gaya \(F\). Jika jaraknya dijadikan dua kali semula, gayanya menjadi ...`, options: [r`\(4F\)`, r`\(2F\)`, r`\(F/2\)`, r`\(F/4\)`], answer: 3, explanation: r`Gaya Coulomb sebanding dengan \(1/r^2\). Jarak \(2r\) membuat gaya menjadi \(F/2^2 = F/4\).` },
    { question: r`Tiga kapasitor 2 μF, 3 μF, dan 6 μF disusun seri. Kapasitas penggantinya adalah ...`, options: ['11 μF', '1 μF', '3 μF', '0,5 μF'], answer: 1, explanation: r`\(\frac{1}{C_s} = \frac12+\frac13+\frac16 = \frac{3+2+1}{6} = 1\), sehingga \(C_s = 1\ \mu\text{F}\).` },
    { question: r`Usaha untuk memindahkan muatan 2 μC melalui beda potensial 50 V adalah ...`, options: [r`\(1\times10^{-4}\) J`, r`\(25\) J`, r`\(4\times10^{-8}\) J`, r`\(100\) J`], answer: 0, explanation: r`\(W = q\Delta V = (2\times10^{-6})(50) = 1\times10^{-4}\) J.` }
  ],
  labNote: 'Selidiki bagaimana besar muatan dan jarak memengaruhi gaya Coulomb serta pola medan listrik.'
};
