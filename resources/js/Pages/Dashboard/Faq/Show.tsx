import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link, router } from '@inertiajs/react';

export default function FaqShow({ faq }: any) {
    const hapus = () => {
        if (!confirm('Hapus FAQ ini?')) return;
        router.delete(route('dashboard.faq.destroy', faq.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Detail FAQ</h2>}>
            <Head title="Detail FAQ" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{faq?.pertanyaan}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p>Unit: {faq?.unit?.nama ?? 'Global'}</p>
                            <p>Pertanyaan: {faq?.pertanyaan}</p>
                            <p>Jawaban: {faq?.jawaban}</p>
                            <p>Status: {faq?.aktif ? 'aktif' : 'nonaktif'}</p>
                        </CardContent>
                    </Card>
                    <div className="flex gap-2">
                        <Button render={<Link href={route('dashboard.faq.edit', faq.id)} />}>Edit</Button>
                        <Button variant="destructive" onClick={hapus}>Hapus</Button>
                        <Link href={route('dashboard.faq.index')} className="text-sm text-primary">
                            Kembali
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
