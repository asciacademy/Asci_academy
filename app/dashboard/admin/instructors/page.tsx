import Link from 'next/link';
import { Check, ExternalLink, X } from 'lucide-react';
import { ConfirmButton } from '@/components/forms';
import { Card, EmptyState, PageHeader, StatusBadge, formatDate } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { reviewInstructorApplication } from '@/lib/course-actions';
import type { InstructorApplication, Profile } from '@/lib/types';

export const metadata = { title: 'Instructor applications' };

const TABS = ['pending', 'approved', 'rejected'] as const;

export default async function InstructorApplicationsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { supabase } = await requireProfile(['admin']);
  const requested = (await searchParams).status;
  const status = TABS.find((t) => t === requested) ?? 'pending';

  const { data } = await supabase
    .from('instructor_applications')
    .select('*, applicant:profiles!instructor_applications_user_id_fkey(id, full_name, email, headline, college)')
    .eq('status', status)
    .order('created_at', { ascending: status === 'pending' })
    .limit(100);
  const apps = (data ?? []) as (InstructorApplication & { applicant: Pick<Profile, 'id' | 'full_name' | 'email' | 'headline' | 'college'> | null })[];

  return (
    <>
      <PageHeader title="Instructor applications" subtitle="Approving an application turns the student into an instructor who can build courses." />
      <nav aria-label="Application status" className="mb-6 flex gap-2 border-b border-ink/10 pb-4">
        {TABS.map((t) => (
          <Link key={t} href={`?status=${t}`} aria-current={t === status ? 'page' : undefined}
            className={`rounded-lg px-3.5 py-1.5 text-[13px] font-bold capitalize ${t === status ? 'bg-blue text-white' : 'border border-ink/15 bg-white text-ink-soft hover:bg-paper-2'}`}>
            {t}
          </Link>
        ))}
      </nav>

      {apps.length === 0 ? (
        <EmptyState title={status === 'pending' ? 'No applications waiting' : `No ${status} applications`} />
      ) : (
        <div className="space-y-4">
          {apps.map((a) => (
            <Card key={a.id} className="space-y-3 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[17px] font-extrabold text-ink">{a.applicant?.full_name || a.applicant?.email || 'Unknown user'}</p>
                  <p className="text-[13px] text-muted">
                    {[a.applicant?.email, a.applicant?.headline, a.applicant?.college].filter(Boolean).join(' · ')} · Applied {formatDate(a.created_at)}
                  </p>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wide text-muted">Would teach</p>
                <p className="mt-1 whitespace-pre-line text-[14px] text-ink-soft">{a.expertise}</p>
              </div>
              {a.motivation && (
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wide text-muted">Why</p>
                  <p className="mt-1 whitespace-pre-line text-[14px] text-ink-soft">{a.motivation}</p>
                </div>
              )}
              {a.sample_url && (
                <a href={a.sample_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-blue hover:underline">
                  <ExternalLink className="h-3.5 w-3.5" /> Sample of work
                </a>
              )}
              {a.review_note && <p className="rounded-xl bg-coral-soft p-3 text-[13px] text-coral">Note: {a.review_note}</p>}
              {a.status === 'pending' && (
                <div className="flex flex-wrap items-end gap-3 border-t border-ink/10 pt-3">
                  <form action={reviewInstructorApplication}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="decision" value="approve" />
                    <ConfirmButton variant="primary" confirm="Make this user an instructor?">
                      <Check className="h-4 w-4" /> Approve
                    </ConfirmButton>
                  </form>
                  <form action={reviewInstructorApplication} className="flex flex-1 flex-wrap items-center gap-2">
                    <input type="hidden" name="id" value={a.id} />
                    <input name="note" placeholder="Reason (shown to the applicant)" maxLength={1000} className="doodle-input min-w-[220px] flex-1 py-2 text-[13px]" />
                    <input type="hidden" name="decision" value="reject" />
                    <ConfirmButton variant="danger"><X className="h-4 w-4" /> Reject</ConfirmButton>
                  </form>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
