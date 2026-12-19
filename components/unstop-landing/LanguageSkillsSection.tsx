'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { LanguageTrack } from '@/lib/academy/catalog';
import { AnimatedTabPill } from '@/components/tactile';
import { EMIL_EASE_OUT } from '@/components/motion/EmilMotion';

type CategoryFilter = 'all' | 'language' | 'web' | 'tool';

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'language', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'tool', label: 'Databases' },
];

export default function LanguageSkillsSection({
  languages,
}: {
  languages: LanguageTrack[];
}) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const reduce = useReducedMotion();

  if (!languages.length) return null;

  const visible =
    filter === 'all' ? languages : languages.filter((l) => l.category === filter);

  return (
    <section
      id="tutorials"
      className="scroll-mt-20 border-b border-[#E2E8F0] bg-white py-14 sm:py-16"
    >
      <div className="us-container space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-[24px] font-bold tracking-[-0.028em] text-[#0F172A] sm:text-[30px]">
              Learn by language &amp; stack
            </h2>
            <p className="mt-1.5 text-[15px] text-[#475569]">
              {languages.length} interactive tutorials with explained code examples
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="us-no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-[#E2E8F0] bg-[#F6F8FA] p-1">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    aria-pressed={active}
                    className={`relative inline-flex shrink-0 cursor-pointer items-center rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 ${
                      active ? 'text-white' : 'text-[#475569] hover:text-[#1C4980]'
                    }`}
                  >
                    {active && (
                      <AnimatedTabPill
                        layoutId="lang-filter-pill"
                        className="absolute inset-0 rounded-full bg-[#0D6EFD]"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/tutorials"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 text-[13px] font-semibold text-[#0D6EFD] transition-colors duration-150 hover:bg-[#DBEAFE]/70"
            >
              <span>All tutorials</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <motion.div
          key={filter}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: EMIL_EASE_OUT }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7"
        >
          {visible.map((lang) => (
            <Link
              key={lang.slug}
              href={lang.tutorialHref}
              className="tl-card-interactive group flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 transition-colors hover:bg-white"
            >
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-mono text-[12px] font-bold text-white"
                style={{ backgroundColor: lang.color }}
                aria-hidden="true"
              >
                {lang.shortLabel}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-bold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD]">
                  {lang.name}
                </p>
                <p className="font-mono text-[11.5px] text-[#64748B]">
                  {lang.lessonCount} lessons
                </p>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
