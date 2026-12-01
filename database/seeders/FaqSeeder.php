<?php

namespace Database\Seeders;

use App\Models\Faq;
use App\Models\Unit;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $global = [
            ['pertanyaan' => 'Jam layanan kantor?', 'jawaban' => 'Senin-Jumat pukul 08.00-16.00 WIB.'],
            ['pertanyaan' => 'Di mana lokasi kantor?', 'jawaban' => 'Dinas Kependudukan dan Pencatatan Sipil Kabupaten Blitar.'],
            ['pertanyaan' => 'Dokumen apa yang perlu dibawa?', 'jawaban' => 'Bawa dokumen asli dan fotokopi sesuai layanan yang akan diurus; petugas akan memverifikasi berkas.'],
        ];

        foreach ($global as $faq) {
            Faq::updateOrCreate(['pertanyaan' => $faq['pertanyaan'], 'unit_id' => null], $faq + ['aktif' => true]);
        }

        $faqsByUnit = [
            'sekretariat' => [
                ['pertanyaan' => 'Layanan apa yang ditangani Sekretariat?', 'jawaban' => 'Administrasi umum, keuangan, kepegawaian, aset, kearsipan, protokol, dan tata usaha dinas.'],
                ['pertanyaan' => 'Di mana ruang Sekretariat?', 'jawaban' => 'Ruang Tamu Sekretariat.'],
            ],
            'pendaftaran_penduduk' => [
                ['pertanyaan' => 'Dokumen apa yang bisa diurus di Bidang Pendaftaran Penduduk?', 'jawaban' => 'KTP, KK, KIA, NIK, pindah datang penduduk, pendataan penduduk, dan surat keterangan pindah.'],
                ['pertanyaan' => 'Apa syarat mengurus KTP?', 'jawaban' => 'Bawa KK dan dokumen pendukung; petugas akan memverifikasi data sebelum penerbitan KTP.'],
            ],
            'pencatatan_sipil' => [
                ['pertanyaan' => 'Dokumen apa yang bisa diurus di Bidang Pencatatan Sipil?', 'jawaban' => 'Akta kelahiran, akta perkawinan dan perceraian non-muslim, pengangkatan/pengakuan/pengesahan anak, pewarganegaraan, dan kematian.'],
                ['pertanyaan' => 'Apa yang perlu dibawa untuk akta kelahiran?', 'jawaban' => 'Bawa surat keterangan lahir, KK, KTP orang tua, dan dokumen pendukung lainnya.'],
            ],
            'informasi_adminduk' => [
                ['pertanyaan' => 'Layanan apa yang ditangani Bidang Informasi Adminduk?', 'jawaban' => 'SIAK, pengolahan dan penyajian data kependudukan, tata kelola TIK, legalisasi salinan dokumen, dan informasi layanan.'],
                ['pertanyaan' => 'Apakah bisa legalisasi salinan dokumen kependudukan?', 'jawaban' => 'Ya, legalisasi salinan dokumen administrasi kependudukan dapat dilayani sesuai prosedur.'],
            ],
            'pemanfaatan_data' => [
                ['pertanyaan' => 'Layanan apa yang ditangani Bidang Pemanfaatan Data?', 'jawaban' => 'Pemanfaatan data dan dokumen kependudukan, kerja sama, inovasi pelayanan, dan sosialisasi peraturan.'],
                ['pertanyaan' => 'Apakah data kependudukan dapat dimanfaatkan untuk keperluan penelitian?', 'jawaban' => 'Pemanfaatan data mengikuti ketentuan dan prosedur kerja sama yang berlaku.'],
            ],
        ];

        foreach (Unit::all() as $unit) {
            $faqs = $faqsByUnit[$unit->kode] ?? [
                ['pertanyaan' => "Apa layanan {$unit->nama}?", 'jawaban' => $unit->deskripsi ?: "Layanan yang disediakan oleh {$unit->nama}.", 'aktif' => true],
            ];

            foreach ($faqs as $faq) {
                Faq::updateOrCreate(
                    ['unit_id' => $unit->id, 'pertanyaan' => $faq['pertanyaan']],
                    $faq + ['aktif' => true],
                );
            }
        }
    }
}
