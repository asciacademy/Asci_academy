import Link from 'next/link';
import { CheckCircle2, PenTool, ShieldCheck, Users } from 'lucide-react';
import { ActionForm, SubmitButton } from '@/components/forms';
import { Field, Input, Notice, StatusBadge, Textarea } from '@/components/ui';
import { PaperCard, SectionHeading } from '@/components/tactile';
import { requireProfile } from '@/lib/auth';
import { applyToTeach } from '@/lib/course-actions';
import type { InstructorApplication } from '@/lib/types';

export const metadata = {
  title: 'Teach on ASCI | Dashboard',
  description: 'Apply to teach and build courses in the ASCI studio.',
};

const STEPS = [
  { icon: PenTool, title: 'Apply', body: 'Tell us what you would teach and share a sample of your work.' },
  { icon: ShieldCheck, title: 'Get approved', body: 'The ASCI team reviews every application by hand.' },
  { icon: Users, title: 'Build and publish', body: 'Create modules and lessons in the studio. We review each course before it goes live.' },
];

export default async function DashboardTeachPage() {
  const { supabase, profile } = await requireProfile();
  const { data: application } = await supabase
    .from('instructor_applications')
    .select('*')
    .eq('user_id', profile.id)
    .maybeSingle<InstructorApplication>();

  let panel: React.ReactNode;
  if (profile.role === 'instructor' || profile.role === 'admin') {
    panel = (
      <div className="space-y-3">
        <p className="text-[15px] text-[var(--tl-ink-soft)]">You can already create courses.</p>
        <Link href="/dashboard/studio" className="tl-btn tl-btn-primary w-full">Open the studio</Link>
      </div>
    );
  } else if (profile.role !== 'student') {
    panel = (
      <p className="text-[15px] text-[var(--tl-ink-soft)]">
        Instructor applications are open to student accounts. Recruiter accounts can&apos;t apply.
      </p>
    );
  } else if (application && application.status !== 'rejected') {
    panel = (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-bold text-[var(--tl-ink)]">Your application</span>
          <StatusBadge status={application.status} />
        </div>
        <p className="text-[14.5px] text-[var(--tl-ink-soft)]">
          We&apos;ll notify you when the ASCI team has reviewed it.
        </p>
        <p className="rounded-xl border border-[var(--tl-rule)] bg-[var(--tl-paper)] p-3 text-[13.5px] text-[var(--tl-ink-soft)]">
          {application.expertise}
        </p>
      </div>
    );
  } else {
    panel = (
      <ActionForm action={applyToTeach}>
        {application?.status === 'rejected' && (
          <Notice tone="error">
            Your last application wasn&apos;t approved{application.review_note ? `: ${application.review_note}` : '.'} You can update it and apply again.
          </Notice>
        )}
        <Field label="What would you teach?" htmlFor="expertise" required hint="10–1000 characters">
          <Textarea
            id="expertise"
            name="expertise"
            required
            minLength={10}
            maxLength={1000}
            defaultValue={application?.expertise ?? ''}
            placeholder="e.g. React for beginners — I've built three production apps and mentor juniors at work."
          />
        </Field>
        <Field label="Sample of your work" htmlFor="sample_url" hint="Optional">
          <Input
            id="sample_url"
            name="sample_url"
            type="url"
            placeholder="https://github.com/you or a talk / blog / video"
            defaultValue={application?.sample_url ?? ''}
          />
        </Field>
        <Field label="Why do you want to teach?" htmlFor="motivation" hint="Optional">
          <Textarea id="motivation" name="motivation" rows={3} maxLength={2000} defaultValue={application?.motivation ?? ''} />
        </Field>
        <SubmitButton className="w-full">Send application</SubmitButton>
      </ActionForm>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
      <div>
        <SectionHeading
          as="h1"
          note="Teach on ASCI Academy"
          title={
            <>
              Share what you know with{' '}
              <span className="text-[#0D6EFD]">future engineers</span>
            </>
          }
          subtitle="ASCI courses are free to watch and read for every student. You build the course in our studio; we review it for quality before it goes live."
        />

        <ol className="mt-10 space-y-5">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <PaperCard className="flex gap-4 p-4 sm:p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--tl-blue)]/20 bg-[var(--tl-blue-soft)] text-[var(--tl-blue)]">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[16px] font-bold text-[var(--tl-ink)]">{i + 1}. {s.title}</p>
                  <p className="mt-0.5 text-[14.5px] leading-relaxed text-[var(--tl-ink-soft)]">{s.body}</p>
                </div>
              </PaperCard>
            </li>
          ))}
        </ol>

        <ul className="mt-8 space-y-2.5 text-[14.5px] text-[var(--tl-ink-soft)]">
          {[
            'Video lessons from YouTube or Vimeo links',
            'Written lessons in Markdown with syntax-highlighted code blocks',
            'Browser-runnable Python & JS exercises with automated assertions',
            'Set the Course Pass price inside the approved range for your course level',
          ].map((x) => (
            <li key={x} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </div>

      <aside className="self-start lg:sticky lg:top-24">
        <PaperCard accentCorner="blue" className="p-6">
          <h2 className="mb-4 text-[19px] font-bold text-[var(--tl-ink)]">Apply to teach</h2>
          {panel}
        </PaperCard>
      </aside>
    </div>
  );
}
