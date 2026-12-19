import Link from 'next/link';
import { CheckCircle2, PenTool, ShieldCheck, Users } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { ActionForm, SubmitButton } from '@/components/forms';
import { Field, Input, Notice, StatusBadge, Textarea } from '@/components/ui';
import { getSession } from '@/lib/auth';
import { applyToTeach } from '@/lib/course-actions';
import type { InstructorApplication } from '@/lib/types';

export const metadata = {
  title: 'Teach on ASCI',
  description: 'Share what you know. Build a free course for students on ASCI Academy.',
};

const STEPS = [
  { icon: PenTool, title: 'Apply', body: 'Tell us what you would teach and share a sample of your work.' },
  { icon: ShieldCheck, title: 'Get approved', body: 'The ASCI team reviews every application by hand.' },
  { icon: Users, title: 'Build and publish', body: 'Create modules and lessons in the studio. We review each course before it goes live.' },
];

export default async function TeachPage() {
  const { supabase, userId, profile } = await getSession();
  const { data: application } = userId
    ? await supabase.from('instructor_applications').select('*').eq('user_id', userId).maybeSingle<InstructorApplication>()
    : { data: null };

  let panel: React.ReactNode;
  if (!userId) {
    panel = (
      <div className="space-y-3">
        <p className="text-[15px] text-[var(--ds-text-muted)]">Sign in with your student account to apply.</p>
        <Link
          href="/auth/login?next=/teach"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--ds-primary-hover)]"
        >
          Sign in to apply
        </Link>
        <Link
          href="/auth/signup"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-5 text-sm font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
        >
          Create an account
        </Link>
      </div>
    );
  } else if (profile?.role === 'instructor' || profile?.role === 'admin') {
    panel = (
      <div className="space-y-3">
        <p className="text-[15px] text-[var(--ds-text-muted)]">You can already create courses.</p>
        <Link
          href="/dashboard/studio"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--ds-primary-hover)]"
        >
          Open the studio
        </Link>
      </div>
    );
  } else if (profile?.role !== 'student') {
    panel = <p className="text-[15px] text-[var(--ds-text-muted)]">Instructor applications are open to student accounts. Recruiter accounts can&apos;t apply.</p>;
  } else if (application && application.status !== 'rejected') {
    panel = (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-bold text-[var(--ds-heading)]">Your application</span>
          <StatusBadge status={application.status} />
        </div>
        <p className="text-[14.5px] text-[var(--ds-text-muted)]">We&apos;ll notify you when the ASCI team has reviewed it.</p>
        <p className="rounded-xl border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-3 text-[13.5px] text-[var(--ds-text-muted)]">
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
    <PublicShell>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div>
          <span className="inline-flex items-center rounded-full bg-[var(--ds-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--ds-primary)]">
            Teach on ASCI Academy
          </span>
          <h1 className="us-section-accent font-display mt-3 text-3xl font-bold leading-tight text-[var(--ds-heading)] sm:text-4xl">
            Share what you know with{' '}
            <span className="text-[var(--ds-primary)]">CS learners</span>
          </h1>
          <p className="mt-3 max-w-[60ch] pl-3.5 text-[15.5px] leading-relaxed text-[var(--ds-text-muted)]">
            ASCI core courses are free to read for every student. You author structured modules in our studio; our team reviews each course before it goes live.
          </p>

          <ol className="mt-8 space-y-4">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <div className="us-card flex gap-4 p-4 sm:p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#BFDBFE] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[16px] font-bold text-[var(--ds-heading)]">{i + 1}. {s.title}</p>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-[var(--ds-text-muted)]">{s.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <ul className="mt-8 space-y-2.5 text-[14.5px] text-[var(--ds-text-muted)]">
            {[
              'Video lessons from YouTube or Vimeo links',
              'Written lessons in Markdown with syntax-highlighted code blocks',
              'Browser-runnable Python & JS exercises with automated assertions',
              'Set the Course Pass price inside the approved range for your course level',
            ].map((x) => (
              <li key={x} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13px] text-[var(--ds-text-muted)]">Instructors are not paid through the platform yet.</p>
        </div>

        <aside className="self-start lg:sticky lg:top-24">
          <div className="us-card p-6">
            <h2 className="font-display mb-4 text-[19px] font-bold text-[var(--ds-heading)]">Apply to teach</h2>
            {panel}
          </div>
        </aside>
      </div>
    </PublicShell>
  );
}
