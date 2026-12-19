import { cache } from 'react';
import Link from 'next/link';
import { Award, BookOpen, CheckCircle2, Clock, Lock, PlayCircle } from 'lucide-react';
import { StaticPathDetail } from '@/components/learning/static-path-detail';
import { CourseCover, LearnProgress } from '@/components/learn/CourseCard';
import ClearErrorParam from '@/components/learn/ClearErrorParam';
import Markdown from '@/components/Markdown';
import { Notice } from '@/components/ui';
import { Breadcrumbs, SketchBorder } from '@/components/tactile';
import { getSession } from '@/lib/auth';
import { LEVEL_LABEL, formatMinutes } from '@/lib/courses';
import { getFallbackPathDetail } from '@/lib/courses-fallback';
import { getLearningPathBySlug } from '@/lib/learning-paths-data';
import { joinPath, leavePath } from '@/lib/path-actions';
import type { Course, LearningPath } from '@/lib/types';

type C = Pick<Course, 'id' | 'slug' | 'title' | 'subtitle' | 'cover_url' | 'level' | 'instructor_name'>;

export const loadPathBySlug = cache(async (slug: string) => {
  try {
    const { supabase, userId } = await getSession();
    const { data: path } = await supabase.from('paths').select('*').eq('slug', slug).maybeSingle<LearningPath>();
    if (path) {
      const { data: links } = await supabase
        .from('path_courses')
        .select('position, course:courses(id, slug, title, subtitle, cover_url, level, instructor_name)')
        .eq('path_id', path.id)
        .order('position');
      const courses = ((links ?? []) as unknown as { course: C | null }[]).map((l) => l.course).filter((c): c is C => Boolean(c));
      const ids = courses.map((c) => c.id);

      const [{ data: lessons }, joined, enrolls, certs] = await Promise.all([
        ids.length ? supabase.from('lessons').select('id, course_id, est_minutes').in('course_id', ids) : Promise.resolve({ data: [] as { id: string; course_id: string; est_minutes: number | null }[] }),
        userId ? supabase.from('path_enrollments').select('completed_at').eq('path_id', path.id).eq('user_id', userId).maybeSingle() : Promise.resolve({ data: null }),
        userId && ids.length ? supabase.from('enrollments').select('course_id, completed_at').eq('user_id', userId).in('course_id', ids) : Promise.resolve({ data: [] as { course_id: string; completed_at: string | null }[] }),
        userId ? supabase.from('certificates').select('code, kind, course_id, path_id, revoked_at').eq('user_id', userId) : Promise.resolve({ data: [] as { code: string; kind: string; course_id: string | null; path_id: string | null; revoked_at: string | null }[] }),
      ]);
      return { path, courses, lessons: lessons ?? [], joined: joined.data, enrolls: enrolls.data ?? [], certs: (certs.data ?? []).filter((c) => !c.revoked_at), signedIn: Boolean(userId), isPreviewCatalog: false };
    }
  } catch {
    // Fall back to repository curriculum when offline or unseeded.
  }
  const fb = getFallbackPathDetail(slug);
  if (!fb) return null;
  return {
    ...fb,
    joined: null,
    enrolls: [] as { course_id: string; completed_at: string | null }[],
    certs: [] as { code: string; kind: string; course_id: string | null; path_id: string | null; revoked_at: string | null }[],
    signedIn: false,
    isPreviewCatalog: true,
  };
});

export async function getPathMetadata(slug: string) {
  const data = await loadPathBySlug(slug);
  if (data) return { title: data.path.title, description: data.path.subtitle ?? undefined };
  const staticPath = getLearningPathBySlug(slug);
  if (staticPath) return { title: `${staticPath.title} Learning Path`, description: staticPath.description };
  return { title: 'Path not found' };
}

export function PathDetailBody({
  data,
  error,
  pathsHref = '/paths',
  coursesHref = '/courses',
}: {
  data: NonNullable<Awaited<ReturnType<typeof loadPathBySlug>>>;
  error?: string;
  pathsHref?: string;
  coursesHref?: string;
}) {
  const { path, courses, lessons, joined, enrolls, certs, signedIn, isPreviewCatalog } = data;
  const minutes = lessons.reduce((n, l) => n + (l.est_minutes ?? 0), 0);
  const done = (cid: string) => Boolean(enrolls.find((e) => e.course_id === cid)?.completed_at);
  const started = (cid: string) => enrolls.some((e) => e.course_id === cid);
  const completed = courses.filter((c) => done(c.id)).length;
  const pathCert = certs.find((c) => c.kind === 'path' && c.path_id === path.id);

  return (
    <>
      {error && <><ClearErrorParam /><Notice tone="error" className="mb-6">{error}</Notice></>}
      {path.status !== 'published' && <Notice tone="info" className="mb-6">This path is {path.status}.</Notice>}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <Breadcrumbs items={[{ label: 'Learning paths', href: pathsHref }, { label: path.title }]} />

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <SketchBorder tone="yellow">Learning Path</SketchBorder>
            {path.sequential && <SketchBorder tone="paper">Ordered sequence</SketchBorder>}
          </div>

          <h1 className="font-display mt-4 text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ds-heading)]">{path.title}</h1>
          {path.subtitle && <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-[var(--ds-text-muted)]">{path.subtitle}</p>}

          <div className="mt-5 flex flex-wrap gap-3 text-[13.5px] font-semibold tabular-nums text-[var(--ds-heading)]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[var(--ds-primary-soft)] px-3.5 py-1.5">
              <BookOpen className="h-4 w-4 text-[var(--ds-primary)]" /> {courses.length} courses · {lessons.length} lessons
            </span>
            {minutes > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3.5 py-1.5 text-[var(--ds-text-muted)]">
                <Clock className="h-4 w-4" /> {formatMinutes(minutes)}
              </span>
            )}
          </div>

          {path.description && (
            <div className="mt-8 max-w-[65ch]">
              <Markdown>{path.description}</Markdown>
            </div>
          )}

          <h2 className="us-section-accent font-display mt-10 text-[22px] font-bold text-[var(--ds-heading)]">Courses in this path</h2>
          <ol className="mt-4 space-y-3">
            {courses.map((c, i) => {
              const locked = path.sequential && i > 0 && !done(courses[i - 1].id) && !started(c.id);
              const isDone = done(c.id);
              return (
                <li key={c.id}>
                  <div className={`us-card flex items-center gap-4 p-3.5 pr-5 ${isDone ? 'border-[#059669]' : ''}`}>
                    <span className={`font-mono grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] font-bold tabular-nums ${isDone ? 'bg-[#059669] text-white' : 'bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]'}`}>
                      {isDone ? <CheckCircle2 className="h-5 w-5" /> : String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="hidden h-[60px] w-[106px] shrink-0 overflow-hidden rounded-xl border border-[var(--ds-border)] bg-[var(--ds-surface-muted)] sm:block">
                      <CourseCover course={c} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-[15.5px] font-bold text-[var(--ds-heading)]">{c.title}</p>
                      <p className="mt-0.5 text-[13px] text-[var(--ds-text-muted)]">
                        {LEVEL_LABEL[c.level]}{c.instructor_name ? ` · ${c.instructor_name}` : ''}
                      </p>
                    </div>
                    {locked ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[var(--ds-text-muted)]">
                        <Lock className="h-4 w-4" /> Finish course {i} first
                      </span>
                    ) : (
                      <Link
                        href={started(c.id) ? `/learn/${c.slug}` : `${coursesHref}/${c.slug}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--ds-primary-soft)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--ds-primary)] transition-colors hover:bg-[var(--ds-primary)] hover:text-white"
                      >
                        {isDone ? 'Review' : started(c.id) ? <><PlayCircle className="h-4 w-4" /> Continue</> : 'Open course'}
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="us-card p-5">
            {joined ? (
              <>
                <p className="font-display text-[15.5px] font-bold text-[var(--ds-heading)]">
                  {joined.completed_at ? 'Path complete' : 'You joined this path'}
                </p>
                <LearnProgress value={courses.length ? (completed / courses.length) * 100 : 0} className="mt-3" />
                <p className="font-mono mt-2 text-[13px] tabular-nums text-[var(--ds-text-muted)]">
                  {completed} of {courses.length} courses finished
                </p>
                <form action={leavePath} className="mt-4">
                  <input type="hidden" name="path_id" value={path.id} />
                  <input type="hidden" name="slug" value={path.slug} />
                  <button type="submit" className="cursor-pointer text-[13px] font-semibold text-[var(--ds-text-muted)] transition-colors hover:text-[#DC2626]">
                    Leave path
                  </button>
                </form>
              </>
            ) : isPreviewCatalog ? (
              <div className="space-y-2.5">
                {courses[0] && (
                  <Link
                    href={`${coursesHref}/${courses[0].slug}`}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--ds-primary-hover)]"
                  >
                    Open first course
                  </Link>
                )}
                {!signedIn && (
                  <Link
                    href="/auth/signup"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-5 text-sm font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
                  >
                    Create free account
                  </Link>
                )}
                <p className="text-center text-[12.5px] text-[var(--ds-text-muted)]">
                  Track path progress automatically when signed in.
                </p>
              </div>
            ) : path.status === 'published' ? (
              <form action={joinPath} className="space-y-3">
                <input type="hidden" name="path_id" value={path.id} />
                <input type="hidden" name="slug" value={path.slug} />
                <button
                  type="submit"
                  className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--ds-primary-hover)]"
                >
                  {signedIn ? 'Join this path — free' : 'Sign in to join'}
                </button>
                <p className="text-center text-[12.5px] text-[var(--ds-text-muted)]">
                  Courses you already finished count straight away.
                </p>
              </form>
            ) : null}
          </div>

          <div className="us-card p-5">
            <p className="flex items-center gap-2 font-display text-[15px] font-bold text-[var(--ds-heading)]">
              <Award className="h-5 w-5 text-[var(--ds-primary)]" /> Path certificate
            </p>
            {pathCert ? (
              <Link href={`/verify/${pathCert.code}`} className="mt-3 inline-flex text-[14px] font-bold text-[var(--ds-primary)] hover:underline">
                View your certificate →
              </Link>
            ) : (
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ds-text-muted)]">
                Issued when you hold a certificate for every course in this path. Course certificates come with the Course Pass.
              </p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

export { StaticPathDetail, getLearningPathBySlug };
