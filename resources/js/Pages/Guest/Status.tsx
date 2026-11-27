import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

type Kunjungan = {
    kode_publik: string;
    keperluan: string;
    kategori: string | null;
    ringkasan_ai: string | null;
    status: string;
    klasifikasi_status: string;
    unit: { nama: string; lokasi_ruang: string } | null;
    pegawai: { nama: string; jabatan: string } | null;
    waktu_datang: string | null;
    notifikasi_terkirim_pada: string | null;
    alasan_tidak_terlayani: string | null;
};

function csrfToken(): string | null {
    const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/);

    return match ? decodeURIComponent(match[1]) : null;
}

export default function Status({ kunjungan }: { kunjungan: Kunjungan }) {
    const [pertanyaanFaq, setPertanyaanFaq] = useState('');
    const [jawabanFaq, setJawabanFaq] = useState<string | null>(null);
    const [sumberFaq, setSumberFaq] = useState<number[]>([]);
    const [faqLoading, setFaqLoading] = useState(false);
    const [faqError, setFaqError] = useState<string | null>(null);

    const tanyaFaq = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!pertanyaanFaq.trim()) {
            return;
        }

        setFaqLoading(true);
        setFaqError(null);

        try {
            const response = await fetch('/faq/tanya', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    ...(csrfToken() ? { 'X-XSRF-TOKEN': csrfToken()! } : {}),
                },
                body: JSON.stringify({ pertanyaan: pertanyaanFaq }),
            });

            if (!response.ok) {
                throw new Error('Permintaan gagal.');
            }

            const data = (await response.json()) as { jawaban: string; sumber: number[] };
            setJawabanFaq(data.jawaban);
            setSumberFaq(data.sumber ?? []);
        } catch {
            setFaqError('Asisten FAQ tidak dapat dihubungi. Silakan tanya petugas.');
        } finally {
            setFaqLoading(false);
        }
    };

    useEffect(() => {
        if (kunjungan.klasifikasi_status !== 'diproses') {
            return;
        }

        const id = window.setInterval(() => {
            router.reload({ only: ['kunjungan'] });
        }, 3000);

        return () => window.clearInterval(id);
    }, [kunjungan.klasifikasi_status]);

    const isDiproses = kunjungan.klasifikasi_status === 'diproses';
    const isPerluDitinjau = kunjungan.klasifikasi_status === 'perlu_ditinjau';
    const isSelesai = kunjungan.status === 'selesai';
    const isTidakTerlayani = kunjungan.status === 'tidak_terlayani';
    const isArahan =
        !isDiproses &&
        !isPerluDitinjau &&
        !isSelesai &&
        !isTidakTerlayani &&
        kunjungan.unit !== null;

    return (
        <>
            <Head title="Status Kunjungan" />

            <main className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
                <Card className="w-full max-w-2xl">
                    <CardHeader>
                        <p className="text-sm font-medium text-muted-foreground">
                            Buku Tamu Digital
                        </p>
                        <CardTitle className="text-2xl">
                            Terima kasih!
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Kode kunjungan: {kunjungan.kode_publik}
                        </p>

                        {isDiproses && (
                            <div className="rounded-lg border border-sky-400/40 bg-sky-500/10 p-4 text-sm text-sky-200">
                                Keperluan Anda sedang diproses...
                                <br />
                                Menunggu klasifikasi AI. Halaman ini diperbarui
                                otomatis.
                            </div>
                        )}

                        {isPerluDitinjau && (
                            <div className="rounded-lg border border-amber-400/40 bg-amber-500/10 p-4 text-sm text-amber-200">
                                Petugas resepsionis akan mengarahkan Anda.
                            </div>
                        )}

                        {isArahan && (
                            <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                                <p className="text-lg font-semibold">
                                    Silakan ke {kunjungan.unit!.lokasi_ruang}
                                </p>
                                {kunjungan.pegawai && (
                                    <p className="mt-1">
                                        Petugas: {kunjungan.pegawai.nama} akan
                                        menemui Anda di ruang tamu.
                                    </p>
                                )}
                                <p className="mt-1">
                                    Keperluan: {kunjungan.keperluan}
                                </p>
                            </div>
                        )}

                        {kunjungan.status === 'tidak_terlayani' && (
                            <div className="rounded-lg border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200">
                                Kunjungan tidak dapat dilayani.
                                {kunjungan.alasan_tidak_terlayani && (
                                    <span> {kunjungan.alasan_tidak_terlayani}</span>
                                )}
                            </div>
                        )}

                        {isSelesai && (
                            <div className="space-y-2">
                                <p className="text-sm text-muted-foreground">
                                    Kunjungan selesai. Terima kasih atas kunjungan
                                    Anda.
                                </p>
                                <Button render={<Link href="/rating" />}>
                                    Beri Rating
                                </Button>
                            </div>
                        )}

                        <div className="space-y-2">
                            <p className="text-sm font-medium">Tanya asisten FAQ</p>
                            <form onSubmit={tanyaFaq} className="space-y-2">
                                <Textarea
                                    value={pertanyaanFaq}
                                    onChange={(e) => setPertanyaanFaq(e.target.value)}
                                    placeholder="Tulis pertanyaan Anda..."
                                    rows={3}
                                />
                                <div className="flex justify-end">
                                    <Button type="submit" disabled={faqLoading || !pertanyaanFaq.trim()}>
                                        {faqLoading ? 'Memproses...' : 'Tanya'}
                                    </Button>
                                </div>
                            </form>

                            {faqError && <p className="text-sm text-destructive">{faqError}</p>}

                            {jawabanFaq && (
                                <div className="rounded-lg border border-white/10 bg-card/55 p-3 text-sm">
                                    <p className="whitespace-pre-wrap">{jawabanFaq}</p>
                                    {sumberFaq.length > 0 && (
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Sumber FAQ: {sumberFaq.join(', ')}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </main>
        </>
    );
}