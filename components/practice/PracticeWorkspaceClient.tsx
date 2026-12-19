'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { FilterControl, PaperCard, SectionHeading } from '@/components/tactile';
import type { PracticeProblemItem } from '@/lib/practice-problems';
import { runTests, type RunResult } from '@/lib/run-code';

const short = (v: unknown) => {
  const s = JSON.stringify(v);
  return s.length > 72 ? `${s.slice(0, 69)}…` : s;
};

export default function PracticeWorkspaceClient({
  problems,
  initialProblemId,
  signedIn,
  courseCodeLessons,
}: {
  problems: PracticeProblemItem[];
  initialProblemId?: string;
  signedIn: boolean;
  courseCodeLessons: { id: string; title: string; courseSlug: string; courseTitle: string; language?: string; solved?: boolean }[];
}) {
  const [topicFilter, setTopicFilter] = useState('all');
  const [langFilter, setLangFilter] = useState<'all' | 'python' | 'javascript'>('all');
  const [selectedId, setSelectedId] = useState<string>(
    problems.find((p) => p.id === initialProblemId)?.id ?? problems[0]?.id ?? '',
  );

  const visibleProblems = useMemo(() => {
    return problems.filter((p) => {
      if (langFilter !== 'all' && p.language !== langFilter) return false;
      if (topicFilter !== 'all' && p.topic.toLowerCase() !== topicFilter) return false;
      return true;
    });
  }, [problems, langFilter, topicFilter]);

  const active =
    problems.find((p) => p.id === selectedId) ?? visibleProblems[0] ?? problems[0];

  const [codeByProblem, setCodeByProblem] = useState<Record<string, string>>({});
  const [run, setRun] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [solvedLocal, setSolvedLocal] = useState<Record<string, boolean>>({});
  const escaped = useRef(false);

  const currentCode = active ? (codeByProblem[active.id] ?? active.starter) : '';

  const selectProblem = (p: PracticeProblemItem) => {
    setSelectedId(p.id);
    setRun(null);
    setShowHint(false);
  };

  const handleRun = async () => {
    if (!active || running) return;
    setRunning(true);
    const res = await runTests(active.language, currentCode, active.fn, active.cases);
    setRun(res);
    setRunning(false);
    const okCount = res.results?.filter((r) => r.ok).length ?? 0;
    if (res.results && okCount === active.cases.length) {
      setSolvedLocal((prev) => ({ ...prev, [active.id]: true }));
    }
  };

  const passed = run?.results?.filter((r) => r.ok).length ?? 0;
  const allPassed = Boolean(active && run?.results && passed === active.cases.length);

  return (
    <div className="space-y-8">
      <SectionHeading
        as="h1"
        note="In-browser Python (Pyodide) & JS Web Worker"
        title="Practice Arena & DSA Problems."
        subtitle="Write, execute, and verify real code against automated test suites directly in your browser—zero local setup required."
        underlineColor="#0D6EFD"
        action={
          <div className="flex flex-wrap gap-2">
            {signedIn && (
              <Link href="/dashboard/practice" className="tl-btn tl-btn-secondary !text-[13px]">
                Course Practice Tracker
              </Link>
            )}
            <Link href="/courses" className="tl-btn tl-btn-primary !text-[13px]">
              Browse Courses <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        }
      />

      {/* Problem Filter Strip */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E5E9F0] bg-[#F6F8FA] p-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterControl
          label="Filter by topic"
          options={[
            { id: 'all', label: 'All Topics' },
            { id: 'python', label: 'Python' },
            { id: 'javascript', label: 'JavaScript' },
            { id: 'dsa', label: 'DSA' },
            { id: 'algorithms', label: 'Algorithms' },
          ]}
          activeId={topicFilter}
          onChange={setTopicFilter}
        />
        <FilterControl
          label="Filter by language"
          options={[
            { id: 'all', label: 'Both Languages' },
            { id: 'python', label: 'Python' },
            { id: 'javascript', label: 'JavaScript' },
          ]}
          activeId={langFilter}
          onChange={(id) => setLangFilter(id as typeof langFilter)}
        />
      </div>

      {/* Main Split Developer Workspace */}
      {active && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Problem List + Problem Statement */}
          <div className="space-y-4 lg:col-span-5">
            <PaperCard className="p-3">
              <p className="px-2 pb-2 text-[11.5px] font-bold uppercase tracking-wider text-[var(--tl-ink-muted)]">
                Select Challenge ({visibleProblems.length})
              </p>
              <ul className="max-h-[250px] space-y-1 overflow-y-auto pr-1">
                {visibleProblems.map((p) => {
                  const isSel = p.id === active.id;
                  const isSolved = p.solved || solvedLocal[p.id];
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => selectProblem(p)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                          isSel
                            ? 'bg-[#0D6EFD] text-white shadow-[0_4px_12px_rgba(0,115,230,0.22)]'
                            : 'hover:bg-[#F2F8FE] text-[#0A192D]'
                        }`}
                      >
                        {isSolved ? (
                          <CheckCircle2 className={`h-4 w-4 shrink-0 ${isSel ? 'text-[#FFC700]' : 'text-[#049A51]'}`} aria-label="Solved" />
                        ) : (
                          <Code2 className={`h-4 w-4 shrink-0 ${isSel ? 'text-[#FFC700]' : 'text-[#0D6EFD]'}`} aria-hidden />
                        )}
                        <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold">
                          {p.title}
                        </span>
                        <span
                          className={`tl-mono shrink-0 rounded px-1.5 py-0.5 text-[10.5px] font-bold ${
                            isSel ? 'bg-white/20 text-[#FFC700]' : 'bg-[#F6F8FA] text-[#4A5568]'
                          }`}
                        >
                          {p.language === 'python' ? 'PY' : 'JS'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </PaperCard>

            {/* Active Problem Statement */}
            <PaperCard className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tl-mono rounded-md bg-[var(--tl-blue-soft)] px-2.5 py-0.5 text-[11.5px] font-bold text-[var(--tl-blue)]">
                  {active.language === 'python' ? 'Python' : 'JavaScript'}
                </span>
                <span className="tl-mono rounded-md border border-[var(--tl-rule)] bg-[var(--tl-paper)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--tl-ink)]">
                  {active.difficulty}
                </span>
                <span className="tl-mono rounded-md border border-[var(--tl-rule)] bg-[var(--tl-paper)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--tl-ink-muted)]">
                  #{active.topic}
                </span>
                <span className="tl-hand ml-auto text-[16px] font-bold text-[var(--tl-blue)]">
                  note: edge cases first
                </span>
              </div>

              <h2 className="tl-display text-[22px]">{active.title}</h2>
              <p className="text-[14.5px] leading-relaxed text-[var(--tl-ink-soft)]">
                {active.statement}
              </p>

              <div className="grid gap-3 rounded-xl border border-[var(--tl-rule)] bg-[var(--tl-paper)] p-3.5 text-[13px]">
                <div>
                  <p className="tl-mono text-[11px] font-bold uppercase text-[var(--tl-ink-muted)]">
                    Sample Input
                  </p>
                  <code className="tl-mono mt-0.5 block break-all text-[var(--tl-ink)]">
                    {active.sampleInput}
                  </code>
                </div>
                <div className="border-t border-[var(--tl-rule)] pt-2">
                  <p className="tl-mono text-[11px] font-bold uppercase text-[var(--tl-ink-muted)]">
                    Expected Output
                  </p>
                  <code className="tl-mono mt-0.5 block break-all font-semibold text-[#166B3E]">
                    {active.sampleOutput}
                  </code>
                </div>
              </div>

              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[var(--tl-ink-muted)]">
                  Constraints
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px] text-[var(--tl-ink-soft)]">
                  {active.constraints.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tl-rule)] pt-3">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-[#0D6EFD]" aria-hidden />
                  {showHint ? 'Hide hint' : 'Show hint'}
                </button>
                <Link
                  href={`/courses/${active.courseSlug}`}
                  className="text-[12.5px] font-semibold text-[#0D6EFD] hover:underline"
                >
                  Paired course: {active.courseTitle} →
                </Link>
              </div>

              {showHint && (
                <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 text-[13.5px] leading-relaxed text-[#0F172A]">
                  <strong>Hint:</strong> {active.hint}
                </div>
              )}
            </PaperCard>
          </div>

          {/* Right: Focused Deep-Slate Code Editor + Test Cases + Output */}
          <div className="space-y-4 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0F172A] shadow-[var(--tl-shadow-md)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1E293B]/70 px-4 py-2.5 text-[12.5px] text-white/80">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-[#93C5FD]" aria-hidden />
                  <span className="tl-mono font-semibold text-white">
                    {active.language === 'python' ? 'solution.py' : 'solution.js'}
                  </span>
                  <span className="tl-mono rounded bg-white/10 px-2 py-0.5 text-[11px] text-[#93C5FD]">
                    fn {active.fn}()
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCodeByProblem((prev) => {
                        const copy = { ...prev };
                        delete copy[active.id];
                        return copy;
                      });
                      setRun(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-[12px] font-medium text-white/85 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={handleRun}
                    disabled={running}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0D6EFD] px-4 py-1.5 text-[12.5px] font-bold text-white transition-colors hover:bg-[#0B5ED7] disabled:opacity-60 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden />
                    {running
                      ? active.language === 'python'
                        ? 'Running Python…'
                        : 'Running…'
                      : 'Run & Check'}
                  </button>
                </div>
              </div>

              <label htmlFor="practice-editor" className="sr-only">
                Code editor
              </label>
              <textarea
                id="practice-editor"
                value={currentCode}
                onChange={(e) =>
                  setCodeByProblem((prev) => ({ ...prev, [active.id]: e.target.value }))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    escaped.current = true;
                    return;
                  }
                  if (e.key !== 'Tab' || e.shiftKey || escaped.current) {
                    escaped.current = false;
                    return;
                  }
                  e.preventDefault();
                  const el = e.currentTarget;
                  const { selectionStart: a, selectionEnd: b } = el;
                  const next = currentCode.slice(0, a) + '    ' + currentCode.slice(b);
                  setCodeByProblem((prev) => ({ ...prev, [active.id]: next }));
                  requestAnimationFrame(() => el.setSelectionRange(a + 4, a + 4));
                }}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                rows={15}
                className="block w-full resize-y bg-[#0A192D] p-4 tl-mono text-[13.5px] leading-[1.65] text-white outline-none"
              />
            </div>

            {/* Execution Output & Status */}
            <PaperCard className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-[15px] font-bold text-[var(--tl-ink)]">
                    Test Cases &amp; Execution Output
                  </h3>
                  <p className="text-[12.5px] text-[var(--tl-ink-muted)]">
                    {active.language === 'python'
                      ? 'Executes safely via Pyodide WebAssembly in a browser Web Worker.'
                      : 'Executes in an isolated JavaScript Web Worker.'}
                  </p>
                </div>

                {run?.results && (
                  <span
                    className={`tl-mono rounded-lg px-3 py-1 text-[12.5px] font-bold ${
                      allPassed
                        ? 'bg-[#E7F6EE] text-[#166B3E]'
                        : 'bg-[#FDECEB] text-[#B91C1C]'
                    }`}
                  >
                    {passed} / {active.cases.length} passed
                  </span>
                )}
              </div>

              {run?.error && (
                <pre
                  role="alert"
                  className="tl-mono mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#E94438]/35 bg-[#FDECEB] p-3.5 text-[12.5px] text-[#B91C1C]"
                >
                  {run.error}
                </pre>
              )}

              <ol className="mt-4 space-y-2">
                {active.cases.map((c, idx) => {
                  const res = run?.results?.[idx];
                  return (
                    <li
                      key={idx}
                      className={`rounded-xl border px-4 py-3 tl-mono text-[12.5px] ${
                        res
                          ? res.ok
                            ? 'border-[#229B5B]/45 bg-[#E7F6EE]/55'
                            : 'border-[#E94438]/45 bg-[#FDECEB]/65'
                          : 'border-[var(--tl-rule)] bg-[var(--tl-paper)]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {res ? (
                          res.ok ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#229B5B]" />
                          ) : (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E94438]" />
                          )
                        ) : (
                          <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-[var(--tl-rule-strong)]" />
                        )}
                        <div className="min-w-0 flex-1 space-y-1 break-all text-[var(--tl-ink)]">
                          <p>
                            <span className="text-[var(--tl-ink-muted)]">{active.fn}(</span>
                            {c.args.map(short).join(', ')}
                            <span className="text-[var(--tl-ink-muted)]">)</span> →{' '}
                            <strong>{short(c.expected)}</strong>
                          </p>
                          {res && !res.ok && (
                            <p className="text-[#B91C1C]">
                              {res.error ? res.error : `Actual output: ${res.got}`}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {allPassed && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#229B5B]/35 bg-[#E7F6EE] p-3.5">
                  <span className="text-[13.5px] font-bold text-[#166B3E]">
                    All test assertions passed. Ready to record progress in the course?
                  </span>
                  <Link
                    href={`/courses/${active.courseSlug}`}
                    className="tl-btn tl-btn-primary !min-h-[36px] !px-3.5 !text-[12.5px]"
                  >
                    Open Course Lesson <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              )}
            </PaperCard>
          </div>
        </div>
      )}

      {/* Published Course Coding Lessons directory */}
      {courseCodeLessons.length > 0 && (
        <section className="space-y-4 border-t border-[var(--tl-rule)] pt-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="tl-display text-[22px]">Course Coding Exercises</h2>
              <p className="text-[14px] text-[var(--tl-ink-soft)]">
                Jump directly into any published coding exercise inside ASCI Academy courses.
              </p>
            </div>
            {!signedIn && (
              <Link href="/auth/login?next=/dashboard/practice" className="text-[13.5px] font-bold text-[var(--tl-blue)] hover:underline">
                Sign in to track completion →
              </Link>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {courseCodeLessons.map((item) => (
              <Link
                key={item.id}
                href={signedIn ? `/learn/${item.courseSlug}/${item.id}` : `/courses/${item.courseSlug}`}
                className="group"
              >
                <PaperCard interactive className="flex items-center gap-3 p-4">
                  {item.solved ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#229B5B]" />
                  ) : (
                    <Code2 className="h-5 w-5 shrink-0 text-[var(--tl-blue)]" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14.5px] font-bold text-[var(--tl-ink)] group-hover:text-[var(--tl-blue)]">
                      {item.title}
                    </p>
                    <p className="truncate text-[12.5px] text-[var(--tl-ink-muted)]">
                      {item.courseTitle}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--tl-ink-muted)] transition-transform group-hover:translate-x-0.5" />
                </PaperCard>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
