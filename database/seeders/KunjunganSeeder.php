<?php

namespace Database\Seeders;

use App\Enums\KlasifikasiStatus;
use App\Enums\StatusKunjungan;
use App\Models\Kunjungan;
use App\Models\Tamu;
use App\Models\Unit;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class KunjunganSeeder extends Seeder
{
    public function run(): void
    {
        $unit = Unit::where('kode', 'pendaftaran_penduduk')->first() ?? Unit::first();
        $tamu = Tamu::factory()->create();

        Kunjungan::create([
            'kode_publik' => Str::lower(Str::random(12)),
            'tamu_id' => $tamu->id,
            'unit_id' => $unit?->id,
            'keperluan' => 'Ingin mengurus KTP dan KK.',
            'kategori' => 'ktp_kk',
            'ringkasan_ai' => 'Tamu ingin mengurus KTP dan KK.',
            'status' => StatusKunjungan::Selesai,
            'klasifikasi_status' => KlasifikasiStatus::Otomatis,
            'waktu_datang' => now()->subHour(),
            'waktu_dilayani' => now()->subMinutes(40),
            'waktu_selesai' => now()->subMinutes(10),
        ]);
    }
}
