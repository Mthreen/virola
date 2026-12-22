// Bab 4 - Arus Bolak-Balik (AC)
const r = String.raw;

export default {
  description: r`Listrik di rumah kita adalah arus bolak-balik (alternating current, AC): besar dan arahnya berubah secara sinusoidal, di Indonesia dengan frekuensi 50 Hz. Bab ini membahas cara menyatakan besaran AC, perilaku resistor, induktor, dan kapasitor terhadap AC, rangkaian RLC seri, resonansi yang dipakai pada penala radio, serta daya dan faktor daya.`,
  objectives: [
    'Menyatakan tegangan dan arus AC dalam fungsi sinus serta menghitung nilai maksimum, efektif, dan frekuensinya.',
    'Menjelaskan hubungan fase arus dan tegangan pada resistor, induktor, dan kapasitor.',
    'Menghitung reaktansi induktif, reaktansi kapasitif, dan impedansi rangkaian RLC seri.',
    'Menentukan frekuensi resonansi dan sifat rangkaian (induktif, kapasitif, resistif).',
    'Menghitung daya rata-rata dan faktor daya rangkaian AC.'
  ],
  conceptMap: {
    center: 'Arus Bolak-Balik',
    branches: [
      { label: 'Besaran Sinusoidal', children: ['V = Vₘ sin ωt', 'Nilai efektif', 'Frekuensi & periode'] },
      { label: 'Komponen AC', children: ['Resistor: sefase', 'Induktor: X_L = ωL', 'Kapasitor: X_C = 1/ωC'] },
      { label: 'Rangkaian RLC', children: ['Impedansi Z', 'Sudut fase φ', 'Resonansi'] },
      { label: 'Daya AC', children: ['P = V I cos φ', 'Faktor daya', 'Daya semu'] }
    ]
  },
  sections: [
    {
      id: 'b4-m1',
      html: r`
<p>Generator AC menghasilkan tegangan dan arus yang berubah secara sinusoidal terhadap waktu:</p>
\[ V = V_m \sin\omega t, \qquad I = I_m \sin(\omega t - \varphi), \qquad \omega = 2\pi f = \frac{2\pi}{T} \]
<p>\(V_m\) adalah tegangan maksimum (amplitudo), \(\omega\) kecepatan sudut, \(f\) frekuensi, dan \(\varphi\) beda fase antara arus dan tegangan.</p>
<h3>Nilai efektif</h3>
<p>Nilai efektif (rms) adalah nilai arus searah yang menghasilkan panas sama besar pada hambatan yang sama. Untuk bentuk sinus:</p>
\[ V_\text{ef} = \frac{V_m}{\sqrt2}, \qquad I_\text{ef} = \frac{I_m}{\sqrt2} \]
<p>Voltmeter dan amperemeter AC menunjukkan nilai efektif. Tegangan PLN 220 V adalah nilai efektif, sehingga tegangan maksimumnya \(220\sqrt2 \approx 311\) V. Tegangan puncak ke puncak \(V_{pp} = 2V_m\) dapat diamati pada osiloskop.</p>`
    },
    {
      id: 'b4-m2',
      html: r`
<p>Ketiga komponen dasar memberikan respons berbeda terhadap arus bolak-balik:</p>
<table>
<tr><th>Komponen</th><th>Hambatan efektif</th><th>Hubungan fase</th></tr>
<tr><td>Resistor \(R\)</td><td>\(R\)</td><td>Arus dan tegangan sefase</td></tr>
<tr><td>Induktor \(L\)</td><td>\(X_L = \omega L = 2\pi f L\)</td><td>Arus tertinggal 90° dari tegangan</td></tr>
<tr><td>Kapasitor \(C\)</td><td>\(X_C = \dfrac{1}{\omega C} = \dfrac{1}{2\pi f C}\)</td><td>Arus mendahului 90° dari tegangan</td></tr>
</table>
<p>Jembatan keledai yang sering dipakai: <strong>ELI</strong> (pada induktor L, tegangan E mendahului arus I) dan <strong>ICE</strong> (pada kapasitor C, arus I mendahului tegangan E).</p>
<p>Reaktansi induktif naik sebanding frekuensi, sedangkan reaktansi kapasitif turun bila frekuensi naik. Itulah sebabnya kapasitor "meloloskan" frekuensi tinggi dan induktor "meloloskan" frekuensi rendah; sifat ini dipakai pada filter suara (crossover) pengeras suara.</p>
<p>Hubungan fase digambarkan dengan <strong>diagram fasor</strong>: vektor berputar berlawanan arah jarum jam dengan kecepatan sudut \(\omega\); proyeksinya pada sumbu vertikal memberikan nilai sesaat.</p>`
    },
    {
      id: 'b4-m3',
      html: r`
<p>Pada rangkaian RLC seri, arus di setiap komponen sama, tetapi tegangannya berbeda fase. Tegangan total dan impedansi diperoleh dari penjumlahan fasor:</p>
\[ V = \sqrt{V_R^2 + (V_L - V_C)^2}, \qquad Z = \sqrt{R^2 + (X_L - X_C)^2} \]
\[ I = \frac{V}{Z}, \qquad \tan\varphi = \frac{X_L - X_C}{R} \]
<ul>
<li>\(X_L > X_C\): rangkaian bersifat <strong>induktif</strong>, tegangan mendahului arus.</li>
<li>\(X_L < X_C\): rangkaian bersifat <strong>kapasitif</strong>, arus mendahului tegangan.</li>
<li>\(X_L = X_C\): rangkaian bersifat <strong>resistif</strong> dan terjadi <strong>resonansi</strong>.</li>
</ul>
<h3>Resonansi</h3>
<p>Saat resonansi, impedansi minimum (\(Z = R\)) sehingga arus maksimum. Frekuensi resonansinya:</p>
\[ f_0 = \frac{1}{2\pi\sqrt{LC}} \]
<p>Penala radio memanfaatkan resonansi: dengan memutar kapasitor variabel, frekuensi resonansi rangkaian disamakan dengan frekuensi pemancar yang ingin didengar.</p>`
    },
    {
      id: 'b4-m4',
      html: r`
<p>Pada rangkaian AC, hanya resistor yang menyerap daya rata-rata; induktor dan kapasitor ideal hanya menyimpan lalu mengembalikan energi setiap siklus. Daya rata-rata (daya nyata) adalah:</p>
\[ P = V_\text{ef}\,I_\text{ef}\cos\varphi = I_\text{ef}^2 R \]
<p>Besaran \(\cos\varphi = \dfrac{R}{Z}\) disebut <strong>faktor daya</strong>. Hasil kali \(V_\text{ef} I_\text{ef}\) disebut daya semu (satuan volt-ampere, VA).</p>
<div class="note">Faktor daya yang rendah membuat arus lebih besar untuk daya nyata yang sama sehingga rugi panas di kabel meningkat. Industri memasang kapasitor bank untuk memperbaiki faktor daya beban induktif seperti motor listrik.</div>`
    }
  ],
  formulas: [
    { name: 'Tegangan sinusoidal', tex: r`V = V_m\sin\omega t, \quad \omega = 2\pi f`, vars: [['Vₘ', 'tegangan maksimum (V)'], ['ω', 'kecepatan sudut (rad/s)'], ['f', 'frekuensi (Hz)']] },
    { name: 'Nilai efektif', tex: r`V_\text{ef} = \dfrac{V_m}{\sqrt2}, \quad I_\text{ef} = \dfrac{I_m}{\sqrt2}`, vars: [['ef', 'nilai efektif (rms)']] },
    { name: 'Reaktansi', tex: r`X_L = \omega L, \quad X_C = \dfrac{1}{\omega C}`, vars: [['X_L', 'reaktansi induktif (Ω)'], ['X_C', 'reaktansi kapasitif (Ω)'], ['L', 'induktansi (H)'], ['C', 'kapasitas (F)']] },
    { name: 'Impedansi RLC seri', tex: r`Z = \sqrt{R^2 + (X_L - X_C)^2}`, vars: [['Z', 'impedansi (Ω)']] },
    { name: 'Sudut fase', tex: r`\tan\varphi = \dfrac{X_L - X_C}{R}`, vars: [['φ', 'beda fase tegangan terhadap arus']] },
    { name: 'Frekuensi resonansi', tex: r`f_0 = \dfrac{1}{2\pi\sqrt{LC}}`, vars: [['f₀', 'frekuensi resonansi (Hz)']] },
    { name: 'Daya rata-rata', tex: r`P = V_\text{ef} I_\text{ef}\cos\varphi = I_\text{ef}^2 R`, vars: [['cos φ', 'faktor daya = R/Z']] }
  ],
  examples: [
    {
      question: r`Tegangan sumber AC dinyatakan \(V = 311\sin(100\pi t)\) volt. Tentukan tegangan maksimum, frekuensi, dan tegangan efektifnya.`,
      solution: r`
<p>\(V_m = 311\) V dan \(\omega = 100\pi\) rad/s, sehingga \(f = \dfrac{\omega}{2\pi} = 50\) Hz.</p>
\[ V_\text{ef} = \frac{311}{\sqrt2} \approx 220\ \text{V} \]`
    },
    {
      question: r`Rangkaian RLC seri: \(R = 60\ \Omega\), \(L = 0{,}12\) H, \(C = 25\ \mu\)F, dihubungkan ke sumber \(V = 200\sin(1000t)\) volt. Tentukan impedansi, arus maksimum, sifat rangkaian, dan daya rata-rata.`,
      solution: r`
\[ X_L = \omega L = 1000(0{,}12) = 120\ \Omega, \qquad X_C = \frac{1}{\omega C} = \frac{1}{1000(25\times10^{-6})} = 40\ \Omega \]
\[ Z = \sqrt{60^2 + (120-40)^2} = \sqrt{3600 + 6400} = 100\ \Omega, \qquad I_m = \frac{200}{100} = 2\ \text{A} \]
<p>Karena \(X_L > X_C\), rangkaian bersifat <strong>induktif</strong>, dengan \(\tan\varphi = 80/60\) sehingga \(\varphi \approx 53^\circ\) dan \(\cos\varphi = 0{,}6\).</p>
\[ P = I_\text{ef}^2 R = \left(\frac{2}{\sqrt2}\right)^2 (60) = 120\ \text{W} \]`
    },
    {
      question: r`Rangkaian LC memiliki \(L = 0{,}1\) H dan \(C = 10\ \mu\)F. Tentukan frekuensi resonansinya.`,
      solution: r`
\[ \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{(0{,}1)(10^{-5})}} = \frac{1}{10^{-3}} = 1000\ \text{rad/s} \]
\[ f_0 = \frac{\omega_0}{2\pi} \approx 159\ \text{Hz} \]`
    }
  ],
  illustration: {
    caption: 'Pada induktor murni, kurva arus (merah) tertinggal seperempat periode (90°) dari kurva tegangan (biru).',
    svg: `<svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik tegangan dan arus AC">
  <line x1="40" y1="110" x2="500" y2="110" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="40" y1="20" x2="40" y2="200" stroke="#94a3b8" stroke-width="1.5"/>
  <path d="M40 110 Q90 -10 140 110 T240 110 T340 110 T440 110" fill="none" stroke="#2563eb" stroke-width="3"/>
  <path d="M90 110 Q140 -10 190 110 T290 110 T390 110 T490 110" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 4"/>
  <text x="445" y="40" font-size="13" fill="#1d4ed8" font-weight="700">V(t)</text>
  <text x="445" y="60" font-size="13" fill="#b91c1c" font-weight="700">I(t)</text>
  <text x="490" y="128" font-size="12" fill="#475569">t</text>
  <line x1="90" y1="50" x2="140" y2="50" stroke="#0f172a" stroke-width="1.2"/>
  <text x="96" y="44" font-size="11" fill="#0f172a">90°</text>
</svg>`
  },
  exercises: [
    { question: 'Voltmeter AC menunjukkan 220 V. Tegangan maksimum sumber tersebut kira-kira ...', options: ['156 V', '220 V', '311 V', '440 V'], answer: 2, explanation: r`Voltmeter menunjukkan nilai efektif: \(V_m = V_\text{ef}\sqrt2 = 220 \times 1{,}414 \approx 311\) V.` },
    { question: 'Pada induktor murni yang dialiri arus AC, arus ...', options: ['Sefase dengan tegangan', 'Mendahului tegangan 90°', 'Tertinggal 90° dari tegangan', 'Berlawanan fase 180°'], answer: 2, explanation: 'Pada induktor (ELI), tegangan mendahului arus 90°, artinya arus tertinggal 90°.' },
    { question: 'Jika frekuensi sumber dinaikkan, reaktansi kapasitif ...', options: ['Bertambah', 'Berkurang', 'Tetap', 'Menjadi nol'], answer: 1, explanation: r`\(X_C = 1/(2\pi f C)\) berbanding terbalik dengan frekuensi, sehingga mengecil saat frekuensi naik.` }
  ],
  labNote: 'Ubah frekuensi, R, L, dan C untuk mengamati impedansi, beda fase, dan kurva resonansi rangkaian RLC.'
};
