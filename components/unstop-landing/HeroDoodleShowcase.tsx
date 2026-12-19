'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { AnimatedTabPill } from '@/components/tactile/motion/GsapMotion';
import type { HomeTopic } from '@/components/home/types';

type StageTab = 'lab' | 'tracks' | 'proof';

const TABS: { id: StageTab; label: string; icon: typeof Terminal }[] = [
  { id: 'lab', label: 'Code lab', icon: Terminal },
  { id: 'tracks', label: 'Curriculum', icon: BookOpen },
  { id: 'proof', label: 'Certificate', icon: Award },
];

const FALLBACK_TRACKS = [
  { slug: 'programming', name: 'Python & Algorithms', count: 12 },
  { slug: 'web-development', name: 'Full-Stack Web & TypeScript', count: 9 },
  { slug: 'data-ai', name: 'SQL & Relational Databases', count: 8 },
];

export default function HeroDoodleShowcase({
  topics = [],
  courseCount = 0,
}: {
  topics?: HomeTopic[];
  courseCount?: number;
}) {
  const [activeTab, setActiveTab] = useState<StageTab>('lab');
  const displayTracks = topics.length > 0 ? topics.slice(0, 3) : FALLBACK_TRACKS;

  return (
    <div className="mx-auto w-full max-w-[540px]">
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_16px_40px_-14px_rgba(15,23,42,0.10)]">
        {/* Window Top Bar + Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            </span>
            <span className="ml-1.5 hidden font-mono text-[11.5px] font-medium text-[#64748B] sm:inline">
              asci.workspace
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Hero product preview tabs"
            className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white p-0.5"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-[12px] font-semibold transition-colors sm:px-3 ${
                    selected ? 'text-white' : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {selected && (
                    <AnimatedTabPill
                      layoutId="hero-stage-tab"
                      className="absolute inset-0 rounded-md bg-[#0F172A]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fixed-Height Tab Body */}
        <div className="flex min-h-[322px] flex-col p-4 sm:p-5">
          {activeTab === 'lab' && (
            <div className="flex flex-1 flex-col justify-between gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0D6EFD]">
                    <Code2 className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-[12.5px] font-semibold text-[#0F172A]">
                      validate_brackets.py
                    </p>
                    <p className="text-[11.5px] text-[#64748B]">
                      Python 3 · Runs in browser Web Worker
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-[#ECFDF5] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#047857]">
                  <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden />
                  Verified suite
                </span>
              </div>

              <pre className="overflow-x-auto rounded-xl border border-[#1E293B] bg-[#0F172A] px-4 py-3.5 font-mono text-[11.5px] leading-[1.6] text-[#E2E8F0] sm:text-[12px]">
                <code>
                  <span className="text-[#93C5FD]">def</span>{' '}
                  <span className="text-[#FDE68A]">check_pairs</span>(s: str) -&gt; bool:{'\n'}
                  {'  '}stack, pairs = [], {'{'}
                  <span className="text-[#86EFAC]">&apos;)&apos;</span>:
                  <span className="text-[#86EFAC]">&apos;(&apos;</span>,{' '}
                  <span className="text-[#86EFAC]">&apos;]&apos;</span>:
                  <span className="text-[#86EFAC]">&apos;[&apos;</span>
                  {'}'}
                  {'\n'}
                  {'  '}
                  <span className="text-[#93C5FD]">for</span> ch{' '}
                  <span className="text-[#93C5FD]">in</span> s:{'\n'}
                  {'    '}
                  <span className="text-[#93C5FD]">if</span> ch{' '}
                  <span className="text-[#93C5FD]">in</span>{' '}
                  <span className="text-[#86EFAC]">&apos;([&apos;</span>: stack.append(ch){'\n'}
                  {'    '}
                  <span className="text-[#93C5FD]">elif</span> stack[-1:] == [pairs.get(ch)]:{'\n'}
                  {'      '}stack.pop(){'\n'}
                  {'    '}
                  <span className="text-[#93C5FD]">elif</span> ch{' '}
                  <span className="text-[#93C5FD]">in</span> pairs:{' '}
                  <span className="text-[#93C5FD]">return</span> False{'\n'}
                  {'  '}
                  <span className="text-[#93C5FD]">return not</span> stack
                </code>
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#0F172A]">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#059669]" />
                  <span>2/2 test assertions passing</span>
                </div>
                <Link
                  href="/practice"
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0D6EFD] hover:underline"
                >
                  Open practice arena <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          )}

          {activeTab === 'tracks' && (
            <div className="flex flex-1 flex-col justify-between gap-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-semibold text-[#0F172A]">
                    Structured engineering tracks
                  </p>
                  <p className="text-[12px] text-[#64748B]">
                    Modular lessons, runnable labs, and quizzes
                  </p>
                </div>
                {courseCount > 0 && (
                  <span className="shrink-0 whitespace-nowrap rounded-md bg-[#EFF6FF] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0D6EFD]">
                    {courseCount} live courses
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {displayTracks.map((track, i) => (
                  <Link
                    key={track.slug}
                    href={`/courses?topic=${track.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] font-mono text-[12px] font-semibold text-[#0D6EFD]">
                        0{i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-semibold text-[#0F172A] group-hover:text-[#0D6EFD]">
                          {track.name}
                        </p>
                        <p className="text-[11.5px] text-[#64748B]">
                          Self-paced · Core lessons free
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0D6EFD]"
                      aria-hidden
                    />
                  </Link>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                <span className="text-[12px] text-[#64748B]">
                  Step-by-step progression
                </span>
                <Link
                  href="/paths"
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0D6EFD] hover:underline"
                >
                  View learning paths <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          )}

          {activeTab === 'proof' && (
            <div className="flex flex-1 flex-col justify-between gap-4">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11.5px] font-semibold text-[#0D6EFD]">
                      ASCI verified credential
                    </p>
                    <h2 className="mt-1 text-[16px] font-bold text-[#0F172A]">
                      Software Systems &amp; Algorithms
                    </h2>
                    <p className="mt-1 text-[12.5px] text-[#475569]">
                      Issued upon passing all required lessons and code checks.
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]">
                    <ShieldCheck className="h-5 w-5" aria-hidden />
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {['Python Labs', 'SQL Queries', 'Git Workflow'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-0.5 text-[11.5px] font-medium text-[#334155]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 font-mono text-[11px] text-[#64748B]">
                  <span>ID: /certificates/ASCI-VERIFIED</span>
                  <span className="font-semibold text-[#059669]">Public RPC valid</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <span className="text-[12px] font-medium text-[#475569]">
                  Shareable with hiring teams
                </span>
                <Link
                  href="/career"
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0D6EFD] hover:underline"
                >
                  Explore career roles <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
