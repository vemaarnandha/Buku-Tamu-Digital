import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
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
                                <FormField id="unit_id" label="Unit" error={form.errors.unit_id}>
                                    <Select id="unit_id" name="unit_id" value={form.data.unit_id || 'global'} onValueChange={(value) => form.setData('unit_id', value === 'global' ? '' : (value ?? ''))}>
                                        <SelectTrigger><SelectValue placeholder="Pilih unit (opsional)" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="global">Global</SelectItem>
                                            {(units ?? []).map((u: any) => (
                                                <SelectItem key={u.id} value={String(u.id)}>{u.nama}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </FormField>
                                <FormField id="pertanyaan" label="Pertanyaan" error={form.errors.pertanyaan}>
                                    <Input
                                        id="pertanyaan"
                                        name="pertanyaan"
                                        value={form.data.pertanyaan}
                                        onChange={(e) => form.setData('pertanyaan', e.target.value)}
                                    />
                                </FormField>
                                <FormField id="jawaban" label="Jawaban" error={form.errors.jawaban}>
                                    <Textarea
                                        id="jawaban"
                                        name="jawaban"
                                        value={form.data.jawaban}
                                        onChange={(e) => form.setData('jawaban', e.target.value)}
                                        rows={4}
                                    />
                                </FormField>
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