import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Head, router } from '@inertiajs/react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useState } from 'react';

type Unit = { id: number; nama: string };
type PerUnit = { unit_id: number | null; unit: string; total: number };
type Kategori = { kategori: string; total: number };

export default function RekapIndex(props: any) {
    const filters = props.filters ?? {};
    const stats = props.stats ?? {};
    const perUnit: PerUnit[] = props.per_unit ?? [];
    const kategoriTerbanyak: Kategori[] = props.kategori_terbanyak ?? [];
    const units: Unit[] = props.units ?? [];

    const [form, setForm] = useState({
        dari: filters.dari ?? '',
        sampai: filters.sampai ?? '',
        unit_id: filters.unit_id ? String(filters.unit_id) : '',
        status: filters.status ?? '',
        kategori: filters.kategori ?? '',
    });

    const apply = () => {
        router.get(route('dashboard.rekap.index'), form, { preserveState: true, preserveScroll: true });
    };

    const reset = () => {
        const empty = { dari: '', sampai: '', unit_id: '', status: '', kategori: '' };
        setForm(empty);
        router.get(route('dashboard.rekap.index'), empty, { preserveState: true, preserveScroll: true });
    };

    const exportCsv = () => {
        router.get(route('dashboard.rekap.index'), { ...form, export: 'csv' }, { preserveState: true });
    };

    const unitChartData = perUnit.map((row) => ({ name: row.unit, total: row.total }));
    const kategoriChartData = kategoriTerbanyak.map((row) => ({ name: row.kategori, total: row.total }));

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Rekap</h2>}>
            <Head title="Rekap" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Filter Rekap</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                    <Label>Dari</Label>
                                    <Input type="date" value={form.dari} onChange={(e) => setForm((current) => ({ ...current, dari: e.target.value }))} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Sampai</Label>
                                    <Input type="date" value={form.sampai} onChange={(e) => setForm((current) => ({ ...current, sampai: e.target.value }))} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Unit</Label>
                                    <Select
                                        value={form.unit_id || 'semua'}
                                        onValueChange={(value) => setForm((current) => ({ ...current, unit_id: value === 'semua' ? '' : (value ?? '') }))}
                                    >
                                        <SelectTrigger><SelectValue placeholder="Semua unit" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="semua">Semua</SelectItem>
                                            {units.map((unit) => (
                                                <SelectItem key={unit.id} value={String(unit.id)}>{unit.nama}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Status</Label>
                                    <Input value={form.status} onChange={(e) => setForm((current) => ({ ...current, status: e.target.value }))} placeholder="menunggu, selesai, ..." />
                                </div>
                                <div className="space-y-2">
                                    <Label>Kategori</Label>
                                    <Input value={form.kategori} onChange={(e) => setForm((current) => ({ ...current, kategori: e.target.value }))} />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <Button type="button" onClick={apply}>Terapkan</Button>
                                <Button type="button" variant="secondary" onClick={reset}>Reset</Button>
                                <Button type="button" variant="outline" onClick={exportCsv}>Ekspor CSV</Button>
                                <Button type="button" variant="outline" onClick={() => window.print()}>Cetak</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader><CardTitle>Total Kunjungan</CardTitle></CardHeader>
                            <CardContent><p className="text-2xl font-bold">{stats.total ?? 0}</p></CardContent>
                        </Card>
                        <Card>
                            <CardHeader><CardTitle>Tidak Terlayani</CardTitle></CardHeader>
                            <CardContent><p className="text-2xl font-bold">{stats.tidak_terlayani ?? 0}</p></CardContent>
                        </Card>
                        <Card>
                            <CardHeader><CardTitle>Rata-rata Rating</CardTitle></CardHeader>
                            <CardContent><p className="text-2xl font-bold">{stats.rata_rata_rating ?? '-'}</p></CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader><CardTitle>Kunjungan per Unit</CardTitle></CardHeader>
                        <CardContent className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={unitChartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Bar dataKey="total" fill="var(--color-primary)" />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Kategori Terbanyak</CardTitle></CardHeader>
                        <CardContent className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={kategoriChartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Bar dataKey="total" fill="var(--color-primary)" />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
