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

export default function JamLayananEdit({ jamLayanan, units, hariOptions }: any) {
    const form = useForm({
        unit_id: jamLayanan?.unit_id ? String(jamLayanan.unit_id) : '',
        hari: jamLayanan?.hari ?? '',
        jam_mulai: String(jamLayanan?.jam_mulai ?? '').slice(0, 5),
        jam_selesai: String(jamLayanan?.jam_selesai ?? '').slice(0, 5),
        aktif: jamLayanan?.aktif ?? true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(route('dashboard.jam-layanan.update', jamLayanan.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Edit Jam Layanan</h2>}>
            <Head title="Edit Jam Layanan" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit Jam Layanan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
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
                                    <Label>Hari</Label>
                                    <Select value={form.data.hari} onValueChange={(value) => form.setData('hari', value ?? '')}>
                                        <SelectTrigger><SelectValue placeholder="Pilih hari" /></SelectTrigger>
                                        <SelectContent>
                                            {(hariOptions ?? []).map((h: string) => (
                                                <SelectItem key={h} value={h}>{h}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.hari && <p className="text-sm text-destructive">{form.errors.hari}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Jam Mulai</Label>
                                    <Input type="time" value={form.data.jam_mulai} onChange={(e) => form.setData('jam_mulai', e.target.value)} />
                                    {form.errors.jam_mulai && <p className="text-sm text-destructive">{form.errors.jam_mulai}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Jam Selesai</Label>
                                    <Input type="time" value={form.data.jam_selesai} onChange={(e) => form.setData('jam_selesai', e.target.value)} />
                                    {form.errors.jam_selesai && <p className="text-sm text-destructive">{form.errors.jam_selesai}</p>}
                                </div>
                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox checked={form.data.aktif} onCheckedChange={(checked) => form.setData('aktif', Boolean(checked))} />
                                    Aktif
                                </label>
                                <div className="flex gap-2">
                                    <Button type="submit" disabled={form.processing}>Simpan</Button>
                                    <Button type="button" variant="secondary" render={<Link href={route('dashboard.jam-layanan.index')} />}>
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
