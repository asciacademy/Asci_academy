import { ActionForm, ConfirmButton, SubmitButton } from '@/components/forms';
import {
  Card, EmptyState, Field, Input, PageHeader,
  StatusBadge, Textarea, formatDate
} from '@/components/ui';
import { addMentor, addMentorSlots, deleteMentorSlot, setMentorActive, setSlotLink } from '../../actions';
import { istDate } from '@/lib/live';
import { requireProfile } from '@/lib/auth';
import type { Mentor, MentorSlot } from '@/lib/types';
import { Users, Check, X, Eye, EyeOff, PlusCircle, MessageSquare } from 'lucide-react';

export const metadata = { title: 'Manage Mentors' };

function getYesterdayIso() {
  return new Date(Date.now() - 86_400_000).toISOString();
}

export default async function AdminMentorsPage() {
  const { supabase } = await requireProfile(['admin']);
  const [{ data: slotRows }, { data: mentorRows }, { data: pricedCourses }] = await Promise.all([
    supabase
      .from('mentor_slots')
      .select('id, mentor_id, starts_at, duration_min, booked_by, note, meeting_url, mentor:mentors(id, name, title, company), booker:profiles(id, full_name, email)')
      .gte('starts_at', getYesterdayIso())
      .order('starts_at')
      .limit(200),
    supabase.from('mentors').select('*').order('name'),
    supabase.from('courses').select('id, title').eq('status', 'published').not('price_paise', 'is', null).order('title'),
  ]);

  const slots = (slotRows ?? []) as unknown as MentorSlot[];
  const mentors = (mentorRows ?? []) as Mentor[];
  const booked = slots.filter((x) => x.booked_by);

  return (
    <>
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            <span>Mentors &amp; 1:1 slots</span>
            {booked.length > 0 && <span className="pill pill-blue">{booked.length} booked</span>}
          </span>
        }
        subtitle="Open bookable time slots, add meeting links to booked sessions, and manage mentors. Times are IST."
      />

      <section className="mb-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          <h2 className="text-[20px] font-extrabold text-ink">Upcoming slots ({slots.length})</h2>
          {slots.length === 0 ? (
            <EmptyState title="No slots yet">Open a few times with the form so students can book.</EmptyState>
          ) : (
            <Card className="divide-y divide-line overflow-hidden p-0">
              {slots.map((x) => (
                <div key={x.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-ink">{x.mentor?.name} · <span className="font-semibold text-muted">{istDate(x.starts_at)} · {x.duration_min} min</span></p>
                    {x.booked_by ? (
                      <p className="text-[13px] text-ink-soft">
                        <span className="pill pill-blue mr-1.5">Booked</span>
                        {x.booker?.full_name || x.booker?.email}{x.note ? ` — “${x.note}”` : ''}
                      </p>
                    ) : (
                      <span className="pill pill-mint">Open</span>
                    )}
                  </div>
                  {x.booked_by ? (
                    <form action={setSlotLink} className="flex gap-2 sm:w-[320px]">
                      <input type="hidden" name="id" value={x.id} />
                      <Input name="meeting_url" type="url" defaultValue={x.meeting_url ?? ''} placeholder="https://meet.google.com/…" aria-label="Meeting link" />
                      <ConfirmButton>Save</ConfirmButton>
                    </form>
                  ) : (
                    <form action={deleteMentorSlot}>
                      <input type="hidden" name="id" value={x.id} />
                      <ConfirmButton variant="danger" confirm="Remove this open slot?">Remove</ConfirmButton>
                    </form>
                  )}
                </div>
              ))}
            </Card>
          )}
        </div>

        <Card className="h-fit p-5">
          <h2 className="mb-4 text-[17px] font-extrabold text-ink">Open slots</h2>
          <ActionForm action={addMentorSlots}>
            <Field label="Mentor" htmlFor="s-mentor" required>
              <select id="s-mentor" name="mentor_id" required className="doodle-input">
                {mentors.filter((m) => m.active).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="First slot (IST)" htmlFor="s-start" required><Input id="s-start" name="starts_at" type="datetime-local" required /></Field>
              <Field label="Minutes" htmlFor="s-dur"><Input id="s-dur" name="duration_min" type="number" min={15} max={180} defaultValue={30} /></Field>
            </div>
            <Field label="Repeat weekly" htmlFor="s-rep" hint="1–12 weeks"><Input id="s-rep" name="repeat_weeks" type="number" min={1} max={12} defaultValue={1} /></Field>
            <Field label="Course Pass session" htmlFor="s-course" hint="Optional">
              <select id="s-course" name="course_id" defaultValue="" className="doodle-input">
                <option value="">Open to everyone (free)</option>
                {(pricedCourses ?? []).map((c) => <option key={c.id} value={c.id}>Course Pass holders of {c.title}</option>)}
              </select>
            </Field>
            <SubmitButton>Add slots</SubmitButton>
          </ActionForm>
        </Card>
      </section>

      {/* Grid: Mentor List (Left) + Add Mentor Form (Right) */}
      <div className="grid gap-8 lg:grid-cols-[1fr_380px] items-start">
        {/* Mentor Directory */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-extrabold text-ink flex items-center gap-2">
            <Users className="h-5 w-5 text-blue" />
            Mentor Roster ({mentors.length})
          </h2>

          <Card className="divide-y divide-ink/10 bg-white shadow-sm overflow-hidden">
            {mentors.map((m) => (
              <div key={m.id} className="flex items-center justify-between gap-3 p-4 hover:bg-paper-50 transition-colors">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-extrabold text-[15px] text-ink">{m.name}</p>
                    {!m.active && (
                      <span className="pill-tag bg-paper-2 text-muted text-[10.5px]">Hidden</span>
                    )}
                  </div>
                  <p className="text-[12.5px] text-muted">
                    {[m.title, m.company].filter(Boolean).join(' @ ')}
                    {m.price_inr && ` · ₹${m.price_inr.toLocaleString('en-IN')}`}
                  </p>
                </div>

                <form action={setMentorActive}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="active" value={m.active ? '0' : '1'} />
                  <ConfirmButton size="sm" variant={m.active ? 'default' : 'primary'} className="text-[12px]">
                    {m.active ? <><EyeOff className="h-3.5 w-3.5 inline mr-1" /> Hide</> : <><Eye className="h-3.5 w-3.5 inline mr-1" /> Make Visible</>}
                  </ConfirmButton>
                </form>
              </div>
            ))}
            {mentors.length === 0 && (
              <div className="p-6 text-center text-muted text-[14px]">No mentors added yet.</div>
            )}
          </Card>
        </section>

        {/* Add Mentor Form */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-extrabold text-ink flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-mint-dark" />
            Add New Mentor
          </h2>

          <Card className="p-5 sm:p-6 bg-sun-soft border border-line shadow-soft-sm">
            <ActionForm action={addMentor} className="space-y-4">
              <Field label="Full Name" htmlFor="m-name" required>
                <Input id="m-name" name="name" required placeholder="e.g. Dr. Ramesh Kumar" />
              </Field>

              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Job Title" htmlFor="m-title">
                  <Input id="m-title" name="title" placeholder="e.g. Principal Engineer" />
                </Field>
                <Field label="Company" htmlFor="m-company">
                  <Input id="m-company" name="company" placeholder="e.g. Google" />
                </Field>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Experience (Years)" htmlFor="m-years">
                  <Input id="m-years" name="experience_years" type="number" min={0} placeholder="8" />
                </Field>
                <Field label="Session Fee (₹)" htmlFor="m-price">
                  <Input id="m-price" name="price_inr" type="number" min={0} placeholder="799" />
                </Field>
              </div>

              <Field label="Skills & Specialties" htmlFor="m-skills" hint="Comma-separated">
                <Input id="m-skills" name="skills" placeholder="System Design, React, Careers" />
              </Field>

              <Field label="Short Bio" htmlFor="m-bio">
                <Textarea id="m-bio" name="bio" rows={3} placeholder="Background, achievements, and mentorship philosophy..." />
              </Field>

              <div className="pt-2">
                <SubmitButton variant="primary" className="w-full shadow-soft-sm">
                  Save Mentor
                </SubmitButton>
              </div>
            </ActionForm>
          </Card>
        </section>
      </div>
    </>
  );
}
