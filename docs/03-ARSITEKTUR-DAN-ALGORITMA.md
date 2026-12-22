# Arsitektur dan Algoritma VIROLA

## 1. Gambaran arsitektur

```
Browser (HTML + CSS + JavaScript ES Modules, dibundel Vite)
│
├── Router sisi klien (History API)  ── memuat halaman secara dinamis (lazy)
├── Halaman (src/pages)              ── merender UI, memanggil layanan
├── Layanan (src/services)           ── auth, progres, kuis, praktikum, refleksi, analitik
├── Mesin lab (src/labs)             ── simulasi Canvas + tabel + grafik
└── Konten (src/data)                ── metadata bab + isi materi per bab
        │
        │ HTTPS (supabase-js, publishable key + token login)
        ▼
Supabase
├── Auth            ── registrasi, login, reset kata sandi (alur PKCE)
├── PostgREST       ── API REST otomatis untuk tabel publik
└── PostgreSQL
    ├── 10 tabel + indeks
    ├── Row Level Security per pengguna
    ├── Hak akses per kolom (kunci jawaban tersembunyi)
    └── Fungsi SECURITY DEFINER untuk penilaian kuis
```

**Keputusan desain**

| Keputusan | Alasan |
|---|---|
| Single-page app dengan History API | URL rapi (`/materi/kemagnetan`), navigasi cepat tanpa memuat ulang. `vercel.json` mengarahkan semua alamat ke `index.html`. |
| Halaman dan konten dimuat dinamis | Ukuran unduhan awal kecil; isi bab, Chart.js, dan KaTeX hanya dimuat saat diperlukan. |
| Isi materi di file JavaScript, bukan di database | Materi berisi rumus LaTeX dan SVG yang lebih mudah dirawat sebagai kode; database menyimpan ID bab/sub-materi untuk relasi progres dan soal. |
| Bank soal hanya di database | Kunci jawaban tidak ikut dibundel ke browser. |
| Penilaian kuis di fungsi database | Nilai tidak dapat dimanipulasi dari browser. |
| Mode tamu bila `.env` kosong | Materi dan lab tetap dapat dicoba; website tidak menampilkan data palsu atau mengaku terhubung. |

## 2. Struktur folder dan fungsi file

```
src/
├── main.js                     Titik masuk: gaya, font, autentikasi, daftar rute
├── router.js                   Pencocokan rute, penjaga login, pemuatan halaman
├── config/supabase.js          Membuat klien Supabase dari .env (menolak secret key)
├── components/
│   ├── layout.js               Sidebar navy, topbar, layout publik, layout polos
│   ├── authShell.js            Kerangka dua kolom halaman login/daftar
│   ├── setupNotice.js          Pemberitahuan "Supabase belum dikonfigurasi"
│   ├── icons.js                Ikon garis yang konsisten + logo VIROLA
│   ├── ui.js                   Format angka/tanggal, toast, dialog, escape HTML
│   ├── math.js                 Render rumus KaTeX
│   ├── charts.js               Pengaturan Chart.js bersama
│   └── conceptMap.js           Peta konsep
├── data/
│   ├── chapters.js             9 bab, 36 sub-materi (ID sama dengan database)
│   └── content/bab1..bab9      Isi lengkap tiap bab
├── labs/
│   ├── labEngine.js            Kanvas, kontrol, Mulai/Jeda/Reset, tabel, grafik
│   ├── draw.js, constants.js   Fungsi gambar & konstanta fisika
│   ├── index.js                Registri lab + panduan praktikum
│   └── coulomb.js ... radioactivity.js   9 simulasi
├── services/
│   ├── authService.js          Registrasi, login, logout, reset, profil
│   ├── progressService.js      learning_progress
│   ├── practicalService.js     practical_attempts
│   ├── quizService.js          Bank soal (tanpa kunci) & RPC kuis
│   ├── adaptiveEngine.js       Algoritma adaptif berbasis aturan
│   ├── reflectionService.js    reflections & learning_goals
│   ├── analyticsService.js     Ringkasan dashboard, diagnosis, statistik
│   └── preferences.js          Ukuran teks & animasi (localStorage)
├── pages/                      20 file halaman: 19 rute + halaman 404
└── styles/                     base, layout, components, pages
```

### Rute

| Alamat | Halaman | Akses |
|---|---|---|
| `/` | Landing page | Publik |
| `/login`, `/daftar` | Login, Registrasi | Tamu |
| `/lupa-sandi`, `/atur-ulang-sandi` | Reset kata sandi | Publik |
| `/dashboard` | Dashboard | Login |
| `/materi`, `/materi/:slug` | Materi Fisika, Detail Materi | Publik (simpan progres perlu login) |
| `/lab`, `/lab/:slug` | Laboratorium Virtual, Detail Praktikum | Publik (simpan hasil perlu login) |
| `/kuis`, `/kuis/:slug` | Kuis Adaptif, pengerjaan kuis | Login |
| `/hasil-kuis`, `/hasil-kuis/:id` | Riwayat & Hasil Kuis | Login |
| `/diagnosis` | Diagnosis Belajar | Login |
| `/refleksi` | Refleksi Pembelajaran & Target | Login |
| `/statistik` | Statistik Pembelajaran | Login |
| `/profil`, `/pengaturan` | Profil, Pengaturan Akun | Login |

## 3. Rancangan database

```
auth.users ──1:1── profiles
chapters ──1:N── materials
chapters ──1:N── quiz_questions ──N:1── materials
auth.users ──1:N── learning_progress ──N:1── materials
auth.users ──1:N── quiz_attempts ──1:N── quiz_answers ──N:1── quiz_questions
auth.users ──1:N── practical_attempts
auth.users ──1:N── reflections ──N:1── quiz_attempts / practical_attempts (opsional)
auth.users ──1:N── learning_goals
```

| Tabel | Isi | Hak siswa |
|---|---|---|
| `profiles` | Nama, sekolah, kelas | Baca & ubah milik sendiri (kolom tertentu) |
| `chapters`, `materials` | Kurikulum | Baca saja |
| `learning_progress` | Sub-materi selesai | Baca/tambah/hapus milik sendiri |
| `quiz_questions` | Bank soal | Baca kolom publik saja; tanpa `correct_index` & `explanation` |
| `quiz_attempts`, `quiz_answers` | Sesi & jawaban kuis | Baca milik sendiri; tulis hanya melalui fungsi |
| `practical_attempts` | Parameter, data pengamatan, jawaban analisis, kesimpulan | Baca/tambah/hapus milik sendiri |
| `reflections` | Refleksi SRL | Baca/tambah/hapus milik sendiri |
| `learning_goals` | Target belajar | Baca/tambah/ubah/hapus milik sendiri |

Fungsi database: `start_quiz_attempt`, `submit_quiz_answer`, `finish_quiz_attempt`, `get_attempt_review`, serta trigger `handle_new_user` yang membuat profil otomatis.

## 4. Algoritma kuis adaptif

Algoritma VIROLA adalah **sistem berbasis aturan (rule-based)**. Tidak ada model kecerdasan buatan atau machine learning. Setiap keputusan dapat ditelusuri dari aturan berikut (kode: `src/services/adaptiveEngine.js`).

### 4.1 Parameter

| Parameter | Nilai |
|---|---|
| Level kesulitan | 1 = mudah, 2 = sedang, 3 = sulit |
| Panjang sesi | 8 soal |
| Bank soal per bab | 5 soal per level (15 soal) |
| Ambang perubahan level | 2 jawaban berturut-turut |

### 4.2 Level awal

Diambil dari rata-rata nilai **dua kuis terakhir pada bab yang sama**:

| Kondisi | Level awal |
|---|---|
| Belum pernah mengerjakan bab ini | Sedang |
| Rata-rata ≥ 80 | Sulit |
| Rata-rata < 50 | Mudah |
| Selain itu | Sedang |

### 4.3 Aturan perubahan level

```
setelah setiap jawaban:
    jika benar: streakBenar += 1, streakSalah = 0
    jika salah: streakSalah += 1, streakBenar = 0

    jika streakBenar >= 2 dan level < 3: level naik 1, reset kedua streak
    jika streakSalah >= 2 dan level > 1: level turun 1, reset kedua streak
```

Keputusan selalu didasarkan pada **minimal dua jawaban**, sehingga satu tebakan beruntung atau satu kecerobohan tidak langsung mengubah level. Pola naik-turun bertahap ini mirip dengan prosedur *staircase* (tangga naik-turun) yang dikenal dalam pengukuran adaptif.

### 4.4 Pemilihan soal

1. Ambil soal acak dari level saat ini yang belum muncul pada sesi tersebut.
2. Jika soal pada level itu habis, ambil dari level terdekat (bila jaraknya sama, utamakan level yang lebih rendah).

### 4.5 Penilaian

- **Nilai** = (jumlah benar ÷ jumlah soal) × 100. Dihitung oleh fungsi database `finish_quiz_attempt`.
- **Indeks kemampuan** = Σ(level soal yang dijawab benar) ÷ (3 × jumlah soal) × 100. Siswa yang konsisten benar di soal sulit memperoleh indeks lebih tinggi daripada siswa yang benar di soal mudah saja.
- **Level akhir** = level pada akhir sesi; dipakai sebagai indikator capaian dan dalam aturan diagnosis.

### 4.6 Contoh jejak

| Soal | Level soal | Jawaban | Keputusan |
|---|---|---|---|
| 1 | Sedang | Benar | streak benar 1 |
| 2 | Sedang | Benar | streak benar 2 → **naik ke Sulit** |
| 3 | Sulit | Benar | streak benar 1 |
| 4 | Sulit | Salah | streak salah 1 |
| 5 | Sulit | Salah | streak salah 2 → **turun ke Sedang** |
| 6 | Sedang | Benar | streak benar 1 |
| 7 | Sedang | Benar | streak benar 2 → **naik ke Sulit** |
| 8 | Sulit | Benar | selesai |

Nilai = 6/8 × 100 = 75. Jejak ini sama dengan hasil uji otomatis yang dijalankan saat pembuatan.

## 5. Aturan diagnosis

Dihitung di `src/services/analyticsService.js` dari jawaban kuis dan aktivitas belajar.

| Status bab | Aturan (memakai 16 jawaban terakhir pada bab tersebut) |
|---|---|
| Belum ada data | Belum ada jawaban kuis |
| Dikuasai | Akurasi ≥ 75% **dan** level akhir kuis terakhir ≥ sedang |
| Berkembang | Akurasi ≥ 50% (termasuk akurasi ≥ 75% tetapi level akhir masih mudah) |
| Perlu penguatan | Akurasi < 50% |

- **Jenis kesalahan:** setiap soal memiliki kategori keterampilan (`konsep`, `rumus`, `perhitungan`, `analisis`). Persentase salah per kategori menunjukkan pola kesalahan.
- **Konsep yang perlu dipelajari ulang:** sub-materi (`material_id`) dengan tingkat kesalahan ≥ 40%.
- **Progres bab** = rata-rata dari tiga komponen: (sub-materi selesai ÷ jumlah sub-materi), praktikum bab sudah disimpan (0/1), kuis bab sudah dikerjakan (0/1).
- **Rekomendasi** disusun berurutan: buat target bila belum ada, ulang konsep yang paling sering salah, praktikum untuk bab yang lemah, langkah berikutnya mengikuti urutan kurikulum, refleksi untuk kuis yang belum direfleksikan, dan latihan kategori keterampilan terlemah.

## 6. Penerapan Self-Regulated Learning

| Fase SRL | Fitur VIROLA |
|---|---|
| **Forethought** (perencanaan) | Target belajar dengan bab, target nilai, dan tenggat; target nilai sebelum kuis; level awal kuis yang dijelaskan |
| **Performance** (pelaksanaan & pemantauan) | Materi dengan tanda selesai, praktikum dengan tabel/grafik, kuis dengan umpan balik langsung, dashboard progres |
| **Self-reflection** (refleksi) | Evaluasi pemahaman diri 1–5, refleksi setelah materi/praktikum/kuis, perbandingan nilai dengan target, diagnosis dan rekomendasi |

Model tiga fase ini umumnya dirujuk ke model siklus regulasi diri Barry J. Zimmerman. Periksa sumber primernya di perpustakaan atau basis data jurnal bila Anda memerlukan kutipan akademik yang tepat.

## 7. Penyederhanaan model simulasi

Setiap halaman praktikum menampilkan daftar penyederhanaannya. Ringkasnya:

| Lab | Penyederhanaan utama |
|---|---|
| Gaya Coulomb | Muatan titik di vakum/udara |
| Rangkaian DC | Baterai ideal, kabel tanpa hambatan, alat ukur ideal |
| Medan magnet | Kawat sangat panjang, medan homogen ideal, non-relativistik; animasi diskalakan |
| RLC | Komponen ideal; animasi diperlambat |
| Spektrum EM | Batas antarjenis gelombang adalah perkiraan; λ pada gambar diskalakan logaritmik |
| Elektronika | Model ambang LED; V_BE 0,7 V, V_CE(sat) 0,2 V, β konstan |
| Relativitas | Kecepatan konstan, maksimum 0,99c |
| Fotolistrik | Fungsi kerja pendekatan; distribusi energi elektron seragam; arus dalam satuan relatif |
| Peluruhan | Proses acak independen; waktu paruh dibuat beberapa detik |
