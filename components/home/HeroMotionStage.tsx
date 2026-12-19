'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Play,
  RotateCw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { AxelMascot, type AxelExpression, type AxelPose } from '@/components/design-system/mascot/AxelMascot';

type StageDef = {
  id: string;
  step: string;
  label: string;
  note: string;
  icon: typeof BookOpen;
  axelPose: AxelPose;
  axelExpr: AxelExpression;
  axelTip: string;
};

const STAGES: readonly StageDef[] = [
  {
    id: 'learn',
    step: '01',
    label: 'Learn',
    note: 'Structured Markdown lessons and focused video walkthroughs.',
    icon: BookOpen,
    axelPose: 'thinking',
    axelExpr: 'curious',
    axelTip: 'Every lesson saves automatically',
  },
  {
    id: 'practice',
    step: '02',
    label: 'Code & Quiz',
    note: 'Execute Python and JavaScript test suites directly in Web Workers.',
    icon: Code2,
    axelPose: 'typing',
    axelExpr: 'focused',
    axelTip: 'Run tests right in the browser',
  },
  {
    id: 'prove',
    step: '03',
    label: 'Prove',
    note: 'Earn verifiable course and path credentials with public URLs.',
    icon: Award,
    axelPose: 'celebrate',
    axelExpr: 'happy',
    axelTip: 'Public proof any recruiter can verify',
  },
  {
    id: 'apply',
    step: '04',
    label: 'Launch',
    note: 'Apply to curated internships, engineering roles, and hackathons.',
    icon: Briefcase,
    axelPose: 'wave',
    axelExpr: 'wink',
    axelTip: 'Attach your verified proof in one click',
  },
];

const AXEL_EASTER_QUIPS = [
  'Python runs in WebAssembly here',
  'Pass 3/3 checks to unlock the badge',
  'Built by engineers, free for students',
  'Pick any course to begin',
];

const TRACK_STRIP = [
  { label: 'Python & Systems', href: '/courses?topic=programming', cls: 'hm-fill-yellow' },
  { label: 'Web & SQL', href: '/courses?topic=web-development', cls: 'hm-fill-red' },
  { label: 'Cloud & Docker', href: '/courses?topic=cloud-devops', cls: 'hm-fill-blue' },
] as const;

export default function HeroMotionStage({ footer }: { footer?: ReactNode }) {
  const [active, setActive] = useState<number>(1);
  const [testRunState, setTestRunState] = useState<'idle' | 'running' | 'passed'>('passed');
  const [runCount, setRunCount] = useState<number>(1);
  const [axelPoke, setAxelPoke] = useState<number>(0);

  const stage = STAGES[active];
  const isCelebrating = (active === 1 && testRunState === 'passed' && runCount > 1) || axelPoke > 0;
  const axelPose: AxelPose = isCelebrating ? 'celebrate' : stage.axelPose;
  const axelExpr: AxelExpression = axelPoke > 0 ? 'wink' : stage.axelExpr;
  const bubbleText = axelPoke > 0 ? AXEL_EASTER_QUIPS[(axelPoke - 1) % AXEL_EASTER_QUIPS.length] : stage.axelTip;

  const handleStageSelect = (idx: number) => {
    setActive(idx);
    setAxelPoke(0);
  };

  const handleRunTests = () => {
    if (testRunState === 'running') return;
    setAxelPoke(0);
    setTestRunState('running');
    window.setTimeout(() => {
      setTestRunState('passed');
      setRunCount((c) => c + 1);
    }, 360);
  };

  return (
    <div className="hm-box-heavy bg-[var(--hm-paper-3)]">
      {/* Top ruled workbench header */}
      <div className="flex items-center justify-between gap-3 border-b-2 border-[var(--hm-ink)] bg-[var(--hm-paper)] px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[var(--hm-ink)]" strokeWidth={2} aria-hidden />
          <span className="font-[family-name:var(--hm-mono)] text-[12px] font-semibold text-[var(--hm-ink)]">
            asci-workbench
          </span>
        </div>
        <span className="font-[family-name:var(--hm-mono)] text-[11.5px] font-medium text-[var(--hm-muted)]">
          Pyodide v0.27 · Web Worker
        </span>
      </div>

      {/* Blackboard code / product preview */}
      <div className="border-b-2 border-[var(--hm-ink)] bg-[var(--hm-ink)] text-[var(--hm-paper-3)]">
        {active === 0 && (
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-[var(--hm-paper-3)]/20 pb-2.5 font-[family-name:var(--hm-mono)] text-[11.5px] text-[var(--hm-paper-3)]/70">
              <span>module-02 / relational-joins.md</span>
              <span className="text-[var(--hm-yellow)]">Saved</span>
            </div>
            <div className="mt-3.5 space-y-2">
              <p className="text-[15px] font-bold text-white">Inner vs. Left Joins in PostgreSQL</p>
              <p className="text-[13px] leading-relaxed text-[var(--hm-paper-3)]/75">
                Preserve unmatched left-table records while filtering aggregate metrics cleanly.
              </p>
              <pre className="mt-2.5 overflow-x-auto border border-[var(--hm-paper-3)]/20 bg-black/25 p-3 font-[family-name:var(--hm-mono)] text-[11.5px] leading-relaxed text-[var(--hm-paper-3)]">
                <code>{`SELECT u.name, COUNT(e.id) AS enrolled\nFROM profiles u\nLEFT JOIN enrollments e ON e.user_id = u.id\nGROUP BY u.id;`}</code>
              </pre>
            </div>
          </div>
        )}

        {active === 1 && (
          <div className="p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hm-paper-3)]/20 pb-2.5 font-[family-name:var(--hm-mono)] text-[11.5px] text-[var(--hm-paper-3)]/75">
              <span>validate_brackets.py</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-[var(--hm-yellow)]">
                    {testRunState === 'running' ? (
                      <>
                        <RotateCw className="h-3.5 w-3.5 animate-spin" />
                        Running 3 checks…
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        3/3 passed · {11 + (runCount % 5)}ms
                      </>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={handleRunTests}
                    className="inline-flex items-center gap-1.5 border border-[var(--hm-yellow)] bg-[var(--hm-yellow)] px-2.5 py-1 font-[family-name:var(--hm-body)] text-[12px] font-bold text-[var(--hm-ink)] transition-colors hover:bg-[var(--hm-paper-3)] cursor-pointer"
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden />
                    Run tests
                  </button>
              </div>
            </div>
            <pre className="mt-3 overflow-x-auto font-[family-name:var(--hm-mono)] text-[12px] leading-[1.65] text-[var(--hm-paper-3)]">
              <code>
                <span className="opacity-45">1  </span>
                <span className="text-[var(--hm-yellow)]">def</span> is_balanced(expr: str) -&gt; bool:{'\n'}
                <span className="opacity-45">2  </span>
                {"    stack, pairs = [], {')': '(', ']': '[', '}': '{'}"}{'\n'}
                <span className="opacity-45">3  </span>
                {'    '}<span className="text-[var(--hm-yellow)]">for</span> ch <span className="text-[var(--hm-yellow)]">in</span> expr:{'\n'}
                <span className="opacity-45">4  </span>
                {'        '}<span className="text-[var(--hm-yellow)]">if</span> ch <span className="text-[var(--hm-yellow)]">in</span> pairs.values(): stack.append(ch){'\n'}
                <span className="opacity-45">5  </span>
                {'        '}<span className="text-[var(--hm-yellow)]">elif</span> ch <span className="text-[var(--hm-yellow)]">in</span> pairs <span className="text-[var(--hm-yellow)]">and</span> (<span className="text-[var(--hm-yellow)]">not</span> stack <span className="text-[var(--hm-yellow)]">or</span> stack.pop() != pairs[ch]): <span className="text-[var(--hm-yellow)]">return</span> False{'\n'}
                <span className="opacity-45">6  </span>
                {'    '}<span className="text-[var(--hm-yellow)]">return</span> len(stack) == 0
              </code>
            </pre>
          </div>
        )}

        {active === 2 && (
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-[var(--hm-paper-3)]/20 pb-2.5 font-[family-name:var(--hm-mono)] text-[11.5px] text-[var(--hm-paper-3)]/70">
              <span>asci.academy/certificates/ASCI-26-PY84</span>
              <span className="inline-flex items-center gap-1 text-[var(--hm-yellow)]">
                <ShieldCheck className="h-3.5 w-3.5" /> Verified
              </span>
            </div>
            <div className="mt-3.5 flex items-start justify-between gap-4 border border-[var(--hm-paper-3)]/25 bg-black/25 p-4">
              <div className="min-w-0">
                <p className="font-[family-name:var(--hm-mono)] text-[11px] text-[var(--hm-yellow)]">Course Certificate</p>
                <p className="mt-1 text-[16px] font-bold text-white">Python Systems &amp; Algorithms</p>
                <p className="mt-1 text-[12.5px] text-[var(--hm-paper-3)]/75">Issued on completion of all modules, quizzes and code labs</p>
              </div>
              <Award className="h-7 w-7 shrink-0 text-[var(--hm-yellow)]" />
            </div>
          </div>
        )}

        {active === 3 && (
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-[var(--hm-paper-3)]/20 pb-2.5 font-[family-name:var(--hm-mono)] text-[11.5px] text-[var(--hm-paper-3)]/70">
              <span>Career pipeline</span>
              <span className="text-[var(--hm-yellow)]">Direct application</span>
            </div>
            <div className="mt-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-3 border border-[var(--hm-paper-3)]/25 bg-black/25 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-bold text-white">Backend Engineering Intern</p>
                  <p className="truncate text-[12px] text-[var(--hm-paper-3)]/70">Remote · Python, PostgreSQL, Docker</p>
                </div>
                <span className="inline-flex items-center gap-1 border border-[var(--hm-yellow)] px-2 py-0.5 font-[family-name:var(--hm-mono)] text-[11px] font-medium text-[var(--hm-yellow)]">
                  Applied <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
              <p className="font-[family-name:var(--hm-mono)] text-[11.5px] text-[var(--hm-paper-3)]/70">
                Attached: ASCI profile, GitHub repositories and verified certificates
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Ruled 4-tab switcher */}
      <div
        className="grid grid-cols-2 divide-y divide-[var(--hm-ink)] border-b-2 border-[var(--hm-ink)] sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        role="tablist"
        aria-label="Learning journey steps"
      >
        {STAGES.map((s, idx) => {
          const isSelected = active === idx;
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleStageSelect(idx)}
              className={`flex flex-col items-start px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                isSelected
                  ? 'bg-[var(--hm-ink)] text-[var(--hm-paper-3)]'
                  : 'bg-[var(--hm-paper-3)] text-[var(--hm-ink)] hover:bg-[var(--hm-paper)]'
              }`}
            >
              <span className="flex w-full items-center justify-between gap-1">
                <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                <span className="font-[family-name:var(--hm-mono)] text-[11px] tabular-nums opacity-70">{s.step}</span>
              </span>
              <span className="mt-1 truncate text-[13px] font-bold">{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Companion note + interactive Axel cell */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)] px-4 py-2.5">
        <p className="min-w-0 flex-1 text-[13px] text-[var(--hm-ink-2)]">
          <strong className="font-bold text-[var(--hm-ink)]">{stage.label}:</strong> {stage.note}
        </p>

        <button
          type="button"
          onClick={() => setAxelPoke((n) => n + 1)}
          title="Click Axel for a workshop tip"
          aria-label={`Axel companion: ${bubbleText}. Click for another tip.`}
          className="inline-flex shrink-0 items-center gap-2 border border-[var(--hm-ink)] bg-[var(--hm-paper)] py-1 pl-2.5 pr-1.5 text-left transition-colors hover:bg-[var(--hm-yellow)] cursor-pointer"
        >
          <span className="hidden max-w-[180px] truncate font-[family-name:var(--hm-body)] text-[12px] font-semibold text-[var(--hm-ink)] sm:inline">
            {bubbleText}
          </span>
          <AxelMascot size={30} pose={axelPose} expression={axelExpr} animated className="shrink-0" />
        </button>
      </div>

      {/* Werkstatt 3-Primary Track Bar */}
      <div className="grid grid-cols-3 divide-x-2 divide-[var(--hm-ink)]">
        {TRACK_STRIP.map((track) => (
          <Link
            key={track.label}
            href={track.href}
            className={`${track.cls} flex items-center justify-between px-3 py-2.5 text-[12.5px] font-bold transition-opacity hover:opacity-90 sm:px-4 sm:text-[13px]`}
          >
            <span className="truncate">{track.label}</span>
            <ArrowUpRight className="hidden h-3.5 w-3.5 shrink-0 sm:inline-block" aria-hidden />
          </Link>
        ))}
      </div>

      {footer}
    </div>
  );
}
