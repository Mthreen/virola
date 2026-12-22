// ==========================================================
// VIROLA - labs/index.js
// Daftar simulasi + panduan praktikum (teori, langkah kerja,
// penyederhanaan model, pertanyaan analisis).
// ==========================================================

const r = String.raw;

const loaders = {
  'gaya-coulomb': () => import('./coulomb.js'),
  'rangkaian-dc': () => import('./dcCircuit.js'),
  'medan-magnet': () => import('./magnetism.js'),
  'rangkaian-rlc': () => import('./acCircuit.js'),
  'spektrum-em': () => import('./emWave.js'),
  'elektronika-dasar': () => import('./electronics.js'),
  'relativitas-khusus': () => import('./relativity.js'),
  'efek-fotolistrik': () => import('./photoelectric.js'),
  'peluruhan-radioaktif': () => import('./radioactivity.js')
};

export async function loadLab(slug) {
  const loader = loaders[slug];
  if (!loader) return null;
  return (await loader()).default;
}

export const LAB_GUIDES = {
  'gaya-coulomb': {
    title: 'Gaya Coulomb dan Medan Listrik',
    theory: r`<p>Besar gaya antara dua muatan titik dinyatakan oleh hukum Coulomb \(F = k\dfrac{|q_1q_2|}{r^2}\). Gaya bersifat tolak-menolak untuk muatan sejenis dan tarik-menarik untuk muatan berlawanan jenis. Medan listrik total di suatu titik adalah jumlah vektor medan dari setiap muatan, \(\vec E = \vec E_1 + \vec E_2\).</p>`,
    steps: [
      'Atur q₁ = +4 μC dan q₂ = −6 μC. Catat gaya untuk jarak 10, 20, 30, 40, dan 50 cm.',
      'Kembalikan jarak ke 30 cm, lalu ubah q₁ menjadi 2, 4, 6, dan 8 μC. Catat setiap hasil.',
      'Tekan Mulai dan amati arah gerak partikel uji positif (kuning) serta arah vektor medan.',
      'Ubah kedua muatan menjadi sejenis dan amati perubahan pola medan serta arah gaya.'
    ],
    model: ['Muatan dianggap muatan titik di udara/vakum (k = 9 × 10⁹ N m²/C²).', 'Partikel uji hanya menunjukkan arah medan, tidak memengaruhi muatan sumber.', 'Gambar vektor medan menunjukkan arah; kecerahannya menunjukkan kuat medan secara kualitatif.'],
    questions: [
      'Bagaimana perubahan gaya ketika jarak dijadikan dua kali semula? Buktikan dengan data Anda.',
      'Bagaimana hubungan antara besar q₁ dan gaya Coulomb ketika jarak tetap?',
      'Mengapa garis medan keluar dari muatan positif dan masuk ke muatan negatif?',
      'Di manakah titik dengan kuat medan nol jika kedua muatan sejenis dan sama besar?'
    ]
  },
  'rangkaian-dc': {
    title: 'Rangkaian Seri dan Paralel',
    theory: r`<p>Hukum Ohm menyatakan \(V = IR\). Pada rangkaian seri arus sama dan \(R_s = R_1 + R_2 + R_3\); pada rangkaian paralel tegangan sama dan \(\dfrac{1}{R_p} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dfrac{1}{R_3}\). Hukum I Kirchhoff menjamin arus total sama dengan jumlah arus cabang.</p>`,
    steps: [
      'Pilih susunan Seri. Catat arus untuk tegangan 3, 6, 9, 12, dan 15 V.',
      'Ganti susunan menjadi Paralel tanpa mengubah hambatan, lalu ulangi langkah 1.',
      'Bandingkan tegangan dan arus pada R₁, R₂, R₃ di kedua susunan.',
      'Tekan Mulai untuk melihat aliran arus; amati cabang mana yang arusnya paling cepat.'
    ],
    model: ['Baterai ideal (hambatan dalam nol) dan kabel tanpa hambatan.', 'Amperemeter dan voltmeter ideal.', 'Kecepatan titik kuning hanya menggambarkan besar arus secara kualitatif, bukan kecepatan elektron sebenarnya (kecepatan hanyut elektron sangat kecil).'],
    questions: [
      'Bagaimana bentuk grafik I terhadap V? Apa arti kemiringannya?',
      'Susunan mana yang menghasilkan hambatan pengganti lebih kecil? Jelaskan mengapa.',
      'Pada susunan paralel, resistor manakah yang dialiri arus terbesar? Mengapa?',
      'Mengapa instalasi listrik rumah menggunakan susunan paralel?'
    ]
  },
  'medan-magnet': {
    title: 'Medan Magnet dan Gaya Lorentz',
    theory: r`<p>Induksi magnetik di sekitar kawat lurus panjang \(B = \dfrac{\mu_0 I}{2\pi a}\). Partikel bermuatan yang bergerak tegak lurus medan homogen mengalami gaya Lorentz \(F = qvB\) yang berperan sebagai gaya sentripetal, sehingga lintasannya melingkar dengan jari-jari \(R = \dfrac{mv}{qB}\).</p>`,
    steps: [
      'Pada I = 10 A, catat B untuk jarak a = 2, 4, 6, 8, dan 10 cm.',
      'Pada a = 5 cm, ubah arus menjadi 5, 10, 15, dan 20 A; catat B.',
      'Tekan Mulai. Bandingkan arah putaran proton dan elektron.',
      'Ubah B dan v, lalu amati perubahan jari-jari lintasan pada hasil pengamatan.'
    ],
    model: ['Kawat dianggap sangat panjang dan lurus.', 'Medan pada panel kanan homogen dan masuk bidang gambar.', 'Gerak partikel non-relativistik; gaya gravitasi diabaikan.', 'Animasi diperlambat dan ukuran lintasan diskalakan agar terlihat; nilai sebenarnya tertera pada hasil pengamatan.'],
    questions: [
      'Bagaimana hubungan B dengan jarak a? Apakah berbanding terbalik dengan a atau a²?',
      'Mengapa proton dan elektron berputar dengan arah berlawanan?',
      'Apa yang terjadi pada jari-jari lintasan jika kuat medan B dijadikan dua kali?',
      'Mengapa gaya Lorentz tidak mengubah kelajuan partikel?'
    ]
  },
  'rangkaian-rlc': {
    title: 'Rangkaian RLC Seri dan Resonansi',
    theory: r`<p>Reaktansi induktif \(X_L = 2\pi f L\) dan reaktansi kapasitif \(X_C = \dfrac{1}{2\pi f C}\). Impedansi rangkaian seri \(Z = \sqrt{R^2 + (X_L - X_C)^2}\) dan beda fase \(\tan\varphi = \dfrac{X_L - X_C}{R}\). Resonansi terjadi saat \(X_L = X_C\), yaitu pada \(f_0 = \dfrac{1}{2\pi\sqrt{LC}}\).</p>`,
    steps: [
      'Dengan nilai awal, catat data untuk frekuensi 20, 40, 60, 80, 100, 150, dan 200 Hz.',
      'Cari frekuensi yang menghasilkan arus terbesar dan bandingkan dengan f₀ teori.',
      'Tekan Mulai, lalu amati diagram fasor pada keadaan induktif, kapasitif, dan resonansi.',
      'Perbesar R dan amati perubahan tinggi dan lebar puncak kurva resonansi.'
    ],
    model: ['Komponen ideal: induktor tanpa hambatan kawat, kapasitor tanpa kebocoran.', 'Sumber tegangan sinusoidal ideal.', 'Animasi fasor dan gelombang diperlambat; panjang fasor arus hanya relatif.'],
    questions: [
      'Bagaimana X_L dan X_C berubah ketika frekuensi dinaikkan?',
      'Pada frekuensi berapa arus maksimum? Apakah sesuai dengan f₀ = 1/(2π√LC)?',
      'Kapan rangkaian bersifat induktif dan kapan bersifat kapasitif? Jelaskan dari diagram fasor.',
      'Bagaimana pengaruh hambatan R terhadap kurva resonansi?'
    ]
  },
  'spektrum-em': {
    title: 'Spektrum Gelombang Elektromagnetik',
    theory: r`<p>Semua gelombang elektromagnetik merambat dengan kelajuan \(c = \lambda f = 3\times10^8\) m/s di ruang hampa. Energi tiap foton \(E = hf = \dfrac{hc}{\lambda}\). Amplitudo medan listrik dan magnet dihubungkan oleh \(E_m = cB_m\), dan intensitas rata-ratanya \(\bar I = \dfrac{E_m^2}{2\mu_0 c}\).</p>`,
    steps: [
      'Geser frekuensi dari gelombang radio hingga sinar gamma dan catat satu data untuk setiap jenis gelombang.',
      'Amati perubahan panjang gelombang dan energi foton pada setiap catatan.',
      'Tekan Mulai untuk melihat gelombang E dan B yang merambat dan saling tegak lurus.',
      'Ubah amplitudo Eₘ dan amati perubahan Bₘ serta intensitas.'
    ],
    model: ['Gelombang bidang di ruang hampa.', 'Batas antarjenis gelombang adalah perkiraan; buku berbeda dapat memakai batas sedikit berbeda.', 'Panjang gelombang pada animasi diskalakan secara logaritmik karena rentang sebenarnya sangat lebar.'],
    questions: [
      'Bagaimana hubungan panjang gelombang dengan frekuensi berdasarkan data Anda?',
      'Mengapa sinar-X dan gamma lebih berbahaya daripada gelombang radio, padahal kelajuannya sama?',
      'Jika Eₘ dijadikan dua kali, berapa kali intensitasnya berubah?',
      'Sebutkan satu penerapan dari tiga jenis gelombang yang Anda catat.'
    ]
  },
  'elektronika-dasar': {
    title: 'Dioda, LED, Transistor, dan Gerbang Logika',
    theory: r`<p>LED menghantarkan arus pada bias maju setelah tegangannya melewati tegangan maju \(V_F\), dengan arus \(I = \dfrac{V_s - V_F}{R}\). Transistor NPN bekerja sebagai saklar: cut-off jika \(V_{BE} < 0{,}7\) V, aktif dengan \(I_C = \beta I_B\), dan saturasi ketika \(I_C\) dibatasi oleh \(R_C\). Gerbang logika mengolah masukan biner 0 dan 1 sesuai tabel kebenaran.</p>`,
    steps: [
      'Mode Dioda/LED: catat arus untuk Vₛ = 1, 2, 3, 4, dan 5 V. Ulangi dengan bias mundur.',
      'Mode Transistor: naikkan V_BB dari 0 hingga 5 V secara bertahap; catat I_B dan I_C, lalu tentukan daerah kerjanya.',
      'Mode Gerbang logika: untuk setiap gerbang, catat keempat kombinasi masukan untuk menyusun tabel kebenaran.',
      'Bandingkan hasil Anda dengan tabel kebenaran pada materi.'
    ],
    model: ['LED dimodelkan dengan tegangan ambang tetap; arus bocor pada bias mundur diabaikan.', 'Nilai tegangan maju LED adalah perkiraan tipikal dan berbeda antarprodusen.', 'Transistor: V_BE ≈ 0,7 V, V_CE(sat) ≈ 0,2 V, dan β dianggap konstan.', 'Mengganti mode percobaan mengosongkan tabel data.'],
    questions: [
      'Pada tegangan berapa LED mulai menyala? Bagaimana pengaruh warna LED?',
      'Mengapa LED tidak menyala saat dipasang bias mundur?',
      'Jelaskan perbedaan daerah cut-off, aktif, dan saturasi berdasarkan data transistor Anda.',
      'Gerbang apa yang cocok untuk alarm yang berbunyi hanya jika dua sensor aktif bersamaan?'
    ]
  },
  'relativitas-khusus': {
    title: 'Dilatasi Waktu, Kontraksi Panjang, dan Energi Relativistik',
    theory: r`<p>Faktor Lorentz \(\gamma = \dfrac{1}{\sqrt{1 - v^2/c^2}}\). Selang waktu bagi pengamat yang bergerak relatif \(\Delta t = \gamma\Delta t_0\), panjang benda yang bergerak \(L = L_0/\gamma\), dan energi kinetik relativistik \(E_k = (\gamma - 1)m_0c^2\).</p>`,
    steps: [
      'Catat γ, Δt, dan L untuk v = 0,1c; 0,3c; 0,5c; 0,7c; 0,9c; dan 0,99c.',
      'Tekan Mulai dan bandingkan laju kedua jam.',
      'Amati panjang pesawat terhadap garis putus-putus (panjang proper).',
      'Pilih elektron dan bandingkan energi kinetik relativistik dengan energi kinetik klasik pada kecepatan rendah dan tinggi.'
    ],
    model: ['Pesawat bergerak lurus beraturan; percepatan saat berangkat atau berbalik diabaikan.', 'Kecepatan maksimum dibatasi 0,99c karena benda bermassa tidak dapat mencapai c.', 'Gerak pesawat pada animasi tidak berskala; yang diskalakan adalah panjangnya.'],
    questions: [
      'Pada kecepatan berapa efek relativistik mulai terlihat jelas (γ > 1,1)?',
      'Mengapa jam di pesawat tampak berjalan lebih lambat bagi pengamat di Bumi?',
      'Apakah tinggi pesawat (tegak lurus arah gerak) ikut memendek? Jelaskan.',
      'Kapan energi kinetik klasik ½m₀v² masih cukup akurat? Gunakan data Anda.'
    ]
  },
  'efek-fotolistrik': {
    title: 'Efek Fotolistrik',
    theory: r`<p>Menurut Einstein, satu foton memberikan seluruh energinya \(hf\) kepada satu elektron: \(hf = W_0 + E_{k,\text{maks}}\). Elektron hanya terlepas jika \(f > f_0 = W_0/h\). Potensial henti memenuhi \(eV_0 = E_{k,\text{maks}}\). Intensitas cahaya menentukan jumlah foton, sehingga memengaruhi arus, bukan energi kinetik.</p>`,
    steps: [
      'Pilih logam natrium. Catat data untuk λ = 200, 300, 400, 450, 500, dan 550 nm.',
      'Tentukan panjang gelombang terbesar yang masih melepaskan elektron (λ₀).',
      'Pada λ = 400 nm, ubah intensitas dan amati jumlah elektron serta energi kinetik maksimum.',
      'Turunkan V hingga arus menjadi nol untuk menemukan potensial henti, lalu bandingkan dengan V₀ teori.',
      'Ulangi dengan logam lain dan bandingkan kemiringan grafiknya.'
    ],
    model: ['Fungsi kerja logam adalah nilai pendekatan; sumber lain dapat sedikit berbeda.', 'Energi kinetik elektron dianggap tersebar merata dari 0 hingga Eₖ maks.', 'Arus ditampilkan dalam satuan relatif terhadap arus jenuh pada intensitas 100%.', 'Elektron biru bergerak menuju anoda; elektron merah berbalik karena tegangan penghambat.'],
    questions: [
      'Apakah cahaya yang sangat terang tetapi frekuensinya di bawah f₀ dapat melepaskan elektron? Jelaskan.',
      'Bagaimana pengaruh intensitas terhadap arus dan energi kinetik maksimum?',
      'Tentukan nilai konstanta Planck dari kemiringan grafik Eₖ terhadap f.',
      'Mengapa logam yang berbeda memiliki frekuensi ambang yang berbeda?'
    ]
  },
  'peluruhan-radioaktif': {
    title: 'Peluruhan Radioaktif dan Waktu Paruh',
    theory: r`<p>Jumlah inti yang belum meluruh mengikuti \(N = N_0\left(\tfrac12\right)^{t/T_{1/2}} = N_0e^{-\lambda t}\), dengan \(\lambda = \dfrac{0{,}693}{T_{1/2}}\). Aktivitas \(A = \lambda N\) menurun dengan pola yang sama. Setiap inti meluruh secara acak, tetapi untuk jumlah yang besar polanya dapat diramalkan.</p>`,
    steps: [
      'Atur N₀ = 400 dan T½ = 5 s. Tekan Mulai.',
      'Tekan Catat data kira-kira pada t = 5, 10, 15, dan 20 s (boleh dijeda terlebih dahulu).',
      'Bandingkan N simulasi dan N teori pada setiap waktu paruh.',
      'Tekan Reset, lalu ulangi dengan N₀ = 100 dan N₀ = 900. Amati pengaruh jumlah inti terhadap kecocokan dengan teori.'
    ],
    model: ['Setiap inti meluruh secara independen dengan peluang λΔt per langkah waktu.', 'Waktu paruh dibuat beberapa detik agar dapat diamati.', 'Produk peluruhan tidak ditampilkan dan dianggap stabil.', 'Simulasi berhenti otomatis setelah 6 kali waktu paruh atau semua inti meluruh.'],
    questions: [
      'Berapa bagian inti yang tersisa setelah 1, 2, dan 3 waktu paruh menurut data Anda?',
      'Mengapa hasil simulasi tidak persis sama dengan teori, dan mengapa selisihnya mengecil untuk N₀ besar?',
      'Bagaimana aktivitas berubah terhadap waktu? Jelaskan dari hubungan A = λN.',
      'Apakah kita dapat menebak kapan satu inti tertentu akan meluruh? Jelaskan.'
    ]
  }
};
