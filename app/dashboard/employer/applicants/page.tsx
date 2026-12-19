import AutoSubmitSelect from '@/components/AutoSubmitSelect';
import Link from 'next/link';
import {
  Users, Search, Filter, FileText, ArrowRight, CheckCircle2,
  Clock, XCircle, Trophy, Briefcase, ExternalLink, ChevronRight
} from 'lucide-react';
import { ButtonLink, Card, Chip, EmptyState, PageHeader, StatusBadge, formatDate } from '@/components/ui';
import { SubmitButton } from '@/components/forms';
import { updateApplication } from '../../actions';
import { requireProfile } from '@/lib/auth';
import type { Application, Opportunity } from '@/lib/types';

export const metadata = {
  title: 'Applicant Pool & Pipeline',
  description: 'Manage candidates, review resumes, and advance applicants through recruitment stages.',
};

const STAGES = [
  { id: 'all', label: 'All Candidates' },
  { id: 'applied', label: 'Received' },
  { id: 'shortlisted', label: 'Shortlisted' },
  { id: 'hired', label: 'Selected / Hired' },
  { id: 'rejected', label: 'Archived / Rejected' },
];

export default async function EmployerApplicantsPage({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string; opp?: string; q?: string }>;
}) {
  const { supabase, profile } = await requireProfile(['employer']);
  const params = await searchParams;
  const stage = params.stage || 'all';
  const oppFilter = params.opp || 'all';
  const q = (params.q || '').trim().toLowerCase();

  if (!profile.organization_id) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Applicant Pool"
          subtitle="Manage candidates and evaluate applications across your opportunities."
        />
        <EmptyState
          title="Set up your organization first"
          action={
            <ButtonLink href="/dashboard/employer/organization" variant="primary">
              Set Up Company Profile
            </ButtonLink>
          }
        >
          You must associate with an organization before managing applicants.
        </EmptyState>
      </div>
    );
  }

  // Fetch all opportunities for this org
  const { data: oppsData } = await supabase
    .from('opportunities')
    .select('id, title, kind, status')
    .eq('organization_id', profile.organization_id)
    .order('created_at', { ascending: false });

  const opportunities = (oppsData ?? []) as Opportunity[];
  const oppIds = opportunities.map((o) => o.id);

  // If no opportunities created yet
  if (oppIds.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Applicant Pool"
          subtitle="Manage candidates and evaluate applications across your opportunities."
          action={
            <ButtonLink href="/dashboard/employer/listings/new" variant="primary">
              Post an Opportunity
            </ButtonLink>
          }
        />
        <EmptyState
          title="No opportunities posted yet"
          action={
            <ButtonLink href="/dashboard/employer/listings/new" variant="primary">
              Create Your First Listing
            </ButtonLink>
          }
        >
          Once you create opportunities and students apply, all candidate applications will appear in this unified pipeline.
        </EmptyState>
      </div>
    );
  }

  // Fetch applications
  let query = supabase
    .from('applications')
    .select(
      'id, status, cover_note, resume_url, employer_note, created_at, ' +
      'applicant:profiles(id, full_name, email, headline, college, graduation_year, location, skills, resume_url, github_url, linkedin_url, portfolio_url), ' +
      'opportunity:opportunities!inner(id, title, kind, organization_id)'
    )
    .eq('opportunity.organization_id', profile.organization_id)
    .order('created_at', { ascending: false });

  if (oppFilter !== 'all') {
    query = query.eq('opportunity_id', oppFilter);
  }

  if (stage !== 'all') {
    query = query.eq('status', stage);
  }

  const { data: rawApps } = await query;
  let applications = (rawApps ?? []) as unknown as Application[];

  if (q) {
    applications = applications.filter((app) => {
      const p = app.applicant;
      const name = p?.full_name?.toLowerCase() || '';
      const email = p?.email?.toLowerCase() || '';
      const college = p?.college?.toLowerCase() || '';
      const skills = (p?.skills || []).join(' ').toLowerCase();
      const title = app.opportunity?.title?.toLowerCase() || '';
      return name.includes(q) || email.includes(q) || college.includes(q) || skills.includes(q) || title.includes(q);
    });
  }

  // Metrics
  const totalReceived = applications.filter((a) => a.status === 'applied').length;
  const totalShortlisted = applications.filter((a) => a.status === 'shortlisted').length;
  const totalHired = applications.filter((a) => a.status === 'hired').length;
  const totalRejected = applications.filter((a) => a.status === 'rejected').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span>Applicant Pipeline</span>
            <span className="pill-tag bg-blue-soft text-blue font-bold text-[13px] border border-blue/20">
              {applications.length} Candidates
            </span>
          </span>
        }
        subtitle="Review, evaluate, and transition student applicants through your recruitment stages."
        action={
          <div className="flex items-center gap-2">
            <ButtonLink href="/dashboard/employer/interviews" variant="default" size="sm">
              Interview Hub
            </ButtonLink>
            <ButtonLink href="/dashboard/employer/listings/new" variant="primary" size="sm">
              Post Listing
            </ButtonLink>
          </div>
        }
      />

      {/* Summary Metrics */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase tracking-wider">Awaiting Review</span>
            <Clock className="h-4 w-4 text-sun-dark" />
          </div>
          <p className="mt-1 text-[24px] font-black text-ink">{totalReceived}</p>
          <span className="text-[11px] font-semibold text-sun-dark">Stage: Received</span>
        </div>

        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase tracking-wider">Shortlisted</span>
            <CheckCircle2 className="h-4 w-4 text-blue" />
          </div>
          <p className="mt-1 text-[24px] font-black text-blue">{totalShortlisted}</p>
          <span className="text-[11px] font-semibold text-blue">Advancing to interviews</span>
        </div>

        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase tracking-wider">Offers / Hired</span>
            <Trophy className="h-4 w-4 text-mint-dark" />
          </div>
          <p className="mt-1 text-[24px] font-black text-mint-dark">{totalHired}</p>
          <span className="text-[11px] font-semibold text-mint-dark">Successfully converted</span>
        </div>

        <div className="p-4 rounded-xl border border-line bg-white shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-muted uppercase tracking-wider">Archived</span>
            <XCircle className="h-4 w-4 text-muted" />
          </div>
          <p className="mt-1 text-[24px] font-black text-ink/70">{totalRejected}</p>
          <span className="text-[11px] font-semibold text-muted">Closed / Rejected</span>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-line shadow-soft-sm">
        <form method="get" className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
            <input
              type="text"
              name="q"
              defaultValue={params.q ?? ''}
              placeholder="Search candidate name, college, or skill..."
              className="doodle-input pl-9 py-1.5 text-[13px]"
            />
          </div>
          {stage !== 'all' && <input type="hidden" name="stage" value={stage} />}
          {oppFilter !== 'all' && <input type="hidden" name="opp" value={oppFilter} />}
          <button type="submit" className="doodle-btn doodle-btn-primary py-1.5 px-3 text-[13px]">
            Filter
          </button>
        </form>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Opportunity Dropdown */}
          <form method="get" className="flex items-center gap-1.5">
            {stage !== 'all' && <input type="hidden" name="stage" value={stage} />}
            {params.q && <input type="hidden" name="q" value={params.q} />}
            <label htmlFor="opp-select" className="text-[12px] font-bold text-muted shrink-0">Role:</label>
            <AutoSubmitSelect
              id="opp-select"
              name="opp"
              defaultValue={oppFilter}
              aria-label="Filter by listing role"
              className="doodle-input py-1 px-2.5 text-[12.5px] font-bold w-auto cursor-pointer max-w-[200px]"
            >
              <option value="all">All Roles ({opportunities.length})</option>
              {opportunities.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title}
                </option>
              ))}
            </AutoSubmitSelect>
            <noscript><button type="submit" className="doodle-btn doodle-btn-sm">Go</button></noscript>
          </form>
        </div>
      </div>

      {/* Pipeline Stage Tabs */}
      <nav aria-label="Pipeline stages" className="flex flex-wrap items-center gap-2 border-b border-ink/10 pb-3">
        {STAGES.map((s) => {
          const isActive = stage === s.id;
          const href = `?stage=${s.id}${oppFilter !== 'all' ? `&opp=${oppFilter}` : ''}${params.q ? `&q=${encodeURIComponent(params.q)}` : ''}`;
          return (
            <Link
              key={s.id}
              href={href}
              className={`px-3.5 py-1.5 rounded-lg text-[13px] font-bold transition-all ${
                isActive
                  ? 'bg-blue text-white shadow-sm'
                  : 'bg-white border border-ink/15 text-ink-soft hover:bg-paper-2'
              }`}
            >
              {s.label}
            </Link>
          );
        })}
      </nav>

      {/* Candidate Pipeline Cards */}
      {applications.length === 0 ? (
        <EmptyState
          title="No candidates found in this view"
        >
          Try selecting another stage, clearing filters, or checking your other opportunities.
        </EmptyState>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => {
            const p = app.applicant;
            const resume = app.resume_url || p?.resume_url;
            return (
              <Card key={app.id} className="p-5 bg-white shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-soft text-blue font-extrabold text-[15px] border border-blue/20">
                      {(p?.full_name || 'U').split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Link
                          href={`/dashboard/employer/candidates/${app.applicant_id}?appId=${app.id}`}
                          className="font-extrabold text-[17px] text-ink hover:text-blue transition-colors truncate"
                        >
                          {p?.full_name || 'Anonymous Candidate'}
                        </Link>
                        <StatusBadge status={app.status} />
                      </div>
                      <p className="mt-0.5 text-[12.5px] text-muted flex items-center gap-1.5 flex-wrap">
                        <span>{p?.email}</span>
                        {p?.college && <span>· {p.college}</span>}
                        {p?.graduation_year && <span>({p.graduation_year})</span>}
                        {p?.location && <span>· {p.location}</span>}
                      </p>
                      <p className="mt-1 text-[13px] font-semibold text-ink-soft">
                        Applied for: <span className="text-blue font-bold">{app.opportunity?.title}</span> · {formatDate(app.created_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                    <Link
                      href={`/dashboard/employer/candidates/${app.applicant_id}?appId=${app.id}`}
                      className="doodle-btn doodle-btn-sm bg-white hover:bg-paper-2"
                    >
                      Candidate Profile <ChevronRight className="h-3.5 w-3.5 ml-0.5 inline" />
                    </Link>
                  </div>
                </div>

                {/* Candidate Skills */}
                {p?.skills && p.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.skills.slice(0, 8).map((s) => (
                      <span key={s} className="pill-tag text-[11.5px] font-medium bg-paper-2 text-ink-soft">
                        {s}
                      </span>
                    ))}
                    {p.skills.length > 8 && (
                      <span className="text-[11px] text-muted font-bold self-center">
                        +{p.skills.length - 8} more
                      </span>
                    )}
                  </div>
                )}

                {/* Cover note preview */}
                {app.cover_note && (
                  <div className="rounded-xl border border-ink/10 bg-paper-50 p-3 text-[13px] text-ink-soft leading-relaxed">
                    <span className="font-bold text-ink block text-[11px] uppercase tracking-wider mb-0.5">
                      Candidate Note:
                    </span>
                    &ldquo;{app.cover_note.slice(0, 220)}{app.cover_note.length > 220 ? '...' : ''}&rdquo;
                  </div>
                )}

                {/* Actions & Stage Form */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-ink/10">
                  <div className="flex items-center gap-3 text-[13px]">
                    {resume && (
                      <a
                        href={resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-blue hover:underline bg-blue-soft/50 px-2.5 py-1 rounded-md text-[12px]"
                      >
                        <FileText className="h-3.5 w-3.5" /> View Resume ↗
                      </a>
                    )}
                    <Link
                      href={`/dashboard/employer/interviews?application=${app.id}`}
                      className="font-bold text-ink-soft hover:text-blue text-[12px]"
                    >
                      Schedule Interview →
                    </Link>
                  </div>

                  {/* Stage transition form */}
                  <form action={updateApplication} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={app.id} />
                    <label htmlFor={`stage-select-${app.id}`} className="sr-only">Update Candidate Stage</label>
                    <select
                      id={`stage-select-${app.id}`}
                      name="status"
                      defaultValue={app.status}
                      aria-label="Update candidate stage"
                      className="doodle-input w-auto text-[12.5px] py-1 px-2.5 font-bold cursor-pointer"
                    >
                      <option value="applied">Stage: Received</option>
                      <option value="shortlisted">Stage: Shortlist ✨</option>
                      <option value="hired">Stage: Hire / Offer 🎉</option>
                      <option value="rejected">Stage: Reject</option>
                    </select>
                    <SubmitButton size="sm" variant="primary">
                      Save
                    </SubmitButton>
                  </form>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
