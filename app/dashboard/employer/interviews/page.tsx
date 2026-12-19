import Link from 'next/link';
import { Calendar, Clock, Video, CheckCircle2, XCircle, CalendarPlus } from 'lucide-react';
import { ButtonLink, EmptyState, PageHeader, Field, Input, Textarea, Select } from '@/components/ui';
import { ActionForm, ConfirmButton, SubmitButton } from '@/components/forms';
import { requireProfile } from '@/lib/auth';
import { scheduleInterview, setInterviewStatus } from '../../actions';

export const metadata = { title: 'Interviews' };

function getNowMs() {
  return Date.now();
}

type Row = {
  id: string;
  scheduled_at: string;
  duration_min: number;
  meeting_url: string | null;
  notes: string | null;
  status: 'scheduled' | 'completed' | 'cancelled';
  application: { id: string; applicant: { id: string; full_name: string | null; email: string | null } | null; opportunity: { title: string } | null } | null;
};

const ist = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', ...opts });

export default async function EmployerInterviewsPage({ searchParams }: { searchParams: Promise<{ application?: string; tab?: string }> }) {
  const { supabase, profile } = await requireProfile(['employer']);
  const { application: preselect, tab = 'upcoming' } = await searchParams;

  if (!profile.organization_id) {
    return (
      <>
        <PageHeader title="Interviews" subtitle="Schedule and track candidate interviews." />
        <EmptyState title="Set up your organisation first" action={<ButtonLink href="/dashboard/employer/organization" variant="primary">Set up organisation</ButtonLink>} />
      </>
    );
  }

  const [{ data: rows }, { data: apps }] = await Promise.all([
    supabase
      .from('interviews')
      .select('id, scheduled_at, duration_min, meeting_url, notes, status, application:applications(id, applicant:profiles(id, full_name, email), opportunity:opportunities(title))')
      .order('scheduled_at'),
    supabase
      .from('applications')
      .select('id, status, applicant:profiles(full_name, email), opportunity:opportunities!inner(title, organization_id)')
      .eq('opportunity.organization_id', profile.organization_id)
      .in('status', ['applied', 'shortlisted'])
      .order('created_at', { ascending: false })
      .limit(100),
  ]);

  const all = (rows ?? []) as unknown as Row[];
  const now = getNowMs();
  const upcoming = all.filter((r) => r.status === 'scheduled' && new Date(r.scheduled_at).getTime() + r.duration_min * 60000 >= now);
  const past = all.filter((r) => !upcoming.includes(r)).reverse();
  const list = tab === 'past' ? past : upcoming;
  const candidates = (apps ?? []) as unknown as { id: string; status: string; applicant: { full_name: string | null; email: string | null } | null; opportunity: { title: string } | null }[];
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

  return (
    <>
      <PageHeader handwrittenBadge="Scheduling" title="Interviews" subtitle="Schedule interviews with applicants. Candidates get a notification with the time (IST) straight away." />

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <section className="min-w-0 space-y-4">
          <nav className="flex gap-1.5" aria-label="Interview tabs">
            <Link href="/dashboard/employer/interviews" aria-selected={tab !== 'past'} className="tab-pill !py-1.5 text-[13px]">Upcoming <span className="opacity-60">{upcoming.length}</span></Link>
            <Link href="/dashboard/employer/interviews?tab=past" aria-selected={tab === 'past'} className="tab-pill !py-1.5 text-[13px]">Past & cancelled <span className="opacity-60">{past.length}</span></Link>
          </nav>

          {list.length === 0 ? (
            <EmptyState title={tab === 'past' ? 'Nothing here yet' : 'No interviews scheduled'} icon={<Calendar className="h-6 w-6" />}>
              {tab === 'past' ? 'Completed and cancelled interviews show up here.' : 'Use the form to book your first one.'}
            </EmptyState>
          ) : (
            <ul data-stagger className="space-y-3">
              {list.map((r) => {
                const live = Math.abs(new Date(r.scheduled_at).getTime() - now) < 15 * 60000;
                return (
                  <li key={r.id} className="doodle-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-navy-border bg-yellow-soft text-center leading-none">
                      <span>
                        <span className="block text-[11px] font-extrabold uppercase text-navy-muted">{ist(r.scheduled_at, { month: 'short' })}</span>
                        <span className="block text-[22px] font-black text-navy">{ist(r.scheduled_at, { day: 'numeric' })}</span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-extrabold text-navy">
                        {r.application?.applicant?.id ? (
                          <Link href={`/dashboard/employer/candidates/${r.application.applicant.id}`} className="hover:text-blue">{r.application.applicant.full_name || r.application.applicant.email}</Link>
                        ) : 'Candidate'}
                      </p>
                      <p className="truncate text-[12.5px] text-navy-muted">{r.application?.opportunity?.title}</p>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 text-[12.5px] font-semibold text-navy-soft">
                        <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{ist(r.scheduled_at, { weekday: 'short', hour: 'numeric', minute: '2-digit' })} IST · {r.duration_min} min</span>
                        {r.status !== 'scheduled' && <span className={`rounded-full px-2 text-[11px] font-extrabold capitalize ${r.status === 'completed' ? 'bg-mint-soft text-mint-dark' : 'bg-paper-2 text-navy-muted'}`}>{r.status}</span>}
                      </p>
                      {r.notes && <p className="mt-1 line-clamp-2 text-[12.5px] italic text-navy-muted">{r.notes}</p>}
                    </div>
                    {r.status === 'scheduled' && (
                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {r.meeting_url && (
                          <a href={r.meeting_url} target="_blank" rel="noopener noreferrer" className={`doodle-btn doodle-btn-sm ${live ? 'doodle-btn-primary' : ''}`}>
                            <Video className="h-4 w-4" /> Join
                          </a>
                        )}
                        <form action={setInterviewStatus}>
                          <input type="hidden" name="id" value={r.id} />
                          <input type="hidden" name="status" value="completed" />
                          <ConfirmButton><CheckCircle2 className="h-4 w-4 text-mint-dark" /> Done</ConfirmButton>
                        </form>
                        <form action={setInterviewStatus}>
                          <input type="hidden" name="id" value={r.id} />
                          <input type="hidden" name="status" value="cancelled" />
                          <ConfirmButton confirm="Cancel this interview? The candidate will be notified."><XCircle className="h-4 w-4 text-coral" /> Cancel</ConfirmButton>
                        </form>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <aside className="lg:sticky lg:top-24">
          <div className="doodle-card p-5">
            <h2 className="flex items-center gap-2 text-[16px] font-black text-navy"><CalendarPlus className="h-4 w-4 text-blue" /> Schedule an interview</h2>
            {candidates.length === 0 ? (
              <p className="mt-3 text-[13px] text-navy-muted">No active applicants yet. Once students apply to your live listings you can book them here.</p>
            ) : (
              <ActionForm action={scheduleInterview} className="mt-4 space-y-3.5">
                <Field label="Candidate" htmlFor="application_id" required>
                  <Select id="application_id" name="application_id" defaultValue={preselect ?? ''} required>
                    <option value="" disabled>Choose an applicant…</option>
                    {candidates.map((c) => (
                      <option key={c.id} value={c.id}>{(c.applicant?.full_name || c.applicant?.email || 'Applicant')} — {c.opportunity?.title}</option>
                    ))}
                  </Select>
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Date" htmlFor="date" required><Input id="date" name="date" type="date" min={today} required /></Field>
                  <Field label="Time (IST)" htmlFor="time" required><Input id="time" name="time" type="time" required step={900} /></Field>
                </div>
                <Field label="Length" htmlFor="duration_min">
                  <Select id="duration_min" name="duration_min" defaultValue="30">
                    {[15, 30, 45, 60, 90].map((m) => <option key={m} value={m}>{m} minutes</option>)}
                  </Select>
                </Field>
                <Field label="Meeting link" htmlFor="meeting_url"><Input id="meeting_url" name="meeting_url" type="url" placeholder="https://meet.google.com/…" /></Field>
                <Field label="Notes for you" htmlFor="notes"><Textarea id="notes" name="notes" rows={2} maxLength={2000} placeholder="Round, interviewer, topics…" /></Field>
                <SubmitButton className="w-full">Schedule & notify</SubmitButton>
              </ActionForm>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
