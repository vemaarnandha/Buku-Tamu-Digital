import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function FaqIndex({ faqs }: any) {
    const items = faqs ?? [];

    const hapus = (id: number) => {
        if (!confirm('Hapus FAQ ini?')) return;
        router.delete(route('dashboard.faq.destroy', id), { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">FAQ</h2>}>
            <Head title="FAQ" />
            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-end">
                        <Button render={<Link href={route('dashboard.faq.create')} />}>
                            Tambah FAQ
                        </Button>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Daftar FAQ</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {items.length === 0 ? (
                                <p className="text-sm text-muted-foreground">Tidak ada FAQ.</p>
                            ) : (
                                <div className="space-y-2">
                                    {items.map((f: any) => (
                                        <div key={f.id} className="rounded-lg border border-white/10 p-3">
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="font-medium">{f.pertanyaan}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {f.unit?.nama ?? 'Global'} · {f.aktif ? 'aktif' : 'nonaktif'}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">{f.jawaban}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Link href={route('dashboard.faq.show', f.id)} className="text-sm text-primary">
                                                        Detail
                                                    </Link>
                                                    <Link href={route('dashboard.faq.edit', f.id)} className="text-sm text-primary">
                                                        Edit
                                                    </Link>
                                                    <button type="button" onClick={() => hapus(f.id)} className="text-sm text-destructive">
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
