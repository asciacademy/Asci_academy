import { Card, EmptyState, Field, Input, Textarea } from '@/components/ui';
import { ActionForm, ConfirmButton, SubmitButton } from '@/components/forms';
import { cancelLiveClass, createLiveClass, setClassRecording, setLiveClassLink } from '@/app/dashboard/actions';
import { classState, istDate } from '@/lib/live';
import type { LiveClass } from '@/lib/types';

/** Schedule + manage live classes. Admins see every class; instructors only their courses' (filtered by the page, enforced by RLS). */
export default function ClassManager({
  classes,
  links,
  recordings,
  courses,
  courseRequired,
}: {
  classes: LiveClass[];
  links: Map<string, string>;
  recordings: Map<string, string>;
  courses: { id: string; title: string }[];
  courseRequired: boolean;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <section className="space-y-3">
        {!classes.length ? (
          <EmptyState title="No classes yet">Schedule the first one with the form.</EmptyState>
        ) : (
          classes.map((c) => {
            const st = classState(c);
            return (
              <Card key={c.id} className="space-y-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-extrabold text-ink">{c.title}</p>
                    <p className="text-[13px] text-muted">
                      {istDate(c.starts_at)} · {c.duration_min} min · {c.registered_count}{c.capacity ? `/${c.capacity}` : ''} registered
                      {c.course && ` · ${c.course.title}`}{c.pass_only && ' · Course Pass only'}
                    </p>
                  </div>
                  <span className={`pill ${st.tone}`}>{st.label}</span>
                </div>
                {c.status === 'scheduled' && !st.past && (
                  <div className="flex flex-wrap items-center gap-2">
                    <form action={setLiveClassLink} className="flex min-w-0 flex-1 gap-2">
                      <input type="hidden" name="id" value={c.id} />
                      <Input name="meeting_url" type="url" defaultValue={links.get(c.id) ?? ''} placeholder="https://meet.google.com/…" aria-label="Meeting link" />
                      <ConfirmButton>Save link</ConfirmButton>
                    </form>
                    <form action={cancelLiveClass}>
                      <input type="hidden" name="id" value={c.id} />
                      <ConfirmButton variant="danger" confirm="Cancel this class? Registered students are notified.">Cancel class</ConfirmButton>
                    </form>
                  </div>
                )}
                {c.status === 'scheduled' && (
                  <form action={setClassRecording} className="flex flex-wrap gap-2">
                    <input type="hidden" name="id" value={c.id} />
                    <Input name="recording_url" type="url" defaultValue={recordings.get(c.id) ?? ''} placeholder="Recording: YouTube or Vimeo link" aria-label="Recording link" className="min-w-0 flex-1" />
                    <ConfirmButton>Save recording</ConfirmButton>
                  </form>
                )}
              </Card>
            );
          })
        )}
      </section>

      <Card className="h-fit p-5">
        <h2 className="mb-4 text-[17px] font-extrabold text-ink">Schedule a class</h2>
        <ActionForm action={createLiveClass}>
          <Field label="Title" htmlFor="lc-title" required><Input id="lc-title" name="title" required minLength={3} maxLength={160} /></Field>
          <Field label="Course" htmlFor="lc-course" required={courseRequired} hint={courseRequired ? undefined : 'Optional'}>
            <select id="lc-course" name="course_id" required={courseRequired} defaultValue="" className="doodle-input">
              {!courseRequired && <option value="">Not linked to a course</option>}
              {courseRequired && <option value="" disabled>Choose a course</option>}
              {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </Field>
          <label className="flex items-center gap-2 text-[14px] font-semibold text-navy">
            <input type="checkbox" name="pass_only" className="h-4 w-4 accent-[var(--color-blue)]" />
            Course Pass holders only
          </label>
          {!courseRequired && <Field label="Instructor" htmlFor="lc-inst"><Input id="lc-inst" name="instructor" maxLength={120} /></Field>}
          <Field label="Topic" htmlFor="lc-topic" hint="e.g. DSA, React"><Input id="lc-topic" name="topic" maxLength={60} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Starts (IST)" htmlFor="lc-start" required><Input id="lc-start" name="starts_at" type="datetime-local" required /></Field>
            <Field label="Minutes" htmlFor="lc-dur"><Input id="lc-dur" name="duration_min" type="number" min={15} max={480} defaultValue={60} /></Field>
          </div>
          <Field label="Capacity" htmlFor="lc-cap" hint="blank = unlimited"><Input id="lc-cap" name="capacity" type="number" min={1} /></Field>
          <Field label="Meeting link" htmlFor="lc-url" hint="can add later"><Input id="lc-url" name="meeting_url" type="url" placeholder="https://" /></Field>
          <Field label="Description" htmlFor="lc-desc"><Textarea id="lc-desc" name="description" rows={3} maxLength={4000} /></Field>
          <SubmitButton>Schedule class</SubmitButton>
        </ActionForm>
      </Card>
    </div>
  );
}
