import Link from 'next/link';
import { CalendarClock, Lock, PlayCircle, Users, Video } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import { EmptyState, PageHeader } from '@/components/ui';
import { ConfirmButton } from '@/components/forms';
import { toggleClassRegistration } from '../actions';
import type { LiveClass } from '@/lib/types';
import { classState, istDate } from '@/lib/live';

export const metadata = { title: 'Live classes' };

function getSinceIso() {
  return new Date(Date.now() - 30 * 86_400_000).toISOString();
}

export default async function LiveClassesPage() {
  const { supabase, profile } = await requireProfile();
  const since = getSinceIso();
  const [{ data: classes }, { data: regs }, { data: links }, { data: recs }, { data: passes }] = await Promise.all([
    supabase.from('live_classes').select('*, course:courses(slug, title)').gte('starts_at', since).order('starts_at'),
    supabase.from('class_registrations').select('class_id').eq('user_id', profile.id),
    supabase.from('live_class_links').select('class_id, meeting_url'), // RLS: only classes I'm registered for
    supabase.from('live_class_recordings').select('class_id, recording_url'), // RLS: pass-only recordings need the pass
    supabase.from('course_passes').select('course_id').eq('user_id', profile.id).eq('status', 'paid'),
  ]);
  const recordingFor = new Map((recs ?? []).map((r) => [r.class_id as string, r.recording_url as string]));
  const passFor = new Set((passes ?? []).map((p) => p.course_id as string));
  const registered = new Set((regs ?? []).map((r) => r.class_id as string));
  const linkFor = new Map((links ?? []).map((l) => [l.class_id as string, l.meeting_url as string]));
  const list = (classes ?? []) as LiveClass[];
  const upcoming = list.filter((c) => !classState(c).past);
  const past = list.filter((c) => classState(c).past);

  return (
    <div className="space-y-8">
      <PageHeader
        handwrittenBadge="Cohorts"
        title="Live classes"
        subtitle="Small-group sessions with industry mentors. Register to save your seat; the join link unlocks 10 minutes before start."
      />

      {upcoming.length === 0 ? (
        <EmptyState title="First classes coming soon" icon={<CalendarClock className="h-6 w-6 text-blue" />}>
          We are lining up the first live sessions. You will get a notification here when classes open for registration.
        </EmptyState>
      ) : (
        <ul data-stagger className="grid gap-4 md:grid-cols-2">
          {upcoming.map((c) => {
            const st = classState(c);
            const isReg = registered.has(c.id);
            const full = c.capacity !== null && c.registered_count >= c.capacity && !isReg;
            const link = linkFor.get(c.id);
            return (
              <li key={c.id} className="pro-card flex flex-col gap-3 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`pill ${st.tone}`}>{st.label}</span>
                  {c.topic && <span className="pill">{c.topic}</span>}
                  {c.course && <Link href={`/courses/${c.course.slug}`} className="pill pill-blue hover:underline">{c.course.title}</Link>}
                  {c.pass_only && <span className="pill pill-sun">Course Pass</span>}
                </div>
                <div>
                  <h2 className="text-[18px] font-extrabold leading-snug text-ink">{c.title}</h2>
                  {c.instructor && <p className="text-[13.5px] text-muted">with {c.instructor}</p>}
                </div>
                {c.description && <p className="line-clamp-3 text-[14px] leading-relaxed text-ink-soft">{c.description}</p>}
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
                  <span className="inline-flex items-center gap-1.5"><CalendarClock className="h-4 w-4" />{istDate(c.starts_at)} · {c.duration_min} min</span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums"><Users className="h-4 w-4" />{c.registered_count}{c.capacity ? ` / ${c.capacity}` : ''} registered</span>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-3">
                  {isReg && st.live && link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="doodle-btn doodle-btn-primary">
                      <Video className="h-4 w-4" /> Join class
                    </a>
                  ) : isReg ? (
                    <span className="pill pill-blue">You are registered{st.live ? ' · link not added yet' : ''}</span>
                  ) : null}
                  {c.pass_only && !isReg && c.course_id && !passFor.has(c.course_id) ? (
                    <Link href={c.course ? `/courses/${c.course.slug}` : '/courses'} className="doodle-btn doodle-btn-sm ml-auto">
                      <Lock className="h-3.5 w-3.5" /> Needs the Course Pass
                    </Link>
                  ) : (
                    <form action={toggleClassRegistration} className="ml-auto">
                      <input type="hidden" name="id" value={c.id} />
                      <input type="hidden" name="registered" value={isReg ? '1' : '0'} />
                      {isReg ? (
                        <ConfirmButton confirm="Give up your seat in this class?" variant="default">Unregister</ConfirmButton>
                      ) : (
                        <ConfirmButton variant="primary" className={full ? 'pointer-events-none opacity-50' : ''}>
                          {full ? 'Class full' : 'Register'}
                        </ConfirmButton>
                      )}
                    </form>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {past.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-[15px] font-bold text-muted">Recent</h2>
          <ul className="divide-y divide-line rounded-xl border border-line bg-white">
            {past.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-3 text-[14px]">
                <span className="min-w-0 truncate font-semibold text-ink">{c.title}{c.course ? <span className="font-normal text-muted"> · {c.course.title}</span> : null}</span>
                {recordingFor.get(c.id) ? (
                  <a href={recordingFor.get(c.id)} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 font-bold text-blue hover:underline">
                    <PlayCircle className="h-4 w-4" /> Recording
                  </a>
                ) : (
                  <span className={`pill ${classState(c).tone}`}>{classState(c).label}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
