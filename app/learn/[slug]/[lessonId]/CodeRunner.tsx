'use client';

import { useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Play, RotateCcw, XCircle } from 'lucide-react';
import { completeCodeLesson } from '@/lib/course-actions';
import { runTests, type RunResult, type TestCase } from '@/lib/run-code';

const short = (v: unknown) => {
  const s = JSON.stringify(v);
  return s.length > 80 ? `${s.slice(0, 77)}…` : s;
};

export default function CodeRunner({
  lessonId,
  language,
  fn,
  starter,
  initialCode,
  cases,
  canSubmit,
  isDone,
  nextHref,
}: {
  lessonId: string;
  language: 'javascript' | 'python';
  fn: string;
  starter: string;
  initialCode: string | null;
  cases: TestCase[];
  canSubmit: boolean;
  isDone: boolean;
  nextHref: string | null;
}) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode ?? starter);
  const [run, setRun] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(isDone);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [, start] = useTransition();
  const escaped = useRef(false);

  const passed = run?.results?.filter((r) => r.ok).length ?? 0;
  const allPassed = Boolean(run?.results && passed === cases.length && cases.length > 0);

  const onRun = async () => {
    setRunning(true);
    setSaveError(null);
    const res = await runTests(language, code, fn, cases);
    setRun(res);
    setRunning(false);
    const ok = res.results?.filter((r) => r.ok).length ?? 0;
    if (canSubmit && res.results && ok === cases.length) {
      start(async () => {
        const saved = await completeCodeLesson(lessonId, code, ok);
        if (saved.error) setSaveError(saved.error);
        else if (saved.completed) { setDone(true); router.refresh(); }
      });
    }
  };

  if (!cases.length) {
    return (
      <p className="mt-6 rounded-2xl border border-[#E5E9F0] bg-white p-6 text-[15px] text-[#4A5568]">
        This exercise has no tests yet.
      </p>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0F172A] shadow-[var(--tl-shadow-sm)]">
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-[#1E293B]/70 px-4 py-2.5 text-[13px] text-white/80">
          <span className="tl-mono rounded-md bg-[#0D6EFD] px-2.5 py-0.5 text-[11.5px] font-semibold text-white">
            {language === 'python' ? 'Python' : 'JavaScript'}
          </span>
          <span>
            Define <code className="tl-mono rounded bg-white/10 px-1.5 py-0.5 text-[#73B2F1]">{fn}</code>
          </span>
          {done && (
            <span className="inline-flex items-center gap-1 font-bold text-[#05C165]">
              <CheckCircle2 className="h-4 w-4" /> Solved
            </span>
          )}
          <button
            type="button"
            onClick={() => { setCode(starter); setRun(null); }}
            className="ml-auto inline-flex items-center gap-1 font-semibold text-white/75 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
        <label htmlFor={`code-${lessonId}`} className="sr-only">Your code</label>
        <textarea
          id={`code-${lessonId}`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') { escaped.current = true; return; }
            if (e.key !== 'Tab' || e.shiftKey || escaped.current) { escaped.current = false; return; }
            e.preventDefault();
            const el = e.currentTarget;
            const { selectionStart: a, selectionEnd: b } = el;
            const next = code.slice(0, a) + '    ' + code.slice(b);
            setCode(next);
            requestAnimationFrame(() => el.setSelectionRange(a + 4, a + 4));
          }}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          rows={Math.min(24, Math.max(10, code.split('\n').length + 2))}
          className="block w-full resize-y bg-[#0A192D] p-4 tl-mono text-[13.5px] leading-relaxed text-white outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onRun}
          disabled={running}
          className="tl-btn tl-btn-primary disabled:opacity-60"
        >
          <Play className="h-4 w-4 fill-current" />
          {running ? (language === 'python' ? 'Running (first run loads Python)…' : 'Running…') : 'Run tests'}
        </button>
        {run?.results && (
          <span className={`tl-mono text-[14px] font-bold ${allPassed ? 'text-[#166B3E]' : 'text-[var(--tl-ink)]'}`}>
            {passed} of {cases.length} tests passed
          </span>
        )}
        {allPassed && nextHref && done && (
          <Link href={nextHref} className="tl-btn tl-btn-secondary !min-h-[38px] ml-auto">
            Next lesson <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
      {!canSubmit && <p className="text-[13px] text-[var(--tl-ink-muted)]">Start the course to save your progress.</p>}
      {saveError && <p role="alert" className="text-[13.5px] font-semibold text-[#B91C1C]">{saveError}</p>}
      {run?.error && (
        <pre role="alert" className="tl-mono overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#E94438]/35 bg-[#FDECEB] p-4 text-[13px] text-[#B91C1C]">
          {run.error}
        </pre>
      )}

      <ol className="space-y-2">
        {cases.map((c, i) => {
          const r = run?.results?.[i];
          return (
            <li
              key={i}
              className={`rounded-xl border bg-white px-4 py-3 tl-mono text-[13px] ${
                r ? (r.ok ? 'border-[#049A51]/40 bg-[#DEF7EB]/35' : 'border-[#E94438]/40 bg-[#FDECEB]/35') : 'border-[#E5E9F0]'
              }`}
            >
              <div className="flex items-start gap-2">
                {r ? (
                  r.ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#229B5B]" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E94438]" />
                  )
                ) : (
                  <span className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <div className="min-w-0 flex-1 space-y-0.5 break-all text-[var(--tl-ink-soft)]">
                  <p>
                    <span className="text-[var(--tl-ink-muted)]">{fn}(</span>
                    {c.args.map(short).join(', ')}
                    <span className="text-[var(--tl-ink-muted)]">)</span> →{' '}
                    <span className="font-semibold text-[var(--tl-ink)]">{short(c.expected)}</span>
                  </p>
                  {r && !r.ok && (r.error ? <p className="text-[#B91C1C]">{r.error}</p> : <p className="text-[#B91C1C]">got {r.got}</p>)}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="text-[12.5px] text-[var(--tl-ink-subtle)]">Tests run in your browser. Passing all of them completes this lesson.</p>
    </div>
  );
}
