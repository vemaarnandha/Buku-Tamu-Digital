import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function UsersShow({ user }: any) {
    const hapus = () => {
        if (!confirm('Hapus user ini?')) return;
        router.delete(route('dashboard.users.destroy', user.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Detail User</h2>}>
            <Head title="Detail User" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{user?.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p>Nama: {user?.name}</p>
                            <p>Email: {user?.email}</p>
                            <p>Role: {user?.role}</p>
                            <p>Status: {user?.aktif ? 'aktif' : 'nonaktif'}</p>
                        </CardContent>
                    </Card>
                    <div className="flex gap-2">
                        <Button render={<Link href={route('dashboard.users.edit', user.id)} />}>Edit</Button>
                        <Button variant="destructive" onClick={hapus}>Hapus</Button>
                        <Link href={route('dashboard.users.index')} className="text-sm text-primary">
                            Kembali
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
