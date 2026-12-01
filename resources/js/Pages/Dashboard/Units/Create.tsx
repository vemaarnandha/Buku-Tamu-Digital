import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Head, Link, useForm } from '@inertiajs/react';

export default function UnitsCreate() {
    const form = useForm({
        kode: '',
        nama: '',
        lokasi_ruang: '',
        deskripsi: '',
        aktif: true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(route('dashboard.units.store'));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Tambah Unit</h2>}>
            <Head title="Tambah Unit" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Tambah Unit</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <FormField id="kode" label="Kode" error={form.errors.kode}>
                                    <Input
                                        id="kode"
                                        name="kode"
                                        value={form.data.kode}
                                        onChange={(e) => form.setData('kode', e.target.value)}
                                    />
                                </FormField>
                                <FormField id="nama" label="Nama" error={form.errors.nama}>
                                    <Input
                                        id="nama"
                                        name="nama"
                                        value={form.data.nama}
                                        onChange={(e) => form.setData('nama', e.target.value)}
                                    />
                                </FormField>
                                <FormField id="lokasi_ruang" label="Lokasi Ruang" error={form.errors.lokasi_ruang}>
                                    <Input
                                        id="lokasi_ruang"
                                        name="lokasi_ruang"
                                        value={form.data.lokasi_ruang}
                                        onChange={(e) => form.setData('lokasi_ruang', e.target.value)}
                                    />
                                </FormField>
                                <FormField id="deskripsi" label="Deskripsi">
                                    <Textarea
                                        id="deskripsi"
                                        name="deskripsi"
                                        value={form.data.deskripsi}
                                        onChange={(e) => form.setData('deskripsi', e.target.value)}
                                    />
                                </FormField>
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
