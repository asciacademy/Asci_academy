'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Code2,
  FileText,
  ListChecks,
  Play,
  PlayCircle,
  Terminal,
} from 'lucide-react';
import type { FeaturedCourse } from '@/components/home/types';
import CourseCoverArt from '@/components/learn/CourseCoverArt';
import { AnimatedTabPill, TACTILE_EASE } from '@/components/tactile';
import { LESSON_KIND_LABEL, LEVEL_LABEL, formatMinutes } from '@/lib/courses';
import { runTests } from '@/lib/run-code';

type StageTab = 'syllabus' | 'lab' | 'credential';

const HERO_SNIPPET = `def word_counts(text):
    counts = {}
    for w in text.lower().split():
        counts[w] = counts.get(w, 0) + 1
    return counts`;

export default function HeroStagePreview({ featured }: { featured: FeaturedCourse | null }) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<StageTab>('syllabus');
  const [running, setRunning] = useState(false);
  const [labResult, setLabResult] = useState<string | null>(null);

  const runHeroSnippet = async () => {
    if (running) return;
    setRunning(true);
    setLabResult(null);
    try {
      const res = await runTests('python', HERO_SNIPPET, 'word_counts', [
        { args: ['Build proof build skills'], expected: { build: 2, proof: 1, skills: 1 } },
      ]);
      if (res.error) {
        setLabResult(`Error: ${res.error}`);
      } else {
        const ok = res.results?.every((r) => r.ok);
        setLabResult(ok ? '1 / 1 browser Python assertion passed' : 'Assertion mismatch');
      }
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--tl-rule-strong)] bg-white shadow-[0_24px_48px_-16px_rgba(11,16,32,0.14)]">
      {/* Stage Tab Switcher */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tl-rule)] bg-[#FAF7F2] px-3 py-2.5 sm:px-4">
        <div role="tablist" aria-label="Course workspace preview" className="flex w-full items-center gap-1 sm:w-auto">
          {(
            [
              { id: 'syllabus', label: 'Syllabus', shortLabel: 'Syllabus', Icon: BookOpen },
              { id: 'lab', label: 'Live Python Lab', shortLabel: 'Python Lab', Icon: Terminal },
              { id: 'credential', label: 'Certificate', shortLabel: 'Certificate', Icon: Award },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-[11.5px] font-semibold transition-colors cursor-pointer sm:px-2.5 sm:text-[12px] ${
                  active ? 'text-[var(--tl-blue)]' : 'text-[var(--tl-ink-muted)] hover:text-[var(--tl-ink)]'
                }`}
              >
                {active && (
                  <AnimatedTabPill
                    layoutId="hero-stage-pill"
                    className="absolute inset-0 rounded-lg border border-[var(--tl-rule)] bg-white shadow-xs"
                  />
                )}
                <item.Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden />
                <span className="relative z-10 sm:hidden">{item.shortLabel}</span>
                <span className="relative z-10 hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
        <span className="tl-mono hidden text-[11px] font-medium text-[var(--tl-ink-muted)] sm:inline">
          Preview
        </span>
      </div>

      {/* Stage Body */}
      <AnimatePresence mode="wait" initial={false}>
        {tab === 'syllabus' && featured ? (
          <motion.div
            key="syllabus"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: TACTILE_EASE }}
          >
            <div className="h-[152px] border-b border-[var(--tl-rule)]">
              <CourseCoverArt
                slug={featured.slug}
                topicSlug={featured.topic?.slug}
                title={featured.title}
                topicName={featured.topic?.name}
                badge="Flagship Track"
                levelLabel={LEVEL_LABEL[featured.level]}
              />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-[18px] font-bold leading-snug text-[var(--tl-ink)]">
                    {featured.title}
                  </h2>
                  {featured.subtitle && (
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[var(--tl-ink-muted)]">
                      {featured.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-[var(--tl-rule)] pt-3.5">
                {featured.outline.map((item, idx) => {
                  const Icon =
                    item.kind === 'code'
                      ? Code2
                      : item.kind === 'quiz'
                        ? ListChecks
                        : item.kind === 'video'
                          ? PlayCircle
                          : FileText;
                  return (
                    <div
                      key={`${item.title}-${idx}`}
                      className="flex items-center gap-2.5 rounded-lg px-2 py-1 text-[13px] transition-colors hover:bg-[var(--tl-paper)]"
                    >
                      <span className="tl-mono text-[11px] font-semibold text-[var(--tl-blue)]">
                        0{idx + 1}
                      </span>
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--tl-ink-muted)]" aria-hidden />
                      <span className="min-w-0 flex-1 truncate font-medium text-[var(--tl-ink)]">
                        {item.title}
                      </span>
                      <span className="tl-mono shrink-0 text-[11px] text-[var(--tl-ink-subtle)]">
                        {LESSON_KIND_LABEL[item.kind as keyof typeof LESSON_KIND_LABEL] ?? item.kind}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--tl-rule)] pt-3.5 text-[12.5px]">
                <span className="tl-mono font-medium text-[var(--tl-ink-muted)]">
                  {featured.lessonCount} lessons · {formatMinutes(featured.minutes)}
                </span>
                <Link
                  href={`/courses/${featured.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-[var(--tl-blue)] hover:underline"
                >
                  <span>Open syllabus</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          </motion.div>
        ) : tab === 'lab' ? (
          <motion.div
            key="lab"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: TACTILE_EASE }}
            className="p-5"
          >
            <div className="overflow-hidden rounded-xl border border-[#17191F]/15 bg-[#0B1020] p-4 text-white">
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <span className="tl-mono text-[11.5px] text-[#00C8E8]">
                  solution.py · Pyodide Runtime
                </span>
                <button
                  type="button"
                  onClick={runHeroSnippet}
                  disabled={running}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD43B] px-3 py-1 text-[11.5px] font-bold text-[#17191F] transition-colors hover:bg-[#ffe373] disabled:opacity-60 cursor-pointer"
                >
                  <Play className="h-3 w-3 fill-current" aria-hidden />
                  <span>{running ? 'Running…' : 'Run Test'}</span>
                </button>
              </div>
              <pre className="tl-mono overflow-x-auto text-[12.5px] leading-[1.65] text-[#E4F9FD]">
                <code>{HERO_SNIPPET}</code>
              </pre>
              {labResult && (
                <div className="tl-mono mt-3 border-t border-white/10 pt-2.5 text-[12px] text-[#34D399]">
                  {labResult}
                </div>
              )}
            </div>
            <p className="mt-3.5 text-[13px] leading-relaxed text-[var(--tl-ink-soft)]">
              Every Python and JavaScript course embeds instant WebAssembly/Worker test runners directly inside lessons.
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-[var(--tl-rule)] pt-3.5 text-[13px]">
              <span className="text-[var(--tl-ink-muted)]">No install or IDE config needed</span>
              <Link href="/practice" className="font-bold text-[var(--tl-blue)] hover:underline">
                Try Practice Arena →
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="credential"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: TACTILE_EASE }}
            className="p-5"
          >
            <div className="relative overflow-hidden rounded-xl border border-[var(--tl-rule-strong)] bg-[#FAF7F2] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[var(--tl-blue)]">
                  <BadgeCheck className="h-4 w-4 text-[#229B5B]" aria-hidden />
                  Verified Credential
                </span>
                <span className="tl-mono text-[11px] text-[var(--tl-ink-muted)]">
                  Public RPC
                </span>
              </div>
              <p className="mt-4 text-[12px] text-[var(--tl-ink-muted)]">Awarded on completion of</p>
              <p className="tl-display mt-0.5 text-[19px] text-[var(--tl-ink)]">
                Software Craft Foundations
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--tl-ink-soft)]">
                Backed by completed reading lessons, quizzes, and graded coding checks.
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-dashed border-[var(--tl-rule-strong)] pt-3 text-[11.5px]">
                <span className="font-semibold text-[var(--tl-ink)]">ASCI Academy</span>
                <span className="tl-mono font-semibold text-[var(--tl-blue)]">
                  /certificates/[code]
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[var(--tl-rule)] pt-3.5 text-[13px]">
              <span className="text-[var(--tl-ink-muted)]">Shareable LinkedIn credentials</span>
              <Link href="/paths" className="font-bold text-[var(--tl-blue)] hover:underline">
                View Learning Paths →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
