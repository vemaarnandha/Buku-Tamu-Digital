import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, router } from '@inertiajs/react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useState } from 'react';

type PerUnit = { unit: string; total: number };
type Kategori = { kategori: string; total: number };

export default function RingkasanIndex(props: any) {
    const periode = props.periode ?? {};
    const stats = props.stats ?? {};
    const perUnit: PerUnit[] = props.per_unit ?? [];
    const kategoriTerbanyak: Kategori[] = props.kategori_terbanyak ?? [];
    const narasi = props.narasi ?? null;
    const cached = props.cached ?? false;

    const [refreshing, setRefreshing] = useState(false);

    const refresh = () => {
        setRefreshing(true);
        router.get(route('dashboard.ringkasan.index'), { refresh: 1 }, { preserveState: true });
    };

    const unitChartData = perUnit.map((row) => ({ name: row.unit, total: row.total }));
    const kategoriChartData = kategoriTerbanyak.map((row) => ({ name: row.kategori, total: row.total }));

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Ringkasan Mingguan</h2>}>
            <Head title="Ringkasan Mingguan" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>
                                Periode {periode.mulai} s/d {periode.selesai}
                            </CardTitle>
                            <Button type="button" variant="outline" onClick={refresh} disabled={refreshing}>
                                {refreshing ? 'Memuat...' : 'Coba Lagi'}
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                {cached ? 'Hasil di-cache ±1 jam.' : 'Hasil baru dihitung.'}
                            </p>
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

                    <Card>
                        <CardHeader><CardTitle>Ringkasan AI</CardTitle></CardHeader>
                        <CardContent>
                            {narasi ? (
                                <p className="text-sm leading-7">{narasi}</p>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Narasi AI tidak tersedia. Statistik tetap ditampilkan.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
