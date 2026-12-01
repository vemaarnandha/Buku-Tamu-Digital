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
                'deskripsi' => 'Administrasi umum, keuangan, kepegawaian, aset, kearsipan, protokol, tata usaha dinas, dan kebutuhan administratif umum yang tidak termasuk layanan kependudukan/pencatatan sipil.',
            ],
            [
                'kode' => 'pendaftaran_penduduk',
                'nama' => 'Bidang Pelayanan Pendaftaran Penduduk',
                'lokasi_ruang' => 'Ruang Tamu Bidang Pendaftaran Penduduk',
                'deskripsi' => 'KTP, KK, KIA, NIK, pindah datang penduduk, pendataan penduduk, surat keterangan pindah, mutasi penduduk, dan pelayanan identitas penduduk.',
            ],
            [
                'kode' => 'pencatatan_sipil',
                'nama' => 'Bidang Pelayanan Pencatatan Sipil',
                'lokasi_ruang' => 'Ruang Tamu Bidang Pencatatan Sipil',
                'deskripsi' => 'Akta kelahiran, akta perkawinan, akta perceraian non-muslim, pengangkatan anak, pengakuan anak, pengesahan anak, pewarganegaraan, perubahan status anak, dan kematian.',
            ],
            [
                'kode' => 'informasi_adminduk',
                'nama' => 'Bidang Pengelolaan Informasi Administrasi Kependudukan',
                'lokasi_ruang' => 'Ruang Tamu Bidang Informasi Adminduk',
                'deskripsi' => 'SIAK, pengolahan dan penyajian data kependudukan, tata kelola TIK, legalisasi salinan dokumen, informasi layanan, bank data kependudukan, dan pelayanan informasi administrasi kependudukan.',
            ],
            [
                'kode' => 'pemanfaatan_data',
                'nama' => 'Bidang Pemanfaatan Data dan Inovasi Pelayanan',
                'lokasi_ruang' => 'Ruang Tamu Bidang Pemanfaatan Data',
                'deskripsi' => 'Pemanfaatan data dan dokumen kependudukan, kerja sama, inovasi pelayanan, sosialisasi peraturan, profil kependudukan, dan layanan berbasis data.',
            ],
        ];

        foreach ($units as $unit) {
            Unit::updateOrCreate(['kode' => $unit['kode']], $unit + ['aktif' => true]);
        }
    }
}
