import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Code2, FileText, ListChecks, ListOrdered, Lock, PlayCircle } from 'lucide-react';
import Logo from '@/components/Logo';
import Markdown from '@/components/Markdown';
import { LearnProgress } from '@/components/learn/CourseCard';
import { requireProfile } from '@/lib/auth';
import { LESSON_KIND_LABEL, formatPaise, orderLessons, videoEmbedUrl } from '@/lib/courses';
import type { Course, CourseModule, Lesson } from '@/lib/types';
import LessonKeys from './LessonKeys';
import MarkCompleteButton from './MarkCompleteButton';
import RememberLesson from './RememberLesson';
import QuizRunner, { type RunnerQuestion } from './QuizRunner';
import CodeRunner from './CodeRunner';
import LessonDownloads from './LessonDownloads';
import LessonAssistantRail from './LessonAssistantRail';
import BuyPassButton from '@/components/learn/BuyPassButton';
import { paymentsEnabled } from '@/lib/payments';
import type { TestCase } from '@/lib/run-code';

/** Fisher–Yates; used when an instructor turns on shuffling. */
function shuffled<T>(items: T[]) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Params = Promise<{ slug: string; lessonId: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { lessonId } = await params;
  const { supabase } = await requireProfile();
  const { data } = await supabase.from('lessons').select('title').eq('id', lessonId).maybeSingle();
  return { title: data?.title ?? 'Lesson' };
}

export default async function LessonPage({ params }: { params: Params }) {
  const { slug, lessonId } = await params;
  const { supabase, profile } = await requireProfile();

  const { data: course } = await supabase
    .from('courses')
    .select('id, slug, title, instructor_id, status, pass_mark, price_paise')
    .eq('slug', slug)
    .maybeSingle<Pick<Course, 'id' | 'slug' | 'title' | 'instructor_id' | 'status' | 'pass_mark' | 'price_paise'>>();
  if (!course) notFound();

  const [{ data: modules }, { data: lessons }, { data: enrollment }, { data: progress }, { data: cert }] = await Promise.all([
    supabase.from('course_modules').select('id, course_id, title, position').eq('course_id', course.id).order('position'),
    supabase.from('lessons').select('id, course_id, module_id, title, kind, position, required, est_minutes, video_url, body_md').eq('course_id', course.id),
    supabase.from('enrollments').select('completed_at').eq('course_id', course.id).eq('user_id', profile.id).maybeSingle(),
    supabase.from('lesson_progress').select('lesson_id').eq('course_id', course.id).eq('user_id', profile.id),
    supabase.from('certificates').select('code, revoked_at').eq('kind', 'course').eq('course_id', course.id).eq('user_id', profile.id).maybeSingle(),
  ]);

  const canEdit = profile.role === 'admin' || course.instructor_id === profile.id;
  const certificate = cert && !cert.revoked_at ? cert.code : null;
  const { data: pass } = course.price_paise != null && !canEdit
    ? await supabase.from('course_passes').select('id').eq('course_id', course.id).eq('user_id', profile.id).eq('status', 'paid').maybeSingle()
    : { data: { id: 'free' } };
  if (!enrollment && !canEdit) redirect(`/courses/${slug}`);

  const mods = (modules ?? []) as CourseModule[];
  const ordered = orderLessons(mods, (lessons ?? []) as Lesson[]);
  const index = ordered.findIndex((l) => l.id === lessonId);
  if (index < 0) notFound();
  const lesson = ordered[index];
  const locked = !pass && (lesson.kind === 'quiz' || lesson.kind === 'code');
  const { data: files } = await supabase.from('lesson_files').select('id, label').eq('lesson_id', lesson.id).order('created_at');
  const prev = ordered[index - 1];
  const next = ordered[index + 1];
  const done = new Set((progress ?? []).map((p) => p.lesson_id));
  const isDone = done.has(lesson.id);
  const required = ordered.filter((l) => l.required);
  const doneReqCount = required.filter((l) => done.has(l.id)).length;
  const pct = required.length ? (doneReqCount / required.length) * 100 : 0;
  const embed = lesson.kind === 'video' ? videoEmbedUrl(lesson.video_url) : null;

  const [{ data: codeProblem }, { data: lastSubmission }] = lesson.kind === 'code'
    ? await Promise.all([
      supabase.from('code_problems').select('language, function_name, starter_code, tests').eq('lesson_id', lesson.id).maybeSingle(),
      supabase.from('code_submissions').select('code, language').eq('lesson_id', lesson.id).eq('user_id', profile.id).order('created_at', { ascending: false }).limit(1).maybeSingle(),
    ])
    : [{ data: null }, { data: null }];

  let quiz: { id: string; max_attempts: number | null; shuffle: boolean } | null = null;
  let quizQuestions: RunnerQuestion[] = [];
  let attempts: { score: number; max_score: number }[] = [];
  if (lesson.kind === 'quiz') {
    const { data } = await supabase.from('quizzes').select('id, max_attempts, shuffle').eq('lesson_id', lesson.id).maybeSingle();
    quiz = data;
    if (quiz) {
      const [{ data: qs }, { data: tries }] = await Promise.all([
        supabase.from('quiz_questions').select('id, kind, prompt_md, options').eq('quiz_id', quiz.id).order('position'),
        supabase.from('quiz_attempts').select('score, max_score').eq('quiz_id', quiz.id).eq('user_id', profile.id),
      ]);
      quizQuestions = (qs ?? []) as RunnerQuestion[];
      if (quiz.shuffle) quizQuestions = shuffled(quizQuestions).map((q) => ({ ...q, options: shuffled(q.options) }));
      attempts = tries ?? [];
    }
  }
  const best = attempts.length
    ? attempts.reduce((b, a) => (a.score / a.max_score > b.score / b.max ? { score: a.score, max: a.max_score } : b), { score: -1, max: 1 })
    : null;
  const moduleTitle = mods.find((m) => m.id === lesson.module_id)?.title;

  const lessonHref = (l: Lesson) => `/learn/${slug}/${l.id}`;

  const syllabus = (
    <ol className="space-y-5">
      {mods.map((m, mi) => {
        const items = ordered.filter((l) => l.module_id === m.id);
        const modDone = items.filter((l) => done.has(l.id)).length;
        return (
          <li key={m.id}>
            <div className="flex items-center justify-between gap-2 px-2">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.07em] text-[var(--tl-ink-muted)]">
                {mi + 1}. {m.title}
              </p>
              <span className="tl-mono text-[11px] font-bold tabular-nums text-[var(--tl-ink-subtle)]">
                {modDone}/{items.length}
              </span>
            </div>
            <ul className="mt-1.5 space-y-0.5">
              {items.map((l) => {
                const current = l.id === lesson.id;
                const KindIcon = l.kind === 'video' ? PlayCircle : l.kind === 'quiz' ? ListChecks : l.kind === 'code' ? Code2 : FileText;
                return (
                  <li key={l.id}>
                    <Link
                      prefetch={false}
                      href={lessonHref(l)}
                      aria-current={current ? 'page' : undefined}
                      className={`flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-[13.5px] leading-snug transition-colors ${
                        current
                          ? 'bg-[var(--ds-primary-soft)] font-bold text-[var(--ds-heading)]'
                          : 'text-[var(--ds-text-muted)] hover:bg-[var(--ds-surface-muted)] hover:text-[var(--ds-heading)]'
                      }`}
                    >
                      {done.has(l.id) ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-label="Completed" />
                      ) : current ? (
                        <KindIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-primary)]" aria-hidden />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-text-muted)]" aria-hidden />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block">{l.title}</span>
                        {l.est_minutes && (
                          <span className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-[var(--ds-text-muted)]">
                            <KindIcon className="h-3 w-3" aria-hidden />
                            {LESSON_KIND_LABEL[l.kind]} · {l.est_minutes} min
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <a
        href="#lesson-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--ds-brand-navy)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to lesson
      </a>
      <LessonKeys prev={prev ? lessonHref(prev) : null} next={next ? lessonHref(next) : null} />
      {enrollment && <RememberLesson courseId={course.id} lessonId={lesson.id} />}

      {/* Top Distraction-Free Lesson Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-[var(--ds-border)] bg-[var(--ds-surface)]/95 px-4 backdrop-blur-md sm:px-6">
        <Link prefetch={false} href="/dashboard/learning" aria-label="My learning" className="shrink-0">
          <Logo size="sm" compact />
        </Link>
        <span className="h-5 w-px bg-[var(--ds-border)]" aria-hidden />
        <Link
          prefetch={false}
          href={`/courses/${slug}`}
          className="min-w-0 flex-1 truncate text-[14.5px] font-bold text-[var(--ds-heading)] transition-colors hover:text-[var(--ds-primary)]"
        >
          {course.title}
        </Link>
        <span className="hidden items-center gap-1.5 font-mono text-[12px] font-semibold tabular-nums text-[var(--ds-text-muted)] md:inline-flex">
          Lesson {index + 1} of {ordered.length}
        </span>
        {enrollment ? (
          <LearnProgress value={pct} className="hidden w-40 sm:block" />
        ) : (
          <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-[var(--ds-text-muted)]">
            Preview
          </span>
        )}
      </header>

      {/* Three-Part Lesson Workspace: Left Curriculum | Center Content | Right Notes & Axel */}
      <div className="mx-auto flex w-full max-w-[1560px] flex-1">
        <aside className="hidden w-[290px] shrink-0 border-r border-[var(--ds-border)] bg-[var(--ds-surface)] lg:block">
          <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto p-4">{syllabus}</div>
        </aside>

        <main id="lesson-main" className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-[820px] rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 shadow-[var(--ds-shadow-sm)] sm:p-8">
            <details className="mb-5 rounded-xl border border-[var(--ds-border)] bg-[var(--ds-canvas)] lg:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-[14px] font-bold text-[var(--ds-heading)] [&::-webkit-details-marker]:hidden">
                <ListOrdered className="h-4 w-4 text-[var(--ds-primary)]" /> Course contents
                <span className="ml-auto font-mono text-[12.5px] font-medium tabular-nums text-[var(--ds-text-muted)]">
                  {index + 1} / {ordered.length}
                </span>
              </summary>
              <div className="border-t border-[var(--ds-border)] p-3">{syllabus}</div>
            </details>

            <p className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ds-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--ds-primary)]">
              {lesson.kind === 'video' ? (
                <PlayCircle className="h-3.5 w-3.5" />
              ) : lesson.kind === 'quiz' ? (
                <ListChecks className="h-3.5 w-3.5" />
              ) : lesson.kind === 'code' ? (
                <Code2 className="h-3.5 w-3.5" />
              ) : (
                <FileText className="h-3.5 w-3.5" />
              )}
              {LESSON_KIND_LABEL[lesson.kind]}
              {moduleTitle ? ` · ${moduleTitle}` : ''}
              {lesson.est_minutes ? ` · ${lesson.est_minutes} min` : ''}
            </p>
            <h1 className="font-display mt-3 text-[clamp(1.65rem,2.6vw,2.2rem)] font-bold leading-tight text-[var(--ds-heading)]">
              {lesson.title}
            </h1>

            {lesson.kind === 'video' && (
              <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-[#1E293B] bg-[#0F172A] shadow-[var(--tl-shadow-md)]">
                {embed ? (
                  <iframe
                    src={embed}
                    title={lesson.title}
                    className="h-full w-full"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <div className="grid h-full place-items-center px-6 text-center text-[14px] text-white/70">
                    This video isn&apos;t available yet.
                  </div>
                )}
              </div>
            )}

            {lesson.body_md ? (
              <article className="tl-card mt-6 bg-white p-6 sm:p-8">
                <div className="max-w-[70ch]">
                  <Markdown>{lesson.body_md}</Markdown>
                </div>
              </article>
            ) : lesson.kind === 'reading' ? (
              <p className="mt-6 text-[15px] text-[var(--tl-ink-muted)]">This lesson has no content yet.</p>
            ) : null}

            {(files ?? []).length > 0 && <LessonDownloads files={files ?? []} locked={!pass} />}

            {locked && (
              <div className="tl-card mt-6 p-6 text-center">
                <Lock className="mx-auto h-8 w-8 text-[var(--tl-ink-subtle)]" aria-hidden />
                <p className="mt-3 text-[17px] font-bold text-[var(--tl-ink)]">
                  This {lesson.kind === 'quiz' ? 'quiz' : 'exercise'} comes with the Course Pass
                </p>
                <p className="mx-auto mt-1 max-w-[440px] text-[14px] text-[var(--tl-ink-muted)]">
                  A one-time unlock for this course: quizzes, coding exercises, PDFs, a 1:1 mentor session and your certificate.
                </p>
                <div className="mx-auto mt-5 max-w-[280px]">
                  {paymentsEnabled ? (
                    <BuyPassButton courseId={course.id} label={`Unlock for ${formatPaise(course.price_paise)}`} />
                  ) : (
                    <p className="text-[13.5px] font-semibold text-[var(--tl-ink-muted)]">The Course Pass is coming soon.</p>
                  )}
                </div>
              </div>
            )}

            {lesson.kind === 'code' && !locked && (
              codeProblem ? (
                <CodeRunner
                  key={lesson.id}
                  lessonId={lesson.id}
                  language={codeProblem.language as 'javascript' | 'python'}
                  fn={codeProblem.function_name}
                  starter={codeProblem.starter_code}
                  initialCode={lastSubmission && lastSubmission.language === codeProblem.language ? lastSubmission.code : null}
                  cases={codeProblem.tests as TestCase[]}
                  canSubmit={Boolean(enrollment) || canEdit}
                  isDone={isDone}
                  nextHref={next ? lessonHref(next) : null}
                />
              ) : (
                <p className="mt-6 text-[15px] text-[var(--tl-ink-muted)]">This exercise isn&apos;t ready yet.</p>
              )
            )}

            {lesson.kind === 'quiz' && !locked && (
              quiz ? (
                <QuizRunner
                  key={quiz.id}
                  quizId={quiz.id}
                  questions={quizQuestions}
                  passMark={course.pass_mark}
                  maxAttempts={quiz.max_attempts}
                  attemptsUsed={attempts.length}
                  bestScore={best}
                  alreadyPassed={isDone}
                  canSubmit={Boolean(enrollment) || canEdit}
                  nextHref={next ? lessonHref(next) : null}
                />
              ) : (
                <p className="mt-6 text-[15px] text-[var(--tl-ink-muted)]">This quiz isn&apos;t ready yet.</p>
              )
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--tl-rule)] pt-6">
              {prev ? (
                <Link prefetch={false} href={lessonHref(prev)} className="tl-btn tl-btn-secondary !min-h-[40px]" aria-keyshortcuts="ArrowLeft">
                  <ArrowLeft className="h-4 w-4" /> Previous
                </Link>
              ) : <span />}

              {enrollment && (lesson.kind === 'video' || lesson.kind === 'reading') && (
                <MarkCompleteButton lessonId={lesson.id} courseId={course.id} isDone={isDone} nextHref={next ? lessonHref(next) : null} />
              )}

              {next ? (
                <Link prefetch={false} href={lessonHref(next)} className={`tl-btn tl-btn-secondary !min-h-[40px] ${enrollment ? '' : 'sm:ml-auto'}`} aria-keyshortcuts="ArrowRight">
                  Next <ArrowRight className="h-4 w-4" />
                </Link>
              ) : enrollment && enrollment.completed_at ? (
                <Link href="/dashboard/learning" className="tl-btn tl-btn-primary !min-h-[40px]">Back to my learning</Link>
              ) : null}

              <span className="hidden items-center gap-1.5 text-[11.5px] font-semibold text-[var(--tl-ink-subtle)] lg:inline-flex">
                <span className="kbd">←</span>
                <span className="kbd">→</span>
                navigate
              </span>
            </div>

            {enrollment?.completed_at && !next && (
              <div className="mt-6 rounded-2xl border-2 border-[#049A51] bg-[#DEF7EB] p-5">
                <p className="text-[16px] font-bold text-[#03743D]">You finished every lesson in this course.</p>
                {certificate ? (
                  <Link href={`/certificates/${certificate}`} className="mt-2 inline-flex text-[14px] font-bold text-[#03743D] hover:underline">
                    View your certificate →
                  </Link>
                ) : (
                  <p className="mt-1 text-[14px] text-[#112C4D]">Certificates come with the Course Pass, which is coming soon.</p>
                )}
              </div>
            )}

            {/* Mobile/Tablet Right Rail Accordion */}
            <div className="mt-8 xl:hidden">
              <LessonAssistantRail
                lessonId={lesson.id}
                lessonTitle={lesson.title}
                lessonKind={lesson.kind}
                courseTitle={course.title}
                enrolled={Boolean(enrollment)}
                progressPct={pct}
                completedCount={doneReqCount}
                totalCount={required.length}
              />
            </div>
          </div>
        </main>

        {/* Right Panel: Notes, Progress, Resources, Axel Companion */}
        <aside className="hidden w-[300px] shrink-0 border-l border-[var(--tl-rule)] bg-[var(--tl-paper)]/70 xl:block">
          <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto p-4">
            <LessonAssistantRail
              lessonId={lesson.id}
              lessonTitle={lesson.title}
              lessonKind={lesson.kind}
              courseTitle={course.title}
              enrolled={Boolean(enrollment)}
              progressPct={pct}
              completedCount={doneReqCount}
              totalCount={required.length}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
