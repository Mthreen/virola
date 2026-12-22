# Panduan Instalasi dan Penggunaan VIROLA

Panduan ini ditulis untuk pemula. Ikuti langkah secara berurutan, jangan melompat. Setiap langkah berisi: **tujuan**, **yang dilakukan**, **hasil yang seharusnya muncul**, dan **solusi error umum**.

> **Catatan:** tampilan dashboard Supabase, Vercel, dan GitHub sering diperbarui. Nama menu di panduan ini diperiksa pada Desember 2026. Jika nama menu sedikit berbeda, cari menu dengan fungsi yang sama.

**Daftar isi**

1. Menyiapkan Node.js dan VS Code
2. Mengekstrak dan membuka proyek
3. Memasang dependency dengan npm
4. Menjalankan website secara lokal
5. Membuat akun Supabase
6. Membuat project Supabase
7. Menjalankan SQL database
8. Mengatur environment variables (.env)
9. Menghubungkan website dengan Supabase (pengaturan Auth)
10. Menguji registrasi dan login
11. Menguji penyimpanan data
12. Menguji seluruh fitur
13. Mengunggah proyek ke GitHub
14. Deployment ke Vercel
15. Menghubungkan domain sendiri (opsional)

---

## Langkah 1 — Menyiapkan Node.js dan VS Code

**Tujuan:** Node.js menjalankan alat pengembangan (Vite). VS Code adalah editor untuk membuka dan mengubah file proyek.

1. Buka <https://nodejs.org>, unduh versi **LTS**, lalu pasang dengan pilihan bawaan (klik *Next* hingga selesai). VIROLA memakai Vite 8 yang membutuhkan Node.js versi **20.19** atau **22.12 ke atas**. Versi LTS terbaru dari nodejs.org sudah memenuhi syarat ini.
2. Buka <https://code.visualstudio.com>, unduh, lalu pasang VS Code.
3. Periksa instalasi. Buka **Terminal** (macOS/Linux) atau **Command Prompt/PowerShell** (Windows), lalu ketik:

```bash
node -v
npm -v
```

**Hasil yang seharusnya muncul** (angka boleh berbeda):

```
v22.x.x
10.x.x
```

**Error umum**

| Pesan | Solusi |
|---|---|
| `'node' is not recognized...` / `command not found: node` | Tutup lalu buka lagi terminal. Jika masih muncul, restart komputer atau pasang ulang Node.js dan pastikan opsi *Add to PATH* dicentang. |
| Versi Node di bawah 20.19 (muncul pesan `Vite requires Node.js version ...`) | Pasang versi LTS terbaru dari nodejs.org, lalu tutup dan buka lagi terminal. |

---

## Langkah 2 — Mengekstrak dan membuka proyek

**Tujuan:** menempatkan proyek di folder kerja dan membukanya di VS Code.

1. Ekstrak file `virola.zip` (klik kanan → *Extract All* / *Ekstrak Semua*). Pilih lokasi yang mudah, misalnya `Documents/virola`.
2. Pastikan di dalam folder hasil ekstrak terdapat file `package.json` **langsung** (bukan di dalam folder lain lagi).
3. Buka VS Code → **File → Open Folder...** → pilih folder `virola` → **Select Folder**.
4. Jika muncul pertanyaan *Do you trust the authors?*, pilih **Yes, I trust the authors**.
5. Buka terminal di VS Code: menu **Terminal → New Terminal**. Terminal akan otomatis berada di folder proyek.

**Hasil yang seharusnya muncul:** panel kiri VS Code menampilkan folder `docs`, `public`, `src`, `supabase`, serta file `index.html`, `package.json`, dan lainnya.

**Error umum:** jika `package.json` berada di `virola/virola/package.json`, buka folder `virola` yang di dalam.

---

## Langkah 3 — Memasang dependency dengan npm

**Tujuan:** mengunduh pustaka yang dipakai VIROLA (Vite, Supabase, Chart.js, KaTeX, font) ke folder `node_modules`.

Di terminal VS Code, ketik:

```bash
npm install
```

**Hasil yang seharusnya muncul** (beberapa detik hingga beberapa menit):

```
added ... packages, and audited ... packages in ...s
found 0 vulnerabilities
```

Jumlah paket dan waktunya bisa berbeda di komputer Anda. Yang penting tidak ada baris yang diawali `npm ERR!`.

Folder baru `node_modules` akan muncul. Folder ini tidak perlu diubah dan tidak ikut diunggah ke GitHub.

**Error umum**

| Pesan | Solusi |
|---|---|
| `npm ERR! code ENOENT ... package.json` | Terminal tidak berada di folder proyek. Ketik `cd` lalu seret folder proyek ke terminal, tekan Enter, ulangi `npm install`. |
| `EACCES` / permission denied | Jangan memakai `sudo`. Pindahkan proyek ke folder milik Anda (misalnya Documents). |
| Koneksi gagal / timeout | Periksa internet, lalu ulangi `npm install`. |
| PowerShell: `running scripts is disabled on this system` | Jalankan perintah lewat **Command Prompt**, atau di PowerShell ketik `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` lalu pilih `Y`. |

---

## Langkah 4 — Menjalankan website secara lokal

**Tujuan:** menjalankan VIROLA di komputer Anda untuk dicoba.

```bash
npm run dev
```

**Hasil yang seharusnya muncul:**

```
  VITE v8.x.x  ready in ... ms

  ➜  Local:   http://localhost:5173/
```

Tahan **Ctrl** lalu klik tautan `http://localhost:5173/`, atau ketik alamat itu di browser.

Pada tahap ini Supabase belum dikonfigurasi, sehingga website berjalan dalam **mode tamu**:

- Halaman beranda, **Materi**, dan **Laboratorium Virtual** dapat dibuka dan dicoba.
- Halaman Login/Daftar menampilkan kotak kuning *"Database Supabase belum dikonfigurasi"* dan tombolnya dinonaktifkan.
- Dashboard, Kuis, Diagnosis, Refleksi, Statistik, Profil, dan Pengaturan menampilkan petunjuk konfigurasi.

Ini perilaku yang benar. Untuk menghentikan server, klik terminal lalu tekan **Ctrl + C**.

**Error umum**

| Pesan | Solusi |
|---|---|
| `Port 5173 is in use` | Vite akan memakai port lain (misalnya 5174). Buka alamat yang tertera di terminal. |
| Halaman putih kosong | Tekan F12 → tab **Console**, baca pesan merahnya. Pastikan `npm install` sudah berhasil. |

---

## Langkah 5 — Membuat akun Supabase

**Tujuan:** Supabase menyediakan database PostgreSQL dan sistem login.

1. Buka <https://supabase.com> → klik **Start your project** / **Sign up**.
2. Daftar dengan akun GitHub (disarankan, karena nanti dipakai juga untuk Vercel) atau email.
3. Jika diminta membuat **organization**, isi nama bebas (misalnya nama sekolah Anda) dan pilih paket **Free**.

**Hasil:** Anda masuk ke halaman daftar project Supabase.

---

## Langkah 6 — Membuat project Supabase

1. Klik **New project**.
2. Isi:
   - **Name:** `virola`
   - **Database Password:** klik *Generate a password*, lalu **simpan** kata sandi ini di tempat aman (tidak dipakai di `.env`, tetapi diperlukan jika suatu saat Anda mengakses database langsung).
   - **Region:** pilih yang terdekat, misalnya **Southeast Asia (Singapore)**.
3. Klik **Create new project** dan tunggu 1–2 menit hingga status project siap.

**Hasil:** halaman *Project Overview* terbuka.

---

## Langkah 7 — Menjalankan SQL database

**Tujuan:** membuat seluruh tabel, keamanan RLS, fungsi penilaian kuis, serta mengisi data bab, sub-materi, dan 135 soal.

### 7a. Jalankan skema

1. Di menu kiri Supabase, klik **SQL Editor**.
2. Klik **New query** (atau tanda **+**).
3. Di VS Code, buka file `supabase/01_schema.sql`, tekan **Ctrl + A** (pilih semua), **Ctrl + C** (salin).
4. Kembali ke SQL Editor, tempel (**Ctrl + V**), lalu klik **Run** (atau **Ctrl + Enter**).

**Hasil yang seharusnya muncul:** `Success. No rows returned`.

> Supabase mungkin menampilkan peringatan bahwa query berisi operasi yang berpotensi merusak (karena ada perintah `drop policy` / `revoke`). Ini normal untuk skrip ini; klik **Run this query** untuk melanjutkan.

### 7b. Isi data konten dan bank soal

1. Klik **New query** lagi.
2. Salin seluruh isi `supabase/02_seed_content.sql`, tempel, lalu **Run**.

**Hasil yang seharusnya muncul** di bagian *Results*:

| jumlah_bab | jumlah_submateri | jumlah_soal |
|---|---|---|
| 9 | 36 | 135 |

### 7c. Periksa tabel

Klik **Table Editor** di menu kiri. Harus ada 10 tabel: `chapters`, `materials`, `profiles`, `learning_progress`, `quiz_questions`, `quiz_attempts`, `quiz_answers`, `practical_attempts`, `reflections`, `learning_goals`. Setiap tabel menampilkan label bahwa RLS aktif.

**Error umum**

| Pesan | Solusi |
|---|---|
| `relation "public.chapters" does not exist` saat menjalankan 02 | Jalankan `01_schema.sql` terlebih dahulu. |
| `syntax error at or near ...` | File tidak tersalin utuh. Ulangi dengan Ctrl + A sebelum menyalin. |
| Ingin mengulang dari awal | Kedua file aman dijalankan ulang; data dengan ID yang sama akan diperbarui, bukan diduplikasi. |

---

## Langkah 8 — Mengatur environment variables (.env)

**Tujuan:** memberi tahu website alamat project Supabase dan kunci publiknya.

### 8a. Ambil Project URL dan Publishable key

Cara termudah: di halaman project Supabase, klik tombol **Connect** di bagian atas. Dialog tersebut menampilkan **Project URL** dan **publishable key** yang siap disalin.

Cara lain:

- **Project URL**: **Project Settings → Data API** (bagian *Project URL*), bentuknya `https://abcdefghijklmnop.supabase.co`.
- **Publishable key**: **Project Settings → API Keys**, tab *Publishable and secret API keys*. Salin kunci yang diawali `sb_publishable_`.

> **Anon key atau publishable key?** Supabase menyatakan anon key dan service_role key lama sedang dihentikan bertahap (*deprecated*) hingga akhir 2026 dan menyarankan publishable key. Jika project Anda hanya menampilkan **anon public** key (diawali `eyJ...`), VIROLA tetap mendukungnya melalui variabel `VITE_SUPABASE_ANON_KEY`.

> **JANGAN** menyalin **secret key** (`sb_secret_...`) atau **service_role** key. Kunci itu melewati semua aturan keamanan dan tidak boleh berada di website. VIROLA akan menolak kunci yang diawali `sb_secret_`.

### 8b. Buat file .env

Di terminal VS Code (pastikan server dihentikan dengan Ctrl + C):

```bash
# macOS / Linux / Git Bash
cp .env.example .env
```

```bat
:: Windows Command Prompt
copy .env.example .env
```

Atau di VS Code: klik kanan `.env.example` → **Copy**, lalu **Paste**, dan ganti nama salinannya menjadi `.env`.

### 8c. Isi file .env

Buka `.env` di VS Code dan ubah dua baris ini:

```env
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxxxxxxxxxxxxx
```

Aturan penulisan: tanpa spasi di sekitar `=`, tanpa tanda kutip, tanpa garis miring `/` di akhir URL. Simpan dengan **Ctrl + S**.

Jika memakai anon key lama, hapus tanda `#` di depan `VITE_SUPABASE_ANON_KEY=` dan tempel kunci di sana.

### 8d. Jalankan ulang

```bash
npm run dev
```

Vite hanya membaca `.env` saat server dijalankan, sehingga **setiap perubahan .env wajib diikuti restart server**.

**Hasil yang seharusnya muncul:** halaman `/login` tidak lagi menampilkan kotak kuning, dan tombol **Masuk** aktif.

**Error umum**

| Gejala | Solusi |
|---|---|
| Kotak kuning "belum dikonfigurasi" masih muncul | Pastikan nama file tepat `.env` (bukan `.env.txt`), berada di folder yang sama dengan `package.json`, dan server sudah di-restart. Di Windows, aktifkan *View → File name extensions* untuk melihat ekstensi asli. |
| `Failed to fetch` / tidak dapat terhubung | URL salah ketik atau project Supabase sedang di-*pause*. Buka dashboard Supabase dan pastikan project aktif. |
| `Invalid API key` | Kunci tidak lengkap tersalin atau tertukar dengan kunci project lain. |

`.env` sudah tercantum di `.gitignore`, sehingga tidak ikut terunggah ke GitHub.

---

## Langkah 9 — Menghubungkan website dengan Supabase (pengaturan Auth)

**Tujuan:** mengatur alamat tujuan tautan email (konfirmasi akun dan reset kata sandi) serta cara konfirmasi email.

### 9a. URL Configuration

Buka **Authentication → URL Configuration**:

- **Site URL**: untuk tahap lokal isi `http://localhost:5173`. Setelah deployment (Langkah 14), ganti dengan alamat Vercel Anda.
- **Redirect URLs**: klik **Add URL** dan tambahkan:
  - `http://localhost:5173/**`
  - (nanti) `https://nama-proyek-anda.vercel.app/**`

Klik **Save**.

### 9b. Konfirmasi email — PENTING dibaca

Secara bawaan Supabase mewajibkan pengguna baru mengonfirmasi email. Namun **layanan email bawaan Supabase hanya mengirim ke alamat email anggota tim project Anda** dan batas kirimnya sangat rendah per jam. Akibatnya, siswa lain **tidak akan menerima** email konfirmasi maupun email reset kata sandi jika Anda belum memasang SMTP sendiri.

Pilih salah satu:

| Tujuan | Pengaturan |
|---|---|
| **Uji coba / demo** | Buka **Authentication → Sign In / Providers → Email**, matikan **Confirm email**, lalu **Save**. Pengguna langsung masuk setelah mendaftar. |
| **Dipakai siswa sungguhan** | Biarkan **Confirm email** aktif dan pasang SMTP sendiri di **Authentication → SMTP Settings** (misalnya dari layanan email transaksional). Setelah itu atur batas di **Authentication → Rate Limits**. Fitur *Lupa kata sandi* juga bergantung pada pengiriman email ini. |

---

## Langkah 10 — Menguji registrasi dan login

1. Buka `http://localhost:5173/daftar`.
2. Isi nama, sekolah, kelas, email, dan kata sandi (minimal 8 karakter), lalu klik **Daftar**.

**Hasil yang seharusnya muncul:**

- Jika *Confirm email* **mati**: Anda langsung diarahkan ke **Dashboard** dengan sapaan *"Selamat pagi/siang/sore/malam, [nama]!"*.
- Jika *Confirm email* **aktif**: muncul kotak hijau *"Pendaftaran berhasil..."*. Buka email, klik tautan konfirmasi, lalu login di `/login`.

3. Periksa di Supabase: **Authentication → Users** menampilkan pengguna baru, dan **Table Editor → profiles** berisi satu baris dengan nama Anda (dibuat otomatis oleh trigger).
4. Klik **Keluar** di sidebar, lalu masuk lagi melalui `/login`.

**Error umum**

| Pesan di website | Solusi |
|---|---|
| *Email belum dikonfirmasi* | Klik tautan di email, atau matikan *Confirm email* untuk uji coba (Langkah 9b). |
| *Terlalu banyak permintaan* | Batas pengiriman email tercapai. Tunggu, atau pasang SMTP sendiri. |
| *Email ini sudah terdaftar* | Gunakan login atau fitur lupa kata sandi. |
| Email konfirmasi tidak datang | Lihat Langkah 9b: layanan email bawaan hanya mengirim ke anggota tim project. Periksa juga folder spam. |

---

## Langkah 11 — Menguji penyimpanan data

Lakukan berurutan sambil login, lalu periksa tabelnya di **Table Editor** Supabase:

| Aksi di website | Tabel yang bertambah |
|---|---|
| Materi → buka satu bab → klik **Tandai selesai** pada sub-materi | `learning_progress` |
| Di bagian *Evaluasi pemahaman*, isi lalu **Simpan evaluasi diri** | `reflections` (type = `materi`) |
| Laboratorium → buka praktikum → **Catat data ke tabel** → isi kesimpulan → **Simpan hasil praktikum** | `practical_attempts` |
| Refleksi & Target → tab *Target belajar* → **Simpan target** | `learning_goals` |
| Kuis Adaptif → pilih bab → **Mulai kuis** → jawab 8 soal | `quiz_attempts` dan `quiz_answers` |
| Di halaman hasil kuis → **Tulis refleksi kuis** → simpan | `reflections` (type = `kuis`) |

Setelah itu buka **Dashboard**, **Diagnosis**, dan **Statistik**: angka dan grafiknya harus berubah sesuai aktivitas Anda. Jika belum ada data, halaman menampilkan keterangan kosong, bukan angka contoh.

---

## Langkah 12 — Menguji seluruh fitur

Gunakan daftar periksa lengkap di **[docs/02-PANDUAN-PENGUJIAN.md](02-PANDUAN-PENGUJIAN.md)**, termasuk uji keamanan dengan dua akun berbeda.

---

## Langkah 13 — Mengunggah proyek ke GitHub

**Tujuan:** menyimpan kode di GitHub agar dapat di-deploy ke Vercel.

1. Pasang Git dari <https://git-scm.com> (pilihan bawaan). Periksa dengan `git --version`.
2. Buat akun di <https://github.com>, lalu klik **New repository**:
   - **Repository name:** `virola`
   - Pilih **Private** atau **Public**
   - **Jangan** centang *Add a README* (proyek sudah memilikinya)
   - Klik **Create repository**.
3. Di terminal VS Code (folder proyek), jalankan satu per satu:

```bash
git init
git add .
git commit -m "VIROLA versi awal"
git branch -M main
git remote add origin https://github.com/Mthreen/virola.git
git push -u origin main
```

Ganti `USERNAME-ANDA` dengan nama pengguna GitHub Anda.

**Hasil yang seharusnya muncul:** halaman repository di GitHub menampilkan folder `src`, `supabase`, `docs`, dan lainnya. File `.env` dan folder `node_modules` **tidak** muncul (memang tidak boleh).

**Error umum**

| Pesan | Solusi |
|---|---|
| `Please tell me who you are` | Jalankan `git config --global user.name "Nama Anda"` dan `git config --global user.email "email@anda.com"`, lalu ulangi commit. |
| Diminta password saat push | GitHub tidak menerima password akun. Login melalui jendela browser yang muncul, atau buat *Personal Access Token* (Settings → Developer settings) dan pakai sebagai password. |
| `remote origin already exists` | Jalankan `git remote set-url origin https://github.com/USERNAME-ANDA/virola.git`. |
| `.env` ikut terunggah | Hapus dari repository: `git rm --cached .env`, commit, push. Lalu buat publishable key baru di Supabase sebagai langkah aman. |

Untuk perubahan berikutnya cukup jalankan:

```bash
git add .
git commit -m "Keterangan perubahan"
git push
```

---

## Langkah 14 — Deployment ke Vercel

**Tujuan:** menerbitkan VIROLA agar dapat diakses siswa melalui internet.

1. Buka <https://vercel.com> → **Sign Up** → **Continue with GitHub**.
2. Klik **Add New... → Project**, pilih repository `virola`, klik **Import**.
3. Vercel mendeteksi **Framework Preset: Vite**. Biarkan:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Buka bagian **Environment Variables**, tambahkan dua variabel yang **sama persis** dengan `.env`:

| Key | Value |
|---|---|
| `VITE_SUPABASE_URL` | `https://abcdefghijklmnop.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_...` |

5. Klik **Deploy** dan tunggu hingga muncul *Congratulations*.
6. Salin alamat website, misalnya `https://virola-abc.vercel.app`.
7. **Wajib:** kembali ke Supabase → **Authentication → URL Configuration**:
   - Ubah **Site URL** menjadi alamat Vercel tersebut.
   - Tambahkan `https://virola-abc.vercel.app/**` ke **Redirect URLs**.

File `vercel.json` sudah mengatur agar semua alamat (misalnya `/materi/kemagnetan`) diarahkan ke aplikasi, sehingga halaman tidak error 404 saat di-*refresh*.

**Hasil yang seharusnya muncul:** website dapat dibuka dari perangkat mana pun, login berfungsi, dan data tersimpan ke project Supabase yang sama.

**Error umum**

| Gejala | Solusi |
|---|---|
| Website online tetapi menampilkan "Supabase belum dikonfigurasi" | Environment variables belum diisi atau salah nama. Perbaiki di **Project → Settings → Environment Variables**, lalu **Deployments → ... → Redeploy** (variabel `VITE_` dibaca saat build). |
| Tautan email mengarah ke `localhost` | Site URL di Supabase belum diganti ke alamat Vercel. |
| Build gagal | Buka log build di Vercel. Pastikan `npm run build` berhasil di komputer Anda. |

---

## Langkah 15 — Menghubungkan domain sendiri (opsional)

1. Beli domain dari penyedia domain (misalnya `virola-sekolahku.id`).
2. Di Vercel: **Project → Settings → Domains** → masukkan domain → **Add**.
3. Vercel menampilkan catatan DNS yang harus dibuat (biasanya record **A** untuk domain utama atau **CNAME** untuk subdomain seperti `www`). Masukkan catatan itu di panel DNS penyedia domain Anda.
4. Tunggu propagasi DNS (beberapa menit hingga 48 jam). Vercel memasang HTTPS secara otomatis.
5. Perbarui Supabase **Authentication → URL Configuration**: Site URL menjadi `https://virola-sekolahku.id` dan tambahkan `https://virola-sekolahku.id/**` ke Redirect URLs.

---

## Lampiran A — Perintah penting

| Perintah | Fungsi |
|---|---|
| `npm install` | Memasang dependency |
| `npm run dev` | Menjalankan server pengembangan di `http://localhost:5173` |
| `npm run build` | Membuat versi produksi di folder `dist` |
| `npm run preview` | Mencoba hasil build secara lokal |

## Lampiran B — Mengelola bank soal

Soal disimpan di tabel `quiz_questions`. Guru atau pengelola dapat menambah/mengubah soal melalui **Table Editor** Supabase (siswa tidak dapat mengubahnya). Kolom penting:

| Kolom | Isi |
|---|---|
| `chapter_id` | 1–9 |
| `material_id` | ID sub-materi, misalnya `b3-m2` (dipakai untuk rekomendasi materi) |
| `difficulty` | 1 = mudah, 2 = sedang, 3 = sulit |
| `skill` | `konsep`, `rumus`, `perhitungan`, atau `analisis` (dipakai diagnosis jenis kesalahan) |
| `options` | Array JSON, misalnya `["A", "B", "C", "D"]` |
| `correct_index` | Indeks jawaban benar, dimulai dari **0** |
| `explanation` | Pembahasan yang tampil setelah siswa menjawab |
| `is_active` | `false` untuk menyembunyikan soal tanpa menghapusnya |

Rumus dapat ditulis dengan LaTeX di antara `\(` dan `\)`. Pertanyaan, pilihan, dan pembahasan ditampilkan sebagai HTML, jadi hanya pengelola tepercaya yang boleh mengisi tabel ini.
