import { useState } from 'react';

type FaqResult = {
    jawaban: string;
    sumber: number[];
};

function csrfToken(): string | null {
    const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

export function useFaqAsk() {
    const [pertanyaan, setPertanyaan] = useState('');
    const [hasil, setHasil] = useState<FaqResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const tanya = async (e?: React.FormEvent) => {
        e?.preventDefault();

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

            const data = (await response.json()) as FaqResult;
            setHasil(data);
        } catch {
            setError('Asisten FAQ tidak dapat dihubungi. Silakan tanya petugas.');
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setPertanyaan('');
        setHasil(null);
        setError(null);
    };

    return { pertanyaan, setPertanyaan, hasil, loading, error, tanya, reset };
}
