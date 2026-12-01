import { useEffect, useRef } from 'react';

/**
 * Run a callback on an interval while `enabled` is true.
 * Pauses automatically when the document is hidden to save resources.
 */
export function usePolling(
    callback: () => void,
    delay: number | null,
    enabled = true,
): void {
    const savedCallback = useRef(callback);

    useEffect(() => {
        savedCallback.current = callback;
    }, [callback]);

    useEffect(() => {
        if (!enabled || delay === null) {
            return;
        }

        let intervalId: number | null = null;

        const tick = () => {
            if (!document.hidden) {
                savedCallback.current();
            }
        };

        const start = () => {
            intervalId = window.setInterval(tick, delay);
        };

        const handleVisibility = () => {
            if (!document.hidden) {
                savedCallback.current();
            }
        };

        start();
        document.addEventListener('visibilitychange', handleVisibility);

        return () => {
            if (intervalId !== null) {
                window.clearInterval(intervalId);
            }
            document.removeEventListener('visibilitychange', handleVisibility);
        };
    }, [delay, enabled]);
}
