import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, ExternalLink, FileText, MessageSquare, X, ArrowRight, MapPin, CalendarClock, Video } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import type { Application, ApplicationStatus, Opportunity, Organization } from '@/lib/types';
import { OrgMark, StatusBadge, formatDate } from '@/components/ui';
import { ConfirmButton } from '@/components/forms';
import { withdrawApplication } from '@/app/dashboard/actions';

export const metadata = { title: 'Application' };

const STEPS: { key: ApplicationStatus; label: string; hint: string }[] = [
  { key: 'applied', label: 'Applied', hint: 'Sent to the employer' },
  { key: 'shortlisted', label: 'Shortlisted', hint: 'They want to move forward' },
  { key: 'hired', label: 'Offer', hint: 'You’re in!' },
];

export default async function ApplicationStatusPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireProfile();

  const { data } = await supabase
    .from('applications')
    .select('*, opportunity:opportunities(id, title, kind, compensation, location, mode, deadline, organization:organizations(id, name, logo_text, verified, website, location))')
    .eq('id', id)
    .maybeSingle();

  const { data: ivRows } = await supabase.from('interviews').select('id, scheduled_at, duration_min, meeting_url, status').eq('application_id', id).order('scheduled_at');
  const interviews = (ivRows ?? []) as { id: string; scheduled_at: string; duration_min: number; meeting_url: string | null; status: string }[];
  const app = data as unknown as (Application & { opportunity: (Opportunity & { organization: Organization | null }) | null }) | null;
  if (!app || (profile.role === 'student' && app.applicant_id !== profile.id)) notFound();

  const opp = app.opportunity;
  const org = opp?.organization;
  const status = app.status;
  const ended = status === 'rejected' || status === 'withdrawn';
  const reached = ended ? 0 : STEPS.findIndex((s) => s.key === status);
  const pct = ended ? 0 : (reached / (STEPS.length - 1)) * 100;

  return (
    <div className="mx-auto max-w-[860px] space-y-6">
      <Link href="/dashboard/applications" className="inline-flex items-center gap-1 text-[13px] font-bold text-navy-muted hover:text-navy">
        <ArrowLeft className="h-4 w-4" /> My applications
      </Link>

      <section data-reveal className="rounded-[22px] border border-navy-border bg-white p-6 shadow-[0_8px_24px_rgba(16,29,58,0.10)] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <OrgMark text={org?.name} className="h-14 w-14 rounded-2xl" />
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-navy-muted">{org?.name}</p>
              <h1 className="text-balance text-[24px] font-black leading-tight text-navy sm:text-[28px]">{opp?.title ?? 'Listing no longer available'}</h1>
              <p className="mt-1 flex flex-wrap gap-x-3 text-[12.5px] text-navy-muted">
                <span>Applied {formatDate(app.created_at)}</span>
                {opp?.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{opp.location}</span>}
                {opp?.compensation && <span>{opp.compensation}</span>}
              </p>
            </div>
          </div>
          <StatusBadge status={status} className="self-start" />
        </div>

        <div className="mt-8">
          {ended ? (
            <div className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-paper-2/60 p-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-navy-muted"><X className="h-4 w-4" /></span>
              <div>
                <p className="text-[14px] font-extrabold text-navy">{status === 'withdrawn' ? 'You withdrew this application' : 'Not selected this time'}</p>
                <p className="text-[12.5px] text-navy-muted">{status === 'withdrawn' ? 'It’s no longer visible to the employer.' : 'It happens to everyone — plenty more out there.'}</p>
              </div>
            </div>
          ) : (
            <div className="relative px-4">
              <div className="absolute left-8 right-8 top-[18px] h-[3px] rounded-full bg-navy/10" aria-hidden>
                <div className={`h-full rounded-full transition-[width] duration-1000 ${status === 'hired' ? 'bg-mint' : 'bg-blue'}`} style={{ width: `${pct}%` }} />
              </div>
              <ol className="relative grid grid-cols-3">
                {STEPS.map((s, i) => {
                  const done = i <= reached;
                  const current = i === reached;
                  return (
                    <li key={s.key} className="flex flex-col items-center text-center" aria-current={current ? 'step' : undefined}>
                      <span className={`grid h-9 w-9 place-items-center rounded-full border text-[13px] font-black ${
                        done ? `border-navy ${s.key === 'hired' ? 'bg-mint' : 'bg-blue'} text-white` : 'border-navy/20 bg-white text-navy-subtle'
                      } ${current ? 'shadow-[0_8px_24px_rgba(16,29,58,0.10)]' : ''}`}>
                        {done ? <Check className="h-4 w-4" /> : i + 1}
                      </span>
                      <span className={`mt-2 text-[13px] font-extrabold ${done ? 'text-navy' : 'text-navy-subtle'}`}>{s.label}</span>
                      <span className="hidden text-[11.5px] text-navy-muted sm:block">{s.hint}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      </section>

      {interviews.length > 0 && (
        <section data-reveal className="doodle-card p-5">
          <h2 className="flex items-center gap-2 text-[15px] font-black text-navy"><CalendarClock className="h-4 w-4 text-blue" /> Interviews</h2>
          <ul className="mt-3 space-y-2">
            {interviews.map((iv) => (
              <li key={iv.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-canvas p-3">
                <span className={`text-[13.5px] font-bold ${iv.status === 'cancelled' ? 'text-navy-subtle line-through' : 'text-navy'}`}>
                  {new Date(iv.scheduled_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })} IST · {iv.duration_min} min
                </span>
                {iv.status === 'scheduled' && iv.meeting_url ? (
                  <a href={iv.meeting_url} target="_blank" rel="noopener noreferrer" className="doodle-btn doodle-btn-primary doodle-btn-sm"><Video className="h-4 w-4" /> Join</a>
                ) : (
                  <span className="rounded-full bg-paper-2 px-2 text-[11.5px] font-extrabold capitalize text-navy-muted">{iv.status === 'scheduled' ? 'link coming' : iv.status}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {app.employer_note && (
        <section data-reveal className="doodle-card border-blue/30 bg-blue-soft/60 p-5">
          <p className="flex items-center gap-2 text-[13px] font-extrabold text-navy"><MessageSquare className="h-4 w-4 text-blue" /> Note from {org?.name ?? 'the employer'}</p>
          <p className="mt-2 whitespace-pre-line text-[14px] leading-relaxed text-navy-soft">{app.employer_note}</p>
        </section>
      )}

      <div className="grid gap-4 sm:grid-cols-[1.5fr_1fr]">
        <section data-reveal className="doodle-card p-5">
          <h2 className="text-[15px] font-black text-navy">Your note</h2>
          <p className="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed text-navy-soft">{app.cover_note || <em className="text-navy-muted">You didn’t add a note.</em>}</p>
          {app.resume_url && (
            <a href={app.resume_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-blue hover:underline">
              <FileText className="h-4 w-4" /> Résumé you sent <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </section>
        <section data-reveal className="doodle-card space-y-3 p-5">
          <h2 className="text-[15px] font-black text-navy">Actions</h2>
          {opp && (
            <Link href={`/dashboard/opportunities/${opp.id}`} className="doodle-btn w-full">View listing <ArrowRight className="h-4 w-4" /></Link>
          )}
          {profile.role === 'student' && (status === 'applied' || status === 'shortlisted') && (
            <form action={withdrawApplication}>
              <input type="hidden" name="id" value={app.id} />
              <ConfirmButton variant="danger" className="w-full" confirm="Withdraw this application? This can’t be undone.">Withdraw application</ConfirmButton>
            </form>
          )}
          <p className="font-mono text-[11px] text-navy-subtle">Ref {app.id.slice(0, 8).toUpperCase()}</p>
        </section>
      </div>
    </div>
  );
}
