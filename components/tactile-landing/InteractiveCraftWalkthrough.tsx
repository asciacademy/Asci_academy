'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Check,
  Code2,
  Copy,
  FileText,
  ListChecks,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  AnimatedTabPill,
  InlineCodeText,
  TACTILE_EASE,
} from '@/components/tactile';
import { AXEL_CONCEPTS } from '@/lib/axel-engine';
import { runTests } from '@/lib/run-code';

type WalkthroughStage = 'modules' | 'sandbox' | 'credentials';

const STAGES: {
  id: WalkthroughStage;
  step: string;
  title: string;
  summary: string;
}[] = [
  {
    id: 'modules',
    step: '01',
    title: 'Concise technical modules',
    summary:
      'Every course breaks complex engineering topics into readable lessons, annotated code examples, and concept checkpoints.',
  },
  {
    id: 'sandbox',
    step: '02',
    title: 'Browser coding sandbox & Axel',
    summary:
      'Write Python and JavaScript right inside the lesson or workbench and run real assertions via Pyodide WebAssembly & isolated Web Workers.',
  },
  {
    id: 'credentials',
    step: '03',
    title: 'Verifiable course credentials',
    summary:
      'Finish required modules and quizzes to unlock a server-verified public credential link built for resumes and recruiters.',
  },
];

const MODULE_PREVIEW = [
  { title: 'Values, types & control flow', kind: 'Reading · 15 min', Icon: FileText },
  { title: 'Reusable functions & parameters', kind: 'Reading · 8 min', Icon: FileText },
  { title: 'Practice: FizzBuzz classifier', kind: 'Python lab · 12 min', Icon: Code2 },
  { title: 'Dictionaries & word frequency check', kind: 'Python lab · 15 min', Icon: Code2 },
  { title: 'Python fundamentals checkpoint', kind: 'Graded quiz · 8 min', Icon: ListChecks },
];

const SNIPPET_TABS: {
  id: 'py-dict' | 'algo-twosum' | 'py-stack';
  label: string;
}[] = [
  { id: 'py-dict', label: 'Python dicts' },
  { id: 'algo-twosum', label: 'Two Sum JS' },
  { id: 'py-stack', label: 'Stack brackets' },
];

export default function InteractiveCraftWalkthrough({
  signedIn,
}: {
  signedIn: boolean;
}) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [activeStage, setActiveStage] = useState<WalkthroughStage>('sandbox');
  const [selectedConcept, setSelectedConcept] = useState<'py-dict' | 'algo-twosum' | 'py-stack'>('py-dict');
  const [codeDrafts, setCodeDrafts] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [runOutput, setRunOutput] = useState<string | null>(null);
  const [certCode, setCertCode] = useState('');

  const concept = AXEL_CONCEPTS.find((c) => c.id === selectedConcept) ?? AXEL_CONCEPTS[0];
  const currentCode = codeDrafts[concept.id] ?? concept.starterCode;
  const isDirty = currentCode !== concept.starterCode;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const handleRunSnippet = async () => {
    if (!concept.language || !concept.fnName || running) return;
    setRunning(true);
    setRunOutput(null);
    try {
      const cases =
        concept.id === 'py-dict'
          ? [{ args: ['Code test code'], expected: { code: 2, test: 1 } }]
          : concept.id === 'algo-twosum'
            ? [{ args: [[2, 7, 11, 15], 9], expected: [0, 1] }]
            : [{ args: ['([]{})'], expected: true }, { args: [']'], expected: false }];

      const res = await runTests(concept.language, currentCode, concept.fnName, cases);
      if (res.error) {
        setRunOutput(`Error: ${res.error}`);
      } else {
        const okCount = res.results?.filter((r) => r.ok).length ?? 0;
        const total = res.results?.length ?? cases.length;
        setRunOutput(`Passed ${okCount}/${total} checks in browser Web Worker`);
      }
    } finally {
      setRunning(false);
    }
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = certCode.trim();
    if (!cleaned) return;
    router.push(`/certificates/${encodeURIComponent(cleaned)}`);
  };

  return (
    <section
      id="axel"
      className="scroll-mt-20 border-y border-[#E2E8F0] bg-[#F6F8FA] py-16 sm:py-20"
    >
      <div className="us-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-[24px] font-bold tracking-[-0.028em] text-[#0F172A] sm:text-[30px]">
              Learn, code &amp; prove your skills
            </h2>
            <p className="mt-1.5 text-[15px] text-[#475569]">
              Structured modules, in-browser code sandboxes, and verifiable credentials
            </p>
          </div>
          <Link
            href="/axel"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 text-[13px] font-semibold text-[#1C4980] transition-[border-color,background-color,color,transform] duration-150 hover:border-[#0D6EFD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD] active:scale-[0.97]"
          >
            <span>Open workbench</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left 5 cols: 3-Step Selector */}
          <div className="flex flex-col justify-center space-y-3 lg:col-span-5">
            {STAGES.map((stage) => {
              const active = activeStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(stage.id)}
                  aria-pressed={active}
                  className={`relative flex w-full cursor-pointer flex-col rounded-2xl border p-5 text-left transition-[border-color,background-color,box-shadow,transform] duration-150 active:scale-[0.985] ${
                    active
                      ? 'border-[#0D6EFD] bg-white shadow-[0_6px_20px_-6px_rgba(13,110,253,0.14)]'
                      : 'border-[#E2E8F0] bg-white/85 hover:border-[#93C5FD] hover:bg-white'
                  }`}
                >
                  {active && (
                    <AnimatedTabPill
                      layoutId="walkthrough-accent-rail"
                      className="absolute bottom-4 left-0 top-4 w-[4px] rounded-r-full bg-[#0D6EFD]"
                    />
                  )}
                  <span className="tl-mono pl-2 text-[11.5px] font-semibold text-[#0D6EFD]">
                    {stage.step}
                  </span>
                  <h3 className="mt-1 pl-2 text-[16px] font-semibold text-[#0F172A]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 pl-2 text-[13.5px] leading-relaxed text-[#475569]">
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right 7 cols: Crisp Executive Workspace Stage */}
          <div
            id="certificates"
            className="scroll-mt-24 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-4 text-[#0F172A] shadow-[0_14px_36px_-14px_rgba(15,23,42,0.12)] sm:p-7 lg:col-span-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeStage === 'modules' && (
                <motion.div
                  key="stage-modules"
                  initial={reduce ? false : { opacity: 0, filter: 'blur(2px)', y: 6 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, filter: 'blur(2px)', y: -4 }}
                  transition={{ duration: 0.2, ease: TACTILE_EASE }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
                      <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D6EFD]">
                        <BookOpen className="h-4 w-4" aria-hidden />
                        Course workspace · Python for problem solving
                      </span>
                      <span className="tl-mono rounded-full border border-[#FACC15] bg-[#FEF9C3] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F172A]">
                        4 modules · 9 lessons
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {MODULE_PREVIEW.map((m, idx) => (
                        <li
                          key={m.title}
                          className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] px-4 py-3 text-[13.5px] transition-colors hover:border-[#93C5FD] hover:bg-white"
                        >
                          <span className="tl-mono text-[11.5px] font-bold text-[#0D6EFD]">
                            0{idx + 1}
                          </span>
                          <m.Icon className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden />
                          <span className="min-w-0 flex-1 truncate font-semibold text-[#0F172A]">
                            {m.title}
                          </span>
                          <span className="tl-mono shrink-0 text-[11.5px] text-[#64748B]">
                            {m.kind}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-[13px]">
                    <span className="text-[#475569]">All reading lessons are free &amp; self-paced</span>
                    <Link
                      href="/courses/python-for-problem-solving"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0D6EFD] hover:underline"
                    >
                      <span>Inspect syllabus</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </motion.div>
              )}

              {activeStage === 'sandbox' && (
                <motion.div
                  key="stage-sandbox"
                  initial={reduce ? false : { opacity: 0, filter: 'blur(2px)', y: 6 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, filter: 'blur(2px)', y: -4 }}
                  transition={{ duration: 0.2, ease: TACTILE_EASE }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3.5">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#0D6EFD]">
                          <Sparkles className="h-5 w-5" aria-hidden />
                        </div>
                        <div>
                          <p className="text-[13.5px] font-semibold text-[#0F172A]">{concept.title}</p>
                          <p className="tl-mono text-[11px] font-medium text-[#0D6EFD]">
                            {concept.language === 'python' ? 'Pyodide Python' : 'JS Web Worker'} · {concept.fnName}()
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] p-1">
                        {SNIPPET_TABS.map((t) => {
                          const on = t.id === selectedConcept;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                setSelectedConcept(t.id);
                                setRunOutput(null);
                              }}
                              className={`relative cursor-pointer rounded-lg px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                                on ? 'text-white' : 'text-[#475569] hover:text-[#0F172A]'
                              }`}
                            >
                              {on && (
                                <AnimatedTabPill
                                  layoutId="walkthrough-snippet-pill"
                                  className="absolute inset-0 rounded-lg bg-[#0D6EFD]"
                                />
                              )}
                              <span className="relative z-10">{t.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#475569]">
                      <InlineCodeText text={concept.explanation} tone="light" />
                    </p>

                    <div className="mt-4 overflow-hidden rounded-xl border border-[#0F172A] bg-[#0F172A] p-3.5 text-white sm:p-4">
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#FDE047]" aria-hidden />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#60A5FA]" aria-hidden />
                          <span className="tl-mono ml-1 inline-flex items-center gap-1.5 text-[11.5px] text-white/75">
                            <Terminal className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden />
                            <span>{concept.courseTitle}</span>
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {isDirty && (
                            <button
                              type="button"
                              onClick={() => {
                                setCodeDrafts((prev) => {
                                  const next = { ...prev };
                                  delete next[concept.id];
                                  return next;
                                });
                                setRunOutput(null);
                              }}
                              aria-label="Reset code to starter"
                              title="Reset starter code"
                              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 text-[11px] font-medium text-white/80 transition-[background-color,transform] duration-150 hover:bg-white/10 active:scale-[0.96]"
                            >
                              <RotateCcw className="h-3 w-3" aria-hidden />
                              <span>Reset</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            aria-label="Copy code snippet"
                            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 text-[11px] font-medium text-white/80 transition-[background-color,transform] duration-150 hover:bg-white/10 active:scale-[0.96]"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3 w-3 text-[#34D399]" aria-hidden />
                                <span className="text-[#34D399]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" aria-hidden />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={handleRunSnippet}
                            disabled={running}
                            className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-lg bg-[#0D6EFD] px-3 text-[11.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#0B5ED7] active:scale-[0.97] disabled:opacity-60"
                          >
                            <Play className="h-3 w-3 fill-current" aria-hidden />
                            <span>{running ? 'Running…' : 'Run check'}</span>
                          </button>
                        </div>
                      </div>
                      <label htmlFor="walkthrough-code-editor" className="sr-only">
                        Editable code sandbox
                      </label>
                      <textarea
                        id="walkthrough-code-editor"
                        spellCheck={false}
                        wrap="off"
                        rows={7}
                        value={currentCode}
                        style={{ colorScheme: 'dark' }}
                        onChange={(e) =>
                          setCodeDrafts((prev) => ({
                            ...prev,
                            [concept.id]: e.target.value,
                          }))
                        }
                        className="tl-mono w-full resize-none overflow-x-auto whitespace-pre bg-transparent text-[11px] leading-[1.6] text-[#E2E8F0] outline-none selection:bg-[#0D6EFD]/40 sm:text-[12.5px]"
                      />
                      {runOutput && (
                        <p className="tl-mono emil-pop-in mt-2.5 border-t border-white/10 pt-2 text-[12px] text-[#34D399]">
                          {runOutput}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 text-[13px]">
                    <Link
                      href={`/courses/${concept.courseSlug}`}
                      className="font-medium text-[#475569] hover:text-[#0F172A] hover:underline"
                    >
                      Open paired course
                    </Link>
                    <Link
                      href="/practice"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0D6EFD] hover:underline"
                    >
                      <span>Solve in practice arena</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </motion.div>
              )}

              {activeStage === 'credentials' && (
                <motion.div
                  key="stage-credentials"
                  initial={reduce ? false : { opacity: 0, filter: 'blur(2px)', y: 6 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, filter: 'blur(2px)', y: -4 }}
                  transition={{ duration: 0.2, ease: TACTILE_EASE }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
                      <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#059669]">
                        <BadgeCheck className="h-4 w-4" aria-hidden />
                        Public RPC certificate verification
                      </span>
                      <Award className="h-4 w-4 text-[#0D6EFD]" aria-hidden />
                    </div>

                    <div className="mt-5 rounded-xl border border-[#DBEAFE] bg-[#F5F9FF] p-5">
                      <p className="tl-mono text-[11px] font-semibold uppercase text-[#0D6EFD]">
                        ASCI Academy credential
                      </p>
                      <p className="font-display mt-1.5 text-[22px] font-bold text-[#0F172A]">
                        Course &amp; learning path completion
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">
                        Verified against server-side lesson progress, graded quizzes, and Course Pass records.
                      </p>
                      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#DBEAFE] pt-4 text-[12px]">
                        <div>
                          <p className="text-[#64748B]">Verification</p>
                          <p className="font-semibold text-[#0F172A]">Permanent URL</p>
                        </div>
                        <div>
                          <p className="text-[#64748B]">Share target</p>
                          <p className="font-semibold text-[#0F172A]">LinkedIn &amp; PDF</p>
                        </div>
                        <div>
                          <p className="text-[#64748B]">Endpoint</p>
                          <p className="tl-mono font-semibold text-[#0D6EFD]">/certificates/[code]</p>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleVerifySubmit} className="mt-5 flex gap-2">
                      <label htmlFor="stage-cert-verify" className="sr-only">
                        Verify certificate ID
                      </label>
                      <div className="relative min-w-0 flex-1">
                        <Search
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                          aria-hidden
                        />
                        <input
                          id="stage-cert-verify"
                          type="text"
                          value={certCode}
                          onChange={(e) => setCertCode(e.target.value)}
                          placeholder="Enter an ASCI certificate code to verify..."
                          className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-3 text-[13.5px] text-[#0F172A] outline-none placeholder:text-[#64748B] focus:border-[#0D6EFD]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="cursor-pointer rounded-xl bg-[#0D6EFD] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#0B5ED7]"
                      >
                        Verify
                      </button>
                    </form>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-[13px]">
                    <span className="text-[#475569]">Supports instant verification lookup</span>
                    <Link
                      href={signedIn ? '/dashboard/certificates' : '/paths'}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0D6EFD] hover:underline"
                    >
                      <span>{signedIn ? 'View my certificates' : 'Explore learning paths'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
