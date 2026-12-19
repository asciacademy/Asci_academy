'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Info,
  Lightbulb,
  Play,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { CraftIcon } from '@/components/CraftIcons';
import {
  FilterControl,
  InlineCodeText,
  NotebookPanel,
  PaperCard,
  SectionHeading,
  SketchBorder,
} from '@/components/tactile';
import {
  AXEL_CONCEPTS,
  analyzeCodeSnippet,
  type DiagnosticFinding,
} from '@/lib/axel-engine';
import { runTests, type RunResult } from '@/lib/run-code';

export default function AxelWorkbenchClient() {
  const [selectedId, setSelectedId] = useState(AXEL_CONCEPTS[0].id);
  const [customLang, setCustomLang] = useState<'python' | 'javascript'>('python');
  const [customCode, setCustomCode] = useState(AXEL_CONCEPTS[0].starterCode);
  const [fnName, setFnName] = useState(AXEL_CONCEPTS[0].fnName ?? 'word_counts');
  const [sampleArgs, setSampleArgs] = useState('["Code test code"]');
  const [sampleExpected, setSampleExpected] = useState('{"code": 2, "test": 1}');
  const [findings, setFindings] = useState<DiagnosticFinding[]>(() =>
    analyzeCodeSnippet('python', AXEL_CONCEPTS[0].starterCode),
  );
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [parseErr, setParseErr] = useState<string | null>(null);

  const activeConcept = AXEL_CONCEPTS.find((c) => c.id === selectedId) ?? AXEL_CONCEPTS[0];

  const loadConcept = (id: string) => {
    const c = AXEL_CONCEPTS.find((x) => x.id === id);
    if (!c) return;
    setSelectedId(id);
    setRunResult(null);
    setParseErr(null);
    if (c.language) {
      setCustomLang(c.language);
      setCustomCode(c.starterCode);
      setFnName(c.fnName ?? 'solve');
      setFindings(analyzeCodeSnippet(c.language, c.starterCode));
      if (c.id === 'py-dict') {
        setSampleArgs('["Code test code"]');
        setSampleExpected('{"code": 2, "test": 1}');
      } else if (c.id === 'algo-twosum') {
        setSampleArgs('[[2, 7, 11, 15], 9]');
        setSampleExpected('[0, 1]');
      } else if (c.id === 'py-stack') {
        setSampleArgs('["([]{})"]');
        setSampleExpected('true');
      }
    }
  };

  const handleInspectAndRun = async () => {
    setParseErr(null);
    setFindings(analyzeCodeSnippet(customLang, customCode));

    let args: unknown[];
    let expected: unknown;
    try {
      args = JSON.parse(sampleArgs);
      if (!Array.isArray(args)) throw new Error('Sample args must be a JSON array, e.g. ["hello"]');
      expected = JSON.parse(sampleExpected);
    } catch (err) {
      setParseErr(err instanceof Error ? err.message : 'Invalid JSON in test input or expected output.');
      return;
    }

    setRunning(true);
    const res = await runTests(customLang, customCode, fnName.trim() || 'solve', [{ args, expected }]);
    setRunResult(res);
    setRunning(false);
  };

  return (
    <div className="space-y-8">
      <SectionHeading
        as="h1"
        note="Interactive study & code diagnostic workbench"
        title="Meet Axel. Concept Guides & Code Check."
        subtitle="Explore clear walkthroughs for core programming patterns, inspect your Python or JavaScript snippets for common edge-case traps, and verify execution in the browser."
        underlineColor="#0D6EFD"
        action={
          <Link href="/practice" className="tl-btn tl-btn-secondary !text-[13.5px]">
            <Code2 className="h-4 w-4" aria-hidden />
            <span>Open Practice Arena</span>
          </Link>
        }
      />

      {/* Concept Guides Selector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-[var(--tl-ink)]">
              Guided Topic Walkthroughs
            </h2>
            <SketchBorder tone="yellow">5 core guides</SketchBorder>
          </div>

          {AXEL_CONCEPTS.map((c) => {
            const active = c.id === selectedId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => loadConcept(c.id)}
                className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#0D6EFD] bg-[#F2F8FE] shadow-[0_6px_20px_rgba(0,115,230,0.09)]'
                    : 'border-[#E5E9F0] bg-white hover:border-[#C2D0E3]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="tl-mono rounded-md bg-[var(--tl-blue-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--tl-blue)]">
                    {c.topic}
                  </span>
                  <span className="tl-mono text-[11px] text-[var(--tl-ink-muted)]">
                    {c.language ? `Runnable (${c.language})` : 'Concept Reference'}
                  </span>
                </div>
                <p className="mt-2 text-[15px] font-bold text-[var(--tl-ink)]">{c.title}</p>
                <p className="mt-1 text-[13px] text-[var(--tl-ink-soft)]">
                  <InlineCodeText text={c.question} />
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Active Walkthrough + Interactive Diagnostic Runner */}
        <div className="space-y-6 lg:col-span-7">
          <NotebookPanel label={`axel-guide · ${activeConcept.topic.toLowerCase()}`} className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="shrink-0 self-start rounded-xl border border-[#E2E8F0] bg-white p-2.5">
                <CraftIcon name="ai-agent" size={72} className="h-[72px] w-[72px]" />
              </div>
              <div className="space-y-2">
                <h2 className="tl-display text-[21px]">{activeConcept.title}</h2>
                <p className="text-[14.5px] leading-relaxed text-[var(--tl-ink-soft)]">
                  <InlineCodeText text={activeConcept.explanation} />
                </p>
                <p className="inline-flex items-start gap-2 rounded-xl border border-[#FFE589] bg-[#FFF8DE] px-3 py-2 text-[13.5px] font-medium text-[#0A192D]">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#854D0E]" aria-hidden />
                  <span>
                    <InlineCodeText text={activeConcept.hint} codeClassName="bg-white/80" />
                  </span>
                </p>
              </div>
            </div>

            {!activeConcept.language && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[#0A192D] bg-[#0A192D] p-4">
                <pre className="tl-mono overflow-x-auto text-[12.5px] leading-[1.65] text-[#E4F9FD]">
                  <code>{activeConcept.starterCode}</code>
                </pre>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tl-rule)] pt-4">
              <Link
                href={`/courses/${activeConcept.courseSlug}`}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[var(--tl-blue)] hover:underline"
              >
                <BookOpen className="h-4 w-4" aria-hidden />
                Study full module in {activeConcept.courseTitle}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </NotebookPanel>

          {/* Interactive Code Diagnostics + Real Browser Execution */}
          <PaperCard className="space-y-4 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-[18px] font-bold text-[var(--tl-ink)]">
                  <Wrench className="h-4.5 w-4.5 text-[var(--tl-blue)]" aria-hidden />
                  Live Snippet Diagnostics &amp; Runner
                </h2>
                <p className="text-[13px] text-[var(--tl-ink-muted)]">
                  Runs static structural checks plus real execution in your browser Pyodide/JS worker.
                </p>
              </div>
              <FilterControl
                label="Select language"
                options={[
                  { id: 'python', label: 'Python' },
                  { id: 'javascript', label: 'JavaScript' },
                ]}
                activeId={customLang}
                onChange={(id) => {
                  const lang = id as 'python' | 'javascript';
                  setCustomLang(lang);
                  setFindings(analyzeCodeSnippet(lang, customCode));
                  setRunResult(null);
                }}
              />
            </div>

            <div className="overflow-hidden rounded-xl border border-[#0A192D] bg-[#0A192D]">
              <textarea
                aria-label="Snippet code editor"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
                rows={9}
                spellCheck={false}
                className="block w-full resize-y bg-[#0A192D] p-4 tl-mono text-[13px] leading-[1.65] text-white outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="axel-fn" className="block text-[12px] font-bold text-[var(--tl-ink-soft)]">
                  Function Name
                </label>
                <input
                  id="axel-fn"
                  value={fnName}
                  onChange={(e) => setFnName(e.target.value)}
                  className="doodle-input mt-1 tl-mono !text-[13px]"
                />
              </div>
              <div>
                <label htmlFor="axel-args" className="block text-[12px] font-bold text-[var(--tl-ink-soft)]">
                  Args (JSON array)
                </label>
                <input
                  id="axel-args"
                  value={sampleArgs}
                  onChange={(e) => setSampleArgs(e.target.value)}
                  className="doodle-input mt-1 tl-mono !text-[13px]"
                />
              </div>
              <div>
                <label htmlFor="axel-expected" className="block text-[12px] font-bold text-[var(--tl-ink-soft)]">
                  Expected (JSON)
                </label>
                <input
                  id="axel-expected"
                  value={sampleExpected}
                  onChange={(e) => setSampleExpected(e.target.value)}
                  className="doodle-input mt-1 tl-mono !text-[13px]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleInspectAndRun}
                disabled={running}
                className="tl-btn tl-btn-primary !text-[13.5px]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden />
                <span>{running ? 'Running in Worker…' : 'Diagnose & Run Code'}</span>
              </button>
              <button
                type="button"
                onClick={() => setFindings(analyzeCodeSnippet(customLang, customCode))}
                className="tl-btn tl-btn-secondary !text-[13.5px]"
              >
                <Sparkles className="h-4 w-4" aria-hidden />
                <span>Check Structure Only</span>
              </button>
            </div>

            {parseErr && (
              <p role="alert" className="text-[13px] font-semibold text-[#B91C1C]">
                {parseErr}
              </p>
            )}

            {/* Diagnostic Findings */}
            <div className="space-y-2 border-t border-[var(--tl-rule)] pt-4">
              <p className="text-[12.5px] font-bold uppercase tracking-wider text-[var(--tl-ink-muted)]">
                Structural Diagnostics
              </p>
              {findings.map((f, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13.5px] ${
                    f.severity === 'error'
                      ? 'border-[#E94438]/40 bg-[#FDECEB] text-[#B91C1C]'
                      : f.severity === 'warning'
                        ? 'border-[#FFE589] bg-[#FFF8DE] text-[#0A192D]'
                        : 'border-[#BFDCF9] bg-[#E9F4FF] text-[#0A192D]'
                  }`}
                >
                  {f.severity === 'error' || f.severity === 'warning' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tl-blue)]" />
                  )}
                  <div>
                    <p className="font-bold">{f.title}</p>
                    <p className="text-[13px] opacity-90">{f.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Execution Output */}
            {runResult && (
              <div className="rounded-xl border border-[var(--tl-rule-strong)] bg-[var(--tl-paper)] p-4">
                <p className="text-[12.5px] font-bold uppercase tracking-wider text-[var(--tl-ink-muted)]">
                  Execution Result
                </p>
                {runResult.error ? (
                  <pre className="tl-mono mt-1.5 whitespace-pre-wrap text-[13px] text-[#B91C1C]">
                    {runResult.error}
                  </pre>
                ) : (
                  runResult.results?.map((r, i) => (
                    <div key={i} className="mt-2 flex items-center gap-2 tl-mono text-[13px]">
                      {r.ok ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#229B5B]" />
                      ) : (
                        <AlertCircle className="h-4 w-4 shrink-0 text-[#E94438]" />
                      )}
                      <span>
                        {r.ok ? 'Passed!' : `Returned: ${r.got ?? r.error}`}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </PaperCard>
        </div>
      </div>
    </div>
  );
}
