import { Head, router, useForm } from '@inertiajs/react';
import { Star } from 'lucide-react';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type Kunjungan = {
    id: number;
    kode_publik: string;
    unit: string | null;
    waktu_datang: string | null;
    waktu_selesai: string | null;
};

type RatingIndexProps = {
    no_hp?: string | null;
    kunjungan?: Kunjungan | null;
    message?: string | null;
};

export default function RatingIndex({ no_hp, kunjungan, message }: RatingIndexProps) {
    const form = useForm({
        no_hp: no_hp ?? '',
        kunjungan_id: kunjungan?.id ?? '',
        nilai: 5,
        komentar: '',
    });

    useEffect(() => {
        form.setData('kunjungan_id', kunjungan?.id ?? '');
    }, [kunjungan?.id]);

    const cek = () => {
        if (!form.data.no_hp.trim()) return;

        router.get(
            route('rating.index'),
            { no_hp: form.data.no_hp },
            { preserveState: true, preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Beri Rating" />

            <main className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
                <Card className="w-full max-w-xl">
                    <CardHeader>
                        <CardTitle>Beri Rating</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="no_hp">Nomor HP</Label>
                            <div className="flex gap-2">
                                <Input
                                    id="no_hp"
                                    value={form.data.no_hp}
                                    onChange={(e) => form.setData('no_hp', e.target.value)}
                                />
                                <Button type="button" variant="secondary" onClick={cek}>
                                    Cek
                                </Button>
                            </div>
                            {form.errors.no_hp && (
                                <p className="text-sm text-destructive">{form.errors.no_hp}</p>
                            )}
                        </div>

                        {message && <p className="text-sm text-muted-foreground">{message}</p>}

                        {kunjungan && (
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    form.post(route('rating.store'));
                                }}
                                className="space-y-4"
                            >
                                <div className="rounded-lg border border-white/10 bg-card/55 p-3 text-sm">
                                    <p className="font-medium">{kunjungan.kode_publik}</p>
                                    <p className="text-muted-foreground">
                                        {kunjungan.unit ?? 'Unit'} · {kunjungan.waktu_datang ?? '-'}
                                        {kunjungan.waktu_selesai ? `–${kunjungan.waktu_selesai}` : ''}
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <Label>Seberapa puas Anda?</Label>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((value) => (
                                            <button
                                                key={value}
                                                type="button"
                                                onClick={() => form.setData('nilai', value)}
                                                className="rounded p-1 text-amber-400 transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                                aria-label={`Beri ${value} bintang`}
                                            >
                                                <Star
                                                    className="size-8"
                                                    fill={value <= form.data.nilai ? 'currentColor' : 'none'}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                    {form.errors.nilai && (
                                        <p className="text-sm text-destructive">{form.errors.nilai}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label>Komentar (opsional)</Label>
                                    <Textarea
                                        value={form.data.komentar}
                                        onChange={(e) => form.setData('komentar', e.target.value)}
                                    />
                                    {form.errors.komentar && (
                                        <p className="text-sm text-destructive">{form.errors.komentar}</p>
                                    )}
                                </div>

                                <Button type="submit" disabled={form.processing}>
                                    Kirim Rating
                                </Button>
                            </form>
                        )}
                    </CardContent>
                </Card>
            </main>
        </>
    );
}
