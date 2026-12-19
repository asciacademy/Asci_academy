'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  FileSearch,
  Flame,
  FolderGit2,
  Layers,
  Play,
  Sparkles,
  Video,
  Zap,
} from 'lucide-react';
import { PRACTICE_PROBLEMS, type PracticeProblemItem } from '@/lib/practice-problems';
import type { Application, Course, LiveClass, Profile } from '@/lib/types';
import { OrgMark, StatusBadge, formatDate } from '@/components/ui';
import CourseCard from '@/components/learn/CourseCard';
import { EMIL_EASE_OUT } from '@/components/motion/EmilMotion';
import { AnimatedTabPill } from '@/components/tactile';

export interface DashboardChecklistItem {
  label: string;
  done: boolean;
  href?: string;
}

export interface DashboardCertLite {
  id: string;
  code: string;
  title: string;
  kind: 'course' | 'path';
  issued_at: string;
  revoked_at: string | null;
}

export type DiscoverCourseItem = Pick<
  Course,
  'id' | 'slug' | 'title' | 'subtitle' | 'cover_url' | 'level' | 'instructor_name'
> & {
  topic: { slug?: string; name: string } | null;
  lessonCount: number;
  minutes: number;
};

const DAILY_GOALS = [15, 30, 45, 60] as const;
const GOAL_STORAGE_KEY = 'asci:daily-goal-mins';
const GOAL_EVENT = 'asci:daily-goal-change';
const SPRINT_STORAGE_KEY = 'asci:sprint-checked-ids';
const SPRINT_EVENT = 'asci:sprint-checked-change';

function subscribeKey(eventName: string, cb: () => void) {
  window.addEventListener('storage', cb);
  window.addEventListener(eventName, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(eventName, cb);
  };
}

function getGoalSnapshot(): number {
  try {
    const raw = Number(localStorage.getItem(GOAL_STORAGE_KEY));
    return DAILY_GOALS.includes(raw as (typeof DAILY_GOALS)[number]) ? raw : 30;
  } catch {
    return 30;
  }
}

function getSprintCheckedSnapshot(): string {
  try {
    return localStorage.getItem(SPRINT_STORAGE_KEY) || '[]';
  } catch {
    return '[]';
  }
}

/* ───────────── Signature Unstop Section Header ───────────── */
export function UnstopSectionHeading({
  title,
  subtitle,
  href,
  linkLabel = 'View All',
}: {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-0.5 h-6 w-[4px] shrink-0 rounded-full bg-[var(--ds-primary)]"
        />
        <div>
          <h2 className="font-display text-[19px] font-bold leading-snug tracking-[-0.02em] text-[var(--ds-heading)]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-[12.5px] font-medium text-[var(--ds-text-muted)]">{subtitle}</p>
          )}
        </div>
      </div>

      {href && (
        <Link
          href={href}
          className="group inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[#BFDBFE]/70 bg-[var(--ds-primary-soft)] px-3.5 text-[12.5px] font-semibold text-[var(--ds-primary)] transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary)] hover:text-white active:scale-[0.97] dark:border-[#3B82F6]/30"
        >
          <span>{linkLabel}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      )}
    </div>
  );
}

/* ───────────── Unstop CS-First Category Quick-Tiles Strip ───────────── */
export function UnstopCategoryStrip({
  courseCount,
  pathCount = 0,
  liveFeedCount,
  activeCourses,
  certCount = 0,
}: {
  courseCount: number;
  pathCount?: number;
  liveFeedCount: number;
  activeCourses: number;
  certCount?: number;
}) {
  const tiles = [
    {
      label: 'CS Courses',
      tag: courseCount > 0 ? `${courseCount} listed` : 'Catalog',
      href: '/dashboard/courses',
      icon: BookOpen,
      bg: 'bg-[var(--us-tint-blue)]',
      border: 'border-[#BFDBFE] dark:border-[#3B82F6]/30',
      iconTone: 'bg-[var(--ds-surface)] text-[var(--ds-primary)]',
    },
    {
      label: 'Learning Paths',
      tag: pathCount > 0 ? `${pathCount} joined` : 'Roadmaps',
      href: '/dashboard/paths',
      icon: Layers,
      bg: 'bg-[var(--us-tint-cyan)]',
      border: 'border-[#A5F3FC] dark:border-[#06B6D4]/30',
      iconTone: 'bg-[var(--ds-surface)] text-[#0E7490] dark:text-[#67E8F9]',
    },
    {
      label: 'Practice & DSA',
      tag: `${PRACTICE_PROBLEMS.length} drills`,
      href: '/practice/dsa',
      icon: Code2,
      bg: 'bg-[var(--us-tint-lavender)]',
      border: 'border-[#DDD6FE] dark:border-[#8B5CF6]/30',
      iconTone: 'bg-[var(--ds-surface)] text-[#6D28D9] dark:text-[#A78BFA]',
    },
    {
      label: 'Projects',
      tag: activeCourses > 0 ? 'Apply skills' : 'Build labs',
      href: '/dashboard/projects',
      icon: FolderGit2,
      bg: 'bg-[var(--us-tint-mint)]',
      border: 'border-[#A7F3D0] dark:border-[#10B981]/30',
      iconTone: 'bg-[var(--ds-surface)] text-[#047857] dark:text-[#34D399]',
    },
    {
      label: 'Live Classes',
      tag: liveFeedCount > 0 ? 'Schedule open' : 'Sessions',
      href: '/dashboard/live-classes',
      icon: Video,
      bg: 'bg-[var(--us-tint-rose)]',
      border: 'border-[#FECDD3] dark:border-[#F43F5E]/30',
      iconTone: 'bg-[var(--ds-surface)] text-[#BE123C] dark:text-[#FDA4AF]',
    },
    {
      label: 'Certificates',
      tag: certCount > 0 ? `${certCount} earned` : 'Verified',
      href: '/dashboard/certificates',
      icon: Award,
      bg: 'bg-[var(--us-tint-amber)]',
      border: 'border-[#FDE68A] dark:border-[#F59E0B]/30',
      iconTone: 'bg-[var(--ds-surface)] text-[#B45309] dark:text-[#FCD34D]',
    },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3">
      {tiles.map((tile) => {
        const Icon = tile.icon;
        return (
          <Link
            key={tile.label}
            href={tile.href}
            className={`group flex min-h-[100px] flex-col justify-between rounded-2xl border ${tile.border} ${tile.bg} p-3.5 transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[var(--ds-shadow-md)] active:scale-[0.98]`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className={`grid h-9 w-9 place-items-center rounded-xl shadow-xs ${tile.iconTone}`}>
                <Icon className="h-4.5 w-4.5" aria-hidden />
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[var(--ds-heading)] opacity-50 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100"
                aria-hidden
              />
            </div>
            <div className="mt-3">
              <p className="font-display text-[13.5px] font-bold leading-tight text-[var(--ds-heading)]">{tile.label}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-[var(--ds-text-muted)]">{tile.tag}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/* ───────────── Interactive Unstop Pill-Tabbed CS Courses Shelf ───────────── */
const LEVEL_TABS = [
  ['all', 'All Levels'],
  ['beginner', 'Beginner'],
  ['intermediate', 'Intermediate'],
  ['advanced', 'Advanced'],
] as const;

export function UnstopCoursesShelf({
  title,
  subtitle,
  courses,
}: {
  title: string;
  subtitle: string;
  courses: DiscoverCourseItem[];
}) {
  const reduce = useReducedMotion();
  const [level, setLevel] = useState<(typeof LEVEL_TABS)[number][0]>('all');

  const availableTabs = useMemo(
    () =>
      LEVEL_TABS.filter(([id]) =>
        id === 'all' ? true : courses.some((c) => c.level === id),
      ),
    [courses],
  );

  const visible = useMemo(
    () =>
      (level === 'all' ? courses : courses.filter((c) => c.level === level)).slice(0, 4),
    [courses, level],
  );

  if (!courses.length) return null;

  return (
    <section aria-label={title}>
      <UnstopSectionHeading
        title={title}
        subtitle={subtitle}
        href="/dashboard/courses"
        linkLabel="All courses"
      />

      {availableTabs.length > 2 && (
        <div className="us-no-scrollbar mb-4 flex w-full gap-1 overflow-x-auto rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] p-1 sm:inline-flex sm:w-auto">
          {availableTabs.map(([id, label]) => {
            const active = level === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setLevel(id)}
                aria-pressed={active}
                className={`relative min-h-[34px] shrink-0 cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors duration-150 ${
                  active ? 'text-white' : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)]'
                }`}
              >
                {active && (
                  <AnimatedTabPill
                    layoutId="dash-courses-level-pill"
                    className="absolute inset-0 rounded-full bg-[var(--ds-primary)]"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.div
        key={level}
        initial={reduce ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: EMIL_EASE_OUT }}
        className="grid gap-4 sm:grid-cols-2"
      >
        {visible.map((c) => (
          <CourseCard
            key={c.id}
            href={`/dashboard/courses/${c.slug}`}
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
      </motion.div>
    </section>
  );
}

/* ───────────── Unstop Sprint & Career Readiness Duo ───────────── */
export function UnstopSprintAndCareerDuo({
  skillCount,
  profilePct,
}: {
  skillCount: number;
  profilePct: number;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="flex flex-col justify-between rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ds-primary-text)]">
              <Code2 className="h-3 w-3" aria-hidden />
              Practice Track
            </span>
            <h3 className="font-display mt-2.5 text-[16.5px] font-semibold text-[var(--ds-heading)]">
              Daily Coding &amp; 474 DSA Sheet
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--ds-text-muted)]">
              Sharpen fundamentals across {PRACTICE_PROBLEMS.length} interactive drills and the structured DSA roadmap.
            </p>
          </div>
          <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[var(--ds-primary-text)] sm:grid">
            <Zap className="h-5 w-5" aria-hidden />
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link
            href="/practice"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--ds-primary)] px-4 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary-hover)] active:scale-[0.97]"
          >
            Start solving
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <Link
            href="/practice/dsa"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3.5 text-[12.5px] font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary-text)]"
          >
            Open 474 DSA
          </Link>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface-muted)] p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ds-primary-text)]">
              <FileSearch className="h-3 w-3" aria-hidden />
              Career Readiness
            </span>
            <h3 className="font-display mt-2.5 text-[16.5px] font-semibold text-[var(--ds-heading)]">
              Resume ATS &amp; Skill Matching
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--ds-text-muted)]">
              {skillCount >= 3
                ? `${skillCount} skills tagged on your profile (${profilePct}% complete). Check ATS alignment before applying.`
                : `Your profile is ${profilePct}% ready. Tag 3+ skills and scan your resume for stronger role matches.`}
            </p>
          </div>
          <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[var(--ds-primary-text)] sm:grid">
            <Sparkles className="h-5 w-5" aria-hidden />
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link
            href="/career/resume-analyzer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--ds-heading)] px-4 text-[12.5px] font-semibold text-[var(--ds-canvas)] transition-opacity hover:opacity-90 active:scale-[0.97]"
          >
            Check Resume ATS
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <Link
            href="/dashboard/profile"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#FCD34D] bg-[var(--ds-surface)] px-3.5 text-[12.5px] font-semibold text-[var(--ds-heading)] transition-colors hover:opacity-90"
          >
            Update skills
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ───────────── Interactive Practice Track Accordion (Unstop 100-Days Style) ───────────── */
const TOPIC_TABS = ['All', 'Python', 'JavaScript', 'DSA', 'Algorithms'] as const;

export function UnstopPracticeAccordion() {
  const reduce = useReducedMotion();
  const [topic, setTopic] = useState<(typeof TOPIC_TABS)[number]>('All');
  const [expandedId, setExpandedId] = useState<string>(PRACTICE_PROBLEMS[0]?.id ?? '');

  const checkedRaw = useSyncExternalStore(
    (cb) => subscribeKey(SPRINT_EVENT, cb),
    getSprintCheckedSnapshot,
    () => '[]',
  );
  const checkedSet = useMemo(() => {
    try {
      const parsed = JSON.parse(checkedRaw) as unknown;
      return new Set(Array.isArray(parsed) ? parsed.map(String) : []);
    } catch {
      return new Set<string>();
    }
  }, [checkedRaw]);

  const problems = useMemo(
    () =>
      topic === 'All'
        ? PRACTICE_PROBLEMS
        : PRACTICE_PROBLEMS.filter((p) => p.topic === topic),
    [topic],
  );

  const toggleSolved = (id: string) => {
    const next = new Set(checkedSet);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    try {
      localStorage.setItem(SPRINT_STORAGE_KEY, JSON.stringify([...next]));
      window.dispatchEvent(new Event(SPRINT_EVENT));
    } catch {
      // Ignore storage failures.
    }
  };

  const completedCount = PRACTICE_PROBLEMS.filter((p) => checkedSet.has(p.id)).length;
  const pct = PRACTICE_PROBLEMS.length
    ? Math.round((completedCount / PRACTICE_PROBLEMS.length) * 100)
    : 0;

  return (
    <section className="us-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="mt-0.5 h-6 w-[4px] shrink-0 rounded-full bg-[#6D28D9]" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-[18px] font-bold tracking-[-0.02em] text-[var(--ds-heading)]">
                Interactive Coding Sprint Checklist
              </h2>
              <span className="rounded-full bg-[var(--us-tint-lavender)] px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums text-[#6D28D9] dark:text-[#A78BFA]">
                {completedCount}/{PRACTICE_PROBLEMS.length} marked
              </span>
            </div>
            <p className="mt-0.5 text-[12.5px] font-medium text-[var(--ds-text-muted)]">
              Filter by topic, inspect sample I/O, and launch directly into the runner.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-[var(--ds-surface-muted)]">
              <div
                className="h-full rounded-full bg-[#059669] transition-[width] duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="font-mono text-[11.5px] font-bold tabular-nums text-[var(--ds-heading)]">
              {pct}%
            </span>
          </div>
          <Link
            href="/practice"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-[#BFDBFE]/70 bg-[var(--ds-primary-soft)] px-3.5 text-[12.5px] font-semibold text-[var(--ds-primary)] transition-colors hover:bg-[var(--ds-primary)] hover:text-white dark:border-[#3B82F6]/30"
          >
            Full Arena <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Unstop Segmented Track Pill */}
      <div className="us-no-scrollbar mt-4 flex w-full gap-1 overflow-x-auto rounded-full bg-[var(--ds-surface-muted)] p-1 sm:inline-flex sm:w-auto">
        {TOPIC_TABS.map((tab) => {
          const active = topic === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setTopic(tab)}
              aria-pressed={active}
              className={`relative min-h-[36px] shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors duration-150 ${
                active ? 'text-[var(--ds-primary)]' : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)]'
              }`}
            >
              {active && (
                <AnimatedTabPill
                  layoutId="dash-sprint-topic-pill"
                  className="absolute inset-0 rounded-full bg-[var(--ds-surface)] shadow-xs"
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Expandable Accordion List */}
      <div className="mt-4 divide-y divide-[var(--ds-border)] overflow-hidden rounded-xl border border-[var(--ds-border)]">
        {problems.map((problem: PracticeProblemItem, idx) => {
          const isOpen = expandedId === problem.id;
          const isDone = checkedSet.has(problem.id);
          const diffStyle =
            problem.difficulty === 'Beginner'
              ? 'bg-[var(--ds-success-soft)] text-[var(--ds-success)]'
              : problem.difficulty === 'Intermediate'
                ? 'bg-[var(--us-tint-amber)] text-[#B45309] dark:text-[#FCD34D]'
                : 'bg-[var(--us-tint-rose)] text-[#BE123C] dark:text-[#FDA4AF]';

          return (
            <div key={problem.id} className="bg-[var(--ds-surface)]">
              <div className="flex items-center gap-2.5 px-3.5 py-3 sm:gap-3 sm:px-4">
                <button
                  type="button"
                  onClick={() => toggleSolved(problem.id)}
                  aria-label={isDone ? `Unmark ${problem.title}` : `Mark ${problem.title} as done`}
                  aria-pressed={isDone}
                  className={`grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-md border transition-[background-color,border-color,transform] duration-150 active:scale-[0.92] sm:h-6 sm:w-6 ${
                    isDone
                      ? 'border-[#059669] bg-[#059669] text-white'
                      : 'border-[var(--ds-border-strong)] bg-[var(--ds-surface)] text-transparent hover:border-[var(--ds-primary)]'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </button>

                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : problem.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-left sm:gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-bold tabular-nums text-[var(--ds-text-muted)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[13.5px] font-bold ${
                          isDone ? 'text-[var(--ds-text-muted)] line-through' : 'text-[var(--ds-heading)]'
                        }`}
                      >
                        {problem.title}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11.5px] text-[var(--ds-text-muted)]">
                      <span>{problem.topic}</span>
                      <span aria-hidden className="opacity-40">|</span>
                      <span className="uppercase">{problem.language}</span>
                      <span aria-hidden className="opacity-40">|</span>
                      <span className="truncate">{problem.courseTitle}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${diffStyle}`}>
                      {problem.difficulty}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[var(--ds-text-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--ds-primary)]' : ''
                      }`}
                      aria-hidden
                    />
                  </div>
                </button>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: EMIL_EASE_OUT }}
                    className="overflow-hidden border-t border-[var(--ds-border)] bg-[var(--ds-canvas)]"
                  >
                    <div className="space-y-3 px-4 py-3.5 sm:pl-13">
                      <p className="text-[13px] leading-relaxed text-[var(--ds-text)]">{problem.statement}</p>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                          <span className="rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2.5 py-1 font-mono text-[var(--ds-heading)]">
                            in: {problem.sampleInput}
                          </span>
                          <span className="rounded-lg border border-[var(--ds-border)] bg-[var(--ds-surface)] px-2.5 py-1 font-mono text-[var(--ds-success)]">
                            out: {problem.sampleOutput}
                          </span>
                        </div>
                        <Link
                          href={`/practice?problem=${problem.id}`}
                          className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[var(--ds-primary)] px-4 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary-hover)] active:scale-[0.97] sm:h-8 sm:min-h-0 sm:w-auto sm:px-3.5 sm:text-[12px]"
                        >
                          <Play className="h-3 w-3" aria-hidden />
                          Solve Drill
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────── Unstop Mobile Momentum Strip ───────────── */
const WEEK_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

export function UnstopMobileMomentumStrip({
  streakCount,
  xpCount,
  activeCount,
  lessonsDone,
  completedCount,
}: {
  streakCount: number;
  xpCount: number;
  activeCount: number;
  lessonsDone: number;
  completedCount: number;
}) {
  const goalMinutes = useSyncExternalStore(
    (cb) => subscribeKey(GOAL_EVENT, cb),
    getGoalSnapshot,
    () => 30,
  );

  const setGoal = (mins: number) => {
    try {
      localStorage.setItem(GOAL_STORAGE_KEY, String(mins));
      window.dispatchEvent(new Event(GOAL_EVENT));
    } catch {
      // Ignore storage failures.
    }
  };

  return (
    <section className="us-card p-4 xl:hidden" aria-label="Study momentum">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--us-tint-amber)] px-2.5 py-1 font-mono text-[11.5px] font-bold tabular-nums text-[#B45309] dark:text-[#FCD34D]">
            <Flame className="h-3.5 w-3.5" aria-hidden />
            {streakCount}d streak
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ds-primary-soft)] px-2.5 py-1 font-mono text-[11.5px] font-bold tabular-nums text-[var(--ds-primary)]">
            <Award className="h-3.5 w-3.5" aria-hidden />
            {xpCount} XP
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-[var(--ds-surface-muted)] p-1">
          {DAILY_GOALS.map((mins) => {
            const active = goalMinutes === mins;
            return (
              <button
                key={mins}
                type="button"
                onClick={() => setGoal(mins)}
                aria-pressed={active}
                className={`min-h-[30px] cursor-pointer rounded-full px-2.5 font-mono text-[11px] font-bold tabular-nums transition-colors ${
                  active ? 'bg-[var(--ds-primary)] text-white' : 'text-[var(--ds-text-muted)]'
                }`}
              >
                {mins}m
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 divide-x divide-[var(--ds-border)] rounded-xl border border-[var(--ds-border)] bg-[var(--ds-canvas)] py-2 text-center">
        <div className="px-2">
          <p className="font-mono text-[16px] font-bold tabular-nums text-[var(--ds-heading)]">{activeCount}</p>
          <p className="text-[11px] font-medium text-[var(--ds-text-muted)]">In progress</p>
        </div>
        <div className="px-2">
          <p className="font-mono text-[16px] font-bold tabular-nums text-[var(--ds-primary)]">{lessonsDone}</p>
          <p className="text-[11px] font-medium text-[var(--ds-text-muted)]">Lessons</p>
        </div>
        <div className="px-2">
          <p className="font-mono text-[16px] font-bold tabular-nums text-[var(--ds-success)]">{completedCount}</p>
          <p className="text-[11px] font-medium text-[var(--ds-text-muted)]">Completed</p>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Unstop Sticky Right Utility Rail ───────────── */
export function UnstopRightRail({
  profile,
  streakCount,
  xpCount,
  activeCount,
  lessonsDone,
  completedCount,
  profilePct,
  checklist,
  live,
  applications,
  certificates = [],
  hideMomentumOnMobile = false,
}: {
  profile: Profile;
  streakCount: number;
  xpCount: number;
  activeCount: number;
  lessonsDone: number;
  completedCount: number;
  profilePct: number;
  checklist: DashboardChecklistItem[];
  live: LiveClass | null;
  applications: Application[];
  certificates?: DashboardCertLite[];
  hideMomentumOnMobile?: boolean;
}) {
  const [activityTab, setActivityTab] = useState<'certificates' | 'applications'>('certificates');
  const goalMinutes = useSyncExternalStore(
    (cb) => subscribeKey(GOAL_EVENT, cb),
    getGoalSnapshot,
    () => 30,
  );

  const setGoal = (mins: number) => {
    try {
      localStorage.setItem(GOAL_STORAGE_KEY, String(mins));
      window.dispatchEvent(new Event(GOAL_EVENT));
    } catch {
      // Ignore storage failures.
    }
  };

  const initials = (profile.full_name || profile.email || 'S')
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;
  const activeDaySet = new Set<number>();
  for (let i = 0; i < Math.min(streakCount, 7); i++) {
    activeDaySet.add((todayIdx - i + 7) % 7);
  }

  const r = 24;
  const c = 2 * Math.PI * r;

  return (
    <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
      {/* Profile & Weekly Streak Card */}
      <div className={`us-card p-5 ${hideMomentumOnMobile ? 'hidden xl:block' : ''}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#063992] text-[14px] font-semibold text-white ring-2 ring-[var(--ds-primary-soft)] dark:bg-[#006DFF]">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-[15px] font-bold text-[var(--ds-heading)]">
                {profile.full_name || 'Student'}
              </p>
              <p className="truncate text-[12px] font-medium text-[var(--ds-text-muted)]">
                {profile.college || profile.headline || 'Learner on ASCI Academy'}
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--ds-primary-soft)] px-2.5 py-1 font-mono text-[11.5px] font-bold tabular-nums text-[var(--ds-primary)]">
            <Award className="h-3.5 w-3.5" aria-hidden />
            {xpCount} XP
          </span>
        </div>

        {/* 3 Real Telemetry Cells */}
        <div className="mt-4 grid grid-cols-3 divide-x divide-[var(--ds-border)] rounded-xl border border-[var(--ds-border)] bg-[var(--ds-canvas)] py-2.5 text-center">
          <div className="px-2">
            <p className="font-mono text-[17px] font-bold tabular-nums text-[var(--ds-heading)]">
              {activeCount}
            </p>
            <p className="text-[11px] font-medium text-[var(--ds-text-muted)]">In progress</p>
          </div>
          <div className="px-2">
            <p className="font-mono text-[17px] font-bold tabular-nums text-[var(--ds-primary)]">
              {lessonsDone}
            </p>
            <p className="text-[11px] font-medium text-[var(--ds-text-muted)]">Lessons</p>
          </div>
          <div className="px-2">
            <p className="font-mono text-[17px] font-bold tabular-nums text-[var(--ds-success)]">
              {completedCount}
            </p>
            <p className="text-[11px] font-medium text-[var(--ds-text-muted)]">Completed</p>
          </div>
        </div>

        {/* Weekly Streak Strip */}
        <div className="mt-4 rounded-xl border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-3.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--ds-heading)]">
              <Flame className="h-4 w-4 text-[#F59E0B]" aria-hidden />
              Weekly Streak
            </span>
            <span className="font-mono font-bold tabular-nums text-[var(--ds-heading)]">
              {streakCount} {streakCount === 1 ? 'day' : 'days'}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1.5">
            {WEEK_LABELS.map((day, idx) => {
              const lit = activeDaySet.has(idx);
              const isToday = idx === todayIdx;
              return (
                <div key={`${day}-${idx}`} className="flex flex-col items-center gap-1">
                  <span
                    className={`grid h-8 w-full place-items-center rounded-lg text-[11px] font-bold ${
                      lit
                        ? 'bg-[var(--ds-success-soft)] text-[var(--ds-success)]'
                        : isToday
                          ? 'border border-[var(--ds-primary)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]'
                          : 'bg-[var(--ds-surface)] text-[var(--ds-text-muted)]'
                    }`}
                  >
                    {lit ? <Check className="h-3.5 w-3.5" aria-hidden /> : day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Daily Study Target + Profile Strength Card */}
      <div className="us-card p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-display text-[14px] font-bold text-[var(--ds-heading)]">Daily Study Target</p>
            <p className="text-[11.5px] font-medium text-[var(--ds-text-muted)]">
              Saved in this browser
            </p>
          </div>
          <span className="rounded-full bg-[var(--ds-primary-soft)] px-2.5 py-0.5 font-mono text-[11.5px] font-bold tabular-nums text-[var(--ds-primary)]">
            {goalMinutes} min/day
          </span>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-1.5 rounded-full bg-[var(--ds-surface-muted)] p-1">
          {DAILY_GOALS.map((mins) => {
            const active = goalMinutes === mins;
            return (
              <button
                key={mins}
                type="button"
                onClick={() => setGoal(mins)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full py-1.5 font-mono text-[12px] font-bold tabular-nums transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${
                  active
                    ? 'bg-[var(--ds-primary)] text-white shadow-xs'
                    : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)]'
                }`}
              >
                {mins}m
              </button>
            );
          })}
        </div>

        {/* Profile Readiness Ring & Clickable Checklist */}
        <div className="mt-5 border-t border-[var(--ds-border)] pt-4">
          <div className="flex items-center gap-3.5">
            <div className="relative grid h-14 w-14 shrink-0 place-items-center">
              <svg viewBox="0 0 60 60" className="absolute inset-0 -rotate-90">
                <circle cx="30" cy="30" r={r} fill="none" stroke="var(--ds-border)" strokeWidth="5.5" />
                <circle
                  cx="30"
                  cy="30"
                  r={r}
                  fill="none"
                  stroke={profilePct === 100 ? '#059669' : '#0259FB'}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray={c}
                  strokeDashoffset={c * (1 - profilePct / 100)}
                  className="transition-[stroke-dashoffset] duration-700 ease-out"
                />
              </svg>
              <span className="font-mono text-[12.5px] font-bold tabular-nums text-[var(--ds-heading)]">
                {profilePct}%
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-[14px] font-bold text-[var(--ds-heading)]">Profile Strength</p>
              <p className="text-[11.5px] text-[var(--ds-text-muted)]">
                {profilePct === 100
                  ? 'All profile details complete'
                  : 'Complete to personalize tracks'}
              </p>
            </div>
            <Link
              href="/dashboard/profile"
              className="rounded-full border border-[var(--ds-border-strong)] px-3 py-1 text-[12px] font-semibold text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-primary)]"
            >
              Edit
            </Link>
          </div>

          <ul className="mt-3.5 space-y-1.5">
            {checklist.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href ?? '/dashboard/profile'}
                  className={`flex items-center gap-2 rounded-lg px-1.5 py-1 text-[12.5px] font-medium transition-colors hover:bg-[var(--ds-surface-muted)] ${
                    item.done ? 'text-[var(--ds-text-muted)] line-through opacity-75' : 'text-[var(--ds-text)]'
                  }`}
                >
                  <span
                    className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${
                      item.done
                        ? 'border-[#059669] bg-[#059669] text-white'
                        : 'border-[var(--ds-border-strong)] bg-[var(--ds-surface)]'
                    }`}
                  >
                    {item.done && <Check className="h-2.5 w-2.5" aria-hidden />}
                  </span>
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scheduled Live Class Card (Unstop Navy Spotlight) */}
      {live ? (
        <Link
          href="/dashboard/live-classes"
          className="us-navy-band group block rounded-2xl p-5 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-[#29BFFB]" aria-hidden />
            Upcoming Live Class
          </span>
          <p className="font-display mt-3 text-[16px] font-bold leading-snug text-white">{live.title}</p>
          <p className="mt-1 text-[12.5px] text-white/80">
            {live.instructor ? `${live.instructor} · ` : ''}
            {new Date(live.starts_at).toLocaleString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              hour: 'numeric',
              minute: '2-digit',
              timeZone: 'Asia/Kolkata',
            })}{' '}
            IST
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#063992]">
            Save your seat
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden
            />
          </span>
        </Link>
      ) : (
        <div className="us-card p-5">
          <div className="flex items-center gap-2">
            <Video className="h-4 w-4 text-[var(--ds-primary)]" aria-hidden />
            <p className="font-display text-[14px] font-bold text-[var(--ds-heading)]">Upcoming Live Classes</p>
          </div>
          <p className="mt-2 rounded-xl bg-[var(--ds-canvas)] p-3 text-[12.5px] text-[var(--ds-text-muted)]">
            No live session scheduled right now.{' '}
            <Link href="/dashboard/live-classes" className="font-semibold text-[var(--ds-primary)] hover:underline">
              Check schedule →
            </Link>
          </p>
        </div>
      )}

      {/* Tabbed Certificates | Applications Mini-Tracker */}
      <div className="us-card p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 rounded-full bg-[var(--ds-surface-muted)] p-1">
            {(
              [
                ['certificates', `Certs (${certificates.length})`],
                ['applications', `Apps (${applications.length})`],
              ] as const
            ).map(([id, label]) => {
              const active = activityTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActivityTab(id)}
                  aria-pressed={active}
                  className={`relative cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors ${
                    active ? 'text-[var(--ds-primary)]' : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)]'
                  }`}
                >
                  {active && (
                    <AnimatedTabPill
                      layoutId="dash-rail-activity-pill"
                      className="absolute inset-0 rounded-full bg-[var(--ds-surface)] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
          <Link
            href={activityTab === 'certificates' ? '/dashboard/certificates' : '/dashboard/applications'}
            className="text-[12px] font-semibold text-[var(--ds-primary)] hover:underline"
          >
            See all
          </Link>
        </div>

        {activityTab === 'certificates' ? (
          certificates.length ? (
            <ul className="divide-y divide-[var(--ds-border)]">
              {certificates.slice(0, 3).map((cert) => (
                <li key={cert.id} className="py-2.5 first:pt-0 last:pb-0">
                  <Link
                    href={`/verify/${cert.code}`}
                    className="flex items-center gap-2.5 rounded-lg p-1 transition-colors hover:bg-[var(--ds-surface-muted)]"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--us-tint-amber)] text-[#B45309] dark:text-[#FCD34D]">
                      <Award className="h-4 w-4" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-[var(--ds-heading)]">{cert.title}</p>
                      <p className="truncate font-mono text-[11px] text-[var(--ds-text-muted)]">
                        {cert.code} · {formatDate(cert.issued_at)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl bg-[var(--ds-canvas)] p-3.5 text-[12.5px] text-[var(--ds-text-muted)]">
              No certificates earned yet.{' '}
              <Link href="/dashboard/courses" className="font-semibold text-[var(--ds-primary)] hover:underline">
                Start a CS course →
              </Link>
            </p>
          )
        ) : applications.length ? (
          <ul className="divide-y divide-[var(--ds-border)]">
            {applications.slice(0, 4).map((a) => (
              <li key={a.id} className="py-2.5 first:pt-0 last:pb-0">
                <Link
                  href={`/dashboard/applications/${a.id}`}
                  className="flex items-center gap-2.5 rounded-lg p-1 transition-colors hover:bg-[var(--ds-surface-muted)]"
                >
                  <OrgMark text={a.opportunity?.organization?.name} className="h-8 w-8" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-[var(--ds-heading)]">
                      {a.opportunity?.title ?? 'Listing removed'}
                    </p>
                    <p className="truncate text-[11.5px] text-[var(--ds-text-muted)]">
                      {a.opportunity?.organization?.name} · {formatDate(a.created_at)}
                    </p>
                  </div>
                  <StatusBadge status={a.status} />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl bg-[var(--ds-canvas)] p-3.5 text-[12.5px] text-[var(--ds-text-muted)]">
            No applications submitted yet.{' '}
            <Link
              href="/dashboard/opportunities?kind=internship"
              className="font-semibold text-[var(--ds-primary)] hover:underline"
            >
              Explore internships →
            </Link>
          </p>
        )}
      </div>
    </aside>
  );
}
