import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Head, Link, useForm } from '@inertiajs/react';

export default function UsersEdit({ user, roles }: any) {
    const form = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        password: '',
        role: user?.role ?? '',
        aktif: user?.aktif ?? true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(route('dashboard.users.update', user.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Edit User</h2>}>
            <Head title="Edit User" />
            <div className="py-8">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit User</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Nama</Label>
                                    <Input value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
                                    {form.errors.name && <p className="text-sm text-destructive">{form.errors.name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
                                    {form.errors.email && <p className="text-sm text-destructive">{form.errors.email}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Password baru (opsional)</Label>
                                    <Input type="password" value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} />
                                    {form.errors.password && <p className="text-sm text-destructive">{form.errors.password}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Role</Label>
                                    <Select value={form.data.role} onValueChange={(value) => form.setData('role', value ?? '')}>
                                        <SelectTrigger><SelectValue placeholder="Pilih role" /></SelectTrigger>
                                        <SelectContent>
                                            {(roles ?? []).map((r: string) => (
                                                <SelectItem key={r} value={r}>{r}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.role && <p className="text-sm text-destructive">{form.errors.role}</p>}
                                </div>
                                <label className="flex items-center gap-2 text-sm">
                                    <Checkbox checked={form.data.aktif} onCheckedChange={(checked) => form.setData('aktif', Boolean(checked))} />
                                    Aktif
                                </label>
                                <div className="flex gap-2">
                                    <Button type="submit" disabled={form.processing}>Simpan</Button>
                                    <Button type="button" variant="secondary" render={<Link href={route('dashboard.users.index')} />}>
                                        Batal
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
