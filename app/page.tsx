import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Database,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  MessageSquareCode,
  PlayCircle,
  Search,
  Sparkles,
  Target,
  Terminal,
  Video,
} from 'lucide-react';
import UnifiedNavbar from '@/components/navigation/UnifiedNavbar';
import UnstopFooter from '@/components/unstop-landing/UnstopFooter';
import { HomeSandbox } from '@/components/home/HomeSandbox';
import { HomeFaq } from '@/components/home/HomeFaq';
import CourseCard from '@/components/learn/CourseCard';
import { getViewerId } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { supabaseConfigured } from '@/lib/supabase/env';
import { getFallbackLandingCatalog } from '@/lib/courses-fallback';
import { LEARNING_LANGUAGES } from '@/lib/academy/catalog';
import { GUIDED_PROJECTS } from '@/lib/projects-data';
import type { CourseLevel } from '@/lib/types';

export const metadata: Metadata = {
  title: { absolute: 'ASCI Academy — Computer Science Courses, Tutorials & Coding Labs' },
  description:
    'Learn Computer Science with structured courses, 14 free language tutorial tracks, browser code execution, the 474 DSA sheet, and guided engineering projects.',
};

type CourseRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  cover_url: string | null;
  level: CourseLevel;
  instructor_name: string | null;
  topic: { slug?: string; name: string } | null;
};

type LandingCourse = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  cover_url: string | null;
  level: CourseLevel;
  instructor_name: string | null;
  topic: { slug?: string; name: string } | null;
  lessonCount: number;
  minutes: number;
};

type LandingPath = {
  slug: string;
  title: string;
  subtitle: string | null;
  courseCount: number;
};

const HERO_BENTO = [
  {
    title: 'CS Courses',
    subtitle: 'Structured modules & quizzes',
    href: '/courses',
    tint: 'bg-[var(--us-tint-blue)] border-[#C7E0FA]',
    iconWrap: 'bg-white text-[#0073E6] border-[#BFDBFE]',
    icon: BookOpen,
  },
  {
    title: 'Tutorials',
    subtitle: `${LEARNING_LANGUAGES.length} free language tracks`,
    href: '/tutorials',
    tint: 'bg-[var(--us-tint-lavender)] border-[#DDD6FE]',
    iconWrap: 'bg-white text-[#6D28D9] border-[#DDD6FE]',
    icon: Code2,
  },
  {
    title: 'DSA Sheet',
    subtitle: '474 interview problems',
    href: '/practice/dsa',
    tint: 'bg-[var(--us-tint-mint)] border-[#A7F3D0]',
    iconWrap: 'bg-white text-[#047857] border-[#A7F3D0]',
    icon: Target,
  },
  {
    title: 'Projects',
    subtitle: `${GUIDED_PROJECTS.length} guided CS builds`,
    href: '/projects',
    tint: 'bg-[var(--us-tint-amber)] border-[#FDE68A]',
    iconWrap: 'bg-white text-[#B45309] border-[#FDE68A]',
    icon: FolderGit2,
  },
  {
    title: 'Learning Paths',
    subtitle: 'Ordered course roadmaps',
    href: '/paths',
    tint: 'bg-[var(--us-tint-cyan)] border-[#A5F3FC]',
    iconWrap: 'bg-white text-[#0E7490] border-[#A5F3FC]',
    icon: Layers,
  },
  {
    title: 'Live Classes',
    subtitle: 'Scheduled instructor sessions',
    href: '/live-classes',
    tint: 'bg-[var(--us-tint-rose)] border-[#FECDD3]',
    iconWrap: 'bg-white text-[#BE123C] border-[#FECDD3]',
    icon: Video,
  },
] as const;

const CS_SUBJECTS = [
  {
    label: 'Programming Foundations',
    tag: 'CS-101',
    desc: 'Variables, control flow, functions & problem solving',
    href: '/courses?topic=programming',
    icon: Terminal,
    color: 'text-[#0073E6] bg-[#EBF4FF]',
  },
  {
    label: 'Data Structures & Algorithms',
    tag: 'DSA-201',
    desc: 'Arrays, trees, graphs, DP & Big-O complexity',
    href: '/practice/dsa',
    icon: Cpu,
    color: 'text-[#047857] bg-[#E8F9F0]',
  },
  {
    label: 'Web & Full-Stack',
    tag: 'WEB-102',
    desc: 'HTML, CSS, JavaScript, React & Next.js',
    href: '/courses?topic=web-development',
    icon: Globe,
    color: 'text-[#6D28D9] bg-[#F1ECFF]',
  },
  {
    label: 'Databases & SQL',
    tag: 'DBMS-202',
    desc: 'Relational modeling, JOINs, indexes & queries',
    href: '/courses?topic=data-ai',
    icon: Database,
    color: 'text-[#B45309] bg-[#FFF6DC]',
  },
  {
    label: 'Linux, Cloud & Containers',
    tag: 'SYS-301',
    desc: 'Shell workflows, OS basics, Docker & deployment',
    href: '/courses?topic=cloud-devops',
    icon: Layers,
    color: 'text-[#0E7490] bg-[#E6F7FA]',
  },
  {
    label: 'Git & Developer Workflow',
    tag: 'DEV-105',
    desc: 'Version control, branching, PRs & collaboration',
    href: '/courses?topic=tools-workflow',
    icon: GitBranch,
    color: 'text-[#BE123C] bg-[#FFF0ED]',
  },
  {
    label: 'Coding Practice Labs',
    tag: 'LAB-101',
    desc: 'Interactive exercises & self-check quizzes',
    href: '/practice',
    icon: PlayCircle,
    color: 'text-[#1C4980] bg-[#DCEBFE]',
  },
  {
    label: 'Technical Interviews',
    tag: 'INT-301',
    desc: 'Portfolios, problem walkthroughs & prep',
    href: '/courses?topic=career-skills',
    icon: MessageSquareCode,
    color: 'text-[#005BB8] bg-[#EBF4FF]',
  },
] as const;

const LEARNING_STEPS = [
  {
    step: '01',
    title: 'Learn',
    description: 'Read structured CS courses and original language tutorials at your own pace.',
    href: '/courses',
    cta: 'Browse courses',
  },
  {
    step: '02',
    title: 'Practice',
    description: 'Run code in browser Web Workers and work through the 474 DSA sheet.',
    href: '/practice',
    cta: 'Start practicing',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Follow guided CS project briefs with milestones and implementation checklists.',
    href: '/projects',
    cta: 'Explore projects',
  },
  {
    step: '04',
    title: 'Certify',
    description: 'Complete assessments to earn certificates anyone can verify at /verify.',
    href: '/verify',
    cta: 'Verify registry',
  },
] as const;

async function getLandingData(): Promise<{
  signedIn: boolean;
  courses: LandingCourse[];
  paths: LandingPath[];
  catalogIsFallback: boolean;
}> {
  const fallback = getFallbackLandingCatalog();
  const fallbackCourses: LandingCourse[] = fallback.courses.slice(0, 6).map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle ?? null,
    cover_url: c.cover_url ?? null,
    level: c.level,
    instructor_name: c.instructor_name ?? 'ASCI Curriculum Team',
    topic: c.topic ? { slug: c.topic.slug, name: c.topic.name } : null,
    lessonCount: c.lessonCount ?? 0,
    minutes: c.minutes ?? 0,
  }));
  const fallbackPaths: LandingPath[] = fallback.paths.slice(0, 4).map((p) => ({
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle ?? null,
    courseCount: p.courseCount ?? 0,
  }));

  if (!supabaseConfigured) {
    return {
      signedIn: false,
      courses: fallbackCourses,
      paths: fallbackPaths,
      catalogIsFallback: true,
    };
  }

  try {
    const supabase = await createClient();
    const [{ data: authData }, { data: rows }, { data: pathRows }, { data: pathLinks }] =
      await Promise.all([
        supabase.auth.getUser(),
        supabase
          .from('courses')
          .select('id, slug, title, subtitle, cover_url, level, instructor_name, topic:topics(slug, name)')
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
      ]);

    const userId = authData?.user?.id ?? null;
    const rawCourses = (rows ?? []) as unknown as CourseRow[];

    if (rawCourses.length === 0) {
      return {
        signedIn: Boolean(userId),
        courses: fallbackCourses,
        paths: fallbackPaths,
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
        cover_url: c.cover_url,
        level: c.level,
        instructor_name: c.instructor_name,
        topic: c.topic,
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
      catalogIsFallback: false,
    };
  } catch {
    return {
      signedIn: false,
      courses: fallbackCourses,
      paths: fallbackPaths,
      catalogIsFallback: true,
    };
  }
}

export default async function LandingPage() {
  if (supabaseConfigured) {
    const viewerId = await getViewerId().catch(() => null);
    if (viewerId) redirect('/dashboard');
  }

  const { signedIn, courses, paths, catalogIsFallback } = await getLandingData();
  const totalTutorialLessons = LEARNING_LANGUAGES.reduce((sum, lang) => sum + lang.lessonCount, 0);

  return (
    <div className="min-h-screen bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar signedIn={signedIn} />

      <main id="main-content">
        {/* 1. Unstop-Inspired Split Hero + Pastel CS Bento Grid */}
        <section className="us-hero-surface border-b border-[var(--ds-border)]">
          <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-8 lg:py-16">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[var(--ds-primary-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ds-heading)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--ds-primary)]" aria-hidden="true" />
                <span>Learn. Build. Become.</span>
                <span className="h-1 w-1 rounded-full bg-[var(--ds-highlight)]" aria-hidden="true" />
                <span className="text-[var(--ds-primary)]">Computer Science Platform</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ds-heading)] sm:text-[48px] lg:text-[54px]">
                  Master{' '}
                  <span className="relative inline-block text-[var(--ds-primary)]">
                    Computer Science
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-2 rounded-full bg-[var(--ds-highlight)]/70"
                    />
                  </span>{' '}
                  by Building.
                </h1>
                <p className="max-w-[54ch] text-base leading-7 text-[var(--ds-text-muted)] sm:text-[17px]">
                  Structured CS courses, {LEARNING_LANGUAGES.length} free language tutorial tracks, browser code execution, and the 474 DSA sheet — all organized in one focused learning platform.
                </p>
              </div>

              {/* Prominent Unstop Pill Search */}
              <form
                action="/courses"
                method="get"
                role="search"
                className="flex max-w-[520px] items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] p-1.5 shadow-[var(--ds-shadow-sm)] transition-colors focus-within:border-[var(--ds-primary)] focus-within:ring-2 focus-within:ring-[var(--ds-primary)]/15"
              >
                <Search className="ml-3 h-4 w-4 shrink-0 text-[var(--ds-text-muted)]" aria-hidden="true" />
                <label htmlFor="hero-course-search" className="sr-only">
                  Search Computer Science courses
                </label>
                <input
                  id="hero-course-search"
                  name="q"
                  type="search"
                  placeholder="Search Python, DSA, SQL, Web, Linux…"
                  className="h-10 min-w-0 flex-1 bg-transparent text-sm text-[var(--ds-text)] outline-none placeholder:text-[var(--ds-text-muted)]"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--ds-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                >
                  Search
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/courses"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ds-brand-navy)] px-6 text-sm font-semibold text-white shadow-[var(--ds-shadow-sm)] transition-colors hover:bg-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                >
                  <span>Explore CS courses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/paths"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-6 text-sm font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                >
                  View learning paths
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-[var(--ds-text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
                  Free core readings &amp; tutorials
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--ds-primary)]" aria-hidden="true" />
                  {totalTutorialLessons} published tutorial lessons
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--ds-highlight)]" aria-hidden="true" />
                  JS &amp; Python run locally in browser
                </span>
              </div>
            </div>

            {/* Right: Unstop-Signature 2x3 Pastel CS Bento Tiles */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4" aria-label="Quick CS learning destinations">
              {HERO_BENTO.map((tile) => {
                const Icon = tile.icon;
                return (
                  <Link
                    key={tile.title}
                    href={tile.href}
                    className={`group flex min-h-[126px] flex-col justify-between rounded-2xl border p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[var(--ds-shadow-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] sm:p-5 ${tile.tint}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl border shadow-2xs ${tile.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-[var(--ds-heading)] opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-4">
                      <p className="font-display text-[15px] font-bold leading-tight text-[var(--ds-heading)] sm:text-[16px]">
                        {tile.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ds-text-muted)]">
                        {tile.subtitle}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Featured Computer Science Courses */}
        <section
          aria-labelledby="courses-heading"
          className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2
                id="courses-heading"
                className="us-section-accent font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl"
              >
                Featured Computer Science Courses
              </h2>
              <p className="max-w-[62ch] pl-3.5 text-sm leading-6 text-[var(--ds-text-muted)]">
                {catalogIsFallback
                  ? 'Core starter courses available right now. Every reading is free; optional Course Passes unlock graded checks and certificates.'
                  : 'Published courses reviewed by the ASCI team. Every reading is free; optional Course Passes unlock graded checks and certificates.'}
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-sm font-semibold text-[var(--ds-primary)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
            >
              <span>View all courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {courses.length === 0 ? (
            <div className="us-card mt-8 p-10 text-center">
              <p className="text-sm font-semibold text-[var(--ds-heading)]">No published courses listed yet</p>
              <p className="mt-1 text-sm text-[var(--ds-text-muted)]">
                Start with the{' '}
                <Link href="/tutorials" className="font-semibold text-[var(--ds-primary)] underline">
                  tutorial library
                </Link>{' '}
                in the meantime.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </section>

        {/* 3. Explore by Core CS Subject */}
        <section
          aria-labelledby="subjects-heading"
          className="border-y border-[var(--ds-border)] bg-[var(--ds-surface)]"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h2
                  id="subjects-heading"
                  className="us-section-accent font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl"
                >
                  Explore by CS Subject
                </h2>
                <p className="max-w-[60ch] pl-3.5 text-sm leading-6 text-[var(--ds-text-muted)]">
                  Jump directly into foundational computer science disciplines and hands-on coding labs.
                </p>
              </div>
              <Link
                href="/explore"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[var(--ds-primary)] hover:underline"
              >
                Explore everything
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CS_SUBJECTS.map((subject) => {
                const Icon = subject.icon;
                return (
                  <Link
                    key={subject.label}
                    href={subject.href}
                    className="us-card us-card-hover group flex flex-col justify-between p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className={`grid h-10 w-10 place-items-center rounded-xl ${subject.color}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--ds-text-muted)]">
                        {subject.tag}
                      </span>
                    </div>
                    <div className="mt-4 space-y-1">
                      <h3 className="text-[15.5px] font-bold leading-snug text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                        {subject.label}
                      </h3>
                      <p className="text-xs leading-5 text-[var(--ds-text-muted)]">
                        {subject.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Interactive Browser Code Sandbox */}
        <section
          aria-labelledby="sandbox-heading"
          className="bg-[var(--ds-primary-soft)]/70"
        >
          <div className="mx-auto grid w-full max-w-[1280px] items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[var(--ds-surface)] px-3 py-1 text-xs font-semibold text-[var(--ds-primary)]">
                Try it live · No account required
              </span>
              <h2
                id="sandbox-heading"
                className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl"
              >
                Practice CS code right in your browser
              </h2>
              <p className="max-w-[46ch] text-sm leading-6 text-[var(--ds-text-muted)] sm:text-[15px]">
                Run JavaScript in an isolated Web Worker or Python via Pyodide directly in your tab. Every check prints real pass/fail verdicts and runtime duration.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/practice"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--ds-primary-hover)]"
                >
                  Open practice lab
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/practice/dsa"
                  className="inline-flex min-h-10 items-center rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-5 text-sm font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
                >
                  474 DSA Sheet
                </Link>
              </div>
            </div>

            <div className="min-w-0">
              <HomeSandbox />
            </div>
          </div>
        </section>

        {/* 5. Learning Paths + 4-Step Journey */}
        <section
          aria-labelledby="paths-heading"
          className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2
                id="paths-heading"
                className="us-section-accent font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl"
              >
                Guided Learning Paths
              </h2>
              <p className="max-w-[60ch] pl-3.5 text-sm leading-6 text-[var(--ds-text-muted)]">
                Follow curated course sequences instead of guessing what to learn next.
              </p>
            </div>
            <Link
              href="/paths"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-sm font-semibold text-[var(--ds-primary)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
            >
              <span>All paths</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {paths.map((p, idx) => (
              <Link
                key={p.slug}
                href={`/paths/${p.slug}`}
                className="us-card us-card-hover group flex flex-col overflow-hidden"
              >
                <div className="flex items-center justify-between bg-[var(--ds-brand-navy)] px-4 py-3 text-white">
                  <span className="font-mono text-xs font-semibold text-[#FFC700]">
                    PATH 0{idx + 1}
                  </span>
                  {p.courseCount > 0 && (
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium">
                      {p.courseCount} {p.courseCount === 1 ? 'course' : 'courses'}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[17px] font-bold leading-snug text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                    {p.title}
                  </h3>
                  {p.subtitle && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[var(--ds-text-muted)]">
                      {p.subtitle}
                    </p>
                  )}
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-[var(--ds-primary)]">
                    Open roadmap
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* 4-Step Study Loop */}
          <div className="mt-10 grid gap-4 rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--ds-border)]">
            {LEARNING_STEPS.map((item, idx) => (
              <div key={item.title} className={idx > 0 ? 'lg:pl-6' : undefined}>
                <span className="inline-flex h-7 items-center rounded-full bg-[var(--ds-primary-soft)] px-2.5 font-mono text-[11px] font-bold text-[var(--ds-primary)]">
                  Step {item.step}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-[var(--ds-heading)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-[var(--ds-text-muted)]">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ds-primary)] hover:underline"
                >
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Free Language Tutorials Library */}
        <section
          aria-labelledby="tutorials-heading"
          className="border-y border-[var(--ds-border)] bg-[var(--ds-surface)]"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h2
                  id="tutorials-heading"
                  className="us-section-accent font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl"
                >
                  {LEARNING_LANGUAGES.length} Free Language Tutorial Tracks
                </h2>
                <p className="max-w-[60ch] pl-3.5 text-sm leading-6 text-[var(--ds-text-muted)]">
                  Pick a programming language, study short explained examples, and verify what you learned.
                </p>
              </div>
              <Link
                href="/tutorials"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[var(--ds-primary)] hover:underline"
              >
                Browse all tutorials
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
              {LEARNING_LANGUAGES.map((lang) => (
                <Link
                  key={lang.slug}
                  href={lang.tutorialHref}
                  className="us-card us-card-hover group flex flex-col items-center p-4 text-center"
                >
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl font-mono text-xs font-bold text-white"
                    style={{ backgroundColor: lang.color }}
                    aria-hidden="true"
                  >
                    {lang.shortLabel}
                  </span>
                  <span className="mt-2.5 text-sm font-bold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                    {lang.name}
                  </span>
                  <span className="mt-0.5 text-[11px] text-[var(--ds-text-muted)]">
                    {lang.lessonCount} lessons
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Transparent Pricing Summary */}
        <section
          aria-labelledby="pricing-summary-heading"
          className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2
                id="pricing-summary-heading"
                className="us-section-accent font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl"
              >
                Simple, Transparent Pricing
              </h2>
              <p className="max-w-[60ch] pl-3.5 text-sm leading-6 text-[var(--ds-text-muted)]">
                Start free with all tutorials and core readings. Pay only when you want graded assessments, certificates, or 1-on-1 mentorship.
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

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: 'Free',
                price: '₹0',
                cycle: 'No card required',
                desc: 'All tutorial lessons, core course readings, and starter practice problems.',
                highlight: false,
              },
              {
                name: 'Course Pass',
                price: 'Per course',
                cycle: 'One-time · No renewal',
                desc: 'Graded quizzes, coding exercises, downloads, and certificate for one course.',
                highlight: false,
              },
              {
                name: 'Pro Learner',
                price: '₹1,999/mo',
                cycle: 'Or ₹17,988/yr',
                desc: 'Full 474 DSA sheet, interactive labs, visualizers, and course certificates.',
                highlight: true,
              },
              {
                name: 'Mentorship',
                price: '₹5,999/mo',
                cycle: 'Or ₹53,988/yr',
                desc: 'Everything in Pro plus weekly 1-on-1 code reviews, mock interviews, and resume help.',
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-5 ${
                  plan.highlight
                    ? 'border-[var(--ds-primary)] bg-[var(--ds-primary-soft)]/60 shadow-[var(--ds-shadow-sm)]'
                    : 'border-[var(--ds-border)] bg-[var(--ds-surface)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--ds-heading)]">
                    {plan.name}
                  </h3>
                  {plan.highlight && (
                    <span className="rounded-full bg-[var(--ds-highlight)] px-2.5 py-0.5 text-[10.5px] font-bold text-[#1C4980]">
                      Full Access
                    </span>
                  )}
                </div>
                <p className="mt-3 font-display text-2xl font-bold text-[var(--ds-heading)]">
                  {plan.price}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[var(--ds-text-muted)]">
                  {plan.cycle}
                </p>
                <p className="mt-3 text-xs leading-5 text-[var(--ds-text-muted)]">
                  {plan.desc}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--ds-text-muted)]">
            Subscriptions renew automatically until cancelled. Read our{' '}
            <Link href="/legal/refunds" className="font-medium text-[var(--ds-primary)] underline underline-offset-2">
              refund and cancellation policy
            </Link>
            .
          </p>
        </section>

        {/* 8. FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="border-t border-[var(--ds-border)] bg-[var(--ds-surface)]"
        >
          <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12 lg:px-8">
            <div className="space-y-3">
              <h2
                id="faq-heading"
                className="us-section-accent font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl"
              >
                Common Questions
              </h2>
              <p className="max-w-[38ch] pl-3.5 text-sm leading-6 text-[var(--ds-text-muted)]">
                Clear answers about free CS lessons, Course Passes, browser code execution, and certificate verification.
              </p>
              <Link
                href="/contact"
                className="ml-3.5 inline-flex min-h-10 items-center text-sm font-semibold text-[var(--ds-primary)] hover:underline"
              >
                Contact support
              </Link>
            </div>
            <HomeFaq />
          </div>
        </section>

        {/* 9. Unstop Deep-Navy Final CTA Banner */}
        <section className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="us-navy-band flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-[54ch] space-y-2">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#FFC700]">
                Ready to start?
              </span>
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                Build real Computer Science fundamentals, one lesson at a time.
              </h2>
              <p className="text-sm leading-6 text-[#DCEBFE]">
                Create a free student account to save progress across courses, coding labs, and certificates.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/auth/signup"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FFC700] px-6 text-sm font-bold text-[#1C4980] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC700]"
              >
                <span>Join free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex min-h-11 items-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Browse courses
              </Link>
            </div>
          </div>
        </section>
      </main>

      <UnstopFooter />
    </div>
  );
}
