import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronRight, Clock, Layers, Search, X } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import { PageHeader } from '@/components/ui/page-header';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { getCachedCoursesCatalog, getCachedPathsCatalog } from '@/lib/catalog';
import { CURRICULUM_COURSES } from '@/lib/curriculum-data';
import { formatMinutes, LEVEL_LABEL } from '@/lib/courses';
import { LEVELS } from '@/lib/types';

export const metadata = {
  title: 'Engineering Courses & Curriculum | ASCI Academy',
  description: 'Free software courses and structured engineering curricula from ASCI Academy. Filter by level, length, topic, and access.',
  alternates: { canonical: '/courses' },
};

type LengthFilter = 'short' | 'medium' | 'long';
type AccessFilter = 'free' | 'pass';

const LENGTH_OPTIONS: { value: LengthFilter; label: string }[] = [
  { value: 'short', label: 'Under 2h' },
  { value: 'medium', label: '2–6h' },
  { value: 'long', label: '6h+' },
];

const ACCESS_OPTIONS: { value: AccessFilter; label: string }[] = [
  { value: 'free', label: 'Free' },
  { value: 'pass', label: 'Course Pass' },
];

function matchesLength(minutes: number, length?: LengthFilter): boolean {
  if (!length) return true;
  if (length === 'short') return minutes > 0 ? minutes < 120 : true;
  if (length === 'medium') return minutes >= 120 && minutes <= 360;
  return minutes > 360;
}

type SearchParams = {
  q?: string | string[];
  topic?: string | string[];
  level?: string | string[];
  length?: string | string[];
  access?: string | string[];
  language?: string | string[];
};

const firstParam = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

export default async function CoursesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const rawQ = firstParam(params.q);
  const rawLanguage = firstParam(params.language);
  const rawTopic = firstParam(params.topic);
  const rawLevel = firstParam(params.level);
  const rawLength = firstParam(params.length);
  const rawAccess = firstParam(params.access);
  const q = (rawQ ?? rawLanguage ?? '').trim().slice(0, 80);
  const [{ topics, courses: allCourses }, paths] = await Promise.all([
    getCachedCoursesCatalog(),
    getCachedPathsCatalog(),
  ]);

  const needle = q.toLowerCase();
  const validLevel = LEVELS.some((l) => l.value === rawLevel) ? rawLevel : undefined;
  const validLength = LENGTH_OPTIONS.some((l) => l.value === rawLength)
    ? (rawLength as LengthFilter)
    : undefined;
  const validAccess = ACCESS_OPTIONS.some((a) => a.value === rawAccess)
    ? (rawAccess as AccessFilter)
    : undefined;

  const courses = allCourses.filter((c) => {
    if (rawTopic && c.topic?.slug !== rawTopic) return false;
    if (validLevel && c.level !== validLevel) return false;
    if (!matchesLength(c.minutes ?? 0, validLength)) return false;
    const isPass = c.price_paise != null && c.price_paise > 0;
    if (validAccess === 'free' && isPass) return false;
    if (validAccess === 'pass' && !isPass) return false;
    if (needle && !`${c.title} ${c.subtitle ?? ''} ${c.topic?.name ?? ''}`.toLowerCase().includes(needle)) {
      return false;
    }
    return true;
  });

  const existingSlugs = new Set(allCourses.map((c) => c.slug));
  const curriculumExtras = CURRICULUM_COURSES.filter((c) => {
    if (existingSlugs.has(c.slug)) return false;
    if (rawTopic) return false;
    if (validLevel && c.level.toLowerCase() !== validLevel) return false;
    if (!matchesLength(c.duration_hours * 60, validLength)) return false;
    if (validAccess === 'free' && c.is_premium) return false;
    if (validAccess === 'pass' && !c.is_premium) return false;
    if (needle && !`${c.title} ${c.description} ${c.category} ${c.tools.join(' ')}`.toLowerCase().includes(needle)) {
      return false;
    }
    return true;
  });

  const countByTopic = new Map<string, number>();
  for (const c of allCourses) {
    if (c.topic?.slug) countByTopic.set(c.topic.slug, (countByTopic.get(c.topic.slug) ?? 0) + 1);
  }

  const filtered = Boolean(q || rawTopic || validLevel || validLength || validAccess);

  const chip = (active: boolean) =>
    `inline-flex min-h-9 items-center gap-1.5 rounded-[var(--ds-radius-md)] border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] ${
      active
        ? 'border-[var(--ds-primary)] bg-[var(--ds-primary)] text-[var(--ds-primary-fg)]'
        : 'border-[var(--ds-border)] bg-[var(--ds-canvas)] text-[var(--ds-text-muted)] hover:border-[var(--ds-primary)] hover:text-[var(--ds-text)]'
    }`;

  const href = (patch: Partial<Record<'q' | 'topic' | 'level' | 'length' | 'access', string | undefined>>) => {
    const next = new URLSearchParams();
    const merged: Record<string, string | undefined> = {
      q: q || undefined,
      topic: rawTopic,
      level: validLevel,
      length: validLength,
      access: validAccess,
      ...patch,
    };
    Object.entries(merged).forEach(([k, v]) => {
      if (v) next.set(k, v);
    });
    const s = next.toString();
    return s ? `/courses?${s}` : '/courses';
  };

  const totalMatches = courses.length + curriculumExtras.length;

  return (
    <PublicShell>
      <div className="space-y-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">
                Courses
              </span>
            </nav>
          }
          title="Courses"
          description="Every reading and video lesson is free to read. Optional Course Passes unlock graded checks, PDFs, and verifiable certificates."
          actions={
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ds-text-muted)]">
              <span className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 py-1.5 tabular-nums">
                {totalMatches} {totalMatches === 1 ? 'course' : 'courses'}
              </span>
              <span className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 py-1.5 tabular-nums">
                {topics.length} topics
              </span>
            </div>
          }
        />

        {paths.length > 0 && !filtered && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--ds-text)]">
                  Looking for an ordered roadmap?
                </p>
                <p className="text-xs text-[var(--ds-text-muted)]">
                  {paths.length} learning paths sequence multiple courses together.
                </p>
              </div>
            </div>
            <Link
              href="/paths"
              className="inline-flex min-h-10 items-center gap-1 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-xs font-semibold text-[var(--ds-text)] hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
            >
              Explore paths
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* URL-Synced Search & Filter Controls */}
        <section
          aria-label="Search and filter courses"
          className="space-y-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 sm:p-5"
        >
          <form
            action="/courses"
            method="get"
            role="search"
            className="flex flex-col gap-2 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3 focus-within:border-[var(--ds-primary)] focus-within:ring-2 focus-within:ring-[var(--ds-focus-ring)]/20">
              <Search className="h-4 w-4 shrink-0 text-[var(--ds-text-muted)]" aria-hidden="true" />
              <label htmlFor="course-search" className="sr-only">
                Search courses
              </label>
              <input
                id="course-search"
                name="q"
                type="search"
                defaultValue={q}
                placeholder="Search by title, skill, or language…"
                className="min-h-11 min-w-0 flex-1 bg-transparent text-sm text-[var(--ds-text)] outline-none placeholder:text-[var(--ds-text-muted)]"
              />
            </div>
            {rawTopic && <input type="hidden" name="topic" value={rawTopic} />}
            {validLevel && <input type="hidden" name="level" value={validLevel} />}
            {validLength && <input type="hidden" name="length" value={validLength} />}
            {validAccess && <input type="hidden" name="access" value={validAccess} />}
            <button
              type="submit"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-5 text-sm font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
            >
              Search
            </button>
          </form>

          <div className="grid gap-4 border-t border-[var(--ds-border)] pt-4 md:grid-cols-3">
            <nav aria-label="Filter by level" className="space-y-2">
              <p className="text-xs font-medium text-[var(--ds-text-muted)]">Level</p>
              <div className="flex flex-wrap gap-1.5">
                <Link href={href({ level: undefined })} className={chip(!validLevel)}>
                  Any
                </Link>
                {LEVELS.map((l) => (
                  <Link key={l.value} href={href({ level: l.value })} className={chip(validLevel === l.value)}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </nav>

            <nav aria-label="Filter by length" className="space-y-2">
              <p className="text-xs font-medium text-[var(--ds-text-muted)]">Length</p>
              <div className="flex flex-wrap gap-1.5">
                <Link href={href({ length: undefined })} className={chip(!validLength)}>
                  Any
                </Link>
                {LENGTH_OPTIONS.map((l) => (
                  <Link key={l.value} href={href({ length: l.value })} className={chip(validLength === l.value)}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </nav>

            <nav aria-label="Filter by access" className="space-y-2">
              <p className="text-xs font-medium text-[var(--ds-text-muted)]">Access</p>
              <div className="flex flex-wrap gap-1.5">
                <Link href={href({ access: undefined })} className={chip(!validAccess)}>
                  All
                </Link>
                {ACCESS_OPTIONS.map((a) => (
                  <Link key={a.value} href={href({ access: a.value })} className={chip(validAccess === a.value)}>
                    {a.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ds-border)] pt-4">
            <nav aria-label="Filter by topic" className="flex flex-wrap gap-1.5">
              <Link href={href({ topic: undefined })} className={chip(!rawTopic)}>
                All topics
                <span className="font-mono text-[11px] opacity-80">{allCourses.length}</span>
              </Link>
              {topics.map((t) => {
                const cnt = countByTopic.get(t.slug) ?? 0;
                return (
                  <Link key={t.id} href={href({ topic: t.slug })} className={chip(rawTopic === t.slug)}>
                    {t.name}
                    {cnt > 0 && <span className="font-mono text-[11px] opacity-80">{cnt}</span>}
                  </Link>
                );
              })}
            </nav>

            {filtered && (
              <Link
                href="/courses"
                className="inline-flex min-h-9 items-center gap-1 rounded-[var(--ds-radius-md)] px-2.5 text-xs font-semibold text-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Reset filters
              </Link>
            )}
          </div>
        </section>

        {courses.length === 0 && curriculumExtras.length === 0 ? (
          <EmptyState
            title="No courses match those filters"
            description="Try clearing your search keyword or adjusting level, length, or access filters."
            action={{ label: 'Show all courses', href: '/courses' }}
          />
        ) : (
          <div className="space-y-10">
            {courses.length > 0 && (
              <section aria-labelledby="catalog-courses-heading">
                <h2 id="catalog-courses-heading" className="sr-only">
                  Published courses
                </h2>
                <div className="divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)] bg-[var(--ds-surface)] rounded-[var(--ds-radius-lg)] border-x">
                  {courses.map((c) => {
                    const isPass = c.price_paise != null && c.price_paise > 0;
                    return (
                      <Link
                        key={c.id}
                        href={`/courses/${c.slug}`}
                        className="group flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-[var(--ds-canvas)] sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-[16px] font-semibold text-[var(--ds-text)] group-hover:text-[var(--ds-primary)]">
                              {c.title}
                            </h3>
                            <Badge variant="outline">{LEVEL_LABEL[c.level] ?? c.level}</Badge>
                            {isPass ? (
                              <Badge variant="default">Course Pass</Badge>
                            ) : (
                              <Badge variant="success">Free</Badge>
                            )}
                          </div>
                          {c.subtitle && (
                            <p className="max-w-[66ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                              {c.subtitle}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-4 text-xs text-[var(--ds-text-muted)]">
                          {c.lessonCount > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                              {c.lessonCount} lessons
                            </span>
                          )}
                          {(c.minutes ?? 0) > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {formatMinutes(c.minutes)}
                            </span>
                          )}
                          <ArrowRight className="h-4 w-4 text-[var(--ds-primary)] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            {curriculumExtras.length > 0 && (
              <section aria-labelledby="core-tracks-heading" className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 id="core-tracks-heading" className="font-display text-2xl font-bold text-[var(--ds-text)]">
                      Core engineering tracks
                    </h2>
                    <p className="mt-1 text-sm text-[var(--ds-text-muted)]">
                      In-depth tracks covering programming languages, systems, AI, and web engineering.
                    </p>
                  </div>
                  <Link href="/tutorials" className="text-sm font-medium text-[var(--ds-primary)] hover:underline">
                    Browse tutorials
                  </Link>
                </div>

                <div className="divide-y divide-[var(--ds-border)] rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
                  {curriculumExtras.map((c) => (
                    <Link
                      key={c.id}
                      href={`/courses/${c.slug}`}
                      className="group flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-[var(--ds-canvas)] sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[16px] font-semibold text-[var(--ds-text)] group-hover:text-[var(--ds-primary)]">
                            {c.title}
                          </h3>
                          <Badge variant="outline">{c.category}</Badge>
                          <Badge variant="outline">{c.level}</Badge>
                          {c.is_premium ? (
                            <Badge variant="default">Course Pass</Badge>
                          ) : (
                            <Badge variant="success">Free</Badge>
                          )}
                        </div>
                        <p className="line-clamp-2 max-w-[66ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                          {c.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-4 text-xs text-[var(--ds-text-muted)]">
                        <span>{c.lessons} lessons · {c.projects} projects</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {c.duration_hours}h
                        </span>
                        <ArrowRight className="h-4 w-4 text-[var(--ds-primary)] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </PublicShell>
  );
}
