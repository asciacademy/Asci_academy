import Link from 'next/link';
import { ArrowRight, Send } from 'lucide-react';
import { ConfirmButton } from '@/components/forms';
import { ButtonLink, EmptyState, OrgMark, PageHeader, StatusBadge, formatDate } from '@/components/ui';
import { KIND_CONFIG } from '@/components/OpportunityCard';
import { withdrawApplication } from '../actions';
import { requireProfile } from '@/lib/auth';
import type { Application, ApplicationStatus } from '@/lib/types';

export const metadata = { title: 'My applications' };

const FILTERS: { id: ApplicationStatus | ''; label: string }[] = [
  { id: '', label: 'All' },
  { id: 'applied', label: 'Applied' },
  { id: 'shortlisted', label: 'Shortlisted' },
  { id: 'hired', label: 'Offers' },
  { id: 'rejected', label: 'Not selected' },
  { id: 'withdrawn', label: 'Withdrawn' },
];

const STAGES: ApplicationStatus[] = ['applied', 'shortlisted', 'hired'];

function MiniPipeline({ status }: { status: ApplicationStatus }) {
  const reached = status === 'rejected' || status === 'withdrawn' ? 0 : STAGES.indexOf(status);
  const ended = status === 'rejected' || status === 'withdrawn';
  return (
    <div className="flex items-center gap-1" aria-hidden>
      {STAGES.map((s, i) => (
        <span key={s} className={`h-1.5 w-7 rounded-full ${ended ? (i === 0 ? 'bg-navy/30' : 'bg-navy/10') : i <= reached ? (status === 'hired' ? 'bg-mint' : 'bg-blue') : 'bg-navy/10'}`} />
      ))}
    </div>
  );
}

export default async function ApplicationsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { supabase, profile } = await requireProfile(['student']);
  const filterStatus = (await searchParams).status ?? '';

  const { data } = await supabase
    .from('applications')
    .select('*, opportunity:opportunities(id, title, kind, compensation, mode, organization:organizations(name, logo_text, verified))')
    .eq('applicant_id', profile.id)
    .order('created_at', { ascending: false });

  const all = (data ?? []) as unknown as Application[];
  const apps = filterStatus ? all.filter((a) => a.status === filterStatus) : all;
  const countBy = (st: string) => (st ? all.filter((a) => a.status === st).length : all.length);

  return (
    <>
      <PageHeader
        handwrittenBadge="Pipeline"
        title="My applications"
        subtitle="Every application you’ve sent, with its live status. Employers update these as they review."
        action={<ButtonLink href="/dashboard/opportunities" variant="primary"><Send className="h-4 w-4" /> Find more</ButtonLink>}
      />

      <nav aria-label="Filter by status" className="-mx-1 mb-6 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {FILTERS.map((f) => {
          const c = countBy(f.id);
          if (f.id && !c && f.id !== 'applied' && f.id !== 'shortlisted') return null;
          return (
            <Link key={f.id || 'all'} href={f.id ? `/dashboard/applications?status=${f.id}` : '/dashboard/applications'}
              aria-selected={filterStatus === f.id} className="tab-pill shrink-0 !py-2 text-[13px]">
              {f.label} <span className="opacity-60">{c}</span>
            </Link>
          );
        })}
      </nav>

      {apps.length === 0 ? (
        <EmptyState
          title={all.length === 0 ? 'No applications yet' : 'Nothing with this status'}
          icon={<Send className="h-6 w-6" />}
          action={<ButtonLink href={all.length ? '/dashboard/applications' : '/dashboard/opportunities?kind=internship'} variant="primary" size="sm">{all.length ? 'Show all' : 'Browse internships'}</ButtonLink>}
        >
          {all.length === 0 ? 'When you apply to something, it shows up here with its status.' : 'Pick another tab to see the rest.'}
        </EmptyState>
      ) : (
        <ul data-stagger className="space-y-3">
          {apps.map((a) => {
            const k = a.opportunity ? KIND_CONFIG[a.opportunity.kind] : null;
            return (
              <li key={a.id} className="doodle-card doodle-card-hover group relative flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center">
                  <OrgMark text={a.opportunity?.organization?.name} className="h-12 w-12" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-bold text-navy-muted">
                      {k && <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-extrabold ${k.chip}`}>{k.icon}{k.text}</span>}
                      <span className="truncate">{a.opportunity?.organization?.name}</span>
                    </div>
                    <h3 className="mt-1 truncate text-[16.5px] font-extrabold text-navy transition-colors group-hover:text-blue">
                      <Link href={`/dashboard/applications/${a.id}`} className="after:absolute after:inset-0">
                        {a.opportunity?.title ?? 'Listing no longer available'}
                      </Link>
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[12px] text-navy-muted">
                      <MiniPipeline status={a.status} />
                      <span>Applied {formatDate(a.created_at)}</span>
                      {a.opportunity?.compensation && <span>· {a.opportunity.compensation}</span>}
                    </div>
                  </div>
                </div>
                <div className="relative z-10 flex items-center justify-between gap-2 border-t border-line pt-3 sm:justify-end sm:border-0 sm:pt-0">
                  <StatusBadge status={a.status} />
                  {(a.status === 'applied' || a.status === 'shortlisted') && (
                    <form action={withdrawApplication}>
                      <input type="hidden" name="id" value={a.id} />
                      <ConfirmButton variant="default" confirm="Withdraw this application? This can’t be undone.">Withdraw</ConfirmButton>
                    </form>
                  )}
                  <ArrowRight className="hidden h-4 w-4 text-navy-subtle transition-transform group-hover:translate-x-1 sm:block" />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
