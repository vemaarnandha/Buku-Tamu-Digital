import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function UnitsShow({ unit }: any) {
    const hapus = () => {
        if (!confirm('Hapus/nonaktifkan unit ini?')) return;
        router.delete(route('dashboard.units.destroy', unit.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Detail Unit</h2>}>
            <Head title="Detail Unit" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{unit?.nama}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p>Kode: {unit?.kode}</p>
                            <p>Nama: {unit?.nama}</p>
                            <p>Lokasi Ruang: {unit?.lokasi_ruang}</p>
                            <p>Deskripsi: {unit?.deskripsi ?? '-'}</p>
                            <p>Status: {unit?.aktif ? 'aktif' : 'nonaktif'}</p>
                        </CardContent>
                    </Card>
                    <div className="flex gap-2">
                        <Button render={<Link href={route('dashboard.units.edit', unit.id)} />}>Edit</Button>
                        <Button variant="destructive" onClick={hapus}>Hapus</Button>
                        <Link href={route('dashboard.units.index')} className="text-sm text-primary">
                            Kembali
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
