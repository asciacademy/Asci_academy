'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Award, BookOpen, CheckCircle2, Play, RotateCw, Sparkles, Terminal } from 'lucide-react';
import { ScrollAnimation } from '@/components/tactile/motion/GsapMotion';
import { DoodleSparkle } from './DoodleAccents';

const STEPS = [
  { num: '01', label: 'Video & Reading', tag: 'Free · Saved', icon: BookOpen, cls: 'bg-[#0D6EFD] text-white' },
  { num: '02', label: 'Browser Labs', tag: 'Pyodide · JS', icon: Terminal, cls: 'bg-[#FFC700] text-[#0A192D]' },
  { num: '03', label: 'Public Proof', tag: 'Certificate', icon: Award, cls: 'bg-[#05C165] text-white' },
];

export default function SprintAndConquestDuo() {
  const [runState, setRunState] = useState<'idle' | 'running' | 'passed'>('passed');
  const [runs, setRuns] = useState(1);

  const handleRun = () => {
    if (runState === 'running') return;
    setRunState('running');
    window.setTimeout(() => {
      setRunState('passed');
      setRuns((n) => n + 1);
    }, 380);
  };

  return (
    <section className="bg-white py-6 sm:py-8">
      <div className="us-container">
        <ScrollAnimation stagger className="grid gap-5 lg:grid-cols-2">
          {/* Left Card: Structured Learning Paths */}
          <div className="us-grad-sprint relative flex flex-col justify-between gap-5 overflow-hidden rounded-[22px] border border-[#BFDCF9] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="max-w-[235px]">
              <h3 className="text-[22px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0A192D] sm:text-[25px]">
                <span className="text-[#0D6EFD]">STRUCTURED</span>
                <br />
                LEARNING PATHS
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#1C4980]">
                Follow curated course sequences from fundamentals to production deployment.
              </p>
              <Link
                href="/paths"
                className="us-pill-btn mt-5 border border-[#0A192D] bg-white/90 px-5 text-[13px] font-bold text-[#0A192D] hover:bg-white"
              >
                <span>Explore Paths</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            {/* Tilted Doodle Step Cards Stack (zero truncation) */}
            <div className="relative w-full space-y-2.5 sm:w-[276px]">
              {STEPS.map((s, idx) => {
                const StepIcon = s.icon;
                return (
                  <div
                    key={s.num}
                    className={`flex items-center justify-between gap-2 rounded-xl border-2 border-[#0A192D] bg-white px-3 py-2.5 shadow-[3px_4px_0_#0A192D] transition-transform duration-200 hover:translate-x-1 ${
                      idx === 1 ? '-rotate-1' : idx === 2 ? 'rotate-1' : 'rotate-0'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 font-mono text-[10.5px] font-bold ${s.cls}`}>
                        <StepIcon className="h-3 w-3" aria-hidden />
                        {s.num}
                      </span>
                      <span className="text-[12.5px] font-bold text-[#0A192D]">
                        {s.label}
                      </span>
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold text-[#64748B]">
                      {s.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Card: In-Browser Code Labs */}
          <div className="us-grad-conquest relative flex flex-col justify-between gap-5 overflow-hidden rounded-[22px] border border-[#FFE589] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="max-w-[230px]">
              <div className="flex items-center gap-2">
                <h3 className="text-[22px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0A192D] sm:text-[25px]">
                  <span className="text-[#854D0E]">IN-BROWSER</span>
                  <br />
                  CODE LABS
                </h3>
                <DoodleSparkle className="h-5 w-5" color="#FFFFFF" />
              </div>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#523F00]">
                Run Python &amp; JavaScript test suites directly in Web Workers with instant feedback.
              </p>
              <Link
                href="/practice"
                className="us-pill-btn mt-5 border border-[#0A192D] bg-white/95 px-5 text-[13px] font-bold text-[#0A192D] hover:bg-white"
              >
                <span>Open Practice Arena</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            {/* Interactive Retro-Doodle Monitor Window */}
            <div className="w-full overflow-hidden rounded-2xl border-2 border-[#0A192D] bg-[#0A192D] text-white shadow-[4px_5px_0_#0A192D] sm:w-[270px]">
              <div className="flex items-center justify-between border-b border-white/15 bg-[#112C4D] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F396B6]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFC700]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#05C165]" />
                  <span className="ml-1 font-mono text-[10.5px] text-white/75">brackets.py</span>
                </div>
                <button
                  type="button"
                  onClick={handleRun}
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFC700] px-2.5 py-0.5 text-[11px] font-bold text-[#0A192D] transition-transform hover:scale-105 cursor-pointer"
                >
                  <Play className="h-2.5 w-2.5 fill-current" aria-hidden />
                  Run
                </button>
              </div>
              <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-[1.6] text-[#DEEDFC]">
                <code>{`def is_balanced(expr: str):\n  st, m = [], {')':'(', ']':'['}\n  for ch in expr:\n    if ch in '([': st.append(ch)\n    elif not st or st.pop()!=m[ch]:\n      return False\n  return len(st) == 0`}</code>
              </pre>
              <div className="flex items-center justify-between border-t border-white/15 bg-[#071323] px-3 py-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#05C165]">
                  {runState === 'running' ? (
                    <>
                      <RotateCw className="h-3 w-3 animate-spin text-[#FFC700]" />
                      <span className="text-[#FFC700]">Running 3 checks...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>3/3 passed · {10 + (runs % 4)}ms</span>
                    </>
                  )}
                </span>
                <Sparkles className="h-3.5 w-3.5 text-[#FFC700]" aria-hidden />
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
