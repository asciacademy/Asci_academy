import { SubmitButton } from '@/components/forms';
import { Card, Chip, PageHeader, formatDate } from '@/components/ui';
import { setUserRole } from '../../actions';
import { requireProfile } from '@/lib/auth';
import type { Profile } from '@/lib/types';
import { Users, Search, ShieldAlert, CheckCircle2, UserCheck } from 'lucide-react';

export const metadata = { title: 'Manage Users & Roles' };

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { supabase, profile: me } = await requireProfile(['admin']);
  const q = ((await searchParams).q ?? '').replace(/[%,()]/g, ' ').trim().slice(0, 80);

  let query = supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(100);
  if (q) query = query.or(`full_name.ilike.%${q}%,email.ilike.%${q}%`);
  const { data } = await query;
  const users = (data ?? []) as Profile[];

  return (
    <>
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span>Users &amp; Roles Management</span>
            <span className="pill-tag bg-blue-soft text-blue font-bold text-[13px] border border-blue/20">
              {users.length} Users
            </span>
          </span>
        }
        subtitle="Inspect platform accounts, assign administrative privileges, or switch accounts between Student and Employer roles."
      />

      {/* Search Input */}
      <form method="get" role="search" className="mb-6 flex gap-3 max-w-[480px]">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
          <input
            id="q"
            name="q"
            defaultValue={q}
            placeholder="Search users by name or email address..."
            className="doodle-input pl-9"
          />
        </div>
        <button type="submit" className="doodle-btn doodle-btn-primary shadow-sm">
          Search
        </button>
      </form>

      {/* User Table */}
      <Card className="overflow-hidden bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-[14px]">
            <thead className="border-b border-ink/10 bg-paper-50 text-[12px] font-bold uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-5 py-3.5">User Details</th>
                <th scope="col" className="px-4 py-3.5">Status</th>
                <th scope="col" className="px-4 py-3.5">Joined Date</th>
                <th scope="col" className="px-5 py-3.5">Assigned Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-paper-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-bold text-[15px] text-ink">{u.full_name || 'Unnamed Account'}</div>
                    <div className="text-[12.5px] text-muted">{u.email}</div>
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap">
                    {u.onboarded ? (
                      <span className="pill-tag bg-mint-soft text-mint-dark font-bold text-[11px]">
                        Onboarded
                      </span>
                    ) : (
                      <span className="pill-tag bg-paper-2 text-muted font-bold text-[11px]">
                        Pending Setup
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-4 whitespace-nowrap text-[13px] text-muted">
                    {formatDate(u.created_at)}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    {u.id === me.id ? (
                      <span className="pill-tag bg-blue-soft text-blue font-bold text-[12px] border border-blue/20">
                        Admin (Your Account)
                      </span>
                    ) : (
                      <form action={setUserRole} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={u.id} />
                        <label htmlFor={`role-${u.id}`} className="sr-only">Role for {u.email}</label>
                        <select
                          id={`role-${u.id}`}
                          name="role"
                          defaultValue={u.role}
                          className="doodle-input text-[13px] py-1 px-2.5 w-auto font-bold cursor-pointer"
                        >
                          <option value="student">Student</option>
                          <option value="employer">Employer</option>
                          <option value="admin">Admin</option>
                        </select>
                        <SubmitButton size="sm" variant="default" className="bg-white hover:bg-paper-2">
                          Save Role
                        </SubmitButton>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
