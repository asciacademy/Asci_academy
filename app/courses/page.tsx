import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronRight, Clock, Layers, Search, X } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import CourseCard from '@/components/learn/CourseCard';
import { PageHeader } from '@/components/ui/page-header';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { getCachedCoursesCatalog, getCachedPathsCatalog } from '@/lib/catalog';
import { CURRICULUM_COURSES } from '@/lib/curriculum-data';
import { LEVELS } from '@/lib/types';

export const metadata = {
  title: 'Computer Science Courses',
  description:
    'Browse structured Computer Science courses covering programming, DSA, web engineering, SQL, systems, AI, and DevOps. Filter by topic, level, length, and access.',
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
    `inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] ${
      active
        ? 'border-[var(--ds-primary)] bg-[var(--ds-primary)] text-white'
        : 'border-[var(--ds-border)] bg-[var(--ds-surface-muted)] text-[var(--ds-text-muted)] hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-heading)]'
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
              <span aria-current="page" className="font-semibold text-[var(--ds-heading)]">
                Courses
              </span>
            </nav>
          }
          title="Courses"
          description="Structured Computer Science courses across programming, DSA, web, SQL, systems, and AI. Every reading is free; optional Course Passes unlock graded checks and certificates."
          actions={
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ds-heading)]">
              <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-3.5 py-1.5 tabular-nums text-[var(--ds-primary-text)]">
                {totalMatches} {totalMatches === 1 ? 'course' : 'courses'}
              </span>
              <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3.5 py-1.5 tabular-nums text-[var(--ds-text-muted)]">
                {topics.length} topics
              </span>
            </div>
          }
        />

        {paths.length > 0 && !filtered && (
          <div className="us-navy-band flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:px-7">
            <div className="flex items-center gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15 text-[#29BFFB]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-white">
                  Prefer a step-by-step CS roadmap?
                </p>
                <p className="text-xs text-white/80">
                  {paths.length} structured learning paths organize courses in recommended order.
                </p>
              </div>
            </div>
            <Link
              href="/paths"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-5 text-xs font-semibold text-[#063992] transition-opacity hover:opacity-95"
            >
              <span>Explore learning paths</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Unstop-Style Search & Pill Filter Panel */}
        <section
          aria-label="Search and filter courses"
          className="space-y-4 rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 shadow-[var(--ds-shadow-sm)] sm:p-5"
        >
          <form
            action="/courses"
            method="get"
            role="search"
            className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-4 focus-within:border-[var(--ds-primary)] focus-within:bg-[var(--ds-surface)] focus-within:ring-2 focus-within:ring-[var(--ds-primary)]/15">
              <Search className="h-4 w-4 shrink-0 text-[var(--ds-text-muted)]" aria-hidden="true" />
              <label htmlFor="course-search" className="sr-only">
                Search courses
              </label>
              <input
                id="course-search"
                name="q"
                type="search"
                defaultValue={q}
                placeholder="Search by course title, CS topic, or language…"
                className="min-h-11 min-w-0 flex-1 bg-transparent text-sm text-[var(--ds-text)] outline-none placeholder:text-[var(--ds-text-muted)]"
              />
            </div>
            {rawTopic && <input type="hidden" name="topic" value={rawTopic} />}
            {validLevel && <input type="hidden" name="level" value={validLevel} />}
            {validLength && <input type="hidden" name="length" value={validLength} />}
            {validAccess && <input type="hidden" name="access" value={validAccess} />}
            <button
              type="submit"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-[var(--ds-primary)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--ds-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
            >
              Search
            </button>
          </form>

          <div className="grid gap-4 border-t border-[var(--ds-border)] pt-4 md:grid-cols-3">
            <nav aria-label="Filter by level" className="space-y-2">
              <p className="text-xs font-semibold text-[var(--ds-heading)]">Level</p>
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
              <p className="text-xs font-semibold text-[var(--ds-heading)]">Length</p>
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
              <p className="text-xs font-semibold text-[var(--ds-heading)]">Access</p>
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
                className="inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-xs font-semibold text-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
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
          <div className="space-y-12">
            {courses.length > 0 && (
              <section aria-labelledby="catalog-courses-heading" className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 id="catalog-courses-heading" className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-2xl">
                    Published courses
                  </h2>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {courses.map((c) => (
                    <CourseCard
                      key={c.id}
                      course={{
                        slug: c.slug,
                        title: c.title,
                        subtitle: c.subtitle,
                        cover_url: c.cover_url,
                        level: c.level,
                        instructor_name: c.instructor_name,
                        topic: c.topic,
                        lessonCount: c.lessonCount,
                        minutes: c.minutes,
                      }}
                    />
                  ))}
                </div>
              </section>
            )}

            {curriculumExtras.length > 0 && (
              <section aria-labelledby="core-tracks-heading" className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 id="core-tracks-heading" className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-2xl">
                      Core CS &amp; engineering tracks
                    </h2>
                    <p className="mt-1 text-sm text-[var(--ds-text-muted)]">
                      In-depth tracks across programming languages, DSA, databases, systems, AI, and web engineering.
                    </p>
                  </div>
                  <Link
                    href="/tutorials"
                    className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-xs font-semibold text-[var(--ds-primary)] hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
                  >
                    Browse tutorials
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {curriculumExtras.map((c) => (
                    <Link
                      key={c.id}
                      href={`/courses/${c.slug}`}
                      className="us-card us-card-hover group flex flex-col p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="default">{c.category}</Badge>
                        {c.is_premium ? (
                          <Badge variant="gold">Course Pass</Badge>
                        ) : (
                          <Badge variant="success">Free</Badge>
                        )}
                      </div>
                      <h3 className="mt-3 line-clamp-2 font-display text-[16px] font-bold leading-snug text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                        {c.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-5 text-[var(--ds-text-muted)]">
                        {c.description}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--ds-border)]/70 pt-3.5 text-xs font-medium text-[var(--ds-text-muted)]">
                        <div className="flex flex-wrap items-center gap-3 font-mono">
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            {c.lessons} lessons
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {c.duration_hours}h
                          </span>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 text-[var(--ds-primary)] transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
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
