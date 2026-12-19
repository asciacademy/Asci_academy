import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft, Edit3, Trash2, CheckCircle2, Clock,
  ExternalLink, User, FileText, Github, Linkedin, Globe,
  AlertCircle, Users, Check, X
} from 'lucide-react';
import { ConfirmButton, SubmitButton } from '@/components/forms';
import {
  ButtonLink, Card, Chip, EmptyState, Notice,
  StatusBadge, formatDate
} from '@/components/ui';
import { deleteListing, setListingStatus, updateApplication } from '../../../actions';
import { requireProfile } from '@/lib/auth';
import { KIND_META, type Application, type Opportunity } from '@/lib/types';

export const metadata = { title: 'Listing Candidates' };

const PIPELINE = ['applied', 'shortlisted', 'hired', 'rejected'] as const;

export default async function EmployerListingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ stage?: string }>;
}) {
  const { id } = await params;
  const currentStage = (await searchParams).stage || 'all';
  const { supabase, profile } = await requireProfile(['employer']);

  const { data } = await supabase
    .from('opportunities')
    .select('*')
    .eq('id', id)
    .eq('organization_id', profile.organization_id ?? '')
    .maybeSingle();

  const opp = data as Opportunity | null;
  if (!opp) notFound();

  const { data: appRows } = await supabase
    .from('applications')
    .select('*, applicant:profiles(id, full_name, email, headline, college, graduation_year, location, skills, resume_url, github_url, linkedin_url, portfolio_url)')
    .eq('opportunity_id', id)
    .order('created_at', { ascending: false });

  const allApps = (appRows ?? []) as unknown as Application[];
  const byStatus = (s: string) => allApps.filter((a) => a.status === s).length;

  const filteredApps = currentStage === 'all'
    ? allApps
    : allApps.filter((a) => a.status === currentStage);

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink/10 pb-5">
        <div>
          <Link
            href="/dashboard/employer/listings"
            className="text-[13px] font-bold text-muted hover:text-ink flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to My Listings
          </Link>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="pill-tag bg-blue-soft text-blue font-bold text-[12px]">
              {KIND_META[opp.kind].label}
            </span>
            <StatusBadge status={opp.status} />
          </div>
          <h1 className="mt-1 text-[24px] sm:text-[30px] font-extrabold text-ink leading-tight">
            {opp.title}
          </h1>
          <p className="mt-1 text-[13px] text-muted">
            Created on {formatDate(opp.created_at)}
            {opp.deadline && ` · Applications close on ${formatDate(opp.deadline)}`}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href={`/dashboard/employer/listings/${opp.id}/edit`}
            className="doodle-btn doodle-btn-sm"
          >
            <Edit3 className="h-3.5 w-3.5" /> Edit
          </Link>
          <Link
            href={`/dashboard/opportunities/${opp.id}`}
            className="doodle-btn doodle-btn-sm bg-white hover:bg-paper-2"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Preview Listing
          </Link>

          {opp.status === 'published' && (
            <form action={setListingStatus}>
              <input type="hidden" name="id" value={opp.id} />
              <input type="hidden" name="status" value="closed" />
              <ConfirmButton confirm="Close this listing? Students will no longer be able to submit applications.">
                Close Listing
              </ConfirmButton>
            </form>
          )}

          {(opp.status === 'draft' || opp.status === 'rejected' || opp.status === 'closed') && (
            <form action={setListingStatus}>
              <input type="hidden" name="id" value={opp.id} />
              <input type="hidden" name="status" value="pending" />
              <ConfirmButton variant="primary">Submit For Review</ConfirmButton>
            </form>
          )}

          {opp.status !== 'published' && opp.status !== 'closed' && (
            <form action={deleteListing}>
              <input type="hidden" name="id" value={opp.id} />
              <ConfirmButton variant="danger" confirm="Delete this listing permanently? This cannot be undone.">
                Delete
              </ConfirmButton>
            </form>
          )}
        </div>
      </div>

      {opp.status === 'rejected' && opp.review_note && (
        <Notice tone="error">
          Reviewer feedback from ASCI Team: {opp.review_note}
        </Notice>
      )}

      {opp.status === 'pending' && (
        <Notice tone="info">
          This listing is currently in the ASCI moderation queue. It will go live once verified by our team.
        </Notice>
      )}

      {/* Pipeline Stage Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-ink/10 pb-4">
        <Link
          href={`/dashboard/employer/listings/${opp.id}?stage=all`}
          className={`px-3 py-1.5 rounded-lg text-[13px] font-bold transition-all ${
            currentStage === 'all'
              ? 'bg-blue text-white shadow-sm'
              : 'bg-white border border-ink/15 text-ink-soft hover:bg-paper-2'
          }`}
        >
          All Candidates ({allApps.length})
        </Link>

        {PIPELINE.map((st) => (
          <Link
            key={st}
            href={`/dashboard/employer/listings/${opp.id}?stage=${st}`}
            className={`px-3 py-1.5 rounded-lg text-[13px] font-bold capitalize transition-all ${
              currentStage === st
                ? 'bg-blue text-white shadow-sm'
                : 'bg-white border border-ink/15 text-ink-soft hover:bg-paper-2'
            }`}
          >
            {st} ({byStatus(st)})
          </Link>
        ))}
      </div>

      {/* Candidate Pipeline Cards */}
      {filteredApps.length === 0 ? (
        <EmptyState
          title={allApps.length === 0 ? 'No applications received yet' : `No candidates in "${currentStage}" stage`}
        >
          {allApps.length === 0
            ? 'Once your listing goes live, candidate applications will appear in this pipeline.'
            : 'Select another stage or view All Candidates.'}
        </EmptyState>
      ) : (
        <div className="space-y-4">
          {filteredApps.map((a) => {
            const p = a.applicant;
            const resumeUrl = a.resume_url || p?.resume_url;
            return (
              <Card key={a.id} className="p-5 bg-white shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-soft text-blue font-extrabold text-[15px] border border-blue/20">
                      {(p?.full_name || 'U').split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="font-extrabold text-[17px] text-ink leading-tight truncate">
                        {p?.full_name || 'Anonymous Candidate'}
                      </p>
                      <p className="mt-0.5 text-[13px] text-muted flex items-center gap-1.5 flex-wrap">
                        <span>{p?.email}</span>
                        {p?.college && <span>· {p.college}</span>}
                        {p?.graduation_year && <span>({p.graduation_year})</span>}
                        {p?.location && <span>· {p.location}</span>}
                      </p>
                      {p?.headline && (
                        <p className="mt-1 text-[13.5px] font-medium text-ink-soft">
                          {p.headline}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                    <StatusBadge status={a.status} />
                    <span className="text-[12px] text-muted">
                      Applied on {formatDate(a.created_at)}
                    </span>
                  </div>
                </div>

                {/* Skills tags */}
                {p?.skills?.length ? (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.skills.map((s) => (
                      <span key={s} className="pill-tag text-[12px] font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                ) : null}

                {/* Cover note */}
                {a.cover_note && (
                  <div className="rounded-xl border border-ink/10 bg-paper-50 p-3.5 text-[13.5px] text-ink-soft leading-relaxed">
                    <span className="font-bold text-ink block text-[12px] uppercase tracking-wider mb-1">
                      Candidate Note:
                    </span>
                    &ldquo;{a.cover_note}&rdquo;
                  </div>
                )}

                {/* Candidate links bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-ink/10">
                  <div className="flex flex-wrap items-center gap-3 text-[13px]">
                    {resumeUrl && (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-blue hover:underline bg-blue-soft/50 px-2.5 py-1 rounded-md"
                      >
                        <FileText className="h-3.5 w-3.5" /> View Resume ↗
                      </a>
                    )}
                    {p?.github_url && (
                      <a
                        href={p.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-ink hover:text-blue"
                      >
                        <Github className="h-3.5 w-3.5" /> GitHub ↗
                      </a>
                    )}
                    {p?.linkedin_url && (
                      <a
                        href={p.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-ink hover:text-blue"
                      >
                        <Linkedin className="h-3.5 w-3.5" /> LinkedIn ↗
                      </a>
                    )}
                    {p?.portfolio_url && (
                      <a
                        href={p.portfolio_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-ink hover:text-blue"
                      >
                        <Globe className="h-3.5 w-3.5" /> Portfolio ↗
                      </a>
                    )}
                  </div>

                  {/* Stage transition form */}
                  <form action={updateApplication} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={a.id} />
                    <label htmlFor={`status-${a.id}`} className="sr-only">Update Candidate Status</label>
                    <select
                      id={`status-${a.id}`}
                      name="status"
                      defaultValue={a.status}
                      className="doodle-input w-auto text-[13px] py-1 px-2.5 font-bold cursor-pointer"
                    >
                      <option value="applied">Applied</option>
                      <option value="shortlisted">Shortlist ✨</option>
                      <option value="hired">Hire 🎉</option>
                      <option value="rejected">Reject</option>
                    </select>
                    <SubmitButton size="sm" variant="primary">
                      Update Stage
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
