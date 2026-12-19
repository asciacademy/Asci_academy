"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Play, RotateCcw, CheckCircle2, XCircle, Loader2, AlertTriangle } from "lucide-react"
import { EditorFrame } from "@/components/ui/editor-frame"
import { runTests, type RunResult, type TestCase } from "@/lib/run-code"

type SandboxLang = "javascript" | "python"

interface SandboxChallenge {
  title: string
  file: string
  runtimeLabel: string
  prompt: string
  fnName: string
  starterCode: string
  cases: TestCase[]
}

const CHALLENGES: Record<SandboxLang, SandboxChallenge> = {
  javascript: {
    title: "Sum even numbers",
    file: "sumEven.js",
    runtimeLabel: "JS Web Worker",
    prompt: "Return the sum of all even integers in the array.",
    fnName: "sumEven",
    starterCode: `function sumEven(nums) {
  return nums
    .filter((n) => n % 2 === 0)
    .reduce((acc, n) => acc + n, 0);
}`,
    cases: [
      { args: [[1, 2, 3, 4, 5, 6]], expected: 12 },
      { args: [[7, 9, 11]], expected: 0 },
      { args: [[-4, 2, 5, 10]], expected: 8 },
    ],
  },
  python: {
    title: "Sum even numbers",
    file: "sum_even.py",
    runtimeLabel: "Pyodide Worker",
    prompt: "Return the sum of all even integers in the list.",
    fnName: "sum_even",
    starterCode: `def sum_even(nums):
    return sum(n for n in nums if n % 2 == 0)`,
    cases: [
      { args: [[1, 2, 3, 4, 5, 6]], expected: 12 },
      { args: [[7, 9, 11]], expected: 0 },
      { args: [[-4, 2, 5, 10]], expected: 8 },
    ],
  },
}

function mapFrameStatus(
  running: boolean,
  result: RunResult | null
): "idle" | "running" | "passed" | "failed" | "error" {
  if (running) return "running"
  if (!result) return "idle"
  if (result.status === "passed") return "passed"
  if (result.status === "failed") return "failed"
  return "error"
}

export function HomeSandbox() {
  const [lang, setLang] = React.useState<SandboxLang>("javascript")
  const [codeByLang, setCodeByLang] = React.useState<Record<SandboxLang, string>>({
    javascript: CHALLENGES.javascript.starterCode,
    python: CHALLENGES.python.starterCode,
  })
  const [running, setRunning] = React.useState(false)
  const [result, setResult] = React.useState<RunResult | null>(null)

  const challenge = CHALLENGES[lang]
  const code = codeByLang[lang]

  const handleRun = React.useCallback(async () => {
    if (running) return
    setRunning(true)
    setResult(null)
    try {
      const next = await runTests(lang, code, challenge.fnName, challenge.cases)
      setResult(next)
    } catch (err) {
      setResult({
        status: "unavailable",
        language: lang,
        engine: challenge.runtimeLabel,
        totalTests: challenge.cases.length,
        passedTests: 0,
        runtimeMs: null,
        memoryMB: null,
        error: err instanceof Error ? err.message : "Execution could not complete.",
        errorMessage: err instanceof Error ? err.message : "Execution could not complete.",
      })
    } finally {
      setRunning(false)
    }
  }, [running, lang, code, challenge])

  const handleReset = () => {
    setCodeByLang((prev) => ({ ...prev, [lang]: challenge.starterCode }))
    setResult(null)
  }

  const handleSwitchLang = (nextLang: SandboxLang) => {
    if (nextLang === lang) return
    setLang(nextLang)
    setResult(null)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault()
      void handleRun()
    }
  }

  return (
    <div className="space-y-3">
      <EditorFrame
        title={challenge.file}
        runtimeLabel={challenge.runtimeLabel}
        status={mapFrameStatus(running, result)}
        actions={
          <div className="flex flex-wrap items-center gap-1.5">
            <div
              role="tablist"
              aria-label="Sandbox language"
              className="inline-flex rounded-[var(--ds-radius-sm)] border border-white/15 bg-[#0F172A] p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={lang === "javascript"}
                onClick={() => handleSwitchLang("javascript")}
                className={`min-h-8 cursor-pointer rounded-[4px] px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F59E0B] ${
                  lang === "javascript"
                    ? "bg-white text-[#0F172A]"
                    : "text-[#CBD5E1] hover:text-white"
                }`}
              >
                JavaScript
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={lang === "python"}
                onClick={() => handleSwitchLang("python")}
                className={`min-h-8 cursor-pointer rounded-[4px] px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F59E0B] ${
                  lang === "python"
                    ? "bg-white text-[#0F172A]"
                    : "text-[#CBD5E1] hover:text-white"
                }`}
              >
                Python
              </button>
            </div>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset starter code"
              className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-[var(--ds-radius-sm)] border border-white/15 text-[#CBD5E1] transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F59E0B]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void handleRun()}
              disabled={running}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-sm)] bg-[#F59E0B] px-3 text-xs font-semibold text-[#0F172A] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {running ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Running</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Run checks</span>
                </>
              )}
            </button>
          </div>
        }
        footer={
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#CBD5E1]">
              <span>
                {challenge.prompt}{" "}
                {lang === "python" && (
                  <span className="text-[#94A3B8]">
                    First Python run downloads Pyodide in your browser.
                  </span>
                )}
              </span>
              <span className="font-mono text-[11px] text-[#94A3B8]">Ctrl+Enter to run</span>
            </div>

            {running && (
              <p className="font-mono text-xs text-[#F59E0B]" role="status">
                {lang === "python"
                  ? "Starting Pyodide Web Worker and checking 3 test cases…"
                  : "Checking 3 test cases in JavaScript Web Worker…"}
              </p>
            )}

            {!running && result?.error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[var(--ds-radius-md)] border border-[#FCA5A5]/30 bg-[#7F1D1D]/30 px-3 py-2 text-xs text-[#FEE2E2]"
              >
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="font-semibold capitalize">
                    {result.status.replace("_", " ")}:
                  </span>{" "}
                  <span className="break-words font-mono">{result.error}</span>
                </div>
              </div>
            )}

            {!running && result?.results && result.results.length > 0 && (
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-semibold ${
                      result.status === "passed" ? "text-[#6EE7B7]" : "text-[#FCA5A5]"
                    }`}
                  >
                    {result.passedTests}/{result.totalTests} checks passed
                  </span>
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    {result.engine}
                    {result.runtimeMs != null ? ` · ${result.runtimeMs} ms` : ""}
                  </span>
                </div>
                <ul className="grid gap-1.5 sm:grid-cols-3">
                  {result.results.map((c, idx) => {
                    const tc = challenge.cases[idx]
                    return (
                      <li
                        key={idx}
                        className={`flex items-start gap-1.5 rounded-[var(--ds-radius-sm)] border px-2.5 py-1.5 font-mono text-[11px] ${
                          c.ok
                            ? "border-[#34D399]/30 bg-[#064E3B]/30 text-[#D1FAE5]"
                            : "border-[#F87171]/30 bg-[#7F1D1D]/30 text-[#FEE2E2]"
                        }`}
                      >
                        {c.ok ? (
                          <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                        ) : (
                          <XCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                        )}
                        <span className="min-w-0 break-all">
                          {challenge.fnName}({JSON.stringify(tc.args[0])}) →{" "}
                          {c.error ? c.error : c.got}
                          {!c.ok && !c.error ? ` (exp ${JSON.stringify(tc.expected)})` : ""}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        }
      >
        <label htmlFor="home-sandbox-editor" className="sr-only">
          Editable {lang === "python" ? "Python" : "JavaScript"} exercise code
        </label>
        <textarea
          id="home-sandbox-editor"
          value={code}
          onChange={(e) =>
            setCodeByLang((prev) => ({ ...prev, [lang]: e.target.value }))
          }
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          rows={6}
          className="block w-full resize-y bg-[#0F172A] px-4 py-4 font-mono text-[13px] leading-6 text-[#F8FAFC] caret-[#F59E0B] outline-none placeholder:text-[#64748B] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4F7DF3]"
        />
      </EditorFrame>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ds-text-muted)]">
        <span>No account required. Code runs locally in a browser Web Worker.</span>
        <Link
          href="/practice/dsa"
          className="inline-flex items-center gap-1 font-medium text-[var(--ds-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
        >
          Open the 474 DSA sheet
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
