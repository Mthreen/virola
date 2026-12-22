// Bab 6 - Pengantar Elektronika
const r = String.raw;

export default {
  description: r`Hampir semua perangkat modern, mulai dari ponsel hingga lampu jalan tenaga surya, bekerja berkat komponen semikonduktor. Bab ini memperkenalkan sifat bahan semikonduktor, cara kerja dioda dan LED, transistor sebagai saklar dan penguat, serta gerbang logika yang menjadi dasar komputer digital.`,
  objectives: [
    'Membedakan konduktor, isolator, dan semikonduktor berdasarkan teori pita energi.',
    'Menjelaskan semikonduktor tipe-n dan tipe-p hasil doping.',
    'Menganalisis karakteristik dioda pada bias maju dan bias mundur serta menghitung resistor pembatas LED.',
    'Menjelaskan transistor sebagai saklar dan penguat serta menghitung hubungan arus basis dan kolektor.',
    'Menentukan keluaran gerbang logika dasar menggunakan tabel kebenaran.'
  ],
  conceptMap: {
    center: 'Pengantar Elektronika',
    branches: [
      { label: 'Semikonduktor', children: ['Pita energi', 'Intrinsik', 'Tipe-n & tipe-p'] },
      { label: 'Dioda & LED', children: ['Sambungan p-n', 'Bias maju/mundur', 'Penyearah', 'LED'] },
      { label: 'Transistor', children: ['NPN & PNP', 'I_C = β I_B', 'Saklar & penguat'] },
      { label: 'Elektronika Digital', children: ['Sistem biner', 'AND, OR, NOT', 'NAND, NOR, XOR'] }
    ]
  },
  sections: [
    {
      id: 'b6-m1',
      html: r`
<p>Menurut <strong>teori pita energi</strong>, elektron dalam zat padat menempati pita valensi dan dapat berpindah ke pita konduksi untuk menghantarkan listrik. Jarak energi antara kedua pita disebut <strong>celah energi</strong> (\(E_g\)).</p>
<ul>
<li><strong>Konduktor</strong>: pita valensi dan konduksi bertumpang tindih, sehingga banyak elektron bebas.</li>
<li><strong>Isolator</strong>: celah energi besar (lebih dari sekitar 5 eV), elektron sulit naik ke pita konduksi.</li>
<li><strong>Semikonduktor</strong>: celah energi kecil, misalnya silikon sekitar 1,1 eV dan germanium sekitar 0,67 eV.</li>
</ul>
<p>Pada semikonduktor murni (<strong>intrinsik</strong>), sebagian elektron memperoleh energi termal dan naik ke pita konduksi, meninggalkan <strong>hole</strong> (lubang) bermuatan positif. Berbeda dengan logam, hambatan semikonduktor <em>turun</em> ketika suhu naik.</p>
<h3>Doping</h3>
<p>Konduktivitas semikonduktor ditingkatkan dengan menambahkan sedikit atom pengotor (doping):</p>
<ul>
<li><strong>Tipe-n</strong>: silikon (valensi 4) didoping atom valensi 5 seperti fosfor, arsen, atau antimon (atom donor). Pembawa muatan mayoritas adalah <strong>elektron</strong>.</li>
<li><strong>Tipe-p</strong>: silikon didoping atom valensi 3 seperti boron, aluminium, galium, atau indium (atom akseptor). Pembawa muatan mayoritas adalah <strong>hole</strong>.</li>
</ul>
<p>Secara keseluruhan, bahan tipe-n dan tipe-p tetap netral; yang berbeda adalah jenis pembawa muatan mayoritasnya.</p>`
    },
    {
      id: 'b6-m2',
      html: r`
<p>Dioda adalah sambungan semikonduktor tipe-p dan tipe-n. Di sekitar sambungan terbentuk <strong>daerah deplesi</strong> yang miskin pembawa muatan dan berperan sebagai penghalang potensial.</p>
<ul>
<li><strong>Bias maju</strong> (tipe-p ke kutub positif): daerah deplesi menyempit; arus mengalir besar setelah tegangan melewati <strong>tegangan ambang</strong> (sekitar 0,7 V untuk silikon dan 0,3 V untuk germanium).</li>
<li><strong>Bias mundur</strong> (tipe-p ke kutub negatif): daerah deplesi melebar; hanya arus bocor yang sangat kecil mengalir hingga tegangan dadal (breakdown).</li>
</ul>
<p>Karena hanya menghantar ke satu arah, dioda dipakai sebagai <strong>penyearah</strong> yang mengubah AC menjadi DC (penyearah setengah gelombang atau gelombang penuh). Dioda Zener dirancang bekerja pada daerah dadal untuk menstabilkan tegangan.</p>
<h3>LED (Light Emitting Diode)</h3>
<p>Pada LED yang diberi bias maju, elektron berekombinasi dengan hole dan melepaskan energi berupa foton. Warna cahaya bergantung pada celah energi bahan: makin besar celah energinya, makin pendek panjang gelombangnya. Tegangan maju LED berkisar sekitar 1,8 V (merah) hingga sekitar 3 V (biru/putih). LED harus dipasang dengan resistor pembatas arus:</p>
\[ R = \frac{V_s - V_F}{I_F} \]`
    },
    {
      id: 'b6-m3',
      html: r`
<p>Transistor bipolar (BJT) terdiri atas tiga lapisan semikonduktor: <strong>NPN</strong> atau <strong>PNP</strong>, dengan kaki emitor (E), basis (B), dan kolektor (C). Arus basis yang kecil mengendalikan arus kolektor yang jauh lebih besar.</p>
\[ I_E = I_B + I_C, \qquad I_C = \beta\,I_B \ \ (\text{daerah aktif}) \]
<p>\(\beta\) (atau \(h_{FE}\)) adalah penguatan arus, biasanya puluhan hingga ratusan.</p>
<h3>Tiga daerah kerja</h3>
<ul>
<li><strong>Cut-off (mati)</strong>: tegangan basis-emitor di bawah sekitar 0,7 V, sehingga \(I_B \approx 0\) dan \(I_C \approx 0\). Transistor seperti saklar terbuka.</li>
<li><strong>Aktif</strong>: \(I_C = \beta I_B\). Transistor berfungsi sebagai <strong>penguat</strong> sinyal, misalnya pada pengeras suara.</li>
<li><strong>Saturasi (jenuh)</strong>: arus kolektor dibatasi rangkaian, \(I_C \approx \dfrac{V_{CC} - V_{CE,\text{sat}}}{R_C}\), dengan \(V_{CE,\text{sat}} \approx 0{,}2\) V. Transistor seperti saklar tertutup.</li>
</ul>
<p>Rangkaian lampu otomatis berbasis LDR atau sensor sentuh memanfaatkan transistor sebagai saklar elektronik.</p>`
    },
    {
      id: 'b6-m4',
      html: r`
<p>Elektronika digital bekerja dengan dua keadaan: <strong>1</strong> (tinggi/menyala) dan <strong>0</strong> (rendah/mati). Rangkaian yang mengolah sinyal biner disebut <strong>gerbang logika</strong>.</p>
<table>
<tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>NAND</th><th>NOR</th><th>XOR</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
</table>
<ul>
<li><strong>AND</strong> (\(Y = A\cdot B\)): keluaran 1 hanya jika semua masukan 1.</li>
<li><strong>OR</strong> (\(Y = A + B\)): keluaran 1 jika minimal satu masukan 1.</li>
<li><strong>NOT</strong> (\(Y = \overline{A}\)): membalik masukan.</li>
<li><strong>NAND</strong> dan <strong>NOR</strong> adalah kebalikan AND dan OR. Keduanya disebut gerbang universal karena dapat menyusun gerbang lain.</li>
<li><strong>XOR</strong>: keluaran 1 jika masukan berbeda.</li>
</ul>
<p>Contoh penerapan: alarm mobil berbunyi jika (pintu terbuka) AND (sistem aktif). Gerbang logika disusun dari transistor yang bekerja sebagai saklar, dan miliaran di antaranya membentuk prosesor komputer.</p>`
    }
  ],
  formulas: [
    { name: 'Resistor pembatas LED', tex: r`R = \dfrac{V_s - V_F}{I_F}`, vars: [['Vₛ', 'tegangan sumber (V)'], ['V_F', 'tegangan maju LED (V)'], ['I_F', 'arus LED yang diinginkan (A)']] },
    { name: 'Arus transistor', tex: r`I_E = I_B + I_C, \quad I_C = \beta I_B`, vars: [['I_B, I_C, I_E', 'arus basis, kolektor, emitor (A)'], ['β', 'penguatan arus']] },
    { name: 'Arus jenuh kolektor', tex: r`I_{C,\text{sat}} \approx \dfrac{V_{CC} - 0{,}2}{R_C}`, vars: [['V_CC', 'tegangan catu (V)'], ['R_C', 'hambatan kolektor (Ω)']] },
    { name: 'Aljabar Boole', tex: r`\text{AND: } A\cdot B, \ \ \text{OR: } A+B, \ \ \text{NOT: } \overline{A}`, vars: [['', 'Masukan dan keluaran bernilai 0 atau 1']] }
  ],
  examples: [
    {
      question: 'LED merah dengan tegangan maju 2 V akan dinyalakan dari sumber 5 V dengan arus 20 mA. Berapa hambatan resistor pembatas yang diperlukan?',
      solution: r`\[ R = \frac{V_s - V_F}{I_F} = \frac{5 - 2}{0{,}02} = 150\ \Omega \]<p>Dalam praktik dipilih resistor standar terdekat yang nilainya sama atau sedikit lebih besar, misalnya 150 Ω atau 180 Ω.</p>`
    },
    {
      question: r`Transistor dengan \(\beta = 100\) bekerja di daerah aktif dengan arus basis 20 μA. Tentukan arus kolektor dan arus emitor.`,
      solution: r`\[ I_C = \beta I_B = 100(20\ \mu\text{A}) = 2\ \text{mA}, \qquad I_E = I_B + I_C = 2{,}02\ \text{mA} \]`
    },
    {
      question: r`Tentukan keluaran \(Y = (A\cdot B) + C\) untuk masukan A = 1, B = 0, C = 1.`,
      solution: r`<p>\(A\cdot B = 1\cdot 0 = 0\). Selanjutnya \(Y = 0 + 1 = 1\). Keluarannya <strong>1</strong>.</p>`
    }
  ],
  illustration: {
    caption: 'Sambungan p-n dengan daerah deplesi di tengahnya, serta simbol dioda: arus konvensional mengalir dari anoda (p) ke katoda (n) saat bias maju.',
    svg: `<svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sambungan p-n dan simbol dioda">
  <rect x="30" y="30" width="190" height="100" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
  <rect x="220" y="30" width="190" height="100" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <rect x="195" y="30" width="50" height="100" fill="#f1f5f9" stroke="#64748b" stroke-dasharray="4 3"/>
  <text x="110" y="24" font-size="13" font-weight="700" fill="#b91c1c">Tipe-p</text>
  <text x="300" y="24" font-size="13" font-weight="700" fill="#1d4ed8">Tipe-n</text>
  <text x="220" y="148" font-size="12" fill="#475569" text-anchor="middle">daerah deplesi</text>
  <g fill="none" stroke="#b91c1c" stroke-width="2"><circle cx="60" cy="60" r="7"/><circle cx="100" cy="95" r="7"/><circle cx="140" cy="55" r="7"/><circle cx="170" cy="100" r="7"/><circle cx="80" cy="110" r="7"/></g>
  <g fill="#1d4ed8"><circle cx="260" cy="60" r="6"/><circle cx="300" cy="100" r="6"/><circle cx="340" cy="55" r="6"/><circle cx="380" cy="95" r="6"/><circle cx="320" cy="75" r="6"/></g>
  <text x="430" y="62" font-size="11" fill="#334155">● elektron</text>
  <text x="430" y="82" font-size="11" fill="#334155">○ hole</text>
  <line x1="150" y1="185" x2="225" y2="185" stroke="#0f172a" stroke-width="2.5"/>
  <polygon points="225,168 225,202 255,185" fill="#0f172a"/>
  <line x1="257" y1="168" x2="257" y2="202" stroke="#0f172a" stroke-width="3"/>
  <line x1="257" y1="185" x2="330" y2="185" stroke="#0f172a" stroke-width="2.5"/>
  <text x="150" y="210" font-size="11" fill="#334155">anoda (p)</text>
  <text x="275" y="210" font-size="11" fill="#334155">katoda (n)</text>
</svg>`
  },
  exercises: [
    { question: 'Silikon murni didoping dengan boron (valensi 3). Semikonduktor yang terbentuk adalah ...', options: ['Tipe-n dengan elektron mayoritas', 'Tipe-p dengan hole mayoritas', 'Intrinsik', 'Konduktor logam'], answer: 1, explanation: 'Boron adalah atom akseptor (valensi 3) yang menciptakan hole, sehingga terbentuk semikonduktor tipe-p.' },
    { question: 'Keluaran gerbang NOR jika kedua masukannya 0 adalah ...', options: ['0', '1', 'Tidak tentu', 'Sama dengan masukan A'], answer: 1, explanation: 'OR dari 0 dan 0 adalah 0; NOR membaliknya menjadi 1.' },
    { question: 'Dioda silikon diberi bias maju 0,3 V. Yang terjadi adalah ...', options: ['Arus besar mengalir', 'Dioda rusak', 'Praktis belum ada arus karena belum melewati tegangan ambang ±0,7 V', 'Terjadi breakdown'], answer: 2, explanation: 'Dioda silikon mulai menghantar signifikan sekitar 0,7 V. Pada 0,3 V arusnya masih sangat kecil.' }
  ],
  labNote: 'Uji karakteristik LED, transistor sebagai saklar, dan tabel kebenaran gerbang logika.'
};
