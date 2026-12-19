import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Layers, Search, X } from 'lucide-react';
import CourseCard from '@/components/learn/CourseCard';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { getCachedCoursesCatalog, getCachedPathsCatalog } from '@/lib/catalog';
import { CURRICULUM_COURSES } from '@/lib/curriculum-data';
import { LEVELS } from '@/lib/types';

export const metadata = {
  title: 'Browse Courses',
  description: 'Explore Computer Science courses and structured engineering curricula inside your ASCI dashboard.',
};

type SearchParams = { q?: string; topic?: string; level?: string };

export default async function DashboardCoursesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const q = (params.q ?? '').trim().slice(0, 80);
  const [{ topics, courses: allCourses }, paths] = await Promise.all([
    getCachedCoursesCatalog(),
    getCachedPathsCatalog(),
  ]);

  const needle = q.toLowerCase();
  const validLevel = LEVELS.some((l) => l.value === params.level) ? params.level : undefined;
  const courses = allCourses.filter((c) => {
    if (params.topic && c.topic?.slug !== params.topic) return false;
    if (validLevel && c.level !== validLevel) return false;
    if (needle && !`${c.title} ${c.subtitle ?? ''} ${c.topic?.name ?? ''}`.toLowerCase().includes(needle)) return false;
    return true;
  });

  const existingSlugs = new Set(allCourses.map((c) => c.slug));
  const curriculumExtras = CURRICULUM_COURSES.filter((c) => {
    if (existingSlugs.has(c.slug)) return false;
    if (validLevel && c.level.toLowerCase() !== validLevel) return false;
    if (needle && !`${c.title} ${c.description} ${c.category} ${c.tools.join(' ')}`.toLowerCase().includes(needle)) return false;
    return true;
  });

  const countByTopic = new Map<string, number>();
  for (const c of allCourses) {
    if (c.topic?.slug) countByTopic.set(c.topic.slug, (countByTopic.get(c.topic.slug) ?? 0) + 1);
  }

  const filtered = Boolean(q || params.topic || validLevel);

  const chip = (active: boolean) =>
    `inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors duration-150 ${
      active
        ? 'border-[var(--ds-primary)] bg-[var(--ds-primary)] text-white shadow-[0_2px_8px_-2px_rgba(0,115,230,0.4)]'
        : 'border-[var(--ds-border)] bg-[var(--ds-canvas)] text-[var(--ds-text-muted)] hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-heading)]'
    }`;

  const href = (patch: SearchParams) => {
    const next = new URLSearchParams();
    const merged = { q: q || undefined, topic: params.topic, level: validLevel, ...patch };
    Object.entries(merged).forEach(([k, v]) => v && next.set(k, v));
    const s = next.toString();
    return s ? `/dashboard/courses?${s}` : '/dashboard/courses';
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ds-border)] pb-5">
        <div className="space-y-1">
          <h1 className="us-section-accent font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl">
            Browse CS Courses
          </h1>
          <p className="pl-3.5 text-sm text-[var(--ds-text-muted)]">
            Every reading and tutorial lesson is free. Enroll to track progress inside your dashboard.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold tabular-nums text-[var(--ds-heading)]">
          <span className="rounded-full border border-[#BFDBFE] bg-[var(--ds-primary-soft)] px-3.5 py-1.5 dark:border-[#3B82F6]/30">
            {allCourses.length + curriculumExtras.length} courses
          </span>
          <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3.5 py-1.5 text-[var(--ds-text-muted)]">
            {topics.length} topics
          </span>
        </div>
      </header>

      {paths.length > 0 && !filtered && (
        <div className="us-navy-band flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:px-6">
          <div className="flex items-center gap-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15 text-[#FFC700]">
              <Layers className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="font-display text-[15px] font-bold text-white">
                Prefer an ordered CS specialization roadmap?
              </p>
              <p className="text-[12.5px] text-[#DCEBFE]">
                {paths.length} curated Learning Paths combine courses into a single guided sequence.
              </p>
            </div>
          </div>
          <Link
            href="/dashboard/paths"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FFC700] px-5 text-xs font-bold text-[#1C4980] transition-opacity hover:opacity-95"
          >
            <span>Explore learning paths</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      )}

      <section aria-label="Search and filters" className="us-card space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <form
            action="/dashboard/courses"
            role="search"
            className="flex min-w-[240px] flex-1 items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-4 focus-within:border-[var(--ds-primary)] focus-within:bg-[var(--ds-surface)]"
          >
            <Search className="h-4 w-4 shrink-0 text-[var(--ds-text-muted)]" aria-hidden />
            <label htmlFor="dash-course-search" className="sr-only">
              Search courses
            </label>
            <input
              id="dash-course-search"
              name="q"
              defaultValue={q}
              placeholder="Search by title, skill, or CS topic…"
              className="h-10 min-w-0 flex-1 bg-transparent text-sm text-[var(--ds-text)] outline-none placeholder:text-[var(--ds-text-muted)]"
            />
            {params.topic && <input type="hidden" name="topic" value={params.topic} />}
            {validLevel && <input type="hidden" name="level" value={validLevel} />}
            <button
              type="submit"
              className="inline-flex h-8 cursor-pointer items-center rounded-full bg-[var(--ds-primary)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--ds-primary-hover)]"
            >
              Search
            </button>
          </form>

          <nav aria-label="Filter by level" className="flex flex-wrap gap-1.5">
            <Link href={href({ level: undefined })} className={chip(!validLevel)}>
              Any level
            </Link>
            {LEVELS.map((l) => (
              <Link key={l.value} href={href({ level: l.value })} className={chip(validLevel === l.value)}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ds-border)] pt-3.5">
          <nav aria-label="Filter by topic" className="flex flex-wrap gap-2">
            <Link href={href({ topic: undefined })} className={chip(!params.topic)}>
              All topics
              <span className="font-mono text-[11px] opacity-75">{allCourses.length}</span>
            </Link>
            {topics.map((t) => {
              const cnt = countByTopic.get(t.slug) ?? 0;
              return (
                <Link key={t.id} href={href({ topic: t.slug })} className={chip(params.topic === t.slug)}>
                  {t.name}
                  {cnt > 0 && <span className="font-mono text-[11px] opacity-75">{cnt}</span>}
                </Link>
              );
            })}
          </nav>

          {filtered && (
            <Link
              href="/dashboard/courses"
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-[var(--ds-primary)] transition-colors hover:bg-[var(--ds-primary-soft)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden /> Reset filters
            </Link>
          )}
        </div>
      </section>

      {courses.length === 0 && curriculumExtras.length === 0 ? (
        <EmptyState
          title="No courses match those filters"
          description="Try clearing the topic or search keyword."
          action={{ label: 'Show all courses', href: '/dashboard/courses' }}
        />
      ) : (
        <div className="space-y-12">
          {courses.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <CourseCard key={c.id} course={c} href={`/dashboard/courses/${c.slug}`} />
              ))}
            </div>
          )}

          {curriculumExtras.length > 0 && !params.topic && (
            <section className="space-y-5 border-t border-[var(--ds-border)] pt-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="us-section-accent font-display text-xl font-bold text-[var(--ds-heading)] sm:text-2xl">
                    Comprehensive CS &amp; Engineering Tracks
                  </h2>
                  <p className="mt-1 pl-3.5 text-sm text-[var(--ds-text-muted)]">
                    Additional deep-dive tracks across programming languages, DSA, AI, and systems.
                  </p>
                </div>
                <Link href="/tutorials" className="text-sm font-semibold text-[var(--ds-primary)] hover:underline">
                  Browse language tutorials →
                </Link>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {curriculumExtras.map((c) => (
                  <Link
                    key={c.id}
                    href={`/dashboard/courses/${c.slug}`}
                    className="us-card us-card-hover group flex flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--ds-text-muted)]">
                        <Badge variant="default">{c.category}</Badge>
                        <span>{c.level}</span>
                      </div>
                      <h3 className="font-display mt-3 text-[16.5px] font-bold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                        {c.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[var(--ds-text-muted)]">
                        {c.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[var(--ds-border)]/70 pt-3.5 text-xs text-[var(--ds-text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-[var(--ds-primary)]" aria-hidden />
                        {c.lessons} lessons · {c.projects} projects
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden /> {c.duration_hours}h
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
