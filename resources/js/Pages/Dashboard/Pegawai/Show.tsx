import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function PegawaiShow({ pegawai }: any) {
    const hapus = () => {
        if (!confirm('Hapus/nonaktifkan pegawai ini?')) return;
        router.delete(route('dashboard.pegawai.destroy', pegawai.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Detail Pegawai</h2>}>
            <Head title="Detail Pegawai" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{pegawai?.nama}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p>Unit: {pegawai?.unit?.nama ?? '-'}</p>
                            <p>User: {pegawai?.user?.name ?? '-'}</p>
                            <p>Jabatan: {pegawai?.jabatan ?? '-'}</p>
                            <p>Nomor WhatsApp: {pegawai?.no_wa ?? '-'}</p>
                            <p>Email: {pegawai?.email ?? '-'}</p>
                            <p>Aktif: {pegawai?.aktif ? 'ya' : 'tidak'}</p>
                            <p>Bisa menerima tamu: {pegawai?.bisa_menerima_tamu ? 'ya' : 'tidak'}</p>
                            <p>Terakhir ditugaskan: {pegawai?.terakhir_ditugaskan_pada ?? '-'}</p>
                        </CardContent>
                    </Card>
                    <div className="flex gap-2">
                        <Button render={<Link href={route('dashboard.pegawai.edit', pegawai.id)} />}>Edit</Button>
                        <Button variant="destructive" onClick={hapus}>Hapus</Button>
                        <Link href={route('dashboard.pegawai.index')} className="text-sm text-primary">
                            Kembali
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
