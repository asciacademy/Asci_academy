import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import UnifiedNavbar from '@/components/navigation/UnifiedNavbar';
import UnstopFooter from '@/components/unstop-landing/UnstopFooter';
import { HomeSandbox } from '@/components/home/HomeSandbox';
import { HomeFaq } from '@/components/home/HomeFaq';
import { Badge } from '@/components/ui/badge';
import { getViewerId } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { supabaseConfigured } from '@/lib/supabase/env';
import { getFallbackLandingCatalog } from '@/lib/courses-fallback';
import { getFeedListings, type FeedListing } from '@/lib/feeds';
import { LEARNING_LANGUAGES } from '@/lib/academy/catalog';
import { formatMinutes, LEVEL_LABEL } from '@/lib/courses';
import type { CourseLevel } from '@/lib/types';

export const metadata: Metadata = {
  title: { absolute: 'Learn. Build. Become. | ASCI Academy' },
  description:
    'Master software engineering with free structured lessons, browser code execution, 474 DSA problems, practical projects, and live career opportunities.',
};

type CourseRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  level: CourseLevel;
  topic: { slug: string; name: string } | null;
};

type LandingCourse = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  level: CourseLevel;
  topicName: string | null;
  lessonCount: number;
  minutes: number;
};

type LandingPath = {
  slug: string;
  title: string;
  subtitle: string | null;
  courseCount: number;
};

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Learn',
    description: 'Read structured courses and language tutorials at your own pace.',
    href: '/courses',
    cta: 'Browse courses',
  },
  {
    step: '02',
    title: 'Practice',
    description: 'Solve coding problems in browser Web Workers and work through the 474 DSA sheet.',
    href: '/practice',
    cta: 'Open practice',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Ship guided portfolio projects with clear briefs, skills, and checkpoints.',
    href: '/projects',
    cta: 'View projects',
  },
  {
    step: '04',
    title: 'Career',
    description: 'Track live internships, jobs, hackathons, and your resume applications.',
    href: '/opportunities',
    cta: 'Find opportunities',
  },
];

function formatIsoDate(iso: string | null): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

async function getLandingData(): Promise<{
  signedIn: boolean;
  courses: LandingCourse[];
  paths: LandingPath[];
  opportunities: FeedListing[];
  catalogIsFallback: boolean;
}> {
  const fallback = getFallbackLandingCatalog();
  const fallbackCourses: LandingCourse[] = fallback.courses.slice(0, 6).map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle ?? null,
    level: c.level,
    topicName: c.topic?.name ?? null,
    lessonCount: c.lessonCount ?? 0,
    minutes: c.minutes ?? 0,
  }));
  const fallbackPaths: LandingPath[] = fallback.paths.slice(0, 4).map((p) => ({
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle ?? null,
    courseCount: p.courseCount ?? 0,
  }));

  const liveFeedPromise = getFeedListings('all', '', 6).catch(() => [] as FeedListing[]);

  if (!supabaseConfigured) {
    return {
      signedIn: false,
      courses: fallbackCourses,
      paths: fallbackPaths,
      opportunities: await liveFeedPromise,
      catalogIsFallback: true,
    };
  }

  try {
    const supabase = await createClient();
    const [{ data: authData }, { data: rows }, { data: pathRows }, { data: pathLinks }, opportunities] =
      await Promise.all([
        supabase.auth.getUser(),
        supabase
          .from('courses')
          .select('id, slug, title, subtitle, level, topic:topics(slug, name)')
          .eq('status', 'published')
          .order('published_at', { ascending: false })
          .limit(6),
        supabase
          .from('paths')
          .select('id, slug, title, subtitle')
          .eq('status', 'published')
          .order('created_at', { ascending: false })
          .limit(4),
        supabase.from('path_courses').select('path_id'),
        liveFeedPromise,
      ]);

    const userId = authData?.user?.id ?? null;
    const rawCourses = (rows ?? []) as unknown as CourseRow[];

    if (rawCourses.length === 0) {
      return {
        signedIn: Boolean(userId),
        courses: fallbackCourses,
        paths: fallbackPaths,
        opportunities,
        catalogIsFallback: true,
      };
    }

    const courseIds = rawCourses.map((c) => c.id);
    const { data: lessons } = await supabase
      .from('lessons')
      .select('course_id, est_minutes')
      .in('course_id', courseIds);

    const lessonRows = (lessons ?? []) as { course_id: string; est_minutes: number | null }[];
    const courses: LandingCourse[] = rawCourses.map((c) => {
      const mine = lessonRows.filter((l) => l.course_id === c.id);
      return {
        id: c.id,
        slug: c.slug,
        title: c.title,
        subtitle: c.subtitle,
        level: c.level,
        topicName: c.topic?.name ?? null,
        lessonCount: mine.length,
        minutes: mine.reduce((sum, l) => sum + (l.est_minutes ?? 0), 0),
      };
    });

    const paths: LandingPath[] =
      pathRows && pathRows.length > 0
        ? (pathRows as { id: string; slug: string; title: string; subtitle: string | null }[]).map((p) => ({
            slug: p.slug,
            title: p.title,
            subtitle: p.subtitle,
            courseCount: (pathLinks ?? []).filter((l) => l.path_id === p.id).length,
          }))
        : fallbackPaths;

    return {
      signedIn: Boolean(userId),
      courses,
      paths,
      opportunities,
      catalogIsFallback: false,
    };
  } catch {
    return {
      signedIn: false,
      courses: fallbackCourses,
      paths: fallbackPaths,
      opportunities: await liveFeedPromise,
      catalogIsFallback: true,
    };
  }
}

export default async function LandingPage() {
  if (supabaseConfigured) {
    const viewerId = await getViewerId().catch(() => null);
    if (viewerId) redirect('/dashboard');
  }

  const { signedIn, courses, paths, opportunities, catalogIsFallback } = await getLandingData();
  const topLanguages = LEARNING_LANGUAGES.slice(0, 8);

  return (
    <div className="min-h-screen bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar signedIn={signedIn} />

      <main id="main-content">
        {/* 1. Hero + Signature Runnable Code Editor */}
        <section className="mx-auto w-full max-w-[1240px] px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pt-14">
          <div className="grid items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
            <div className="space-y-5 lg:pt-4">
              <h1 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ds-text)] sm:text-[48px] lg:text-[56px]">
                Learn. Build. Become.
              </h1>
              <p className="max-w-[46ch] text-base leading-7 text-[var(--ds-text-muted)] sm:text-[17px]">
                Free engineering lessons, a real browser code runner, 474 DSA problems, and live opportunities — built without noise.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/courses"
                  className="inline-flex min-h-11 items-center gap-2 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-5 text-sm font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                >
                  <span>Explore courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/tutorials"
                  className="inline-flex min-h-11 items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-5 text-sm font-semibold text-[var(--ds-text)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                >
                  Read tutorials
                </Link>
              </div>
            </div>

            <div className="min-w-0">
              <HomeSandbox />
            </div>
          </div>
        </section>

        {/* 2. Ruled 4-Step Journey */}
        <section
          aria-labelledby="journey-heading"
          className="border-y border-[var(--ds-border)] bg-[var(--ds-surface)]"
        >
          <div className="mx-auto w-full max-w-[1240px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
            <h2 id="journey-heading" className="sr-only">
              How ASCI Academy works
            </h2>
            <nav
              aria-label="Learning journey"
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:divide-x lg:divide-[var(--ds-border)]"
            >
              {JOURNEY_STEPS.map((item, idx) => (
                <div
                  key={item.title}
                  className={idx > 0 ? 'lg:pl-6' : undefined}
                >
                  <span className="font-mono text-xs text-[var(--ds-text-muted)]">
                    {item.step}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ds-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-[var(--ds-text-muted)]">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-3 inline-flex min-h-9 items-center gap-1 text-sm font-medium text-[var(--ds-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </nav>
          </div>
        </section>

        {/* 3. Courses & Paths (Asymmetric 2-column layout) */}
        <section
          aria-labelledby="courses-heading"
          className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ds-border)] pb-5">
            <div>
              <h2
                id="courses-heading"
                className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-text)] sm:text-3xl"
              >
                Structured courses and tracks
              </h2>
              <p className="mt-1 max-w-[60ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                {catalogIsFallback
                  ? 'Introductory core curriculum available right now. Free to read; optional Course Pass adds graded checks and certificates.'
                  : 'Published courses reviewed by the ASCI team. Free to read; optional Course Pass adds graded checks and certificates.'}
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[var(--ds-primary)] hover:underline"
            >
              All courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            {/* Courses list (quiet ruled rows instead of identical card grid) */}
            <div className="divide-y divide-[var(--ds-border)] border-b border-[var(--ds-border)]">
              {courses.length === 0 ? (
                <p className="py-8 text-sm text-[var(--ds-text-muted)]">
                  No published courses are listed yet. Explore the{' '}
                  <Link href="/tutorials" className="font-medium text-[var(--ds-primary)] underline">
                    tutorial library
                  </Link>{' '}
                  in the meantime.
                </p>
              ) : (
                courses.map((course) => (
                  <Link
                    key={course.id}
                    href={`/courses/${course.slug}`}
                    className="group flex flex-col justify-between gap-2 py-5 transition-colors hover:bg-[var(--ds-surface)] sm:flex-row sm:items-center sm:px-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[16px] font-semibold text-[var(--ds-text)] group-hover:text-[var(--ds-primary)]">
                          {course.title}
                        </h3>
                        <Badge variant="outline">{LEVEL_LABEL[course.level] ?? course.level}</Badge>
                      </div>
                      {course.subtitle && (
                        <p className="max-w-[60ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                          {course.subtitle}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-xs text-[var(--ds-text-muted)]">
                      {course.lessonCount > 0 && <span>{course.lessonCount} lessons</span>}
                      {course.minutes > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatMinutes(course.minutes)}
                        </span>
                      )}
                      <ArrowRight
                        className="h-4 w-4 text-[var(--ds-primary)] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))
              )}
            </div>

            {/* Paths & Language Tutorials sidebar */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--ds-text)]">
                    Learning paths
                  </h3>
                  <Link href="/paths" className="text-xs font-medium text-[var(--ds-primary)] hover:underline">
                    View all
                  </Link>
                </div>
                <ul className="mt-3 divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)]">
                  {paths.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/paths/${p.slug}`}
                        className="flex min-h-12 items-center justify-between gap-3 py-3 text-sm hover:text-[var(--ds-primary)]"
                      >
                        <span className="font-medium text-[var(--ds-text)]">{p.title}</span>
                        {p.courseCount > 0 && (
                          <span className="shrink-0 text-xs text-[var(--ds-text-muted)]">
                            {p.courseCount} courses
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--ds-text)]">
                    Tutorial tracks
                  </h3>
                  <Link href="/tutorials" className="text-xs font-medium text-[var(--ds-primary)] hover:underline">
                    All {LEARNING_LANGUAGES.length}
                  </Link>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topLanguages.map((lang) => (
                    <Link
                      key={lang.slug}
                      href={lang.tutorialHref}
                      className="inline-flex min-h-9 items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 text-xs font-medium text-[var(--ds-text)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
                    >
                      {lang.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Live Opportunities */}
        <section
          aria-labelledby="opportunities-heading"
          className="border-t border-[var(--ds-border)] bg-[var(--ds-surface)]"
        >
          <div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ds-border)] pb-5">
              <div>
                <h2
                  id="opportunities-heading"
                  className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-text)] sm:text-3xl"
                >
                  Live opportunities
                </h2>
                <p className="mt-1 max-w-[60ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                  Fetched from public sources (Remotive, Arbeitnow, Devpost, Codeforces). Applications open on the original listing site.
                </p>
              </div>
              <Link
                href="/opportunities"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[var(--ds-primary)] hover:underline"
              >
                Browse all opportunities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {opportunities.length === 0 ? (
              <div className="py-10 text-sm text-[var(--ds-text-muted)]">
                Live feeds did not respond right now.{' '}
                <Link href="/opportunities" className="font-medium text-[var(--ds-primary)] underline">
                  Open the opportunities board
                </Link>{' '}
                to check again or browse reviewed employer listings.
              </div>
            ) : (
              <div className="mt-2 divide-y divide-[var(--ds-border)] border-b border-[var(--ds-border)]">
                {opportunities.map((item) => {
                  const formattedDate = formatIsoDate(item.date);
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between gap-2 py-4 transition-colors hover:bg-[var(--ds-canvas)] sm:flex-row sm:items-center sm:px-3"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[15px] font-semibold text-[var(--ds-text)] group-hover:text-[var(--ds-primary)]">
                            {item.title}
                          </span>
                          <Badge variant="outline">{item.kind}</Badge>
                        </div>
                        <p className="text-xs text-[var(--ds-text-muted)]">
                          {item.company}
                          {item.location ? ` · ${item.location}` : ''}
                          {item.meta ? ` · ${item.meta}` : ''}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3 text-xs text-[var(--ds-text-muted)]">
                        <span>{item.source}</span>
                        {formattedDate && <span>{formattedDate}</span>}
                        <ArrowUpRight className="h-4 w-4 text-[var(--ds-primary)]" aria-hidden="true" />
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 5. Pricing Summary */}
        <section
          aria-labelledby="pricing-summary-heading"
          className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ds-border)] pb-5">
            <div>
              <h2
                id="pricing-summary-heading"
                className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-text)] sm:text-3xl"
              >
                Transparent pricing
              </h2>
              <p className="mt-1 max-w-[60ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                Start free. Pay once only for the courses you want certified, or choose a subscription for full practice and mentoring.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[var(--ds-primary)] hover:underline"
            >
              Compare all plans
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-[var(--ds-border)] bg-[var(--ds-canvas)] text-xs font-semibold text-[var(--ds-text-muted)]">
                <tr>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Includes</th>
                  <th className="px-4 py-3">Billing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ds-border)]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[var(--ds-text)]">Free</td>
                  <td className="px-4 py-3.5 font-mono text-[var(--ds-text)]">₹0</td>
                  <td className="px-4 py-3.5 text-[var(--ds-text-muted)]">
                    All tutorial lessons, core course readings, starter practice problems
                  </td>
                  <td className="px-4 py-3.5 text-[var(--ds-text-muted)]">No card required</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[var(--ds-text)]">Course Pass</td>
                  <td className="px-4 py-3.5 font-mono text-[var(--ds-text)]">Per course</td>
                  <td className="px-4 py-3.5 text-[var(--ds-text-muted)]">
                    Graded quizzes, coding exercises, PDFs, certificate for one course
                  </td>
                  <td className="px-4 py-3.5 text-[var(--ds-text-muted)]">One-time, no renewal</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[var(--ds-text)]">Pro Learner</td>
                  <td className="px-4 py-3.5 font-mono text-[var(--ds-text)]">₹1,999/mo</td>
                  <td className="px-4 py-3.5 text-[var(--ds-text-muted)]">
                    Full practice library, interactive labs, visualizers, certificates
                  </td>
                  <td className="px-4 py-3.5 text-[var(--ds-text-muted)]">Monthly or ₹17,988/yr</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[var(--ds-text)]">Mentorship</td>
                  <td className="px-4 py-3.5 font-mono text-[var(--ds-text)]">₹5,999/mo</td>
                  <td className="px-4 py-3.5 text-[var(--ds-text-muted)]">
                    Everything in Pro plus 1-on-1 code reviews, mock interviews, resume help
                  </td>
                  <td className="px-4 py-3.5 text-[var(--ds-text-muted)]">Monthly or ₹53,988/yr</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[var(--ds-text-muted)]">
            Subscriptions renew automatically until cancelled. See full{' '}
            <Link href="/legal/refunds" className="text-[var(--ds-primary)] underline underline-offset-2">
              refund and cancellation terms
            </Link>
            .
          </p>
        </section>

        {/* 6. FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="border-t border-[var(--ds-border)] bg-[var(--ds-surface)]"
        >
          <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12 lg:px-8">
            <div className="space-y-3">
              <h2
                id="faq-heading"
                className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-text)] sm:text-3xl"
              >
                Common questions
              </h2>
              <p className="max-w-[38ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                Clear answers about free lessons, Course Passes, code runners, live feeds, and verification.
              </p>
              <Link
                href="/contact"
                className="inline-flex min-h-10 items-center text-sm font-medium text-[var(--ds-primary)] hover:underline"
              >
                Contact support
              </Link>
            </div>
            <HomeFaq />
          </div>
        </section>
      </main>

      <UnstopFooter />
    </div>
  );
}
