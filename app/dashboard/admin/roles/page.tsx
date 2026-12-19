import Link from 'next/link';
import {
  Shield, Check, X, Users, Lock, AlertCircle,
  CheckCircle2, ArrowRight, ShieldCheck, UserCheck
} from 'lucide-react';
import { ButtonLink, Card, PageHeader } from '@/components/ui';
import { requireProfile } from '@/lib/auth';

export const metadata = {
  title: 'Roles & Permissions (RBAC) · Admin',
  description: 'Role-based access control matrix, capability boundaries, and security enforcement.',
};

type PermissionRow = {
  capability: string;
  category: 'Students' | 'Employers' | 'Admins';
  student: boolean;
  employer: boolean;
  admin: boolean;
  note?: string;
};

const PERMISSIONS: PermissionRow[] = [
  { capability: 'Browse & search opportunities', category: 'Students', student: true, employer: true, admin: true },
  { capability: 'Apply, save & withdraw applications', category: 'Students', student: true, employer: false, admin: false, note: 'Student accounts only' },
  { capability: 'Register for live classes & book mentors', category: 'Students', student: true, employer: false, admin: false },
  { capability: 'Post, reply & like in the community', category: 'Students', student: true, employer: true, admin: true },
  { capability: 'Create & edit organisation profile', category: 'Employers', student: false, employer: true, admin: true },
  { capability: 'Post & edit listings', category: 'Employers', student: false, employer: true, admin: true, note: 'Published after admin review' },
  { capability: 'View applicants & update their status', category: 'Employers', student: false, employer: true, admin: true, note: 'Own organisation only' },
  { capability: 'Schedule interviews', category: 'Employers', student: false, employer: true, admin: false, note: 'Own applicants only' },
  { capability: 'Moderate listings', category: 'Admins', student: false, employer: false, admin: true },
  { capability: 'Verify organisations', category: 'Admins', student: false, employer: false, admin: true },
  { capability: 'Change user roles', category: 'Admins', student: false, employer: false, admin: true },
  { capability: 'Run live classes & mentor slots', category: 'Admins', student: false, employer: false, admin: true },
  { capability: 'Site settings & announcements', category: 'Admins', student: false, employer: false, admin: true },
];

export default async function AdminRolesPage() {
  const { profile } = await requireProfile(['admin']);

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span>Roles & access</span>
            <span className="pill-tag bg-blue-soft text-blue font-bold text-[13px] border border-blue/20">
              3 Standard Roles
            </span>
          </span>
        }
        subtitle="What each role can do. Enforced in server actions and by Postgres row-level security."
        action={
          <ButtonLink href="/dashboard/admin/users" variant="primary" size="sm">
            Manage User Roles Directory
          </ButtonLink>
        }
      />

      {/* RBAC Overview Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase">Student Role</span>
            <Users className="h-4 w-4 text-blue" />
          </div>
          <p className="mt-1 text-[17px] font-extrabold text-ink">Applicant &amp; Learner</p>
          <p className="text-[12px] text-muted mt-0.5">Applies to roles, solves coding challenges, builds resumes with Axel AI.</p>
        </div>

        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase">Employer Role</span>
            <ShieldCheck className="h-4 w-4 text-sun-dark" />
          </div>
          <p className="mt-1 text-[17px] font-extrabold text-ink">Recruiter &amp; Company</p>
          <p className="text-[12px] text-muted mt-0.5">Posts opportunities, reviews applicants, coordinates technical interviews.</p>
        </div>

        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase">Admin Role</span>
            <Lock className="h-4 w-4 text-mint-dark" />
          </div>
          <p className="mt-1 text-[17px] font-extrabold text-ink">Platform Administrator</p>
          <p className="text-[12px] text-muted mt-0.5">Moderates listings, verifies companies, audits compliance, manages roles.</p>
        </div>
      </div>

      {/* Capabilities Matrix Table */}
      <Card className="overflow-hidden bg-white shadow-sm border border-line shadow-soft">
        <div className="p-5 border-b border-ink/10">
          <h2 className="text-[18px] font-black text-ink">Access Control Matrix</h2>
          <p className="text-[12.5px] text-muted">Complete permission breakdown across all platform operations.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-[13.5px]">
            <thead className="border-b border-ink/10 bg-paper-50 text-[11px] font-bold uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-5 py-3.5">Platform Capability</th>
                <th scope="col" className="px-4 py-3.5 text-center">Student</th>
                <th scope="col" className="px-4 py-3.5 text-center">Employer</th>
                <th scope="col" className="px-4 py-3.5 text-center">Admin</th>
                <th scope="col" className="px-4 py-3.5">Security Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {PERMISSIONS.map((perm, idx) => (
                <tr key={perm.capability} className="hover:bg-paper-50 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-ink">
                    <span className="block text-[13px]">{perm.capability}</span>
                    <span className="text-[11px] text-muted font-normal">{perm.category}</span>
                  </td>

                  <td className="px-4 py-3.5 text-center">
                    {perm.student ? (
                      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-mint-soft text-mint-dark font-black text-[12px]">
                        ✓
                      </span>
                    ) : (
                      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-paper-2 text-ink/30 font-black text-[12px]">
                        —
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-center">
                    {perm.employer ? (
                      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-mint-soft text-mint-dark font-black text-[12px]">
                        ✓
                      </span>
                    ) : (
                      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-paper-2 text-ink/30 font-black text-[12px]">
                        —
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-center">
                    {perm.admin ? (
                      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-mint-soft text-mint-dark font-black text-[12px]">
                        ✓
                      </span>
                    ) : (
                      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-paper-2 text-ink/30 font-black text-[12px]">
                        —
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-[12px] text-muted">
                    {perm.note || 'Standard access policy'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
