import type { Role } from './domain';

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string | null;
    role: Role;
    aktif: boolean;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};
