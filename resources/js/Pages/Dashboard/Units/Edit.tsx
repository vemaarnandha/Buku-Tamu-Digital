import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Head, Link, useForm } from '@inertiajs/react';

export default function UnitsEdit({ unit }: any) {
    const form = useForm({
        kode: unit?.kode ?? '',
        nama: unit?.nama ?? '',
        lokasi_ruang: unit?.lokasi_ruang ?? '',
        deskripsi: unit?.deskripsi ?? '',
        aktif: unit?.aktif ?? true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(route('dashboard.units.update', unit.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Edit Unit</h2>}>
            <Head title="Edit Unit" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit Unit</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Kode</Label>
                                    <Input value={form.data.kode} onChange={(e) => form.setData('kode', e.target.value)} />
                                    {form.errors.kode && <p className="text-sm text-destructive">{form.errors.kode}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Nama</Label>
                                    <Input value={form.data.nama} onChange={(e) => form.setData('nama', e.target.value)} />
                                    {form.errors.nama && <p className="text-sm text-destructive">{form.errors.nama}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Lokasi Ruang</Label>
                                    <Input value={form.data.lokasi_ruang} onChange={(e) => form.setData('lokasi_ruang', e.target.value)} />
                                    {form.errors.lokasi_ruang && <p className="text-sm text-destructive">{form.errors.lokasi_ruang}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Deskripsi</Label>
                                    <Textarea value={form.data.deskripsi} onChange={(e) => form.setData('deskripsi', e.target.value)} />
                                </div>
                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox checked={form.data.aktif} onCheckedChange={(checked) => form.setData('aktif', Boolean(checked))} />
                                    Aktif
                                </label>
                                <div className="flex gap-2">
                                    <Button type="submit" disabled={form.processing}>Simpan</Button>
                                    <Button type="button" variant="secondary" render={<Link href={route('dashboard.units.index')} />}>
                                        Batal
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
