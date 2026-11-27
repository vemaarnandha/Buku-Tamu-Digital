import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function PegawaiIndex({ pegawais }: any) {
    const items = pegawais ?? [];

    const hapus = (id: number) => {
        if (!confirm('Hapus/nonaktifkan pegawai ini?')) return;
        router.delete(route('dashboard.pegawai.destroy', id), { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Pegawai</h2>}>
            <Head title="Pegawai" />
            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-end">
                        <Button render={<Link href={route('dashboard.pegawai.create')} />}>
                            Tambah Pegawai
                        </Button>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Daftar Pegawai</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {items.length === 0 ? (
                                <p className="text-sm text-muted-foreground">Tidak ada pegawai.</p>
                            ) : (
                                <div className="space-y-2">
                                    {items.map((p: any) => (
                                        <div key={p.id} className="rounded-lg border border-white/10 p-3">
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="font-medium">{p.nama}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {p.unit?.nama ?? '-'} · {p.jabatan} · {p.aktif ? 'aktif' : 'nonaktif'}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {p.no_wa} · {p.email ?? '-'} · {p.bisa_menerima_tamu ? 'bisa menerima tamu' : 'tidak menerima tamu'}
                                                    </p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Link href={route('dashboard.pegawai.show', p.id)} className="text-sm text-primary">
                                                        Detail
                                                    </Link>
                                                    <Link href={route('dashboard.pegawai.edit', p.id)} className="text-sm text-primary">
                                                        Edit
                                                    </Link>
                                                    <button type="button" onClick={() => hapus(p.id)} className="text-sm text-destructive">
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
