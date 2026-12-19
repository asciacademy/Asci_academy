import { cache } from 'react';
import Link from 'next/link';
import {
  Award, BarChart3, BookOpen, CheckCircle2, ChevronDown, Clock, Code2, FileText, ListChecks, Lock, PlayCircle, Users,
} from 'lucide-react';
import { CourseDetailView } from '@/components/learn/course-detail-view';
import { CourseCover, LearnProgress } from '@/components/learn/CourseCard';
import Markdown from '@/components/Markdown';
import { Notice } from '@/components/ui';
import ClearErrorParam from '@/components/learn/ClearErrorParam';
import BuyPassButton from '@/components/learn/BuyPassButton';
import { Breadcrumbs, PaperCard, SketchBorder, SketchCheckmark } from '@/components/tactile';
import { paymentsEnabled } from '@/lib/payments';
import { istDate } from '@/lib/live';
import { getSession } from '@/lib/auth';
import { enrollInCourse } from '@/lib/course-actions';
import { LEVEL_LABEL, LESSON_KIND_LABEL, formatMinutes, formatPaise, orderLessons } from '@/lib/courses';
import { getFallbackCourseDetail } from '@/lib/courses-fallback';
import { getCurriculumCourseBySlug } from '@/lib/curriculum-data';
import type { Course, CourseModule, Lesson } from '@/lib/types';

export const loadCourseBySlug = cache(async (slug: string) => {
  try {
    const { supabase, userId, profile } = await getSession();
    const { data: course } = await supabase
      .from('courses')
      .select('*, topic:topics(id, slug, name)')
      .eq('slug', slug)
      .maybeSingle<Course>();
    if (course) {
      const [{ data: modules }, { data: lessons }, enrollment, progress, pass, cert, live] = await Promise.all([
        supabase.from('course_modules').select('id, course_id, title, position').eq('course_id', course.id).order('position'),
        supabase.from('lessons').select('id, course_id, module_id, title, kind, position, required, est_minutes').eq('course_id', course.id),
        userId
          ? supabase.from('enrollments').select('completed_at, last_lesson_id').eq('course_id', course.id).eq('user_id', userId).maybeSingle()
          : Promise.resolve({ data: null }),
        userId
          ? supabase.from('lesson_progress').select('lesson_id').eq('course_id', course.id).eq('user_id', userId)
          : Promise.resolve({ data: [] as { lesson_id: string }[] }),
        userId
          ? supabase.from('course_passes').select('id').eq('course_id', course.id).eq('user_id', userId).eq('status', 'paid').maybeSingle()
          : Promise.resolve({ data: null }),
        userId
          ? supabase.from('certificates').select('code, revoked_at').eq('kind', 'course').eq('course_id', course.id).eq('user_id', userId).maybeSingle()
          : Promise.resolve({ data: null }),
        userId
          ? supabase.from('live_classes').select('id, title, starts_at, pass_only').eq('course_id', course.id).eq('status', 'scheduled').gte('starts_at', new Date().toISOString()).order('starts_at').limit(3)
          : Promise.resolve({ data: [] as { id: string; title: string; starts_at: string; pass_only: boolean }[] }),
      ]);
      if ((lessons ?? []).length > 0 || (modules ?? []).length > 0) {
        return {
          course,
          modules: (modules ?? []) as CourseModule[],
          lessons: (lessons ?? []) as Lesson[],
          enrollment: enrollment.data,
          done: new Set((progress.data ?? []).map((p) => p.lesson_id)),
          signedIn: Boolean(userId),
          canEdit: Boolean(profile && (profile.role === 'admin' || course.instructor_id === profile.id)),
          certificate: cert.data && !cert.data.revoked_at ? cert.data.code : null,
          hasPass: Boolean(pass.data),
          liveClasses: live.data ?? [],
          isPreviewCatalog: false,
        };
      }
    }
  } catch {
    // Fall back to repository curriculum when offline or unseeded.
  }
  const fb = getFallbackCourseDetail(slug);
  if (!fb) return null;
  return {
    ...fb,
    enrollment: null,
    done: new Set<string>(),
    signedIn: false,
    canEdit: false,
    certificate: null,
    hasPass: false,
    liveClasses: [] as { id: string; title: string; starts_at: string; pass_only: boolean }[],
    isPreviewCatalog: true,
  };
});

export async function getCourseMetadata(slug: string) {
  const data = await loadCourseBySlug(slug);
  if (data) {
    return { title: data.course.title, description: data.course.subtitle ?? data.course.description?.slice(0, 160) ?? undefined };
  }
  const curriculum = getCurriculumCourseBySlug(slug);
  if (curriculum) {
    return { title: curriculum.title, description: curriculum.description };
  }
  return { title: 'Course not found' };
}

export function CourseDetailBody({
  data,
  error,
  coursesHref = '/courses',
  practiceHref = '/practice',
}: {
  data: NonNullable<Awaited<ReturnType<typeof loadCourseBySlug>>>;
  error?: string;
  coursesHref?: string;
  practiceHref?: string;
}) {
  const { course, modules, lessons, enrollment, done, signedIn, canEdit, certificate, hasPass, liveClasses, isPreviewCatalog } = data;
  const ordered = orderLessons(modules, lessons);
  const minutes = lessons.reduce((n, l) => n + (l.est_minutes ?? 0), 0);
  const required = lessons.filter((l) => l.required);
  const progress = required.length ? (required.filter((l) => done.has(l.id)).length / required.length) * 100 : 0;
  const price = formatPaise(course.price_paise);

  const cta = isPreviewCatalog ? (
    <div className="space-y-2.5">
      <Link
        href={practiceHref}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white shadow-[0_3px_10px_-3px_rgba(0,115,230,0.45)] transition-colors hover:bg-[var(--ds-primary-hover)]"
      >
        <Code2 className="h-4 w-4" aria-hidden="true" /> Try coding labs now
      </Link>
      {!signedIn && (
        <Link
          href="/auth/signup"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-5 text-sm font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-primary)]"
        >
          Create a free account
        </Link>
      )}
    </div>
  ) : !signedIn ? (
    <div className="space-y-2.5">
      <Link
        href={`/auth/login?next=${encodeURIComponent(`${coursesHref}/${course.slug}`)}`}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white shadow-[0_3px_10px_-3px_rgba(0,115,230,0.45)] transition-colors hover:bg-[var(--ds-primary-hover)]"
      >
        Sign in to start — free
      </Link>
      <Link
        href="/auth/signup"
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-5 text-sm font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-primary)]"
      >
        Create a free account
      </Link>
    </div>
  ) : enrollment ? (
    <Link
      href={`/learn/${course.slug}`}
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white shadow-[0_3px_10px_-3px_rgba(0,115,230,0.45)] transition-colors hover:bg-[var(--ds-primary-hover)]"
    >
      <PlayCircle className="h-5 w-5" aria-hidden="true" /> {enrollment.completed_at ? 'Review course' : done.size ? 'Continue learning' : 'Start learning'}
    </Link>
  ) : course.status === 'published' && lessons.length > 0 ? (
    <form action={enrollInCourse}>
      <input type="hidden" name="course_id" value={course.id} />
      <input type="hidden" name="slug" value={course.slug} />
      <button
        type="submit"
        className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white shadow-[0_3px_10px_-3px_rgba(0,115,230,0.45)] transition-colors hover:bg-[var(--ds-primary-hover)]"
      >
        <PlayCircle className="h-5 w-5" aria-hidden="true" /> Start learning — free
      </button>
    </form>
  ) : canEdit ? (
    <Link
      href={`/learn/${course.slug}`}
      className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-5 text-sm font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
    >
      Preview lessons
    </Link>
  ) : null;

  return (
    <>
      {course.status !== 'published' && (
        <Notice tone="info" className="mb-6">
          This course is <strong>{course.status}</strong> and only visible to you{canEdit ? ' and the ASCI team' : ''}.{' '}
          {canEdit && <Link href={`/studio/courses/${course.id}`} className="underline">Edit in studio</Link>}
        </Notice>
      )}
      {error && <><ClearErrorParam /><Notice tone="error" className="mb-6">{error}</Notice></>}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <Breadcrumbs items={[{ label: 'Courses', href: coursesHref }, { label: course.title }]} />

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {course.topic && <SketchBorder tone="blue">{course.topic.name}</SketchBorder>}
            <SketchBorder tone="paper">{LEVEL_LABEL[course.level]}</SketchBorder>
            {course.instructor_name && (
              <span className="text-[13px] font-medium text-[var(--tl-ink-muted)]">
                by <strong className="font-semibold text-[var(--tl-ink)]">{course.instructor_name}</strong>
              </span>
            )}
          </div>

          <h1 className="font-display mt-4 text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ds-heading)]">{course.title}</h1>
          {course.subtitle && <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-[var(--ds-text-muted)]">{course.subtitle}</p>}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] font-medium text-[var(--ds-text-muted)]">
            <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-[var(--ds-primary)]" /> {lessons.length} lessons</span>
            {minutes > 0 && <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-[var(--ds-primary)]" /> {formatMinutes(minutes)}</span>}
            <span className="inline-flex items-center gap-1.5"><BarChart3 className="h-4 w-4 text-[var(--ds-primary)]" /> {LEVEL_LABEL[course.level]}</span>
            {course.enrolled_count > 0 && <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-[var(--ds-primary)]" /> {course.enrolled_count} enrolled</span>}
          </div>

          {course.outcomes.length > 0 && (
            <PaperCard className="mt-8 border-[#BFDBFE] bg-[var(--ds-primary-soft)]/70 p-6">
              <h2 className="font-display text-[17px] font-bold text-[var(--ds-heading)]">What you’ll learn</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-[14px] leading-snug text-[var(--ds-text)]">
                    <SketchCheckmark className="mt-0.5 text-[#059669]" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </PaperCard>
          )}

          {course.description && (
            <section className="mt-8">
              <h2 className="font-display text-[20px] font-bold text-[var(--ds-heading)]">About this course</h2>
              <div className="mt-3"><Markdown>{course.description}</Markdown></div>
            </section>
          )}

          {course.prerequisites.length > 0 && (
            <section className="mt-8">
              <h2 className="font-display text-[20px] font-bold text-[var(--ds-heading)]">Prerequisites</h2>
              <ul className="mt-3 space-y-2 text-[15px] text-[var(--ds-text-muted)]">
                {course.prerequisites.map((p) => (
                  <li key={p} className="flex items-start gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--ds-primary)]" /><span>{p}</span></li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-10">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="us-section-accent font-display text-[20px] font-bold text-[var(--ds-heading)]">Syllabus</h2>
              <span className="font-mono text-[13px] font-medium text-[var(--ds-text-muted)]">
                {modules.length} {modules.length === 1 ? 'module' : 'modules'} · {ordered.length} lessons
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {modules.map((m, mi) => {
                const items = ordered.filter((l) => l.module_id === m.id);
                const modMins = items.reduce((n, l) => n + (l.est_minutes ?? 0), 0);
                return (
                  <details key={m.id} open={mi === 0} className="us-card group overflow-hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[var(--ds-primary-soft)]/50">
                      <span className="flex items-center gap-3 text-[15.5px] font-bold text-[var(--ds-heading)]">
                        <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ds-primary)] transition-transform group-open:rotate-180" />
                        <span>{mi + 1}. {m.title}</span>
                      </span>
                      <span className="font-mono shrink-0 text-[12.5px] font-medium text-[var(--ds-text-muted)]">
                        {items.length} {items.length === 1 ? 'lesson' : 'lessons'}{modMins > 0 ? ` · ${formatMinutes(modMins)}` : ''}
                      </span>
                    </summary>
                    <ul className="divide-y divide-[var(--ds-border)] border-t border-[var(--ds-border)]">
                      {items.map((l) => {
                        const KindIcon = l.kind === 'video' ? PlayCircle : l.kind === 'quiz' ? ListChecks : l.kind === 'code' ? Code2 : FileText;
                        const gated = course.price_paise != null && !hasPass && !canEdit && (l.kind === 'quiz' || l.kind === 'code');
                        const row = (
                          <span className="flex items-center gap-3 px-5 py-3 text-[14px]">
                            {done.has(l.id) ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                            ) : gated ? (
                              <Lock className="h-4 w-4 shrink-0 text-[var(--ds-primary)]" />
                            ) : (
                              <KindIcon className="h-4 w-4 shrink-0 text-[var(--ds-text-muted)]" />
                            )}
                            <span className="min-w-0 flex-1 text-[var(--ds-text)]">{l.title}</span>
                            <span className="font-mono shrink-0 text-[12px] text-[var(--ds-text-muted)]">
                              {LESSON_KIND_LABEL[l.kind]}{l.est_minutes ? ` · ${l.est_minutes} min` : ''}
                            </span>
                          </span>
                        );
                        return (
                          <li key={l.id}>
                            {(enrollment || canEdit) ? (
                              <Link href={`/learn/${course.slug}/${l.id}`} className="block transition-colors hover:bg-[var(--ds-primary-soft)]/50">{row}</Link>
                            ) : row}
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="us-card overflow-hidden">
            <CourseCover course={course} className="rounded-none border-b border-[var(--ds-border)]" />
            <div className="space-y-4 p-6">
              {enrollment && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[12.5px] font-semibold">
                    <span className="text-[var(--ds-text-muted)]">Your progress</span>
                    <span className="font-mono text-[var(--ds-primary)]">{Math.round(progress)}%</span>
                  </div>
                  <LearnProgress value={progress} />
                </div>
              )}

              {cta}

              {certificate && (
                <Link href={`/verify/${certificate}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-[var(--ds-success)]/40 bg-[var(--ds-success-soft)] px-4 py-2.5 text-[13.5px] font-semibold text-[var(--ds-success)] transition-opacity hover:opacity-90">
                  <Award className="h-4 w-4" /> View your certificate
                </Link>
              )}

              <div className="border-t border-[var(--ds-border)] pt-4">
                {price ? (
                  hasPass ? (
                    <p className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#047857]">
                      <CheckCircle2 className="h-4 w-4" /> Course Pass unlocked
                    </p>
                  ) : (
                    <>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[14px] font-semibold text-[var(--ds-heading)]">Course Pass</span>
                        <span className="font-mono text-[20px] font-bold text-[var(--ds-heading)]">{price}</span>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ds-text-muted)]">
                        One-time unlock for this course: quizzes, coding exercises, PDFs, a 1:1 mentor session and the certificate.
                      </p>
                      <div className="mt-3">
                        {!signedIn ? (
                          <Link href={`/auth/login?next=${encodeURIComponent(`${coursesHref}/${course.slug}`)}`}
                            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-5 text-sm font-semibold text-[var(--ds-heading)] hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]">
                            <Lock className="h-4 w-4" /> Sign in to unlock ({price})
                          </Link>
                        ) : paymentsEnabled ? (
                          <BuyPassButton courseId={course.id} label={`Unlock Course Pass · ${price}`} />
                        ) : (
                          <p className="rounded-xl border border-[var(--ds-border)] bg-[var(--ds-primary-soft)]/70 px-3 py-2 text-[12.5px] text-[var(--ds-text-muted)]">
                            Course Pass checkout will open here once payments are active.
                          </p>
                        )}
                      </div>
                    </>
                  )
                ) : (
                  <p className="text-[13px] leading-relaxed text-[var(--ds-text-muted)]">
                    Every lesson, quiz and exercise in this course is free once you sign in.
                  </p>
                )}
              </div>

              {liveClasses.length > 0 && (
                <div className="border-t border-[var(--ds-border)] pt-4">
                  <p className="text-xs font-semibold text-[var(--ds-text-muted)]">Upcoming live classes</p>
                  <ul className="mt-2.5 space-y-2">
                    {liveClasses.map((lc) => (
                      <li key={lc.id}>
                        <Link href="/dashboard/live-classes" className="block rounded-xl border border-[var(--ds-border)] bg-[var(--ds-primary-soft)]/60 px-3 py-2 text-[13px] transition-colors hover:border-[var(--ds-primary)]/50">
                          <span className="block font-semibold text-[var(--ds-heading)]">{lc.title}</span>
                          <span className="mt-0.5 block text-[12px] text-[var(--ds-text-muted)]">{istDate(lc.starts_at)}{lc.pass_only ? ' · Pass only' : ''}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

export { CourseDetailView, getCurriculumCourseBySlug };
