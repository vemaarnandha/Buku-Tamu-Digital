import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function JamLayananIndex({ jamLayanans }: any) {
    const items = jamLayanans ?? [];

    const hapus = (id: number) => {
        if (!confirm('Hapus jam layanan ini?')) return;
        router.delete(route('dashboard.jam-layanan.destroy', id), { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Jam Layanan</h2>}>
            <Head title="Jam Layanan" />
            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-end">
                        <Button render={<Link href={route('dashboard.jam-layanan.create')} />}>
                            Tambah Jam Layanan
                        </Button>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Daftar Jam Layanan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {items.length === 0 ? (
                                <p className="text-sm text-muted-foreground">Tidak ada jam layanan.</p>
                            ) : (
                                <div className="space-y-2">
                                    {items.map((j: any) => (
                                        <div key={j.id} className="rounded-lg border border-white/10 p-3">
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="font-medium">{j.unit?.nama ?? 'Unit'} · {j.hari}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {String(j.jam_mulai).slice(0, 5)} - {String(j.jam_selesai).slice(0, 5)} ·{' '}
                                                        {j.aktif ? 'aktif' : 'nonaktif'}
                                                    </p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Link href={route('dashboard.jam-layanan.show', j.id)} className="text-sm text-primary">
                                                        Detail
                                                    </Link>
                                                    <Link href={route('dashboard.jam-layanan.edit', j.id)} className="text-sm text-primary">
                                                        Edit
                                                    </Link>
                                                    <button type="button" onClick={() => hapus(j.id)} className="text-sm text-destructive">
                                                        Hapus
                                                    </button>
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
