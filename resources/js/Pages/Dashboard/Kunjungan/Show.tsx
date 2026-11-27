import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Head, Link, useForm } from '@inertiajs/react';

type Kunjungan = {
    id: number;
    kode_publik: string;
    keperluan: string;
    kategori: string | null;
    ringkasan_ai: string | null;
    status: string;
    klasifikasi_status: string;
    alasan_tidak_terlayani: string | null;
    catatan: string | null;
    waktu_datang: string | null;
    waktu_dilayani: string | null;
    waktu_selesai: string | null;
    notifikasi_terkirim_pada: string | null;
    tamu: {
        nama: string;
        kategori: string | null;
        instansi: string | null;
        alamat: string | null;
        no_hp: string;
    } | null;
    unit: { id: number; kode: string; nama: string; lokasi_ruang: string } | null;
    pegawai: { id: number; nama: string; jabatan: string } | null;
    diubah_oleh: { id: number; name: string } | null;
};

type Unit = { id: number; kode: string; nama: string };
type Pegawai = { id: number; unit_id: number; nama: string; jabatan: string };

export default function KunjunganShow({ kunjungan, units, pegawais }: {
    kunjungan: Kunjungan;
    units: Unit[];
    pegawais: Pegawai[];
}) {
    const classificationForm = useForm({
        unit_id: kunjungan.unit?.id ? String(kunjungan.unit.id) : '',
        kategori: kunjungan.kategori ?? '',
        ringkasan_ai: kunjungan.ringkasan_ai ?? '',
        catatan: kunjungan.catatan ?? '',
    });

    const pegawaiForm = useForm({
        pegawai_id: kunjungan.pegawai?.id ? String(kunjungan.pegawai.id) : '',
    });

    const statusForm = useForm({
        status: kunjungan.status,
        alasan_tidak_terlayani: kunjungan.alasan_tidak_terlayani ?? '',
        catatan: kunjungan.catatan ?? '',
    });

    const pegawaiOptions = pegawais.filter(
        (pegawai) => !kunjungan.unit || pegawai.unit_id === kunjungan.unit.id,
    );

    const submitClassification = (e: React.FormEvent) => {
        e.preventDefault();
        classificationForm.patch(route('dashboard.kunjungan.klasifikasi', kunjungan.id));
    };

    const submitPegawai = (e: React.FormEvent) => {
        e.preventDefault();
        pegawaiForm.patch(route('dashboard.kunjungan.pegawai', kunjungan.id));
    };

    const submitStatus = (e: React.FormEvent) => {
        e.preventDefault();
        statusForm.patch(route('dashboard.kunjungan.status', kunjungan.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Detail Kunjungan</h2>}>
            <Head title="Detail Kunjungan" />

            <div className="py-8">
                <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{kunjungan.tamu?.nama ?? 'Tamu'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p>Kode: {kunjungan.kode_publik}</p>
                            <p>Status: {kunjungan.status}</p>
                            <p>Klasifikasi: {kunjungan.klasifikasi_status}</p>
                            <p>Unit: {kunjungan.unit?.nama ?? '-'}</p>
                            <p>Ruang tamu: {kunjungan.unit?.lokasi_ruang ?? '-'}</p>
                            <p>Pegawai: {kunjungan.pegawai?.nama ?? 'Belum ditugaskan'}</p>
                            <p>Keperluan: {kunjungan.keperluan}</p>
                            {kunjungan.kategori && <p>Kategori: {kunjungan.kategori}</p>}
                            {kunjungan.ringkasan_ai && <p>Ringkasan: {kunjungan.ringkasan_ai}</p>}
                            {kunjungan.alasan_tidak_terlayani && (
                                <p>Alasan tidak terlayani: {kunjungan.alasan_tidak_terlayani}</p>
                            )}
                            {kunjungan.catatan && <p>Catatan: {kunjungan.catatan}</p>}
                            <p>Waktu datang: {kunjungan.waktu_datang ?? '-'}</p>
                            <p>Waktu dilayani: {kunjungan.waktu_dilayani ?? '-'}</p>
                            <p>Waktu selesai: {kunjungan.waktu_selesai ?? '-'}</p>
                            <p>Notifikasi: {kunjungan.notifikasi_terkirim_pada ?? 'belum terkirim'}</p>
                            {kunjungan.diubah_oleh && (
                                <p>Diubah oleh: {kunjungan.diubah_oleh.name}</p>
                            )}
                            {kunjungan.tamu && (
                                <div className="mt-3 space-y-1 border-t border-white/10 pt-3">
                                    <p>Nomor HP: {kunjungan.tamu.no_hp}</p>
                                    <p>Kategori tamu: {kunjungan.tamu.kategori ?? '-'}</p>
                                    <p>Instansi: {kunjungan.tamu.instansi ?? '-'}</p>
                                    <p>Alamat: {kunjungan.tamu.alamat ?? '-'}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Koreksi Klasifikasi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submitClassification} className="space-y-3">
                                <div className="space-y-2">
                                    <Label>Unit</Label>
                                    <Select
                                        value={classificationForm.data.unit_id || 'tanpa'}
                                        onValueChange={(value) =>
                                            classificationForm.setData('unit_id', value === 'tanpa' ? '' : (value ?? ''))
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih unit" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="tanpa">Tanpa unit</SelectItem>
                                            {units.map((unit) => (
                                                <SelectItem key={unit.id} value={String(unit.id)}>
                                                    {unit.nama}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {classificationForm.errors.unit_id && (
                                        <p className="text-sm text-destructive">{classificationForm.errors.unit_id}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Kategori</Label>
                                    <Input
                                        value={classificationForm.data.kategori}
                                        onChange={(e) => classificationForm.setData('kategori', e.target.value)}
                                    />
                                    {classificationForm.errors.kategori && (
                                        <p className="text-sm text-destructive">{classificationForm.errors.kategori}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Ringkasan</Label>
                                    <Textarea
                                        value={classificationForm.data.ringkasan_ai}
                                        onChange={(e) => classificationForm.setData('ringkasan_ai', e.target.value)}
                                        rows={3}
                                    />
                                    {classificationForm.errors.ringkasan_ai && (
                                        <p className="text-sm text-destructive">{classificationForm.errors.ringkasan_ai}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Catatan</Label>
                                    <Textarea
                                        value={classificationForm.data.catatan}
                                        onChange={(e) => classificationForm.setData('catatan', e.target.value)}
                                        rows={2}
                                    />
                                    {classificationForm.errors.catatan && (
                                        <p className="text-sm text-destructive">{classificationForm.errors.catatan}</p>
                                    )}
                                </div>

                                <Button type="submit" disabled={classificationForm.processing}>
                                    Simpan Klasifikasi
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Penugasan Pegawai</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submitPegawai} className="space-y-3">
                                <div className="space-y-2">
                                    <Label>Pegawai</Label>
                                    <Select
                                        value={pegawaiForm.data.pegawai_id || 'kosong'}
                                        onValueChange={(value) =>
                                            pegawaiForm.setData('pegawai_id', value === 'kosong' ? '' : (value ?? ''))
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih pegawai" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="kosong">Belum ditugaskan</SelectItem>
                                            {pegawaiOptions.map((pegawai) => (
                                                <SelectItem key={pegawai.id} value={String(pegawai.id)}>
                                                    {pegawai.nama} — {pegawai.jabatan}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {pegawaiForm.errors.pegawai_id && (
                                        <p className="text-sm text-destructive">{pegawaiForm.errors.pegawai_id}</p>
                                    )}
                                </div>

                                <Button type="submit" disabled={pegawaiForm.processing}>
                                    Simpan Pegawai
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Ubah Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submitStatus} className="space-y-3">
                                <div className="space-y-2">
                                    <Label>Status</Label>
                                    <Select
                                        value={statusForm.data.status}
                                        onValueChange={(value) => statusForm.setData('status', value ?? '')}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="menunggu">menunggu</SelectItem>
                                            <SelectItem value="dilayani">dilayani</SelectItem>
                                            <SelectItem value="selesai">selesai</SelectItem>
                                            <SelectItem value="tidak_terlayani">tidak_terlayani</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {statusForm.errors.status && (
                                        <p className="text-sm text-destructive">{statusForm.errors.status}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Alasan tidak terlayani</Label>
                                    <Textarea
                                        value={statusForm.data.alasan_tidak_terlayani}
                                        onChange={(e) => statusForm.setData('alasan_tidak_terlayani', e.target.value)}
                                        rows={2}
                                    />
                                    {statusForm.errors.alasan_tidak_terlayani && (
                                        <p className="text-sm text-destructive">{statusForm.errors.alasan_tidak_terlayani}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Catatan</Label>
                                    <Textarea
                                        value={statusForm.data.catatan}
                                        onChange={(e) => statusForm.setData('catatan', e.target.value)}
                                        rows={2}
                                    />
                                    {statusForm.errors.catatan && (
                                        <p className="text-sm text-destructive">{statusForm.errors.catatan}</p>
                                    )}
                                </div>

                                <Button type="submit" disabled={statusForm.processing}>
                                    Simpan Status
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <div>
                        <Link href={route('dashboard.kunjungan.index')} className="text-sm text-primary">
                            Kembali ke antrean
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
