'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  FileSearch,
  Flame,
  FolderGit2,
  HelpCircle,
  MapPin,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import { PRACTICE_PROBLEMS } from '@/lib/practice-problems';
import { runTests, type CaseResult } from '@/lib/run-code';
import type { FeedListing } from '@/lib/feeds';
import { EMIL_EASE_OUT } from '@/components/motion/EmilMotion';
import { AnimatedTabPill } from '@/components/tactile';
import { CompanyLogoBadge, VerifiedOrgIcon } from '@/components/CompanyLogoBadge';

export interface DashboardCourseLite {
  id: string;
  slug: string;
  title: string;
  instructor_name?: string | null;
  topicName?: string | null;
  progress: number;
}

export interface DashboardChecklistItem {
  label: string;
  done: boolean;
  href?: string;
}

const DAILY_GOALS = [15, 30, 45, 60] as const;

const QUICK_LAUNCH_TOOLS = [
  {
    label: '474 DSA Sheet',
    sub: 'Interview problems',
    href: '/dsa',
    icon: Code2,
    tone: 'border-[var(--ds-border)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)]',
  },
  {
    label: 'Guided Projects',
    sub: 'Portfolio builds',
    href: '/dashboard/projects',
    icon: FolderGit2,
    tone: 'border-[var(--ds-border)] bg-[var(--ds-surface-muted)] text-[var(--ds-primary-text)]',
  },
  {
    label: 'Resume & ATS',
    sub: 'Keyword analyzer',
    href: '/career/resume-analyzer',
    icon: FileSearch,
    tone: 'border-[var(--ds-border)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)]',
  },
  {
    label: '1:1 Mentors',
    sub: 'Mock interviews',
    href: '/dashboard/mentors',
    icon: UserCheck,
    tone: 'border-[var(--ds-border)] bg-[var(--ds-surface-muted)] text-[var(--ds-primary-text)]',
  },
  {
    label: 'Ask Axel',
    sub: 'Concept walkthroughs',
    href: '/dashboard/axel',
    icon: Sparkles,
    tone: 'border-[var(--ds-border)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)]',
  },
  {
    label: 'Community',
    sub: 'Peer discussions',
    href: '/dashboard/community',
    icon: Users,
    tone: 'border-[var(--ds-border)] bg-[var(--ds-surface-muted)] text-[var(--ds-heading)]',
  },
] as const;

const WARMUP_PROBLEMS = PRACTICE_PROBLEMS.slice(0, 3);

export function StudentInteractivePracticeDeck() {
  const reduce = useReducedMotion();
  const [selectedId, setSelectedId] = useState(WARMUP_PROBLEMS[0]?.id ?? 'word-counts');
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [results, setResults] = useState<CaseResult[] | null>(null);

  const problem = useMemo(
    () => WARMUP_PROBLEMS.find((p) => p.id === selectedId) ?? WARMUP_PROBLEMS[0],
    [selectedId],
  );

  if (!problem) return null;

  const code = drafts[problem.id] ?? problem.starter;
  const isDirty = code !== problem.starter;

  const handleSwitchProblem = (id: string) => {
    setSelectedId(id);
    setShowHint(false);
    setRunError(null);
    setResults(null);
  };

  const handleRun = async () => {
    if (running) return;
    setRunning(true);
    setRunError(null);
    setResults(null);
    try {
      const res = await runTests(problem.language, code, problem.fn, problem.cases);
      if (res.error) {
        setRunError(res.error);
      } else {
        setResults(res.results ?? []);
      }
    } catch (err) {
      setRunError(err instanceof Error ? err.message : 'Execution failed');
    } finally {
      setRunning(false);
    }
  };

  const passedCount = results ? results.filter((r) => r.ok).length : 0;
  const totalCount = results ? results.length : problem.cases.length;
  const allPassed = Boolean(results && results.length > 0 && passedCount === totalCount);

  return (
    <section
      aria-label="Interactive coding warmup"
      className="us-card overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ds-border)] bg-[var(--ds-canvas)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)]">
            <Terminal className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-[15px] font-bold text-[var(--ds-heading)]">Quick Practice Sandbox</h2>
            <p className="text-[12px] text-[var(--ds-text-muted)]">
              Run real {problem.language === 'python' ? 'Pyodide Python' : 'JS Web Worker'} test cases right from your dashboard
            </p>
          </div>
        </div>

        <div className="us-no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] p-1">
          {WARMUP_PROBLEMS.map((p) => {
            const active = p.id === problem.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSwitchProblem(p.id)}
                className={`relative min-h-[34px] shrink-0 cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold transition-colors duration-150 ${
                  active ? 'text-white' : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)]'
                }`}
              >
                {active && (
                  <AnimatedTabPill
                    layoutId="dash-warmup-tab"
                    className="absolute inset-0 rounded-full bg-[var(--ds-primary)]"
                  />
                )}
                <span className="relative z-10">{p.title.split(' ').slice(0, 2).join(' ')}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Left 5 cols: Prompt & Assertions */}
        <div className="flex min-w-0 flex-col justify-between border-b border-[var(--ds-border)] p-4 sm:p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#BFDBFE] bg-[var(--ds-primary-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--ds-primary)] dark:border-[#3B82F6]/30">
                {problem.language === 'python' ? 'Python' : 'JavaScript'}
              </span>
              <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ds-text-muted)]">
                {problem.difficulty}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[var(--ds-text-muted)]">
                {problem.cases.length} checks
              </span>
            </div>

            <h3 className="font-display mt-3 text-[16.5px] font-bold text-[var(--ds-heading)]">{problem.title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ds-text-muted)]">
              {problem.statement}
            </p>

            <div className="mt-4 rounded-xl border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-3 font-mono text-[11.5px] text-[var(--ds-text)]">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--ds-text-muted)]">
                Sample
              </p>
              <p className="mt-1 truncate">
                <span className="text-[var(--ds-text-muted)]">in:</span> {problem.sampleInput}
              </p>
              <p className="truncate">
                <span className="text-[var(--ds-text-muted)]">out:</span> {problem.sampleOutput}
              </p>
            </div>

            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-semibold text-[var(--ds-primary)] hover:underline"
              >
                <HelpCircle className="h-3.5 w-3.5" aria-hidden />
                <span>{showHint ? 'Hide hint' : 'Need a hint?'}</span>
              </button>
              <AnimatePresence initial={false}>
                {showHint && (
                  <motion.p
                    initial={reduce ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: EMIL_EASE_OUT }}
                    className="mt-2 rounded-xl border border-[#FDE68A] bg-[var(--us-tint-amber)] p-3 text-[12.5px] leading-relaxed text-[var(--ds-heading)]"
                  >
                    {problem.hint}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--ds-border)]/70 pt-3.5 text-[12.5px]">
            <Link
              href={`/courses/${problem.courseSlug}`}
              className="font-medium text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)] hover:underline"
            >
              Course: {problem.courseTitle}
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1 font-semibold text-[var(--ds-primary)] hover:underline"
            >
              <span>Full arena</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Right 7 cols: Live Code Editor & Test Runner */}
        <div className="flex min-w-0 flex-col justify-between border-l border-[#1F1F1F] bg-[#000000] p-4 text-[#EDEDED] sm:p-5 lg:col-span-7">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#1F1F1F] pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0259FB]" aria-hidden />
                <span className="h-2.5 w-2.5 rounded-full bg-[#29BFFB]" aria-hidden />
                <span className="font-mono text-[11.5px] text-[#A1A1A1]">
                  {problem.fn}.{problem.language === 'python' ? 'py' : 'js'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {isDirty && (
                  <button
                    type="button"
                    onClick={() => {
                      setDrafts((prev) => {
                        const next = { ...prev };
                        delete next[problem.id];
                        return next;
                      });
                      setResults(null);
                      setRunError(null);
                    }}
                    className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 text-[11.5px] font-medium text-white/80 transition-[background-color,transform] duration-150 hover:bg-white/10 active:scale-[0.96]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden />
                    <span>Reset</span>
                  </button>
                )}
                  <button
                    type="button"
                    onClick={handleRun}
                    disabled={running}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#0259FB] px-4 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#004BED] active:scale-[0.97] disabled:opacity-60"
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden />
                    <span>{running ? 'Running…' : 'Run tests'}</span>
                  </button>
                </div>
              </div>

              <label htmlFor="dash-sandbox-editor" className="sr-only">
                Practice code editor
              </label>
              <textarea
                id="dash-sandbox-editor"
                spellCheck={false}
                rows={8}
                value={code}
                onChange={(e) =>
                  setDrafts((prev) => ({
                    ...prev,
                    [problem.id]: e.target.value,
                  }))
                }
                className="w-full resize-y bg-transparent font-mono text-[15px] leading-[1.6] text-[#EDEDED] outline-none selection:bg-[#0259FB]/40 sm:text-[13px]"
              />
          </div>

          <div className="mt-3 border-t border-white/10 pt-3">
            {runError ? (
              <p className="emil-pop-in font-mono text-[12px] text-[#FCA5A5]">
                Error: {runError}
              </p>
            ) : results ? (
              <div className="emil-pop-in flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold tabular-nums ${
                    allPassed ? 'text-[#34D399]' : 'text-[#29BFFB]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                  Passed {passedCount}/{totalCount} assertions in browser worker
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {results.map((r, i) => (
                    <span
                      key={i}
                      className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        r.ok
                          ? 'bg-[#059669]/25 text-[#34D399]'
                          : 'bg-[#DC2626]/25 text-[#FCA5A5]'
                      }`}
                    >
                      Case {i + 1}: {r.ok ? 'PASS' : 'FAIL'}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="font-mono text-[11.5px] text-white/55">
                Ready · Click &ldquo;Run tests&rdquo; to execute {problem.cases.length} isolated browser test cases
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const emptySubscribe = () => () => {};

function readStoredGoal(): number {
  try {
    const saved = Number(localStorage.getItem('asci:daily-goal-mins'));
    return DAILY_GOALS.includes(saved as (typeof DAILY_GOALS)[number]) ? saved : 30;
  } catch {
    return 30;
  }
}

export function StudentDailyFocusCard({
  streakCount,
  xpCount,
  lessonsDone,
  checklist,
}: {
  streakCount: number;
  xpCount: number;
  lessonsDone: number;
  checklist: DashboardChecklistItem[];
}) {
  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [goalOverride, setGoalOverride] = useState<number | null>(null);
  const dailyGoal = hydrated ? (goalOverride ?? readStoredGoal()) : 30;

  const updateGoal = (mins: number) => {
    setGoalOverride(mins);
    try {
      localStorage.setItem('asci:daily-goal-mins', String(mins));
    } catch {
      // ignore storage errors
    }
  };

  const completedChecklist = checklist.filter((c) => c.done).length;
  const profilePct = Math.round((completedChecklist / Math.max(1, checklist.length)) * 100);

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Left 5 cols: Interactive Daily Study Target & Streak */}
      <div className="us-card flex flex-col justify-between p-5 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--ds-primary-text)]">
              <Flame className="h-3.5 w-3.5" aria-hidden />
              Study Momentum
            </span>
            <span className="font-mono text-[12px] font-semibold tabular-nums text-[var(--ds-text-muted)]">
              {xpCount.toLocaleString('en-IN')} XP
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-6">
            <div>
              <p className="text-[28px] font-bold leading-none tabular-nums tracking-[-0.025em] text-[var(--ds-heading)]">
                {streakCount}
              </p>
              <p className="mt-1 text-[12px] font-medium text-[var(--ds-text-muted)]">Day streak</p>
            </div>
            <div className="h-8 w-px bg-[var(--ds-border)]" aria-hidden />
            <div>
              <p className="text-[28px] font-bold leading-none tabular-nums tracking-[-0.025em] text-[var(--ds-primary-text)]">
                {lessonsDone}
              </p>
              <p className="mt-1 text-[12px] font-medium text-[var(--ds-text-muted)]">Lessons completed</p>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-[var(--ds-heading)]">Daily practice target</span>
              <span className="font-mono text-[var(--ds-primary-text)] tabular-nums">
                {hydrated ? `${dailyGoal} min/day` : '30 min/day'}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1.5" role="group" aria-label="Select daily study goal">
              {DAILY_GOALS.map((mins) => {
                const active = dailyGoal === mins;
                return (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => updateGoal(mins)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full border py-1.5 font-mono text-[12px] font-semibold tabular-nums transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.96] ${
                      active
                        ? 'border-[var(--ds-primary)] bg-[var(--ds-primary)] text-white'
                        : 'border-[var(--ds-border)] bg-[var(--ds-surface-muted)] text-[var(--ds-text-muted)] hover:border-[var(--ds-primary)] hover:text-[var(--ds-heading)]'
                    }`}
                  >
                    {mins}m
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--ds-border)] pt-3.5 text-[12.5px]">
          <span className="text-[var(--ds-text-muted)]">Keep your streak active today</span>
          <Link href="/dashboard/practice" className="inline-flex items-center gap-1 font-semibold text-[var(--ds-primary-text)] hover:underline">
            <span>Practice</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Right 7 cols: Quick Launch Ecosystem Grid + Profile Readiness */}
      <div className="us-card flex flex-col justify-between p-5 lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-[15.5px] font-semibold text-[var(--ds-heading)]">Workspace Launchpad</h2>
              <p className="text-[12.5px] text-[var(--ds-text-muted)]">
                Jump directly into coding labs, resume tools, mentors, and guided builds
              </p>
            </div>
            <Link
              href="/dashboard/profile"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface-muted)] px-2.5 py-1 text-[11.5px] font-semibold tabular-nums text-[var(--ds-heading)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary-text)]"
            >
              <Award className="h-3.5 w-3.5 text-[var(--ds-primary-text)]" aria-hidden />
              Profile {profilePct}% ready
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {QUICK_LAUNCH_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="us-card us-card-hover group flex items-center gap-2.5 p-3"
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${tool.tone}`}>
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary-text)]">
                      {tool.label}
                    </span>
                    <span className="block truncate text-[11px] text-[var(--ds-text-muted)]">{tool.sub}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {profilePct < 100 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-3.5 py-2.5 text-[12.5px]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {checklist
                .filter((c) => !c.done)
                .slice(0, 2)
                .map((c) => (
                  <span key={c.label} className="inline-flex items-center gap-1.5 font-medium text-[var(--ds-text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--ds-primary)]" aria-hidden />
                    {c.label}
                  </span>
                ))}
            </div>
            <Link href="/dashboard/profile" className="inline-flex items-center gap-1 font-semibold text-[var(--ds-primary-text)] hover:underline">
              <span>Complete profile</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function LiveFeedsDeck({ feeds }: { feeds: FeedListing[] }) {
  const [kind, setKind] = useState<'all' | 'hackathon' | 'internship' | 'job'>('all');
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    const base =
      kind === 'all'
        ? feeds
        : kind === 'hackathon'
          ? feeds.filter((f) => f.kind === 'hackathon' || f.kind === 'competition')
          : feeds.filter((f) => f.kind === kind);
    return base.slice(0, 6);
  }, [feeds, kind]);

  if (!feeds.length) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="mt-0.5 h-6 w-[4px] shrink-0 rounded-full bg-[var(--ds-primary)]" />
          <div>
            <h2 className="font-display text-[19px] font-bold leading-snug tracking-[-0.02em] text-[var(--ds-heading)]">
              Competitions, Internships &amp; Jobs
            </h2>
            <p className="mt-0.5 text-[12.5px] font-medium text-[var(--ds-text-muted)]">
              Live public listings curated across engineering, AI &amp; product roles.
            </p>
          </div>
        </div>

        <div className="flex max-w-full flex-wrap items-center gap-2">
          <div className="us-no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[var(--ds-surface-muted)] p-1">
            {(
              [
                ['all', 'All'],
                ['hackathon', 'Contests'],
                ['internship', 'Internships'],
                ['job', 'Jobs'],
              ] as const
            ).map(([id, label]) => {
              const active = kind === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setKind(id)}
                  aria-pressed={active}
                  className={`relative min-h-[36px] shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors duration-150 ${
                    active ? 'text-[var(--ds-primary)]' : 'text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)]'
                  }`}
                >
                  {active && (
                    <AnimatedTabPill
                      layoutId="dash-live-feed-pill"
                      className="absolute inset-0 rounded-full bg-[var(--ds-surface)] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
          <Link
            href="/dashboard/opportunities"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-[#BFDBFE]/70 bg-[var(--ds-primary-soft)] px-3.5 text-[12.5px] font-semibold text-[var(--ds-primary)] transition-colors hover:bg-[var(--ds-primary)] hover:text-white dark:border-[#3B82F6]/30"
          >
            View All <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      <motion.div
        key={kind}
        initial={reduce ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: EMIL_EASE_OUT }}
        className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((item) => {
          const isContest = item.kind === 'hackathon' || item.kind === 'competition';
          const badgeStyle = isContest
            ? item.kind === 'hackathon'
              ? 'bg-[var(--us-tint-amber)] text-[#B45309] dark:text-[#FCD34D]'
              : 'bg-[var(--us-tint-lavender)] text-[#6D28D9] dark:text-[#A78BFA]'
            : item.kind === 'internship'
              ? 'bg-[var(--ds-success-soft)] text-[var(--ds-success)]'
              : 'bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]';

          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="us-card us-card-hover group flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeStyle}`}>
                    {isContest ? <Trophy className="h-3 w-3" aria-hidden /> : <Briefcase className="h-3 w-3" aria-hidden />}
                    {item.kind === 'competition' ? 'Competition' : item.kind.charAt(0).toUpperCase() + item.kind.slice(1)}
                  </span>
                  <span className="rounded-full bg-[var(--ds-surface-muted)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--ds-text-muted)]">
                    {item.source}
                  </span>
                </div>

                <div className="mt-3.5 flex items-start gap-3">
                  <CompanyLogoBadge company={item.company} logoUrl={item.logoUrl} size="md" />
                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 font-display text-[15px] font-bold leading-snug text-[var(--ds-heading)] transition-colors group-hover:text-[var(--ds-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-[12.5px] font-semibold text-[var(--ds-text-muted)]">
                      <span className="truncate">{item.company}</span>
                      <VerifiedOrgIcon verified={item.verified} />
                    </p>
                  </div>
                </div>

                {item.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((t) => (
                      <span key={t} className="rounded-full bg-[var(--ds-canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ds-text-muted)]">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--ds-border)]/70 pt-3.5 text-[11.5px]">
                <span className="inline-flex min-w-0 items-center gap-1 truncate font-medium text-[var(--ds-text-muted)]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span className="truncate">{item.location ?? 'Online'}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--ds-success-soft)] px-2.5 py-0.5 font-bold text-[var(--ds-success)]">
                  {item.meta ? item.meta.slice(0, 18) : 'Open listing'}
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                </span>
              </div>
            </a>
          );
        })}
      </motion.div>
    </section>
  );
}
