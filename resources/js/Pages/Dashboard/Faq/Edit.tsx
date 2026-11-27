import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Head, Link, useForm } from '@inertiajs/react';

export default function FaqEdit({ faq, units }: any) {
    const form = useForm({
        unit_id: faq?.unit_id ? String(faq.unit_id) : '',
        pertanyaan: faq?.pertanyaan ?? '',
        jawaban: faq?.jawaban ?? '',
        aktif: faq?.aktif ?? true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(route('dashboard.faq.update', faq.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Edit FAQ</h2>}>
            <Head title="Edit FAQ" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit FAQ</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Unit</Label>
                                    <Select value={form.data.unit_id || 'global'} onValueChange={(value) => form.setData('unit_id', value === 'global' ? '' : (value ?? ''))}>
                                        <SelectTrigger><SelectValue placeholder="Pilih unit (opsional)" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="global">Global</SelectItem>
                                            {(units ?? []).map((u: any) => (
                                                <SelectItem key={u.id} value={String(u.id)}>{u.nama}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Pertanyaan</Label>
                                    <Input value={form.data.pertanyaan} onChange={(e) => form.setData('pertanyaan', e.target.value)} />
                                    {form.errors.pertanyaan && <p className="text-sm text-destructive">{form.errors.pertanyaan}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Jawaban</Label>
                                    <Textarea value={form.data.jawaban} onChange={(e) => form.setData('jawaban', e.target.value)} rows={4} />
                                    {form.errors.jawaban && <p className="text-sm text-destructive">{form.errors.jawaban}</p>}
                                </div>
                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox checked={form.data.aktif} onCheckedChange={(checked) => form.setData('aktif', Boolean(checked))} />
                                    Aktif
                                </label>
                                <div className="flex gap-2">
                                    <Button type="submit" disabled={form.processing}>Simpan</Button>
                                    <Button type="button" variant="secondary" render={<Link href={route('dashboard.faq.index')} />}>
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
