# Panduan Pengujian VIROLA

Dokumen ini berisi (1) hasil uji yang **sudah dilakukan** saat proyek dibuat, beserta batasannya, dan (2) daftar uji yang perlu Anda jalankan sendiri setelah Supabase dikonfigurasi.

---

## 1. Uji yang sudah dilakukan saat pembuatan

| Jenis uji | Cara | Hasil |
|---|---|---|
| Build produksi | `npm run build` (Vite 8) | Berhasil tanpa error |
| SQL skema & data | `01_schema.sql` dan `02_seed_content.sql` dijalankan **dua kali** pada PostgreSQL (PGlite) dengan tiruan skema `auth` Supabase serta peran `anon` dan `authenticated` | Berhasil; data tidak terduplikasi; 9 bab, 36 sub-materi, 135 soal |
| Keamanan RLS & alur kuis | 46 skenario: siswa tidak dapat membaca kunci jawaban, tidak dapat menulis skor, tidak dapat melihat/mengubah data siswa lain, penilaian berjalan di server, soal tidak dapat dijawab dua kali, dll. | 46 lulus, 0 gagal |
| Konsistensi konten | Setiap sub-materi di `chapters.js` memiliki isi; delimiter rumus seimbang; kunci latihan valid | Lulus |
| Perhitungan fisika lab | Nilai simulasi dibandingkan dengan contoh soal (misalnya F Coulomb = 2,4 N; Z RLC = 100 Ω dan P = 120 W; γ(0,6c) = 1,25; rata-rata 40 simulasi peluruhan mendekati N₀/2 setelah satu waktu paruh) | Lulus |
| Jawaban numerik bank soal | Seluruh jawaban hitungan dihitung ulang dengan Python | Sesuai |
| Halaman & navigasi (mode tamu) | Browser Chrome otomatis membuka 36 alamat dan 41 tautan internal | Semua terbuka, 0 tautan rusak, 0 error JavaScript |
| Lab interaktif | Di setiap lab: Mulai → Catat data (2×) → Reset | Tabel terisi 2 baris lalu kosong setelah reset di kesembilan lab |
| Responsif | Lebar 1366 px (laptop) dan 390 px (ponsel) | Tidak ada gulir horizontal; menu ponsel berfungsi |
| Alur saat login | Browser otomatis dengan **server Supabase tiruan** (respons API disimulasikan): target → tandai materi → simpan praktikum → kuis 8 soal → hasil → refleksi → dashboard/diagnosis/statistik → ubah profil → keluar | Semua langkah berhasil, 0 error JavaScript; level kuis naik setelah 2 benar dan turun setelah 2 salah; frontend tidak pernah meminta kolom kunci jawaban |

**Batasan yang perlu Anda ketahui:** uji di atas **tidak** memakai project Supabase sungguhan, karena kredensial project Anda tidak tersedia saat pembuatan. Pengiriman email (konfirmasi, reset kata sandi) dan koneksi ke server Supabase asli **belum diuji**. Jalankan bagian 2 dan 3 di bawah setelah konfigurasi.

---

## 2. Daftar uji manual setelah Supabase dikonfigurasi

Beri tanda ✅ setiap butir yang berhasil.

### A. Akun

- [ ] Registrasi akun A berhasil; baris baru muncul di `profiles` dengan nama, sekolah, kelas.
- [ ] Login dengan kata sandi salah menampilkan *"Email atau kata sandi salah."*
- [ ] Login benar mengarah ke Dashboard; sapaan memakai nama Anda.
- [ ] Membuka `/dashboard` tanpa login diarahkan ke `/login?next=...`, lalu setelah login kembali ke halaman tujuan.
- [ ] Lupa kata sandi → email diterima (butuh SMTP, lihat panduan instalasi Langkah 9b) → tautan membuka `/atur-ulang-sandi` → kata sandi baru tersimpan.
- [ ] Pengaturan → ubah kata sandi (dengan kata sandi lama yang benar) berhasil; dengan kata sandi lama salah ditolak.
- [ ] Profil → ubah nama; chip nama di kanan atas ikut berubah.
- [ ] Keluar dan *Keluar dari semua perangkat* berfungsi.

### B. Materi

- [ ] Kesembilan bab terbuka; tiap bab memiliki 10 bagian (deskripsi s.d. evaluasi).
- [ ] Rumus tampil rapi (bukan teks `\frac` mentah).
- [ ] *Tandai selesai* mengubah progres di daftar isi dan di halaman Materi.
- [ ] Latihan soal memberi umpan balik benar/salah dan tombol *Coba lagi* berfungsi.
- [ ] Evaluasi diri tersimpan dan muncul di Refleksi → Riwayat.

### C. Laboratorium (ulangi untuk kesembilan lab)

- [ ] Menggeser parameter langsung mengubah gambar dan hasil pengamatan.
- [ ] **Mulai** menjalankan animasi; **Jeda** menghentikannya; **Reset** mengembalikan parameter dan mengosongkan tabel.
- [ ] **Catat data** menambah baris tabel dan titik grafik.
- [ ] Simpan tanpa data/kesimpulan menampilkan pesan peringatan.
- [ ] Simpan dengan data → muncul di *Riwayat praktikum ini* dan di tabel `practical_attempts`.
- [ ] Tautan *Tulis refleksi praktikum* membuka form refleksi dengan jenis dan bab terisi.

### D. Kuis adaptif

- [ ] Halaman Kuis menampilkan level awal tiap bab sesuai aturan (belum pernah → Sedang).
- [ ] Jawab 2 soal benar berturut-turut → pesan *level naik*; 2 salah berturut-turut → *level turun*.
- [ ] Pembahasan muncul setelah setiap jawaban.
- [ ] Halaman hasil menampilkan nilai, indeks kemampuan, target tercapai/belum, jalur level, analisis per kategori, rekomendasi materi, dan pembahasan seluruh soal.
- [ ] Riwayat (Hasil Kuis) menampilkan percobaan baru dan filter bab berfungsi.
- [ ] Kuis berikutnya pada bab yang sama memakai level awal sesuai nilai sebelumnya (≥ 80 → Sulit, < 50 → Mudah).

### E. Diagnosis, refleksi, statistik, dashboard

- [ ] Dashboard menampilkan total 9 bab, progres, materi selesai, praktikum, jumlah kuis, nilai rata-rata, aktivitas terbaru, rekomendasi.
- [ ] Diagnosis menampilkan status per bab sesuai aturan (lihat dokumen arsitektur) dan jenis kesalahan.
- [ ] Target: buat, tandai tercapai, batalkan, aktifkan lagi, hapus.
- [ ] Refleksi: buat keempat jenis; filter riwayat berfungsi; hapus berfungsi.
- [ ] Statistik: keempat grafik tampil dan sesuai data.

### F. Responsif

- [ ] Buka di ponsel (atau DevTools → *Toggle device toolbar*, F12 lalu Ctrl+Shift+M): menu ☰ membuka sidebar, tidak ada gulir ke samping, lab dapat dioperasikan.

---

## 3. Uji keamanan (Row Level Security)

### 3a. Cara mudah: dua akun

1. Daftarkan akun **A** dan akun **B** (bisa di dua browser berbeda atau satu jendela *incognito*).
2. Dengan akun A, kerjakan satu kuis dan simpan satu praktikum serta satu refleksi.
3. Masuk sebagai akun B. Dashboard, Hasil Kuis, Refleksi, dan Statistik B harus **kosong** (tidak menampilkan data A).
4. Salin alamat hasil kuis milik A (misalnya `/hasil-kuis/xxxx`) lalu buka sebagai B. Harus muncul *"Hasil kuis tidak ditemukan atau bukan milik akun Anda."*

### 3b. Cara lanjut: SQL Editor

Salin ID pengguna A dari **Authentication → Users**. Jalankan **setiap blok secara terpisah** di SQL Editor. Setiap blok mensimulasikan permintaan dari akun A lalu membatalkan perubahan (`rollback`).

```sql
-- 1) Siswa TIDAK boleh membaca kunci jawaban (harus error: permission denied)
begin;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"ID-PENGGUNA-A","role":"authenticated"}', true);
select correct_index from public.quiz_questions limit 1;
rollback;
```

```sql
-- 2) Siswa boleh membaca soal tanpa kunci (harus menghasilkan 15 baris)
begin;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"ID-PENGGUNA-A","role":"authenticated"}', true);
select id, difficulty, question from public.quiz_questions where chapter_id = 1;
rollback;
```

```sql
-- 3) Siswa TIDAK boleh menulis skor langsung (harus error: permission denied)
begin;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"ID-PENGGUNA-A","role":"authenticated"}', true);
update public.quiz_attempts set score = 100;
rollback;
```

```sql
-- 4) Siswa hanya melihat refleksi miliknya (jumlah harus sama dengan milik A saja)
begin;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"ID-PENGGUNA-A","role":"authenticated"}', true);
select count(*) from public.reflections;
rollback;
```

Bandingkan hasil blok 4 dengan `select user_id, count(*) from public.reflections group by user_id;` (dijalankan tanpa `set local role`, sebagai pemilik database).

---

## 4. Uji perhitungan fisika secara manual

Gunakan contoh soal di halaman materi sebagai acuan, lalu cocokkan dengan lab:

| Lab | Atur | Hasil yang diharapkan |
|---|---|---|
| Gaya Coulomb | q₁ = 4 μC, q₂ = −6 μC, r = 30 cm | F = 2,4 N, tarik-menarik |
| Rangkaian DC | Seri, 12 V, 10/20/30 Ω | R total 60 Ω, I = 0,2 A, V₃ = 6 V |
| Medan magnet | I = 10 A, a = 5 cm | B = 4 × 10⁻⁵ T |
| RLC | Vₘ 100 V, R 100 Ω, L 300 mH, C 20 μF | f₀ ≈ 65,0 Hz; pada f = 65 Hz arus mendekati maksimum (Z ≈ R) |
| Spektrum EM | f = 10⁸ Hz | λ = 3 m (gelombang radio) |
| Elektronika | LED merah, Vₛ = 5 V, R = 150 Ω | I ≈ 21,3 mA |
| Relativitas | v = 0,6c, Δt₀ = 4 s (ubah slider), L₀ = 10 m | γ = 1,25; Δt = 5 s; L = 8 m |
| Fotolistrik | λ = 400 nm, natrium | hf ≈ 3,11 eV; Eₖ maks ≈ 0,83 eV |
| Peluruhan | N₀ = 400, T½ = 5 s, catat di t ≈ 5 s | N simulasi mendekati 200 (bervariasi karena acak) |
