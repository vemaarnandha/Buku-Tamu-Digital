import type { Role } from '@/types/domain';

export type NavItem = {
    label: string;
    href: string;
    active: boolean;
    roles: Role[];
};

type NavDefinition = {
    label: string;
    routeName: string;
    activePattern: string;
    roles: Role[];
};

const NAV_DEFINITIONS: NavDefinition[] = [
    { label: 'Dashboard', routeName: 'dashboard', activePattern: 'dashboard', roles: ['admin', 'resepsionis', 'pegawai', 'pimpinan'] },
    { label: 'Antrean', routeName: 'dashboard.kunjungan.index', activePattern: 'dashboard.kunjungan.*', roles: ['admin', 'resepsionis'] },
    { label: 'Tugas Saya', routeName: 'dashboard.tugas.index', activePattern: 'dashboard.tugas.*', roles: ['pegawai'] },
    { label: 'Rekap', routeName: 'dashboard.rekap.index', activePattern: 'dashboard.rekap.*', roles: ['admin', 'resepsionis', 'pimpinan'] },
    { label: 'Ringkasan', routeName: 'dashboard.ringkasan.index', activePattern: 'dashboard.ringkasan.*', roles: ['admin', 'pimpinan'] },
    { label: 'Units', routeName: 'dashboard.units.index', activePattern: 'dashboard.units.*', roles: ['admin', 'resepsionis'] },
    { label: 'Pegawai', routeName: 'dashboard.pegawai.index', activePattern: 'dashboard.pegawai.*', roles: ['admin', 'resepsionis'] },
    { label: 'Jam Layanan', routeName: 'dashboard.jam-layanan.index', activePattern: 'dashboard.jam-layanan.*', roles: ['admin', 'resepsionis'] },
    { label: 'FAQ', routeName: 'dashboard.faq.index', activePattern: 'dashboard.faq.*', roles: ['admin', 'resepsionis'] },
    { label: 'Users', routeName: 'dashboard.users.index', activePattern: 'dashboard.users.*', roles: ['admin'] },
];

export function buildNavItems(role: Role | string): NavItem[] {
    return NAV_DEFINITIONS.filter((item) => item.roles.includes(role as Role)).map((item) => ({
        label: item.label,
        href: route(item.routeName),
        active: Boolean(route().current(item.activePattern)),
        roles: item.roles,
    }));
}
