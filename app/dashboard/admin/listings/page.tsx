import Link from 'next/link';
import {
  CheckSquare, Check, X, Clock, ExternalLink,
  ShieldCheck, AlertCircle, FileText, Ban
} from 'lucide-react';
import { ConfirmButton } from '@/components/forms';
import {
  Card, Chip, EmptyState, OrgMark, PageHeader,
  StatusBadge, formatDate
} from '@/components/ui';
import { reviewListing } from '../../actions';
import { requireProfile } from '@/lib/auth';
import { KIND_META, type Opportunity, type OpportunityStatus } from '@/lib/types';

export const metadata = { title: 'Review Listings' };

const TABS: { status: OpportunityStatus; label: string; icon: React.ReactNode }[] = [
  { status: 'pending', label: 'In Review Queue', icon: <Clock className="h-3.5 w-3.5" /> },
  { status: 'published', label: 'Live / Published', icon: <Check className="h-3.5 w-3.5" /> },
  { status: 'rejected', label: 'Rejected', icon: <X className="h-3.5 w-3.5" /> },
  { status: 'closed', label: 'Closed', icon: <Ban className="h-3.5 w-3.5" /> },
];

export default async function AdminListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { supabase } = await requireProfile(['admin']);
  const requested = (await searchParams).status;
  const status = TABS.some((t) => t.status === requested) ? (requested as OpportunityStatus) : 'pending';

  const { data } = await supabase
    .from('opportunities')
    .select('*, organization:organizations(id, name, logo_text, verified)')
    .eq('status', status)
    .order('created_at', { ascending: status === 'pending' })
    .limit(100);

  const listings = (data ?? []) as Opportunity[];

  return (
    <>
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span>Listing Moderation Queue</span>
            <span className="pill-tag bg-blue-soft text-blue font-bold text-[13px] border border-blue/20">
              {listings.length} in this view
            </span>
          </span>
        }
        subtitle="Review submitted opportunities for authenticity, clear compensation, and fair student eligibility before publishing."
      />

      {/* Filter Tabs */}
      <nav aria-label="Listing status" className="mb-6 flex flex-wrap gap-2 border-b border-ink/10 pb-4">
        {TABS.map((t) => (
          <Link
            key={t.status}
            href={`?status=${t.status}`}
            aria-current={t.status === status ? 'page' : undefined}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-bold transition-all ${
              t.status === status
                ? 'bg-blue text-white shadow-sm'
                : 'bg-white border border-ink/15 text-ink-soft hover:bg-paper-2'
            }`}
          >
            {t.icon}
            {t.label}
          </Link>
        ))}
      </nav>

      {listings.length === 0 ? (
        <EmptyState
          title={status === 'pending' ? 'Moderation queue is empty ✨' : 'No listings in this view'}
        >
          {status === 'pending'
            ? 'All employer listings have been reviewed and processed.'
            : 'Check other tabs to inspect published, rejected, or closed opportunities.'}
        </EmptyState>
      ) : (
        <div className="space-y-5">
          {listings.map((o) => (
            <Card key={o.id} className="p-6 bg-white shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <OrgMark text={o.organization?.logo_text} className="h-12 w-12 text-[15px]" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="pill-tag bg-blue-soft text-blue font-bold text-[11.5px]">
                        {KIND_META[o.kind].label}
                      </span>
                      <StatusBadge status={o.status} />
                    </div>
                    <h2 className="mt-1 text-[19px] sm:text-[21px] font-extrabold text-ink leading-tight">
                      {o.title}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-muted flex items-center gap-1.5 flex-wrap">
                      <span className="font-semibold text-ink">{o.organization?.name}</span>
                      {o.organization && !o.organization.verified && (
                        <span className="text-coral font-bold">(Unverified Org)</span>
                      )}
                      <span>· Submitted {formatDate(o.created_at)}</span>
                    </p>
                  </div>
                </div>

                <Link
                  href={`/dashboard/opportunities/${o.id}`}
                  className="doodle-btn doodle-btn-sm shrink-0 self-start"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Full Preview ↗
                </Link>
              </div>

              {/* Metadata chips */}
              <div className="flex flex-wrap gap-1.5 text-[12.5px]">
                {o.compensation && (
                  <span className="pill-tag bg-sun-soft text-ink font-bold border border-sun-dark/20">
                    {o.compensation}
                  </span>
                )}
                {o.mode && <span className="pill-tag">{o.mode}</span>}
                {o.location && <span className="pill-tag">{o.location}</span>}
                {o.commitment && <span className="pill-tag">{o.commitment}</span>}
                {o.deadline && (
                  <span className="pill-tag text-muted">
                    Deadline: {formatDate(o.deadline)}
                  </span>
                )}
              </div>

              {/* Description preview */}
              {o.description && (
                <div className="rounded-xl border border-ink/10 bg-paper-50 p-3.5 text-[13.5px] text-ink-soft leading-relaxed line-clamp-3">
                  {o.description}
                </div>
              )}

              {/* Previous rejection note if any */}
              {o.review_note && (
                <div className="rounded-xl border border-coral/30 bg-coral-soft p-3 text-[13px] text-coral font-medium">
                  <strong>Rejection Note on Record:</strong> {o.review_note}
                </div>
              )}

              {/* Review Actions Bar */}
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-ink/10">
                {o.status !== 'published' && (
                  <form action={reviewListing}>
                    <input type="hidden" name="id" value={o.id} />
                    <input type="hidden" name="decision" value="publish" />
                    <ConfirmButton variant="primary" className="shadow-soft-sm">
                      <Check className="h-4 w-4 mr-1 inline" /> Approve &amp; Publish
                    </ConfirmButton>
                  </form>
                )}

                {o.status === 'published' && (
                  <form action={reviewListing}>
                    <input type="hidden" name="id" value={o.id} />
                    <input type="hidden" name="decision" value="close" />
                    <ConfirmButton confirm="Close this live listing for everyone?">
                      <Ban className="h-4 w-4 mr-1 inline" /> Close Listing
                    </ConfirmButton>
                  </form>
                )}

                {o.status !== 'rejected' && (
                  <form action={reviewListing} className="flex flex-1 flex-wrap items-center gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <input type="hidden" name="decision" value="reject" />
                    <label htmlFor={`note-${o.id}`} className="sr-only">Reason for rejecting</label>
                    <input
                      id={`note-${o.id}`}
                      name="note"
                      required
                      placeholder="Explain reason for rejection (sent to employer)..."
                      className="doodle-input text-[13px] py-1.5 flex-1 min-w-[220px]"
                    />
                    <ConfirmButton variant="danger">
                      <X className="h-4 w-4 mr-1 inline" /> Reject
                    </ConfirmButton>
                  </form>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
