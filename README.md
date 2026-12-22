# VIROLA — Virtual Physics Lab & Adaptive Assessment

Platform pembelajaran fisika berbasis web untuk siswa kelas XII SMA/MA. VIROLA memadukan materi terstruktur, laboratorium virtual interaktif, kuis adaptif, diagnosis belajar, dan refleksi diri dalam siklus **Self-Regulated Learning (SRL)**: perencanaan (forethought), pelaksanaan dan pemantauan (performance), serta refleksi (self-reflection).

## Fitur utama

| Fitur | Isi |
|---|---|
| Materi fisika | 9 bab (Listrik Statis s.d. Fisika Inti), 36 sub-materi. Tiap bab: deskripsi, tujuan pembelajaran, peta konsep, teori, rumus beserta keterangan variabel, contoh soal dan pembahasan, ilustrasi SVG, tautan praktikum, latihan interaktif, dan evaluasi pemahaman diri. |
| Laboratorium virtual | 9 simulasi berbasis Canvas: gaya Coulomb & medan listrik, rangkaian seri/paralel, medan magnet & gaya Lorentz, rangkaian RLC & resonansi, spektrum EM, LED/transistor/gerbang logika, relativitas khusus, efek fotolistrik, peluruhan radioaktif. Setiap simulasi memiliki kontrol parameter, tombol Mulai/Jeda/Reset, hasil pengamatan langsung, tabel data, grafik, penjelasan konsep, penyederhanaan model, pertanyaan analisis, dan kesimpulan yang dapat disimpan. |
| Kuis adaptif | Bank 135 soal (5 mudah, 5 sedang, 5 sulit per bab). Aturan adaptasi transparan **berbasis aturan (bukan AI)**. Kunci jawaban dan pembahasan dinilai di server dan tidak dikirim ke browser sebelum siswa menjawab. |
| Diagnosis belajar | Status penguasaan per bab, jenis kesalahan per kategori keterampilan, konsep yang perlu diulang, rekomendasi kegiatan berikutnya. |
| Refleksi & target | Target belajar, evaluasi pemahaman diri, catatan kesulitan, refleksi setelah materi/praktikum/kuis, riwayat refleksi. |
| Dashboard & statistik | Semua angka dihitung dari data pengguna di database: progres, nilai rata-rata, grafik perkembangan nilai, progres per bab, perbandingan antarbab, perkembangan kemampuan, riwayat aktivitas. |
| Akun | Registrasi, login, logout (perangkat ini / semua perangkat), lupa & reset kata sandi, profil, ubah kata sandi, preferensi tampilan. |

## Teknologi

HTML5, CSS3, JavaScript vanilla (ES Modules), Vite 8, Supabase (PostgreSQL, Auth, Row Level Security), Chart.js, KaTeX (rumus), Canvas & SVG, deployment Vercel.

## Mulai cepat

```bash
npm install
cp .env.example .env      # Windows (Command Prompt): copy .env.example .env
# isi VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY di file .env
npm run dev               # buka http://localhost:5173
```

Sebelum mengisi `.env`, jalankan `supabase/01_schema.sql` lalu `supabase/02_seed_content.sql` di Supabase SQL Editor.

Tanpa `.env`, website tetap berjalan dalam **mode tamu**: materi dan laboratorium dapat dicoba, sedangkan fitur yang membutuhkan database menampilkan petunjuk konfigurasi (website tidak berpura-pura sudah terhubung).

**Panduan lengkap untuk pemula:** [docs/01-PANDUAN-INSTALASI.md](docs/01-PANDUAN-INSTALASI.md)

## Dokumentasi

| File | Isi |
|---|---|
| [docs/01-PANDUAN-INSTALASI.md](docs/01-PANDUAN-INSTALASI.md) | Langkah demi langkah dari memasang Node.js hingga deployment Vercel dan domain |
| [docs/02-PANDUAN-PENGUJIAN.md](docs/02-PANDUAN-PENGUJIAN.md) | Daftar uji setiap fitur, uji keamanan RLS, dan hasil uji yang sudah dilakukan |
| [docs/03-ARSITEKTUR-DAN-ALGORITMA.md](docs/03-ARSITEKTUR-DAN-ALGORITMA.md) | Arsitektur, struktur folder, rancangan database, algoritma kuis adaptif, aturan diagnosis |

## Struktur folder (ringkas)

```
virola/
├── index.html, package.json, vite.config.js, vercel.json, .env.example
├── public/favicon.svg
├── supabase/
│   ├── 01_schema.sql          # tabel, indeks, RLS, fungsi penilaian kuis
│   └── 02_seed_content.sql    # 9 bab, 36 sub-materi, 135 soal
├── docs/                      # panduan instalasi, pengujian, arsitektur
└── src/
    ├── main.js, router.js     # titik masuk & router
    ├── config/supabase.js     # klien Supabase dari .env
    ├── components/            # layout, ikon, UI, grafik, rumus, peta konsep
    ├── data/                  # metadata bab + isi materi per bab
    ├── labs/                  # mesin lab + 9 simulasi
    ├── pages/                 # 20 halaman (19 rute + halaman 404)
    ├── services/              # auth, progres, kuis, praktikum, refleksi, analitik, algoritma adaptif
    └── styles/                # base, layout, components, pages
```

## Keamanan

- Hanya **publishable key** (atau anon key lama) yang dipakai di frontend. Secret key / service_role key **tidak boleh** dimasukkan ke `.env`; konfigurasi menolak kunci yang diawali `sb_secret_`.
- Seluruh tabel memakai Row Level Security: setiap pengguna hanya dapat membaca dan mengubah data privatnya.
- Kolom `correct_index` dan `explanation` pada bank soal tidak dapat dibaca siswa; penilaian dilakukan oleh fungsi database `submit_quiz_answer` dan `finish_quiz_attempt`.
- Siswa tidak dapat menulis langsung ke `quiz_attempts` atau `quiz_answers`, sehingga nilai tidak dapat dimanipulasi dari browser.

## Lisensi konten

Materi, soal, dan simulasi disusun untuk keperluan pembelajaran. Periksa kembali kesesuaian materi dengan kurikulum dan buku acuan yang dipakai sekolah Anda sebelum digunakan secara resmi.
