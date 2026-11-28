# Temuan Rendah — Perbaikan

Tanggal: 28 November 2026  
Status: Selesai

---

## Perubahan yang Dilakukan

1. `app/Services/PhoneNormalizer.php`
   - Menghapus branch `+62` yang tidak pernah tercapai.

2. `database/seeders/KunjunganSeeder.php`
   - `kode_publik` memakai `Str::lower(Str::random(12))`.

3. `database/factories/KunjunganFactory.php`
   - `kode_publik` memakai `Str::lower(Str::random(12))`.

4. `resources/js/Pages/Guest/Index.tsx`
   - Menampilkan pesan “Nomor HP tidak valid.” jika lookup gagal.
   - Label jam layanan diperjelas sebagai “semua unit”.

5. `app/Http/Controllers/Dashboard/KunjunganController.php`
   - `index()` hanya mengirim prop `kunjungans`.
   - `Ringkasan` prop `cached` sekarang mencerminkan status cache sebelum request.

6. `app/Http/Controllers/Dashboard/TugasController.php`
   - `index()` hanya mengirim prop `kunjungans`.

7. `app/Http/Controllers/Dashboard/RingkasanController.php`
   - Prop `cached` sekarang akurat.

8. `resources/js/Pages/Welcome.tsx`
   - Dihapus karena tidak dipakai.

9. `resources/js/Pages/Auth/Register.tsx`
   - Dihapus karena registrasi publik dinonaktifkan.

---

## Validasi

- `vendor/bin/pint --dirty --format agent` ✅
- `npx tsc --noEmit` ✅
- `npm run build` ✅
- `php artisan test --compact` → 76 tests, 185 assertions, semua lulus ✅

---

## Catatan

- `jamLayananHariIni` masih menggabungkan jadwal semua unit; label UI diperjelas sebagai “semua unit”.
- Navigasi role-aware dan master data UI sudah diperbaiki pada F-11, F-12, F-13, dan F-20.