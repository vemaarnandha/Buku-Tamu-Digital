import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Head, Link, router } from '@inertiajs/react';

type Kunjungan = {
    id: number;
    kode_publik: string;
    keperluan: string;
    status: string;
    klasifikasi_status: string;
    waktu_datang: string | null;
    tamu: { nama: string } | null;
    unit: { nama: string; lokasi_ruang: string } | null;
};

export default function TugasIndex({ kunjungans }: { kunjungans?: Kunjungan[] }) {
    const items = kunjungans ?? [];

    const tandai = (id: number, status: 'dilayani' | 'selesai') => {
        router.patch(
            route('dashboard.kunjungan.status', id),
            { status },
            { preserveScroll: true },
        );
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Tugas Saya</h2>}>
            <Head title="Tugas Saya" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Daftar Tugas</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {items.length === 0 ? (
                                <p className="text-sm text-muted-foreground">Tidak ada tugas.</p>
                            ) : (
                                <div className="space-y-3">
                                    {items.map((kunjungan) => (
                                        <div
                                            key={kunjungan.id}
                                            className="rounded-lg border border-white/10 p-4"
                                        >
                                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                                <div className="space-y-1">
                                                    <p className="font-medium">
                                                        {kunjungan.tamu?.nama ?? 'Tamu'}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {kunjungan.kode_publik} · {kunjungan.status} ·{' '}
                                                        {kunjungan.klasifikasi_status}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {kunjungan.keperluan}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {kunjungan.unit?.nama ?? 'Tanpa unit'} ·{' '}
                                                        {kunjungan.unit?.lokasi_ruang ?? '-'} ·{' '}
                                                        {kunjungan.waktu_datang ?? '-'}
                                                    </p>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-2">
                                                    <Badge variant="outline">{kunjungan.status}</Badge>

                                                    {kunjungan.status === 'menunggu' && (
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            onClick={() => tandai(kunjungan.id, 'dilayani')}
                                                        >
                                                            Tandai Dilayani
                                                        </Button>
                                                    )}

                                                    {kunjungan.status === 'dilayani' && (
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            onClick={() => tandai(kunjungan.id, 'selesai')}
                                                        >
                                                            Tandai Selesai
                                                        </Button>
                                                    )}

                                                    <Link
                                                        href={route('dashboard.kunjungan.show', kunjungan.id)}
                                                        className="text-sm text-primary"
                                                    >
                                                        Detail
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
