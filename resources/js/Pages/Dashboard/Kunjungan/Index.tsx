import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Badge } from '@/components/ui/badge';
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
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

type Kunjungan = {
    id: number;
    kode_publik: string;
    keperluan: string;
    kategori: string | null;
    status: string;
    klasifikasi_status: string;
    waktu_datang: string | null;
    tamu: { nama: string; no_hp: string } | null;
    unit: { nama: string } | null;
    pegawai: { nama: string } | null;
};

type Unit = {
    id: number;
    kode: string;
    nama: string;
};

type Filters = {
    status?: string;
    klasifikasi_status?: string;
    perlu_ditinjau?: boolean;
    tanpa_pegawai?: boolean;
    menunggu_lama?: boolean;
    unit_id?: string;
};

export default function KunjunganIndex(props: any) {
    const kunjungans: Kunjungan[] = props.kunjungans ?? props.kunjungan ?? props.items ?? [];
    const stats = props.stats ?? props.statistik ?? {};
    const units: Unit[] = props.units ?? [];
    const initialFilters: Filters = props.filters ?? {};

    const [filters, setFilters] = useState<Filters>({
        status: initialFilters.status ?? '',
        klasifikasi_status: initialFilters.klasifikasi_status ?? '',
        perlu_ditinjau: Boolean(initialFilters.perlu_ditinjau),
        tanpa_pegawai: Boolean(initialFilters.tanpa_pegawai),
        menunggu_lama: Boolean(initialFilters.menunggu_lama),
        unit_id: initialFilters.unit_id ? String(initialFilters.unit_id) : '',
    });

    const applyFilters = () => {
        router.get(route('dashboard.kunjungan.index'), filters, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const resetFilters = () => {
        const empty: Filters = {};
        setFilters(empty);
        router.get(route('dashboard.kunjungan.index'), empty, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Antrean Kunjungan</h2>}>
            <Head title="Antrean Kunjungan" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {Object.entries(stats).map(([key, value]) => (
                            <Card key={key}>
                                <CardHeader>
                                    <CardTitle className="text-sm capitalize">{key.replace(/_/g, ' ')}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-2xl font-bold">{String(value)}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Filter</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                    <Label>Status</Label>
                                    <Select
                                        value={filters.status || 'semua'}
                                        onValueChange={(value) =>
                                            setFilters((current) => ({
                                                ...current,
                                                status: value === 'semua' ? '' : (value ?? ''),
                                            }))
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Semua status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="semua">Semua</SelectItem>
                                            <SelectItem value="menunggu">menunggu</SelectItem>
                                            <SelectItem value="dilayani">dilayani</SelectItem>
                                            <SelectItem value="selesai">selesai</SelectItem>
                                            <SelectItem value="tidak_terlayani">tidak_terlayani</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Klasifikasi</Label>
                                    <Select
                                        value={filters.klasifikasi_status || 'semua'}
                                        onValueChange={(value) =>
                                            setFilters((current) => ({
                                                ...current,
                                                klasifikasi_status: value === 'semua' ? '' : (value ?? ''),
                                            }))
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Semua klasifikasi" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="semua">Semua</SelectItem>
                                            <SelectItem value="diproses">diproses</SelectItem>
                                            <SelectItem value="otomatis">otomatis</SelectItem>
                                            <SelectItem value="manual">manual</SelectItem>
                                            <SelectItem value="perlu_ditinjau">perlu_ditinjau</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Unit</Label>
                                    <Select
                                        value={filters.unit_id || 'semua'}
                                        onValueChange={(value) =>
                                            setFilters((current) => ({
                                                ...current,
                                                unit_id: value === 'semua' ? '' : (value ?? ''),
                                            }))
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Semua unit" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="semua">Semua</SelectItem>
                                            {units.map((unit) => (
                                                <SelectItem key={unit.id} value={String(unit.id)}>
                                                    {unit.nama}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox
                                        checked={filters.perlu_ditinjau ?? false}
                                        onCheckedChange={(checked) =>
                                            setFilters((current) => ({
                                                ...current,
                                                perlu_ditinjau: Boolean(checked),
                                            }))
                                        }
                                    />
                                    Perlu ditinjau
                                </label>

                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox
                                        checked={filters.tanpa_pegawai ?? false}
                                        onCheckedChange={(checked) =>
                                            setFilters((current) => ({
                                                ...current,
                                                tanpa_pegawai: Boolean(checked),
                                            }))
                                        }
                                    />
                                    Tanpa pegawai
                                </label>

                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox
                                        checked={filters.menunggu_lama ?? false}
                                        onCheckedChange={(checked) =>
                                            setFilters((current) => ({
                                                ...current,
                                                menunggu_lama: Boolean(checked),
                                            }))
                                        }
                                    />
                                    Menunggu &gt; 15 menit
                                </label>
                            </div>

                            <div className="flex gap-2">
                                <Button type="button" onClick={applyFilters}>
                                    Terapkan
                                </Button>
                                <Button type="button" variant="secondary" onClick={resetFilters}>
                                    Reset
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Daftar Kunjungan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {kunjungans.length === 0 ? (
                                <p className="text-sm text-muted-foreground">Tidak ada kunjungan.</p>
                            ) : (
                                <div className="space-y-2">
                                    {kunjungans.map((kunjungan) => (
                                        <div
                                            key={kunjungan.id}
                                            className="rounded-lg border border-white/10 p-3"
                                        >
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="font-medium">
                                                        {kunjungan.tamu?.nama ?? 'Tamu'}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {kunjungan.kode_publik} · {kunjungan.status} ·{' '}
                                                        {kunjungan.klasifikasi_status}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {kunjungan.unit?.nama ?? 'Tanpa unit'} ·{' '}
                                                        {kunjungan.pegawai?.nama ?? 'Belum ditugaskan'}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline">{kunjungan.status}</Badge>
                                                    <Link
                                                        href={route('dashboard.kunjungan.show', kunjungan.id)}
                                                        className="text-sm text-primary"
                                                    >
                                                        Detail
                                                    </Link>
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
