import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Head, Link, useForm } from '@inertiajs/react';

export default function PegawaiEdit({ pegawai, units, users }: any) {
    const form = useForm({
        user_id: pegawai?.user_id ? String(pegawai.user_id) : '',
        unit_id: pegawai?.unit_id ? String(pegawai.unit_id) : '',
        nama: pegawai?.nama ?? '',
        jabatan: pegawai?.jabatan ?? '',
        no_wa: pegawai?.no_wa ?? '',
        email: pegawai?.email ?? '',
        aktif: pegawai?.aktif ?? true,
        bisa_menerima_tamu: pegawai?.bisa_menerima_tamu ?? true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(route('dashboard.pegawai.update', pegawai.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Edit Pegawai</h2>}>
            <Head title="Edit Pegawai" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit Pegawai</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label>User</Label>
                                    <Select value={form.data.user_id || 'kosong'} onValueChange={(value) => form.setData('user_id', value === 'kosong' ? '' : (value ?? ''))}>
                                        <SelectTrigger><SelectValue placeholder="Pilih user (opsional)" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="kosong">Tanpa user</SelectItem>
                                            {(users ?? []).map((u: any) => (
                                                <SelectItem key={u.id} value={String(u.id)}>{u.name} ({u.email})</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Unit</Label>
                                    <Select value={form.data.unit_id} onValueChange={(value) => form.setData('unit_id', value ?? '')}>
                                        <SelectTrigger><SelectValue placeholder="Pilih unit" /></SelectTrigger>
                                        <SelectContent>
                                            {(units ?? []).map((u: any) => (
                                                <SelectItem key={u.id} value={String(u.id)}>{u.nama}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.unit_id && <p className="text-sm text-destructive">{form.errors.unit_id}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Nama</Label>
                                    <Input value={form.data.nama} onChange={(e) => form.setData('nama', e.target.value)} />
                                    {form.errors.nama && <p className="text-sm text-destructive">{form.errors.nama}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Jabatan</Label>
                                    <Input value={form.data.jabatan} onChange={(e) => form.setData('jabatan', e.target.value)} />
                                    {form.errors.jabatan && <p className="text-sm text-destructive">{form.errors.jabatan}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Nomor WhatsApp</Label>
                                    <Input value={form.data.no_wa} onChange={(e) => form.setData('no_wa', e.target.value)} />
                                    {form.errors.no_wa && <p className="text-sm text-destructive">{form.errors.no_wa}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
                                    {form.errors.email && <p className="text-sm text-destructive">{form.errors.email}</p>}
                                </div>
                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox checked={form.data.aktif} onCheckedChange={(checked) => form.setData('aktif', Boolean(checked))} />
                                    Aktif
                                </label>
                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox checked={form.data.bisa_menerima_tamu} onCheckedChange={(checked) => form.setData('bisa_menerima_tamu', Boolean(checked))} />
                                    Bisa menerima tamu
                                </label>
                                <div className="flex gap-2">
                                    <Button type="submit" disabled={form.processing}>Simpan</Button>
                                    <Button type="button" variant="secondary" render={<Link href={route('dashboard.pegawai.index')} />}>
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
