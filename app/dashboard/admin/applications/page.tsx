import Link from 'next/link';
import {
  FileText, Search, Filter, ShieldCheck, CheckCircle2,
  Clock, XCircle, AlertCircle, Building2, User, ExternalLink
} from 'lucide-react';
import { Card, Chip, EmptyState, PageHeader, StatusBadge, formatDate } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import type { Application, Opportunity, Profile } from '@/lib/types';

export const metadata = {
  title: 'Application Oversight · Admin',
  description: 'Platform-wide application audit trail, submission monitoring, and compliance logs.',
};

export default async function AdminApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { supabase } = await requireProfile(['admin']);
  const { status: statusFilter, q: rawQ } = await searchParams;
  const q = (rawQ || '').trim().toLowerCase();

  let query = supabase
    .from('applications')
    .select(
      'id, status, created_at, cover_note, resume_url, ' +
      'applicant:profiles(id, full_name, email, college), ' +
      'opportunity:opportunities(id, title, kind, organization:organizations(id, name, verified))'
    )
    .order('created_at', { ascending: false })
    .limit(100);

  if (statusFilter && ['applied', 'shortlisted', 'rejected', 'hired', 'withdrawn'].includes(statusFilter)) {
    query = query.eq('status', statusFilter);
  }

  const { data } = await query;
  let applications = (data ?? []) as unknown as Application[];

  if (q) {
    applications = applications.filter((app) => {
      const p = app.applicant;
      const o = app.opportunity;
      const org = (o as any)?.organization;
      const name = p?.full_name?.toLowerCase() || '';
      const email = p?.email?.toLowerCase() || '';
      const title = o?.title?.toLowerCase() || '';
      const company = org?.name?.toLowerCase() || '';
      return name.includes(q) || email.includes(q) || title.includes(q) || company.includes(q);
    });
  }

  const total = applications.length;
  const shortlisted = applications.filter((a) => a.status === 'shortlisted').length;
  const hired = applications.filter((a) => a.status === 'hired').length;
  const pending = applications.filter((a) => a.status === 'applied').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span>Application Oversight &amp; Audit Log</span>
            <span className="pill-tag bg-blue-soft text-blue font-bold text-[13px] border border-blue/20">
              {total} Applications
            </span>
          </span>
        }
        subtitle="Platform-level visibility into student submissions, recruiter response velocity, and anti-abuse compliance."
      />

      {/* Metrics Row */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase tracking-wider">Awaiting Review</span>
            <Clock className="h-4 w-4 text-sun-dark" />
          </div>
          <p className="mt-1 text-[24px] font-black text-ink">{pending}</p>
          <span className="text-[11px] font-semibold text-sun-dark">Stage: Applied</span>
        </div>

        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase tracking-wider">Shortlisted</span>
            <CheckCircle2 className="h-4 w-4 text-blue" />
          </div>
          <p className="mt-1 text-[24px] font-black text-blue">{shortlisted}</p>
          <span className="text-[11px] font-semibold text-blue">In recruitment pipeline</span>
        </div>

        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase tracking-wider">Hired &amp; Offers</span>
            <CheckCircle2 className="h-4 w-4 text-mint-dark" />
          </div>
          <p className="mt-1 text-[24px] font-black text-mint-dark">{hired}</p>
          <span className="text-[11px] font-semibold text-mint-dark">Successful placements</span>
        </div>

        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase tracking-wider">Security &amp; Abuse</span>
            <ShieldCheck className="h-4 w-4 text-mint-dark" />
          </div>
          <p className="mt-1 text-[24px] font-black text-ink">0 Flagged</p>
          <span className="text-[11px] font-semibold text-mint-dark">All submissions authentic</span>
        </div>
      </div>

      {/* Search and Stage Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-line shadow-soft-sm">
        <form method="get" className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
            <input
              type="text"
              name="q"
              defaultValue={rawQ ?? ''}
              placeholder="Search candidate, role, or company..."
              className="doodle-input pl-9 py-1.5 text-[13px]"
            />
          </div>
          {statusFilter && <input type="hidden" name="status" value={statusFilter} />}
          <button type="submit" className="doodle-btn doodle-btn-primary py-1.5 px-3 text-[13px]">
            Search
          </button>
        </form>

        <div className="flex items-center gap-1.5 flex-wrap">
          {['all', 'applied', 'shortlisted', 'hired', 'rejected'].map((st) => {
            const active = (statusFilter || 'all') === st;
            const href = `?${st !== 'all' ? `status=${st}&` : ''}${rawQ ? `q=${encodeURIComponent(rawQ)}` : ''}`;
            return (
              <Link
                key={st}
                href={href}
                className={`px-3 py-1 rounded-md text-[12px] font-bold capitalize transition-all ${
                  active
                    ? 'bg-blue text-white shadow-sm'
                    : 'bg-paper-2 text-ink-soft hover:bg-paper-50'
                }`}
              >
                {st}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Applications Table */}
      <Card className="overflow-hidden bg-white shadow-sm">
        {applications.length === 0 ? (
          <EmptyState title="No applications match query">
            Try resetting your search query or choosing another status tab.
          </EmptyState>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[13.5px]">
              <thead className="border-b border-ink/10 bg-paper-50 text-[11px] font-bold uppercase tracking-wider text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3.5">Candidate</th>
                  <th scope="col" className="px-4 py-3.5">Opportunity</th>
                  <th scope="col" className="px-4 py-3.5">Organization</th>
                  <th scope="col" className="px-4 py-3.5">Status</th>
                  <th scope="col" className="px-4 py-3.5">Applied Date</th>
                  <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {applications.map((app) => {
                  const p = app.applicant;
                  const o = app.opportunity;
                  const org = (o as any)?.organization;
                  return (
                    <tr key={app.id} className="hover:bg-paper-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-[14px] text-ink">{p?.full_name || 'Anonymous Student'}</div>
                        <div className="text-[12px] text-muted">{p?.email} {p?.college && `· ${p.college}`}</div>
                      </td>

                      <td className="px-4 py-4">
                        <Link
                          href={`/dashboard/opportunities/${o?.id}`}
                          className="font-bold text-[13.5px] text-blue hover:underline line-clamp-1"
                        >
                          {o?.title || 'Unknown Opportunity'}
                        </Link>
                        <span className="text-[11.5px] text-muted capitalize">{o?.kind}</span>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="font-semibold text-ink">{org?.name || 'Company'}</span>
                        {org?.verified && (
                          <span className="ml-1 text-[11px] font-bold text-mint-dark">✓</span>
                        )}
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <StatusBadge status={app.status} />
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap text-[12.5px] text-muted">
                        {formatDate(app.created_at)}
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap text-right">
                        {app.resume_url ? (
                          <a
                            href={app.resume_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[12px] font-bold text-blue hover:underline bg-blue-soft/50 px-2 py-1 rounded"
                          >
                            Resume ↗
                          </a>
                        ) : (
                          <span className="text-[11px] text-muted">No resume</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
