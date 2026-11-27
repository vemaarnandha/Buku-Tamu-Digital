import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Head, Link, router } from '@inertiajs/react';

type Unit = {
    id: number;
    kode: string;
    nama: string;
    lokasi_ruang: string;
    deskripsi: string | null;
    aktif: boolean;
};

export default function UnitsIndex({ units }: { units: Unit[] }) {
    const items = units ?? [];

    const hapus = (id: number) => {
        if (!confirm('Hapus/nonaktifkan unit ini?')) return;
        router.delete(route('dashboard.units.destroy', id), { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Units</h2>}>
            <Head title="Units" />
            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-end">
                        <Button render={<Link href={route('dashboard.units.create')} />}>
                            Tambah Unit
                        </Button>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Daftar Unit</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {items.length === 0 ? (
                                <p className="text-sm text-muted-foreground">Tidak ada unit.</p>
                            ) : (
                                <div className="space-y-2">
                                    {items.map((unit) => (
                                        <div key={unit.id} className="rounded-lg border border-white/10 p-3">
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="font-medium">{unit.nama} ({unit.kode})</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {unit.lokasi_ruang} · {unit.aktif ? 'aktif' : 'nonaktif'}
                                                    </p>
                                                    {unit.deskripsi && (
                                                        <p className="text-xs text-muted-foreground">{unit.deskripsi}</p>
                                                    )}
                                                </div>
                                                <div className="flex gap-2">
                                                    <Link href={route('dashboard.units.show', unit.id)} className="text-sm text-primary">
                                                        Detail
                                                    </Link>
                                                    <Link href={route('dashboard.units.edit', unit.id)} className="text-sm text-primary">
                                                        Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => hapus(unit.id)}
                                                        className="text-sm text-destructive"
                                                    >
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
