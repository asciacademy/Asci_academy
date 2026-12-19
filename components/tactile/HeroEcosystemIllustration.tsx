'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  CheckCircle2,
  Code2,
  FolderGit2,
  GraduationCap,
  Play,
  RotateCw,
} from 'lucide-react';
import {
  BrushStroke,
  DoodleGear,
  DoodleLightbulb,
  DoodleNotebook,
  DoodleStar,
  HandDrawnArrow,
  SketchDiagram,
} from './BrushAndDoodles';
import { SketchBorder } from './Surfaces';

const SNIPPETS = [
  {
    id: 'hello',
    file: 'python_course.py',
    badge: 'Lesson 0 · Python',
    code: [
      { ln: '1', parts: [{ t: 'def ', c: 'text-[#FFD43B]' }, { t: 'build_proof', c: 'text-[#00C8E8]' }, { t: '(skill):', c: 'text-white' }] },
      { ln: '2', parts: [{ t: '    return ', c: 'text-[#FFD43B]' }, { t: 'f"Shipped {skill}!"', c: 'text-[#34D399]' }] },
      { ln: '3', parts: [{ t: 'print', c: 'text-[#00C8E8]' }, { t: '(build_proof(', c: 'text-white' }, { t: '"Python"', c: 'text-[#34D399]' }, { t: '))', c: 'text-white' }] },
    ],
    output: 'Shipped Python! · 3/3 checks passed',
  },
  {
    id: 'algo',
    file: 'two_sum.py',
    badge: 'Practice · Pyodide',
    code: [
      { ln: '1', parts: [{ t: 'def ', c: 'text-[#FFD43B]' }, { t: 'two_sum', c: 'text-[#00C8E8]' }, { t: '(nums, target):', c: 'text-white' }] },
      { ln: '2', parts: [{ t: '    seen = {}', c: 'text-white/90' }] },
      { ln: '3', parts: [{ t: '    for ', c: 'text-[#FFD43B]' }, { t: 'i, x ', c: 'text-white' }, { t: 'in ', c: 'text-[#FFD43B]' }, { t: 'enumerate(nums): ...', c: 'text-white' }] },
    ],
    output: 'All edge cases passed in Web Worker',
  },
];

const FLOW_NODES = [
  { label: 'Learn', href: '/courses', icon: GraduationCap, border: 'border-[#1C49C2]', bg: 'bg-[#E9EFFC]', color: 'text-[#1C49C2]' },
  { label: 'Practice', href: '/practice', icon: Code2, border: 'border-[#F59E0B]', bg: 'bg-[#FFF8D6]', color: 'text-[#92400E]' },
  { label: 'Build', href: '/projects', icon: FolderGit2, border: 'border-[#047892]', bg: 'bg-[#E4F9FD]', color: 'text-[#047892]' },
  { label: 'Career', href: '/career', icon: Briefcase, border: 'border-[#229B5B]', bg: 'bg-[#E7F6EE]', color: 'text-[#166B3E]' },
] as const;

/**
 * HeroEcosystemIllustration — Tactile notebook & laptop composition inspired directly by
 * the ASCI Academy Python Full Course thumbnail:
 * - Realistic dark-navy coding laptop running Python snippets
 * - Hand-drawn notebook grid sheet + electric-blue and yellow paint brush swashes
 * - Hand-drawn arrows connecting LEARN -> PRACTICE -> BUILD -> CAREER
 * - Doodle stars, lightbulb, gear, notebook, chart, and handwritten annotations
 */
export function HeroEcosystemIllustration() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [runCount, setRunCount] = useState(1);

  const snippet = SNIPPETS[activeIdx];

  const handleRun = () => {
    if (running) return;
    setRunning(true);
    window.setTimeout(() => {
      setRunning(false);
      setRunCount((c) => c + 1);
    }, 340);
  };

  return (
    <div
      data-hero="visual"
      className="relative mx-auto w-full max-w-[565px] select-none pt-4 pb-6"
    >
      {/* Expressive blue & yellow background paint marks behind the notebook */}
      <BrushStroke
        tone="blue"
        variant="sweep"
        className="pointer-events-none absolute -left-6 top-16 h-20 w-56 -rotate-6 opacity-20"
      />
      <BrushStroke
        tone="yellow"
        variant="swash"
        className="pointer-events-none absolute -right-4 bottom-20 h-16 w-60 rotate-3 opacity-38"
      />

      {/* Subtle tilted notebook canvas sheet behind the composition */}
      <div
        aria-hidden="true"
        className="tl-notebook-grid absolute inset-x-3 top-6 bottom-4 -rotate-1 rounded-[24px] border border-[var(--tl-rule-strong)] shadow-[var(--tl-shadow-md)]"
      />

      {/* Top floating doodle cluster (Lightbulb, Star, Lesson 0 style badge) */}
      <div className="relative z-20 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <SketchBorder tone="yellow">
            <span className="h-2 w-2 rounded-full bg-[#17191F]" aria-hidden />
            <span>{snippet.badge}</span>
          </SketchBorder>
          <DoodleStar className="h-5 w-5" color="#00C8E8" />
        </div>

        <div className="flex items-center gap-2">
          <span className="tl-hand hidden text-[17px] font-bold text-[var(--tl-blue)] sm:inline">
            Engineering notebook
          </span>
          <DoodleLightbulb className="h-8 w-8" />
        </div>
      </div>

      {/* Centerpiece: Dark-navy laptop workspace + hand-drawn notebook card */}
      <div className="relative z-10 mt-3 px-2 sm:px-5">
        <div className="relative rounded-2xl border-2 border-[#17191F] bg-[#0B1020] p-1.5 shadow-[0_22px_45px_-12px_rgba(11,16,32,0.45)]">
          {/* Laptop screen */}
          <div className="overflow-hidden rounded-xl border border-white/12 bg-[#0E162B]">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#141F3D] px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E94438]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFD43B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#229B5B]" />
                <div className="ml-2 flex gap-1">
                  {SNIPPETS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`tl-mono rounded px-2 py-0.5 text-[11px] transition-colors cursor-pointer ${
                        idx === activeIdx
                          ? 'bg-white/15 font-semibold text-white'
                          : 'text-white/55 hover:text-white'
                      }`}
                    >
                      {s.file}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleRun}
                className="inline-flex items-center gap-1 rounded-lg bg-[#FFD43B] px-2.5 py-1 text-[11px] font-bold text-[#17191F] transition-transform active:scale-95 hover:bg-[#ffe373] cursor-pointer"
              >
                <Play className="h-2.5 w-2.5 fill-current" aria-hidden />
                Run
              </button>
            </div>

            <div className="p-4 sm:p-5">
              <pre className="tl-mono overflow-x-auto text-[12.5px] leading-[1.7] sm:text-[13.5px]">
                <code>
                  {snippet.code.map((row) => (
                    <div key={row.ln} className="flex gap-3">
                      <span className="select-none text-white/30">{row.ln}</span>
                      <span>
                        {row.parts.map((p, i) => (
                          <span key={i} className={p.c}>
                            {p.t}
                          </span>
                        ))}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11.5px] tl-mono">
                <span className="inline-flex items-center gap-1.5 text-[#34D399]">
                  {running ? (
                    <>
                      <RotateCw className="h-3.5 w-3.5 animate-spin text-[#FFD43B]" />
                      <span className="text-[#FFD43B]">Running in Web Worker…</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                      <span>
                        {snippet.output} (#{runCount})
                      </span>
                    </>
                  )}
                </span>
                <span className="hidden text-white/45 sm:inline">Pyodide · JS Worker</span>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-1 h-2 w-24 rounded-full bg-white/15" aria-hidden />
        </div>

        {/* Floating notebook doodle badge on top-right */}
        <div className="absolute -right-2 -top-5 hidden rounded-xl border-2 border-[#17191F] bg-[#FFFDF8] p-1.5 shadow-[3px_3px_0_#17191F] sm:block">
          <DoodleNotebook className="h-10 w-10" />
        </div>
      </div>

      {/* Connected Journey: LEARN -> PRACTICE -> BUILD -> CAREER */}
      <div className="relative z-10 mt-5 px-2 sm:px-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="tl-hand text-[17px] font-bold text-[var(--tl-ink)]">
            Connected journey: Learn → Practice → Build → Career
          </span>
          <HandDrawnArrow
            drawOnHero
            direction="down-right"
            color="#1C49C2"
            dashed
            className="h-7 w-12"
          />
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {FLOW_NODES.map((node, idx) => {
            const Icon = node.icon;
            return (
              <Link
                key={node.label}
                href={node.href}
                className={`group relative flex flex-col items-center rounded-xl border-2 ${node.border} ${node.bg} px-2 py-2.5 text-center shadow-[2px_3px_0_rgba(23,25,31,0.14)] transition-transform hover:-translate-y-0.5`}
              >
                <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${node.color}`} aria-hidden />
                <span className="mt-1 text-[11.5px] font-bold text-[#17191F] sm:text-[12.5px]">
                  {node.label}
                </span>
                {idx < FLOW_NODES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 top-1/2 z-20 hidden -translate-y-1/2 text-[13px] font-bold text-[#17191F] sm:inline"
                  >
                    →
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom corner hand-drawn doodles: Gear + Mini Progress Chart */}
      <div className="relative z-10 mt-4 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <DoodleGear className="h-8 w-8" />
          <span className="tl-hand text-[16px] text-[var(--tl-ink-soft)]">
            Run Python &amp; JS in your browser
          </span>
        </div>
        <SketchDiagram className="h-14 w-20" />
      </div>
    </div>
  );
}
