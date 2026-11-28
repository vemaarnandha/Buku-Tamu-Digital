# Audit Flow Program dan UI — Buku Tamu Digital

Tanggal audit: 27 November 2026  
Acuan utama: `README.md`, `docs/Desain Sistem Buku Tamu Digital.md`, `docs/RENCANA_IMPLEMENTASI.md`, `docs/fase_1_implementasi.md` sampai `docs/fase_9_implementasi.md`, dan gambar di `docs/rancangan_app/*.png`  
Status: audit, belum ada perubahan kode

---

## 1. Ringkasan

Backend alur inti sebagian besar sudah sesuai desain:

- 8 tabel domain sesuai ERD.
- Status kunjungan: `menunggu`, `dilayani`, `selesai`, `tidak_terlayani`.
- Tidak ada `lokasi_qr`, `kode_qr`, `ttd_digital`, `ringkasan_mingguan`.
- AI klasifikasi lewat queue.
- Notifikasi lewat queue.
- Penugasan memilih satu pegawai dengan kriteria beban aktif, penugasan terakhir, lalu ID.
- Rating hanya untuk `selesai` dan `kunjungan_id` unique.
- Ringkasan mingguan dihitung on-demand dan di-cache.
- Route publik dan dashboard sesuai §4.10.
- `npm run build` lulus.
- `npx tsc --noEmit` lulus.

Namun audit menemukan:

- 8 temuan kritis pada flow/security/data.
- 12 temuan tinggi/sedang pada UI/dashboard.
- Dokumen status overclaim.
- Test suite tidak bisa dijalankan di kondisi saat ini.
- Beberapa konfigurasi environment tidak sesuai dokumentasi.

---

## 2. Metode dan tools yang digunakan

### Dokumen dan desain

- `README.md`
- `AGENTS.md`
- `docs/Desain Sistem Buku Tamu Digital.md`
- `docs/RENCANA_IMPLEMENTASI.md`
- `docs/fase_1_implementasi.md` sampai `docs/fase_9_implementasi.md`
- `docs/rancangan_app/01_erd.png`
- `docs/rancangan_app/02_use_case.png`
- `docs/rancangan_app/03_activity_alur_tamu.png`
- `docs/rancangan_app/04_sequence_submit_ai_rating.png`
- `docs/rancangan_app/05_class.png`
- `docs/rancangan_app/06_wireframe_7_layar.png`

Catatan: user menyebut `docs/rancangan_app/*.img`, tetapi file aktual berekstensi `.png`.

### Kode dan runtime

- Inspeksi route: `php artisan route:list --except-vendor`
- Inspeksi controller, service, job, model, migration, policy, request, middleware.
- Inspeksi halaman React, layout, CSS, dan `components/ui`.
- HTTP runtime test memakai `php artisan serve` dan `curl`.
- Login demo diuji dengan curl dan cookie jar.
- Database dicek dengan `php artisan tinker` dan `php artisan db:show`.
- Build dicek dengan `npm run build`.
- TypeScript dicek dengan `npx tsc --noEmit`.
- Test dicek dengan `php artisan test --compact`.
- Boost MCP tools dicoba, tetapi tidak tersedia (`There are no commands defined in boost namespace`).
- Neon tools dicoba, tetapi search tidak menemukan project dengan query yang dicoba.
- Browser screenshot dicoba dengan Firefox headless, tetapi timeout; audit UI dilakukan dari kode dan Inertia props.

---

## 3. Kesesuaian flow program

### 3.1 Yang sesuai

| Area | Status | Bukti |
|---|---|---|
| 8 tabel domain | Sesuai | Migrasi dan model |
| Status kunjungan | Sesuai | `App\Enums\StatusKunjungan` |
| `lokasi_qr`, `kode_qr`, `ttd_digital`, `ringkasan_mingguan` | Tidak ada | Migration/model |
| Queue AI | Sesuai | `KlasifikasiKunjungan` |
| Queue notifikasi | Sesuai | `KirimNotifikasiKunjungan` |
| Penugasan | Sesuai | `PenugasanService` |
| Rating unique per kunjungan | Sesuai | Migration `rating.kunjungan_id` unique |
| Polling status | Sesuai | `Guest/Status.tsx` |
| Route publik | Sesuai | `routes/web.php` |
| Route dashboard role | Sesuai | Middleware `role` |

### 3.2 Temuan kritis

#### F-01: `KunjunganController::show` tidak memanggil policy — FIXED
- Status: Selesai pada 27 November 2026
- File: `app/Http/Controllers/Dashboard/KunjunganController.php`
- Fungsi: `show(Kunjungan $kunjungan)`
- Masalah: tidak ada `$this->authorize('view', $kunjungan)`.
- Bukti sebelum perbaikan: login sebagai `pegawai.data.1@example.com`, lalu `GET /dashboard/kunjungan/1` mengembalikan `200`.
- Bukti setelah perbaikan: `GET /dashboard/kunjungan/1` mengembalikan `403`, sedangkan `GET /dashboard/kunjungan/3` milik pegawai tetap `200`.
- Dampak: pegawai tidak lagi dapat melihat kunjungan yang bukan miliknya.

#### F-02: Rating dapat dikirim untuk `kunjungan_id` sembarang — FIXED
- Status: Selesai pada 27 November 2026
- File: `app/Http/Controllers/RatingController.php`
- Masalah: `store()` menerima `kunjungan_id` dan hanya mengecek `exists:kunjungan,id`; tidak mengikat ke `no_hp`, tanggal hari ini, atau kepemilikan.
- Dampak: rating dapat diberikan pada kunjungan `selesai` mana pun jika ID diketahui.

#### F-03: Tugas pegawai bocor jika akun tidak terhubung — FIXED
- Status: Selesai pada 27 November 2026
- File: `app/Http/Controllers/Dashboard/TugasController.php`
- Masalah: `when($pegawaiId, ...)` tidak membatasi hasil jika `$pegawaiId === null`.
- Dampak sebelum perbaikan: pengguna role pegawai tanpa profil `pegawai` bisa melihat semua kunjungan.
- Bukti setelah perbaikan: login sebagai pegawai tanpa profil `pegawai`, `GET /dashboard/tugas` mengembalikan `kunjungans`, `kunjungan`, dan `items` kosong.

#### F-04: Timezone aplikasi UTC, bukan Asia/Jakarta — FIXED
- Status: Selesai pada 27 November 2026
- File: `config/app.php`, `.env`
- Masalah: config hardcode `'timezone' => 'UTC'`; `APP_TIMEZONE` tidak terbaca.
- Dampak sebelum perbaikan: jam layanan, rating hari ini, dan waktu tampil dapat salah.
- Bukti setelah perbaikan: `config('app.timezone')` = `Asia/Jakarta`; `now()` = `2026-11-27T23:55:14+07:00`; `today()` = `2026-11-27`.

#### F-05: Submit ganda tidak dicegah di server — FIXED
- Status: Selesai pada 28 November 2026
- File: `app/Http/Controllers/Guest/KunjunganController.php`
- Masalah: `store()` selalu membuat `kunjungan` baru.
- Desain Fase 3 menyebut validasi server mencegah submit ganda; saat ini belum ada.
- Bukti setelah perbaikan: submit kedua dengan nomor HP yang sama dalam 5 menit mengembalikan redirect ke status kunjungan aktif; jumlah kunjungan tidak bertambah.

#### F-06: `waktu_selesai` tidak diisi saat `tidak_terlayani` — FIXED
- Status: Selesai pada 28 November 2026
- File: `app/Http/Controllers/Dashboard/KunjunganController.php`
- Masalah: `waktu_selesai` hanya diset jika target `Selesai`.
- Desain §4.1: `waktu_selesai` diisi saat `selesai` atau `tidak_terlayani`.
- Bukti setelah perbaikan: status kunjungan uji diubah menjadi `tidak_terlayani`, `waktu_selesai` terisi `2026-11-28T00:06:00+00:00`, dan `alasan_tidak_terlayani` tersimpan.

#### F-07: Pegawai dapat ditugaskan lintas unit dan tanpa guard status — FIXED
- Status: Selesai pada 28 November 2026
- File: `app/Http/Controllers/Dashboard/KunjunganController.php`
- Masalah: `pegawai()` tidak memastikan pegawai berada di unit yang sama dan tidak memeriksa status kunjungan.
- Dampak sebelum perbaikan: penugasan bisa melanggar aturan bisnis.
- Bukti setelah perbaikan:
  - assign pegawai dari unit berbeda pada kunjungan unit 1 ditolak, `pegawai_id` tetap 2.
  - assign pegawai dari unit yang sama berhasil, `pegawai_id` berubah menjadi 1.
  - assign pegawai pada kunjungan berstatus `selesai` ditolak, `pegawai_id` tetap null.

#### F-08: Test suite tidak bisa dijalankan — FIXED
- Status: Selesai pada 28 November 2026
- File: `phpunit.xml`, `.env.testing`, `config/app.php`, `.gitignore`
- Masalah: config cache memaksa `APP_ENV=production` dan `DB_URL` Neon, sehingga PHPUnit env diabaikan.
- Tidak ada PostgreSQL lokal di `127.0.0.1:5432`.
- Hasil run sebelum perbaikan: 16 gagal + 14 error.
- Bukti setelah perbaikan:
  - `php artisan config:clear`
  - `.env.testing` memakai Neon branch `testing`
  - `php artisan migrate:fresh --env=testing --seed --force` berhasil
  - `php artisan test --compact` → 76 tests, 185 assertions, semua lulus.

### Temuan tinggi/sedang

#### F-09: Status page menampilkan arahan pada status `selesai` dan `tidak_terlayani` — FIXED
- Status: Selesai pada 28 November 2026
- File: `resources/js/Pages/Guest/Status.tsx`
- Masalah: blok arahan tampil jika `!isDiproses && !isPerluDitinjau && kunjungan.unit`.
- Dampak sebelum perbaikan: kunjungan selesai/tidak terlayani tetap menampilkan “Silakan ke …”.
- Bukti setelah perbaikan: arahan hanya ditampilkan jika status bukan `selesai` dan bukan `tidak_terlayani`; build dan TypeScript lulus.

#### F-10: Asisten FAQ tidak dapat diakses — FIXED
- Status: Selesai pada 28 November 2026
- File: `routes/web.php`, `app/Http/Controllers/FaqController.php`, `resources/js/Pages/Faq/Index.tsx`, `resources/js/Pages/Guest/Status.tsx`
- Masalah: `GET /faq` tidak terdaftar; UI FAQ placeholder; tidak ada chat.
- `Guest/Status.tsx` hanya menulis “Asisten FAQ tersedia di meja resepsionis”.
- Bukti setelah perbaikan:
  - `GET /faq` terdaftar dan merender `Faq/Index`.
  - halaman FAQ memiliki input, tombol kirim, loading state, jawaban, dan sumber FAQ.
  - `Guest/Status.tsx` memiliki asisten FAQ inline dengan fetch ke `/faq/tanya`.
  - `npx tsc --noEmit` dan `npm run build` lulus.

#### F-11: Dashboard Kunjungan UI belum lengkap — FIXED
- Status: Selesai pada 28 November 2026
- File: `resources/js/Pages/Dashboard/Kunjungan/Index.tsx`, `Show.tsx`
- Masalah: filter, koreksi klasifikasi, ganti pegawai, tandai tidak terlayani tidak ada.
- Bukti setelah perbaikan:
  - `Dashboard/Kunjungan/Index` menampilkan stats, filter status/klasifikasi/unit, checkbox perlu ditinjau/tanpa pegawai/menunggu lama, dan daftar kunjungan.
  - `Dashboard/Kunjungan/Show` menampilkan detail kunjungan, form koreksi klasifikasi, form penugasan pegawai, dan form ubah status.
  - `GET /dashboard/kunjungan` dan `GET /dashboard/kunjungan/{id}` mengembalikan HTTP 200.
  - `npx tsc --noEmit` dan `npm run build` lulus.

#### F-12: Dashboard Pegawai UI belum lengkap — FIXED
- Status: Selesai pada 28 November 2026
- File: `resources/js/Pages/Dashboard/Tugas/Index.tsx`
- Masalah: tidak ada tombol “Tandai dilayani” dan “Tandai selesai”.
- Bukti setelah perbaikan:
  - halaman tugas menampilkan daftar tugas dengan status, unit, keperluan, dan waktu.
  - tombol “Tandai Dilayani” tampil untuk status `menunggu`.
  - tombol “Tandai Selesai” tampil untuk status `dilayani`.
  - link Detail tersedia.
  - `npx tsc --noEmit` dan `npm run build` lulus.

#### F-13: Master data UI masih placeholder — FIXED
- Status: Selesai pada 28 November 2026
- File: 20 halaman `Dashboard/Units|Pegawai|JamLayanan|Faq|Users/*`
- Masalah: hanya `JSON.stringify(props)`.
- Backend CRUD ada, tetapi tidak dapat dipakai dari UI.
- Bukti setelah perbaikan:
  - halaman Index, Create, Edit, Show untuk units, pegawai, jam layanan, FAQ, dan users diimplementasikan.
  - form create/edit memakai shadcn Input, Select, Textarea, Checkbox, Button.
  - daftar data menampilkan aksi Detail, Edit, Hapus.
  - `npx tsc --noEmit` dan `npm run build` lulus.

#### F-14: Rekap dan Ringkasan UI masih JSON dump — FIXED
- Status: Selesai pada 28 November 2026
- File: `resources/js/Pages/Dashboard/Rekap/Index.tsx`, `resources/js/Pages/Dashboard/Ringkasan/Index.tsx`
- Masalah: tidak ada filter, grafik, ekspor, cetak, narasi, tombol refresh.
- Bukti setelah perbaikan:
  - Rekap: filter periode/unit/status/kategori, stats, grafik, ekspor CSV, cetak.
  - Ringkasan: stats, grafik, narasi AI, tombol refresh.
  - `npx tsc --noEmit` dan `npm run build` lulus.

#### F-15: Rating UI tidak sesuai wireframe — FIXED
- Status: Selesai pada 28 November 2026
- File: `resources/js/Pages/Rating/Index.tsx`, `app/Http/Controllers/RatingController.php`
- Masalah: input angka, bukan bintang; memakai `window.location.href`; tidak menampilkan detail kunjungan.
- Bukti setelah perbaikan:
  - rating memakai 5 tombol bintang.
  - tombol Cek memakai `router.get`.
  - detail kunjungan (kode, unit, waktu) ditampilkan.
  - error validasi ditampilkan.
  - backend mengirim `waktu_datang` dan `waktu_selesai`.
  - `npx tsc --noEmit` dan `npm run build` lulus.

#### F-16: Validasi Pegawai tidak sinkron dengan database — FIXED
- Status: Selesai pada 28 November 2026
- File: `app/Http/Controllers/Dashboard/PegawaiController.php`
- Masalah: `jabatan` dan `no_wa` nullable di controller, tetapi migration mewajibkan.
- Bukti setelah perbaikan: `store()` dan `update()` memvalidasi `jabatan` dan `no_wa` sebagai `required`.

#### F-17: Ringkasan AI tidak memakai per-unit/kategori — FIXED
- Status: Selesai pada 28 November 2026
- File: `app/Http/Controllers/Dashboard/RingkasanController.php`
- Masalah: `$perUnit` dan `$kategoriTerbanyak` tidak dimasukkan ke prompt.
- Bukti setelah perbaikan: prompt AI sekarang menyertakan total, tidak terlayani, rata-rata rating, per unit, dan kategori terbanyak.

#### F-18: FAQ fallback bisa menjawab dari FAQ tidak relevan — FIXED
- Status: Selesai pada 28 November 2026
- File: `app/Services/FaqService.php`
- Masalah: jika tidak ada token relevan, tetap mengambil 8 FAQ pertama; jika AI gagal, mengembalikan FAQ pertama.
- Bukti setelah perbaikan: `pilihFaq()` mengembalikan collection kosong jika tidak ada FAQ dengan skor > 0; `jawab()` mengembalikan pesan “Maaf, belum ada informasi yang tersedia. Silakan tanya petugas.” tanpa sumber.

#### F-19: Konfigurasi environment tidak sesuai dokumentasi — FIXED
- Status: Selesai pada 28 November 2026
- File: `.env`, `.env.testing`, `config/app.php`, `README.md`
- Masalah: `APP_TIMEZONE` tidak ada; `DB_URL` host mengandung `-pooler`; `APP_ENV=production` di lokal.
- Bukti setelah perbaikan:
  - `APP_TIMEZONE=Asia/Jakarta`
  - `APP_ENV=local`
  - `APP_DEBUG=true`
  - DB host production tidak lagi `-pooler`
  - test branch DB host tidak lagi `-pooler`
  - `config('app.timezone')` = `Asia/Jakarta`
  - `php artisan test --compact` lulus.

#### F-20: Navigasi dashboard tidak role-aware — FIXED
- Status: Selesai pada 28 November 2026
- File: `resources/js/Layouts/AuthenticatedLayout.tsx`
- Masalah: hanya link “Dashboard”, tidak ada navigasi ke units, pegawai, jam layanan, FAQ, users, rekap, ringkasan, tugas.
- Bukti setelah perbaikan:
  - menu difilter berdasarkan role.
  - admin/resepsionis melihat Antrean, Units, Pegawai, Jam Layanan, FAQ.
  - admin melihat Users.
  - pegawai melihat Tugas Saya.
  - pimpinan melihat Rekap dan Ringkasan.
  - `npx tsc --noEmit` dan `npm run build` lulus.

### Temuan rendah

- `Guest/KunjunganController::jamLayananHariIni` menggabungkan jam layanan semua unit, bukan per unit.
- `Guest/Index.tsx` tidak menampilkan pesan jika nomor HP invalid.
- `KunjunganController::store` memperbarui master `tamu`, sesuai desain.
- `Str::random(12)` bisa menghasilkan huruf besar, sedangkan docs menyebut 12 karakter kecil.
- `PhoneNormalizer` branch `+62` tidak pernah tercapai karena `preg_replace` sudah menghapus `+`, tetapi hasil akhir tetap benar.
- `Welcome.tsx` tidak terhubung ke route mana pun.
- `Register.tsx` masih ada, walaupun registrasi publik dinonaktifkan.
- `Dashboard/Kunjungan/Index` memakai prop duplikat (`kunjungans`, `kunjungan`, `items`).
- `Ringkasan` prop `cached` selalu `true`.

---

## 4. Kesesuaian UI dengan konvensi

### Yang sudah baik

- shadcn components digunakan di login, guest form, status, rating, dashboard shell.
- Dark purple theme dan glassmorphism sesuai konvensi.
- `Card`, `Button`, `Input`, `Textarea`, `Label`, `DropdownMenu`, `Avatar` dipakai dengan benar.
- Prop `render` base-ui dipakai di `AuthenticatedLayout`.
- Legacy component hanya `ApplicationLogo` dan `InputError`, sesuai pengecualian.

### Yang belum baik

- 22 halaman dashboard/master data masih JSON dump.
- `Dashboard/Kunjungan/Show.tsx` memakai native `<select>` dan `<textarea>`.
- `Guest/Index.tsx` memakai native radio input.
- `Rating/Index.tsx` memakai input angka, bukan bintang.
- Tidak ada loading/empty state di banyak halaman.
- Tidak ada akses UI ke FAQ assistant.
- Tidak ada filter/action di antrean.
- Tidak ada tombol ekspor/cetak/refresh di rekap/ringkasan.
- Kontras WCAG AA belum diuji otomatis.

---

## 5. Kesesuaian gambar rancangan dengan dokumen

Gambar umumnya selaras dengan dokumen desain:

- ERD: 8 tabel, tidak ada `lokasi_qr`, `ttd_digital`, `kode_qr`, `ringkasan_mingguan`.
- Use case: aktor tamu, resepsionis, admin, pegawai, pimpinan, AI.
- Activity: submit → queue AI → penugasan → status → selesai/tidak terlayani → rating.
- Sequence: AI queue, notifikasi, polling status.
- Class: model dan service sesuai.

Perbedaan yang ditemukan:

- Wireframe `06_wireframe_7_layar.png` masih menampilkan tombol `SELESAI` di halaman publik, tetapi keputusan desain final tidak memakai tombol selesai publik. Kode sudah benar.
- Wireframe menampilkan “Tanya asisten”, tetapi fitur FAQ belum diimplementasikan di UI.
- Gambar lama sebelumnya menampilkan tanda tangan, `kode_qr`, tiga status, dan AI sinkron; gambar saat ini sudah diperbarui dan sesuai dokumen.

---

## 6. Temuan dokumen/status

- `README.md` mengatakan “UI React + Inertia ✅”, tetapi banyak halaman dashboard masih placeholder.
- `README.md` mengatakan “Testing 🚧”, sementara docs fase mengklaim test lengkap.
- `docs/RENCANA_IMPLEMENTASI.md` §1 masih menulis “skeleton Laravel” dan “belum ada tabel domain”, padahal fase 1–9 ditandai selesai.
- `docs/fase_5_implementasi.md` dan `docs/fase_7_implementasi.md` mengklaim UI dashboard/master data selesai, tetapi implementasinya masih placeholder.
- `docs/fase_9_implementasi.md` mengklaim manual QA dan test suite lengkap; saat ini tidak terverifikasi.
- Wireframe publik masih menampilkan tombol `SELESAI`, tetapi desain final dan kode tidak memakainya.

---

## 7. Temuan environment dan test

- `phpunit.xml` mencoba `127.0.0.1:5432`, tetapi tidak ada PostgreSQL lokal.
- `bootstrap/cache/config.php` memaksa `APP_ENV=production` dan `DB_URL` Neon, sehingga PHPUnit env diabaikan.
- `APP_TIMEZONE` tidak terbaca karena `config/app.php` hardcode UTC.
- `php artisan test --compact` gagal: 16 gagal + 14 error.
- `php artisan db:show` menunjukkan `DB_URL` host memakai `-pooler`, sementara README mendesain direct connection.
- Boost MCP tools tidak tersedia di sesi ini, jadi audit memakai shell, tinker, HTTP curl, dan Neon tools.

---

## 8. Langkah detail untuk AI agent

### Fase A — Perbaikan keamanan dan data (P0)

#### A1. Amankan `Dashboard\KunjunganController::show`
1. Buka `app/Http/Controllers/Dashboard/KunjunganController.php`.
2. Tambahkan `$this->authorize('view', $kunjungan);` di awal `show()`.
3. Pastikan `KunjunganPolicy::view` tetap mengizinkan resepsionis/admin dan pegawai pemilik tugas.
4. Tambahkan test feature: pegawai A tidak bisa GET kunjungan milik pegawai B.
5. Validasi: `php artisan test --filter=RoleAuthorization` atau test baru.

#### A2. Amankan rating
1. Buka `app/Http/Controllers/RatingController.php`.
2. Ubah `store()` agar:
   - wajib ada `no_hp`,
   - normalisasi nomor HP,
   - cari tamu,
   - cari kunjungan `selesai` hari ini milik tamu yang belum punya rating,
   - ambil yang terbaru,
   - baru simpan rating.
3. Hapus penerimaan `kunjungan_id` dari request publik, atau validasi bahwa ID tersebut adalah kunjungan terbaru milik nomor HP.
4. Tambahkan test: rating ganda, kunjungan belum selesai, nomor HP tidak ditemukan, rating tampering.
5. Validasi: `php artisan test`.

#### A3. Guard `TugasController`
1. Buka `app/Http/Controllers/Dashboard/TugasController.php`.
2. Jika `$pegawaiId === null`, kembalikan collection kosong.
3. Tambahkan test pegawai tanpa profil `pegawai`.
4. Validasi: `php artisan test`.

#### A4. Cegah submit ganda
1. Buka `app/Http/Controllers/Guest/KunjunganController.php` dan `StoreKunjunganRequest`.
2. Tambahkan validasi server, misalnya tolak jika ada kunjungan `menunggu`/`diproses` dengan nomor HP yang sama dalam jangka waktu tertentu.
3. Dokumentasikan keputusan window waktu.
4. Tambahkan test submit ganda.
5. Validasi: `php artisan test`.

#### A5. Set `waktu_selesai` untuk `tidak_terlayani`
1. Buka `Dashboard\KunjunganController::status`.
2. Tambahkan:
   - jika target `TidakTerlayani` dan `waktu_selesai === null`, set `waktu_selesai = now()`.
3. Tambahkan test transisi `menunggu/dilayani -> tidak_terlayani`.
4. Validasi: `php artisan test`.

### Fase B — Aturan bisnis dan alur (P1)

#### B1. Pegawai hanya dari unit yang sama
1. Buka `Dashboard\KunjunganController::pegawai`.
2. Validasi `pegawai_id` harus berada di unit yang sama dengan `kunjungan.unit_id`.
3. Tolak penugasan jika status `selesai` atau `tidak_terlayani`.
4. Tambahkan test.

#### B2. Perbaiki status page
1. Buka `resources/js/Pages/Guest/Status.tsx`.
2. Tampilkan arahan hanya jika status `menunggu`/`dilayani`/`perlu_ditinjau`.
3. Tambahkan pesan khusus untuk `selesai` dan `tidak_terlayani`.
4. Tambahkan link rating hanya saat `selesai`.
5. Jalankan `npm run build`.

#### B3. Implementasikan FAQ assistant
1. Tambahkan route `GET /faq` ke `FaqController@index`.
2. Implementasikan `Faq/Index.tsx` dengan input pertanyaan, tombol kirim, loading state, jawaban, sumber FAQ.
3. Panggil `POST /faq/tanya`.
4. Tambahkan asisten FAQ ke `Guest/Status.tsx`.
5. Jalankan `npm run build`.

#### B4. Perbaiki timezone
1. Ubah `config/app.php` menjadi `'timezone' => env('APP_TIMEZONE', 'UTC')`.
2. Tambahkan `APP_TIMEZONE=Asia/Jakarta` ke `.env` dan `.env.example`.
3. Periksa query `today()`, `now()`, dan jam layanan.
4. Jalankan test dan build.

#### B5. Perbaiki prompt Ringkasan
1. Buka `Dashboard\RingkasanController`.
2. Masukkan per-unit dan kategori terbanyak ke prompt AI.
3. Tambahkan test agregat dan cache.

#### B6. Perbaiki fallback FAQ
1. Buka `FaqService`.
2. Jika tidak ada FAQ relevan, kembalikan pesan “belum ada informasi, tanya petugas”.
3. Jika AI gagal, jangan mengembalikan FAQ tidak relevan.
4. Tambahkan test.

#### B7. Perbaiki jam layanan
1. Buka `Guest\KunjunganController::jamLayananHariIni`.
2. Tentukan apakah jam layanan bersifat global atau per unit.
3. Jika global, dokumentasikan.
4. Jika per unit, filter sesuai konteks.
5. Tambahkan test.

### Fase C — UI dashboard (P2)

#### C1. Antrean Kunjungan
1. Tambahkan filter status, klasifikasi, perlu ditinjau, tanpa pegawai, menunggu lama, unit.
2. Tambahkan tombol detail.
3. Tambahkan badge status.
4. Tambahkan empty state.
5. Jalankan `npm run build`.

#### C2. Detail Kunjungan
1. Tambahkan form koreksi klasifikasi.
2. Tambahkan form ganti pegawai.
3. Tambahkan form status dengan alasan dan catatan.
4. Gunakan komponen shadcn (`Select`, `Textarea`, `Label`, `Button`).
5. Tambahkan pesan error dari Inertia.
6. Jalankan `npm run build`.

#### C3. Tugas Pegawai
1. Tambahkan tombol “Tandai dilayani”.
2. Tambahkan tombol “Tandai selesai”.
3. Tambahkan detail kunjungan.
4. Jalankan `npm run build`.

#### C4. Master Data
1. Implementasikan form create/edit untuk units, pegawai, jam layanan, FAQ, users.
2. Gunakan komponen shadcn.
3. Tambahkan validasi client dan server.
4. Jalankan `npm run build`.

#### C5. Rekap
1. Tambahkan filter periode, unit, status, kategori.
2. Tambahkan kartu statistik.
3. Tambahkan grafik.
4. Tambahkan tombol ekspor CSV dan cetak.
5. Jalankan `npm run build`.

#### C6. Ringkasan
1. Tambahkan kartu statistik.
2. Tampilkan narasi AI.
3. Tambahkan tombol refresh.
4. Perbaiki prop `cached`.
5. Jalankan `npm run build`.

#### C7. Rating
1. Ubah input nilai menjadi bintang.
2. Tampilkan detail kunjungan.
3. Gunakan `router.get` untuk “Cek”.
4. Tambahkan pesan error.
5. Jalankan `npm run build`.

#### C8. Navigasi
1. Tambahkan menu sesuai peran di `AuthenticatedLayout`.
2. Tambahkan active state.
3. Jalankan `npm run build`.

### Fase D — Test dan dokumentasi (P3)

#### D1. Perbaiki environment test
1. Hapus `bootstrap/cache/config.php` sebelum test.
2. Sediakan PostgreSQL lokal atau Neon branch khusus test.
3. Perbarui `phpunit.xml` jika diperlukan.
4. Jalankan `php artisan test`.
5. Jalankan `npm run build`.

#### D2. Tambahkan test yang hilang
1. Test otorisasi `KunjunganController::show`.
2. Test rating tampering.
3. Test `TugasController` tanpa profil.
4. Test submit ganda.
5. Test transisi status.
6. Test master data CRUD.
7. Test rekap dan ringkasan.
8. Test FAQ.

#### D3. Perbarui dokumentasi
1. Perbarui `README.md` status implementasi.
2. Perbarui `docs/RENCANA_IMPLEMENTASI.md` §1.
3. Perbarui fase docs yang overclaim.
4. Tambahkan `docs/fase_10_implementasi.md` jika diperlukan.
5. Perbarui wireframe publik SELESAI.

#### D4. Cleanup
1. Hapus `Welcome.tsx` atau hubungkan ke route.
2. Hapus `Register.tsx` atau biarkan sebagai template auth.
3. Pastikan tidak ada kredensial di Git.
4. Jalankan `vendor/bin/pint --dirty --format agent`.
5. Jalankan `npm run build`.

---

## 9. Kriteria selesai audit lanjutan

Audit lanjutan dianggap selesai jika:

- [ ] Semua temuan P0 diperbaiki.
- [ ] Semua temuan P1 diperbaiki.
- [ ] UI dashboard minimal dapat dipakai end-to-end.
- [ ] `php artisan test` lulus.
- [ ] `npm run build` lulus.
- [ ] `npx tsc --noEmit` lulus.
- [ ] Dokumentasi sesuai implementasi aktual.
- [ ] Tidak ada kredensial di repository.
- [ ] Working tree bersih setelah commit.

---

## 10. Catatan keamanan

- Jangan commit `.env`, `DB_URL`, API key, atau password.
- Audit ini tidak menampilkan kredensial.
- `php artisan db:show` menampilkan kredensial; hindari output lengkapnya di dokumentasi.
- Perbaikan keamanan harus diuji dengan user role berbeda.

---

## 11. Kesimpulan

Flow utama sudah ada dan sebagian besar sesuai desain. Namun ada bug keamanan/otorisasi, UI dashboard yang belum lengkap, konfigurasi timezone, test environment yang bermasalah, dan dokumentasi yang overclaim. Prioritas pertama adalah perbaikan P0, lalu UI dan test.