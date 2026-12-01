import * as React from 'react';

import { cn } from 'cn';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type FormFieldProps = {
    id: string;
    label: string;
    error?: string | null;
    className?: string;
    children?: React.ReactNode;
};

export function FormField({ id, label, error, className, children }: FormFieldProps) {
    return (
        <div className={cn('space-y-2', className)}>
            <Label htmlFor={id}>{label}</Label>
            {children}
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
    );
}

export { Input, Textarea };
