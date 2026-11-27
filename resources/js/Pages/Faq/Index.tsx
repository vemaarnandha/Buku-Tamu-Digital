import { Head } from '@inertiajs/react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type HasilFaq = {
    jawaban: string;
    sumber: number[];
};

function csrfToken(): string | null {
    const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/);

    return match ? decodeURIComponent(match[1]) : null;
}

export default function FaqIndex() {
    const [pertanyaan, setPertanyaan] = useState('');
    const [hasil, setHasil] = useState<HasilFaq | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const tanya = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!pertanyaan.trim()) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch('/faq/tanya', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    ...(csrfToken() ? { 'X-XSRF-TOKEN': csrfToken()! } : {}),
                },
                body: JSON.stringify({ pertanyaan }),
            });

            if (!response.ok) {
                throw new Error('Permintaan gagal.');
            }

            const data = (await response.json()) as HasilFaq;
            setHasil(data);
        } catch {
            setError('Asisten FAQ tidak dapat dihubungi. Silakan tanya petugas.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head title="Asisten FAQ" />

            <main className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
                <Card className="w-full max-w-2xl">
                    <CardHeader>
                        <CardTitle>Asisten FAQ</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <form onSubmit={tanya} className="space-y-3">
                            <Textarea
                                value={pertanyaan}
                                onChange={(e) => setPertanyaan(e.target.value)}
                                placeholder="Tulis pertanyaan Anda..."
                                rows={4}
                            />
                            <div className="flex justify-end">
                                <Button type="submit" disabled={loading || !pertanyaan.trim()}>
                                    {loading ? 'Memproses...' : 'Tanya'}
                                </Button>
                            </div>
                        </form>

                        {error && (
                            <p className="text-sm text-destructive">{error}</p>
                        )}

                        {hasil && (
                            <div className="rounded-lg border border-white/10 bg-card/55 p-4 text-sm">
                                <p className="whitespace-pre-wrap">{hasil.jawaban}</p>
                                {hasil.sumber.length > 0 && (
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        Sumber FAQ: {hasil.sumber.join(', ')}
                                    </p>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </main>
        </>
    );
}
