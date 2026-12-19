import Link from 'next/link';
import { BookOpen, PlayCircle } from 'lucide-react';
import CourseCard, { CourseCover, LearnProgress } from '@/components/learn/CourseCard';
import PathCard from '@/components/learn/PathCard';
import { ButtonLink, EmptyState, PageHeader } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import type { Course } from '@/lib/types';

export const metadata = { title: 'My learning' };

type Row = {
  course_id: string;
  completed_at: string | null;
  last_activity_at: string;
  course: Pick<Course, 'id' | 'slug' | 'title' | 'subtitle' | 'cover_url' | 'level' | 'instructor_name'> & { topic: { name: string } | null };
};

export default async function MyLearningPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { supabase, profile } = await requireProfile();
  const tab = (await searchParams).tab === 'completed' ? 'completed' : 'active';

  const { data } = await supabase
    .from('enrollments')
    .select('course_id, completed_at, last_activity_at, course:courses(id, slug, title, subtitle, cover_url, level, instructor_name, topic:topics(name))')
    .eq('user_id', profile.id)
    .order('last_activity_at', { ascending: false });
  const rows = ((data ?? []) as unknown as Row[]).filter((r) => r.course);

  const ids = rows.map((r) => r.course_id);
  const [{ data: lessons }, { data: progress }] = ids.length
    ? await Promise.all([
        supabase.from('lessons').select('id, course_id, required').in('course_id', ids),
        supabase.from('lesson_progress').select('lesson_id, course_id').eq('user_id', profile.id).in('course_id', ids),
      ])
    : [{ data: [] }, { data: [] }];
  const doneIds = new Set((progress ?? []).map((p) => p.lesson_id));
  const pct = (courseId: string) => {
    const req = (lessons ?? []).filter((l) => l.course_id === courseId && l.required);
    return req.length ? (req.filter((l) => doneIds.has(l.id)).length / req.length) * 100 : 0;
  };
  const lessonCount = (courseId: string) => (lessons ?? []).filter((l) => l.course_id === courseId).length;

  const active = rows.filter((r) => !r.completed_at);
  const completed = rows.filter((r) => r.completed_at);
  const current = active[0];
  const list = tab === 'completed' ? completed : active.slice(current ? 1 : 0);

  // Paths the learner joined, with progress = finished courses / courses in the path.
  const { data: joinedPaths } = await supabase
    .from('path_enrollments')
    .select('path:paths(id, slug, title, subtitle, cover_url, status)')
    .eq('user_id', profile.id);
  const myPaths = ((joinedPaths ?? []) as unknown as { path: { id: string; slug: string; title: string; subtitle: string | null; cover_url: string | null } | null }[])
    .map((r) => r.path)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const { data: pathLinks } = myPaths.length
    ? await supabase.from('path_courses').select('path_id, course_id').in('path_id', myPaths.map((p) => p.id))
    : { data: [] as { path_id: string; course_id: string }[] };
  const finished = new Set(completed.map((r) => r.course_id));
  const pathStats = (pid: string) => {
    const ids = (pathLinks ?? []).filter((l) => l.path_id === pid).map((l) => l.course_id);
    return { courseCount: ids.length, progress: ids.length ? (ids.filter((id) => finished.has(id)).length / ids.length) * 100 : 0 };
  };

  return (
    <>
      <PageHeader
        title="My learning"
        subtitle="Courses you're taking, with your progress. Pick up right where you left off."
        action={<ButtonLink href="/dashboard/courses" variant="primary"><BookOpen className="h-4 w-4" /> Browse courses</ButtonLink>}
      />

      {rows.length === 0 ? (
        <EmptyState
          title="You haven't started a course yet"
          icon={<BookOpen className="h-6 w-6 text-blue" />}
          action={<ButtonLink href="/dashboard/courses" variant="primary">Find a course</ButtonLink>}
        >
          Every lesson on ASCI is free. Pick a course and your progress will show up here.
        </EmptyState>
      ) : (
        <>
          {current && tab === 'active' && (
            <section aria-label="Continue learning" className="us-card mb-8 overflow-hidden sm:flex">
              <div className="aspect-[16/9] border-b border-[var(--ds-border)] bg-[var(--ds-surface-muted)] sm:aspect-auto sm:w-[320px] sm:shrink-0 sm:border-b-0 sm:border-r">
                <CourseCover course={current.course} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="inline-block w-fit rounded-full bg-[var(--ds-primary-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--ds-primary)]">
                  Continue learning
                </span>
                <h2 className="font-display mt-2 text-[21px] font-bold leading-snug text-[var(--ds-heading)]">{current.course.title}</h2>
                {current.course.instructor_name && <p className="mt-1 text-[13.5px] text-[var(--ds-text-muted)]">{current.course.instructor_name}</p>}
                <LearnProgress value={pct(current.course_id)} className="mt-4 max-w-[420px]" />
                <div className="mt-5">
                  <Link
                    href={`/learn/${current.course.slug}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-[13.5px] font-semibold text-white shadow-[0_3px_10px_-3px_rgba(0,115,230,0.42)] transition-colors hover:bg-[var(--ds-primary-hover)]"
                  >
                    <PlayCircle className="h-4 w-4" aria-hidden /> Resume lesson
                  </Link>
                </div>
              </div>
            </section>
          )}

          {myPaths.length > 0 && (
            <section aria-label="Your learning paths" className="mb-8">
              <h2 className="us-section-accent font-display mb-4 text-[18px] font-bold text-[var(--ds-heading)]">Your learning paths</h2>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {myPaths.map((p) => <PathCard key={p.id} path={{ ...p, ...pathStats(p.id) }} href={`/dashboard/paths/${p.slug}`} />)}
              </div>
            </section>
          )}

          <nav aria-label="Course status" className="mb-5 inline-flex gap-1 rounded-full bg-[var(--ds-surface-muted)] p-1">
            {(['active', 'completed'] as const).map((t) => (
              <Link
                key={t}
                href={t === 'active' ? '/dashboard/learning' : '/dashboard/learning?tab=completed'}
                aria-current={tab === t ? 'page' : undefined}
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                  tab === t
                    ? 'bg-[var(--ds-surface)] text-[var(--ds-primary)] shadow-xs'
                    : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)]'
                }`}
              >
                {t === 'active' ? `In progress (${active.length})` : `Completed (${completed.length})`}
              </Link>
            ))}
          </nav>

          {list.length === 0 ? (
            <p className="rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-8 text-center text-[14px] text-[var(--ds-text-muted)]">
              {tab === 'completed' ? 'Finished courses will show up here.' : 'No other courses in progress.'}
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((r) => (
                <CourseCard
                  key={r.course_id}
                  href={`/learn/${r.course.slug}`}
                  course={{ ...r.course, lessonCount: lessonCount(r.course_id), progress: pct(r.course_id) }}
                />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
