import { Head } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

import { useFaqAsk } from '@/hooks/use-faq-ask';

export default function FaqIndex() {
    const { pertanyaan, setPertanyaan, hasil, loading, error, tanya } =
        useFaqAsk();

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
