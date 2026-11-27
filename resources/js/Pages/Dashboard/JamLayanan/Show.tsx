import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function JamLayananShow({ jamLayanan }: any) {
    const hapus = () => {
        if (!confirm('Hapus jam layanan ini?')) return;
        router.delete(route('dashboard.jam-layanan.destroy', jamLayanan.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Detail Jam Layanan</h2>}>
            <Head title="Detail Jam Layanan" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{jamLayanan?.unit?.nama ?? 'Unit'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p>Unit: {jamLayanan?.unit?.nama ?? '-'}</p>
                            <p>Hari: {jamLayanan?.hari}</p>
                            <p>Jam Mulai: {String(jamLayanan?.jam_mulai ?? '').slice(0, 5)}</p>
                            <p>Jam Selesai: {String(jamLayanan?.jam_selesai ?? '').slice(0, 5)}</p>
                            <p>Status: {jamLayanan?.aktif ? 'aktif' : 'nonaktif'}</p>
                        </CardContent>
                    </Card>
                    <div className="flex gap-2">
                        <Button render={<Link href={route('dashboard.jam-layanan.edit', jamLayanan.id)} />}>Edit</Button>
                        <Button variant="destructive" onClick={hapus}>Hapus</Button>
                        <Link href={route('dashboard.jam-layanan.index')} className="text-sm text-primary">
                            Kembali
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
