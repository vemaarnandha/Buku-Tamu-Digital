export type Role = 'admin' | 'resepsionis' | 'pegawai' | 'pimpinan';

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string | null;
    role: Role;
    aktif: boolean;
}

export interface Unit {
    id: number;
    kode: string;
    nama: string;
    lokasi_ruang: string;
    deskripsi?: string | null;
    aktif: boolean;
}

export interface Pegawai {
    id: number;
    user_id: number | null;
    unit_id: number;
    nama: string;
    jabatan: string;
    no_wa: string;
    email?: string | null;
    aktif: boolean;
    bisa_menerima_tamu: boolean;
    terakhir_ditugaskan_pada?: string | null;
}

export interface Tamu {
    id: number;
    nama: string;
    kategori: 'perorangan' | 'instansi';
    instansi?: string | null;
    alamat?: string | null;
    no_hp: string;
}

export type StatusKunjungan = 'menunggu' | 'dilayani' | 'selesai' | 'tidak_terlayani';
export type KlasifikasiStatus = 'diproses' | 'otomatis' | 'manual' | 'perlu_ditinjau';

export interface Kunjungan {
    id: number;
    kode_publik: string;
    tamu_id: number;
    unit_id: number | null;
    pegawai_id: number | null;
    keperluan: string;
    kategori?: string | null;
    ringkasan_ai?: string | null;
    status: StatusKunjungan;
    klasifikasi_status: KlasifikasiStatus;
    diubah_oleh?: number | null;
    alasan_tidak_terlayani?: string | null;
    catatan?: string | null;
    waktu_datang: string;
    waktu_dilayani?: string | null;
    waktu_selesai?: string | null;
    notifikasi_terkirim_pada?: string | null;
    tamu?: Tamu;
    unit?: Unit | null;
    pegawai?: Pegawai | null;
}

export interface Faq {
    id: number;
    unit_id?: number | null;
    pertanyaan: string;
    jawaban: string;
    aktif: boolean;
}

export interface JamLayanan {
    id: number;
    unit_id: number;
    hari: string;
    jam_mulai: string;
    jam_selesai: string;
    aktif: boolean;
}

export interface Rating {
    id: number;
    kunjungan_id: number;
    nilai: number;
    komentar?: string | null;
    created_at: string;
}
