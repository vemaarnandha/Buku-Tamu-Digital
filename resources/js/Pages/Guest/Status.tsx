import { Head, Link, router } from '@inertiajs/react';
import { useFaqAsk } from '@/hooks/use-faq-ask';
import { usePolling } from '@/hooks/use-polling';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusAlert } from '@/components/ui/status-alert';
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
    const {
        pertanyaan: pertanyaanFaq,
        setPertanyaan: setPertanyaanFaq,
        hasil: hasilFaq,
        loading: faqLoading,
        error: faqError,
        tanya: tanyaFaq,
    } = useFaqAsk();

    usePolling(
        () => {
            router.reload({ only: ['kunjungan'] });
        },
        3000,
        kunjungan.klasifikasi_status === 'diproses',
    );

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
                            <StatusAlert variant="info">
                                Keperluan Anda sedang diproses...
                                <br />
                                Menunggu klasifikasi AI. Halaman ini diperbarui
                                otomatis.
                            </StatusAlert>
                        )}

                        {isPerluDitinjau && (
                            <StatusAlert variant="warning">
                                Petugas resepsionis akan mengarahkan Anda.
                            </StatusAlert>
                        )}

                        {isArahan && (
                            <StatusAlert variant="success">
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
                            </StatusAlert>
                        )}

                        {kunjungan.status === 'tidak_terlayani' && (
                            <StatusAlert variant="danger">
                                Kunjungan tidak dapat dilayani.
                                {kunjungan.alasan_tidak_terlayani && (
                                    <span> {kunjungan.alasan_tidak_terlayani}</span>
                                )}
                            </StatusAlert>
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

                            {hasilFaq && (
                                <div className="rounded-lg border border-white/10 bg-card/55 p-3 text-sm">
                                    <p className="whitespace-pre-wrap">{hasilFaq.jawaban}</p>
                                    {hasilFaq.sumber.length > 0 && (
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Sumber FAQ: {hasilFaq.sumber.join(', ')}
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