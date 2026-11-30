import * as React from 'react';

import { cn } from 'cn';

type StatusAlertVariant = 'info' | 'warning' | 'success' | 'danger';

const variants: Record<StatusAlertVariant, string> = {
    info: 'border-sky-400/40 bg-sky-500/10 text-sky-200',
    warning: 'border-amber-400/40 bg-amber-500/10 text-amber-200',
    success: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200',
    danger: 'border-red-400/40 bg-red-500/10 text-red-200',
};

type StatusAlertProps = {
    variant?: StatusAlertVariant;
    className?: string;
    children: React.ReactNode;
};

export function StatusAlert({ variant = 'info', className, children }: StatusAlertProps) {
    return (
        <div
            className={cn(
                'rounded-lg border p-4 text-sm',
                variants[variant],
                className,
            )}
        >
            {children}
        </div>
    );
}
