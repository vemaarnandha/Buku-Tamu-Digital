import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function UsersIndex({ users }: any) {
    const items = users ?? [];

    const hapus = (id: number) => {
        if (!confirm('Hapus user ini?')) return;
        router.delete(route('dashboard.users.destroy', id), { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Users</h2>}>
            <Head title="Users" />
            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-end">
                        <Button render={<Link href={route('dashboard.users.create')} />}>
                            Tambah User
                        </Button>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Daftar User</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {items.length === 0 ? (
                                <p className="text-sm text-muted-foreground">Tidak ada user.</p>
                            ) : (
                                <div className="space-y-2">
                                    {items.map((u: any) => (
                                        <div key={u.id} className="rounded-lg border border-white/10 p-3">
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="font-medium">{u.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {u.email} · {u.role} · {u.aktif ? 'aktif' : 'nonaktif'}
                                                    </p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Link href={route('dashboard.users.show', u.id)} className="text-sm text-primary">
                                                        Detail
                                                    </Link>
                                                    <Link href={route('dashboard.users.edit', u.id)} className="text-sm text-primary">
                                                        Edit
                                                    </Link>
                                                    <button type="button" onClick={() => hapus(u.id)} className="text-sm text-destructive">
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
