import { CalendarCheck, UserCheck, Video } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import { Card, Chip, EmptyState, PageHeader, Notice, Textarea } from '@/components/ui';
import { ActionForm, ConfirmButton, SubmitButton } from '@/components/forms';
import { bookMentorSlot, cancelMentorBooking } from '../actions';
import { istDate } from '@/lib/live';
import type { Mentor, MentorSlot } from '@/lib/types';

export const metadata = { title: 'Mentors' };

const slotLabel = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default async function MentorsPage() {
  const { supabase, profile } = await requireProfile();
  const now = new Date().toISOString();
  // RLS returns open future slots + my own bookings only.
  const [{ data: mentors }, { data: slotRows }] = await Promise.all([
    supabase.from('mentors').select('*').eq('active', true).order('name'),
    supabase
      .from('mentor_slots')
      .select('id, mentor_id, starts_at, duration_min, booked_by, note, meeting_url, course_id, course:courses(title), mentor:mentors(id, name, title, company)')
      .gte('starts_at', now)
      .order('starts_at')
      .limit(300),
  ]);
  const slots = (slotRows ?? []) as unknown as MentorSlot[];
  const mine = slots.filter((x) => x.booked_by === profile.id);
  const openBy = new Map<string, MentorSlot[]>();
  for (const x of slots) if (!x.booked_by) openBy.set(x.mentor_id, [...(openBy.get(x.mentor_id) ?? []), x]);
  const isStudent = profile.role === 'student';
  const { data: credits } = await supabase.from('mentor_credits').select('course:courses(title)').eq('user_id', profile.id).is('used_slot_id', null);
  const creditTitles = ((credits ?? []) as unknown as { course: { title: string } | null }[]).map((c) => c.course?.title).filter(Boolean);

  return (
    <div className="space-y-8">
      <PageHeader
        handwrittenBadge="1:1 Sessions"
        title="Mentors"
        subtitle="Pick a time that suits you. You will get a notification with the meeting link before the session."
      />
      {creditTitles.length > 0 && (
        <Notice tone="success">
          Your Course Pass includes a 1:1 session ({creditTitles.join(', ')}). Pick a time marked with that course&apos;s Pass.
        </Notice>
      )}

      {mine.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-[17px] font-extrabold text-ink"><CalendarCheck className="h-5 w-5 text-mint-dark" /> Your sessions</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {mine.map((x) => (
              <li key={x.id} className="pro-card flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate font-bold text-ink">{x.mentor?.name}</p>
                  <p className="text-[13px] text-muted">{istDate(x.starts_at)} · {x.duration_min} min</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {x.meeting_url ? (
                    <a href={x.meeting_url} target="_blank" rel="noopener noreferrer" className="doodle-btn doodle-btn-primary doodle-btn-sm">
                      <Video className="h-4 w-4" /> Join
                    </a>
                  ) : (
                    <span className="pill pill-sun">Link coming</span>
                  )}
                  <form action={cancelMentorBooking}>
                    <input type="hidden" name="id" value={x.id} />
                    <ConfirmButton confirm="Cancel this session? The slot opens up for others.">Cancel</ConfirmButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!mentors?.length ? (
        <EmptyState title="Mentors coming soon" icon={<UserCheck className="h-6 w-6 text-blue" />}>
          We are onboarding the first mentors. Check back shortly.
        </EmptyState>
      ) : (
        <div data-stagger className="grid gap-5 lg:grid-cols-2">
          {(mentors as Mentor[]).map((m) => {
            const open = openBy.get(m.id) ?? [];
            return (
              <Card key={m.id} className="flex flex-col gap-4 p-5">
                <div className="flex items-start gap-3">
                  <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-soft text-[15px] font-extrabold text-blue">
                    {m.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[17px] font-extrabold text-ink">{m.name}</p>
                    <p className="text-[13.5px] text-muted">
                      {[m.title, m.company].filter(Boolean).join(' · ')}
                      {m.experience_years ? ` · ${m.experience_years} yrs` : ''}
                    </p>
                  </div>
                  <span className="pill shrink-0">{m.price_inr ? `₹${m.price_inr.toLocaleString('en-IN')}` : 'Free'}</span>
                </div>
                {m.bio && <p className="text-[14px] leading-relaxed text-ink-soft">{m.bio}</p>}
                {m.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">{m.skills.map((s) => <Chip key={s}>{s}</Chip>)}</div>
                )}

                <div className="mt-auto border-t border-line pt-4">
                  {open.length === 0 ? (
                    <p className="text-[13.5px] text-muted">No open slots right now. New times are added weekly.</p>
                  ) : !isStudent ? (
                    <p className="text-[13.5px] text-muted">{open.length} open slot{open.length > 1 ? 's' : ''}.</p>
                  ) : (
                    <ActionForm action={bookMentorSlot} className="space-y-3">
                      <fieldset>
                        <legend className="mb-2 text-[13px] font-bold text-ink">Choose a time (IST)</legend>
                        <div className="flex flex-wrap gap-2">
                          {open.slice(0, 8).map((x, i) => (
                            <label key={x.id} className="slot-chip">
                              <input type="radio" name="id" value={x.id} required defaultChecked={i === 0} className="sr-only" />
                              {slotLabel(x.starts_at)}
                              {x.course && <span className="ml-1 text-[11px] font-bold text-blue">· {x.course.title} Pass</span>}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <Textarea name="note" rows={2} maxLength={500} placeholder="What do you want to talk about? (optional)" aria-label={`Note for ${m.name}`} />
                      <SubmitButton size="sm">Book session</SubmitButton>
                    </ActionForm>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
