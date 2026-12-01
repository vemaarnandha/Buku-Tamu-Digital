<?php

namespace Database\Seeders;

use App\Models\Unit;
use Illuminate\Database\Seeder;

class UnitSeeder extends Seeder
{
    public function run(): void
    {
        $units = [
            [
                'kode' => 'sekretariat',
                'nama' => 'Sekretariat',
                'lokasi_ruang' => 'Ruang Tamu Sekretariat',
                'deskripsi' => 'Administrasi umum, keuangan, kepegawaian, aset, kearsipan, protokol, dan tata usaha dinas.',
            ],
            [
                'kode' => 'pendaftaran_penduduk',
                'nama' => 'Bidang Pelayanan Pendaftaran Penduduk',
                'lokasi_ruang' => 'Ruang Tamu Bidang Pendaftaran Penduduk',
                'deskripsi' => 'KTP, KK, KIA, NIK, pindah datang penduduk, pendataan penduduk, dan surat keterangan pindah.',
            ],
            [
                'kode' => 'pencatatan_sipil',
                'nama' => 'Bidang Pelayanan Pencatatan Sipil',
                'lokasi_ruang' => 'Ruang Tamu Bidang Pencatatan Sipil',
                'deskripsi' => 'Akta kelahiran, akta perkawinan dan perceraian non-muslim, pengangkatan/pengakuan/pengesahan anak, pewarganegaraan, dan kematian.',
            ],
            [
                'kode' => 'informasi_adminduk',
                'nama' => 'Bidang Pengelolaan Informasi Administrasi Kependudukan',
                'lokasi_ruang' => 'Ruang Tamu Bidang Informasi Adminduk',
                'deskripsi' => 'SIAK, pengolahan dan penyajian data kependudukan, tata kelola TIK, legalisasi salinan dokumen, dan informasi layanan.',
            ],
            [
                'kode' => 'pemanfaatan_data',
                'nama' => 'Bidang Pemanfaatan Data dan Inovasi Pelayanan',
                'lokasi_ruang' => 'Ruang Tamu Bidang Pemanfaatan Data',
                'deskripsi' => 'Pemanfaatan data dan dokumen kependudukan, kerja sama, inovasi pelayanan, dan sosialisasi peraturan.',
            ],
        ];

        foreach ($units as $unit) {
            Unit::updateOrCreate(['kode' => $unit['kode']], $unit + ['aktif' => true]);
        }
    }
}
