"use client"

import * as React from "react"
import { Play, RotateCcw, Loader2, AlertTriangle, CheckCircle2 } from "lucide-react"
import { EditorFrame } from "@/components/ui/editor-frame"
import { CodeBlock } from "@/components/ui/code-block"
import { runPythonScript } from "@/lib/run-code"

interface TutorialCodeExampleProps {
  languageSlug: string
  languageName: string
  exampleLanguage: string
  title: string
  code: string
  expectedOutput: string
  outputLabel?: string
}

const JS_SCRIPT_WORKER = `
self.onmessage = (e) => {
  const logs = [];
  const fakeConsole = {
    log: (...args) => logs.push(args.map((a) => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
    error: (...args) => logs.push('Error: ' + args.map(String).join(' ')),
    warn: (...args) => logs.push(args.map(String).join(' ')),
  };
  const started = performance.now();
  try {
    const fn = new Function('console', e.data.code);
    fn(fakeConsole);
    postMessage({ status: 'passed', stdout: logs.join('\\n'), runtimeMs: Math.round((performance.now() - started) * 100) / 100 });
  } catch (err) {
    postMessage({
      status: err instanceof SyntaxError ? 'compile_error' : 'runtime_error',
      stdout: logs.join('\\n'),
      error: String(err),
      runtimeMs: Math.round((performance.now() - started) * 100) / 100,
    });
  }
};`

function runJsSnippet(code: string, timeoutMs = 3000): Promise<{
  status: "passed" | "compile_error" | "runtime_error" | "timeout" | "unavailable"
  stdout: string
  error?: string
  runtimeMs: number | null
}> {
  if (typeof Worker === "undefined" || typeof URL.createObjectURL !== "function") {
    return Promise.resolve({
      status: "unavailable",
      stdout: "",
      error: "Web Worker JavaScript runtime is unavailable in this environment.",
      runtimeMs: null,
    })
  }
  const url = URL.createObjectURL(new Blob([JS_SCRIPT_WORKER], { type: "text/javascript" }))
  const worker = new Worker(url)
  URL.revokeObjectURL(url)

  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      worker.terminate()
      resolve({ status: "timeout", stdout: "", error: "Code timed out after 3s.", runtimeMs: null })
    }, timeoutMs)
    worker.onmessage = (ev) => {
      clearTimeout(timer)
      worker.terminate()
      resolve(ev.data)
    }
    worker.onerror = (ev) => {
      clearTimeout(timer)
      worker.terminate()
      resolve({ status: "runtime_error", stdout: "", error: ev.message || "Worker error.", runtimeMs: null })
    }
    worker.postMessage({ code })
  })
}

export function TutorialCodeExample({
  languageSlug,
  languageName,
  exampleLanguage,
  title,
  code: initialCode,
  expectedOutput,
  outputLabel = "Expected output",
}: TutorialCodeExampleProps) {
  const isRunnable = languageSlug === "javascript" || languageSlug === "python"
  const [code, setCode] = React.useState(initialCode)
  const [running, setRunning] = React.useState(false)
  const [output, setOutput] = React.useState<{
    status: "passed" | "compile_error" | "runtime_error" | "timeout" | "unavailable"
    stdout: string
    error?: string
    runtimeMs: number | null
  } | null>(null)

  const handleRun = React.useCallback(async () => {
    if (!isRunnable || running) return
    setRunning(true)
    setOutput(null)
    try {
      if (languageSlug === "python") {
        const res = await runPythonScript(code)
        setOutput({
          status: res.status === "passed" ? "passed" : res.status === "failed" ? "runtime_error" : res.status,
          stdout: res.stdout ?? "",
          error: res.errorMessage,
          runtimeMs: res.runtimeMs,
        })
      } else {
        const res = await runJsSnippet(code)
        setOutput(res)
      }
    } catch (err) {
      setOutput({
        status: "unavailable",
        stdout: "",
        error: err instanceof Error ? err.message : "Could not run example.",
        runtimeMs: null,
      })
    } finally {
      setRunning(false)
    }
  }, [isRunnable, running, languageSlug, code])

  const frameStatus = running
    ? "running"
    : !output
      ? "idle"
      : output.status === "passed"
        ? "passed"
        : "error"

  if (!isRunnable) {
    return (
      <div className="space-y-4">
        <CodeBlock code={initialCode} language={exampleLanguage} filename={title} />
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[var(--ds-text)]">{outputLabel}</p>
          <p className="text-xs text-[var(--ds-text-muted)]">
            Reference expectation written for this example. Not an execution result.{" "}
            {languageSlug === "java"
              ? "Java runs in read-and-predict mode until a hosted judge is enabled."
              : `${languageName} examples are shown as read-and-trace reference code in this reader.`}
          </p>
          <pre
            tabIndex={0}
            aria-label="Reference expected output"
            className="overflow-x-auto rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-4 font-mono text-xs leading-6 text-[var(--ds-text)]"
          >
            {expectedOutput}
          </pre>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <EditorFrame
        title={title}
        runtimeLabel={languageSlug === "python" ? "Pyodide Worker" : "JS Web Worker"}
        status={frameStatus}
        actions={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Reset example code"
              onClick={() => {
                setCode(initialCode)
                setOutput(null)
              }}
              className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-[var(--ds-radius-sm)] border border-white/15 text-[#CBD5E1] transition-colors hover:border-white/30 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => void handleRun()}
              disabled={running}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-sm)] bg-[#F59E0B] px-3 text-xs font-semibold text-[#0F172A] transition-opacity hover:opacity-95 disabled:opacity-60"
            >
              {running ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Running</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Run</span>
                </>
              )}
            </button>
          </div>
        }
        footer={
          <div className="space-y-2">
            {running && (
              <p className="font-mono text-xs text-[#F59E0B]" role="status">
                {languageSlug === "python"
                  ? "Starting Pyodide Web Worker (first run may take a few seconds)…"
                  : "Executing in isolated JavaScript Web Worker…"}
              </p>
            )}

            {!running && !output && (
              <p className="text-xs text-[#94A3B8]">
                Edit the code above and press Run (or Ctrl+Enter). Runs locally in your browser Web Worker.
              </p>
            )}

            {!running && output && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={`inline-flex items-center gap-1.5 font-semibold ${output.status === "passed" ? "text-[#6EE7B7]" : "text-[#FCA5A5]"}`}>
                    {output.status === "passed" ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {output.status === "passed" ? "Output" : output.status.replace("_", " ")}
                  </span>
                  {output.runtimeMs != null && (
                    <span className="font-mono text-[11px] text-[#94A3B8]">{output.runtimeMs} ms</span>
                  )}
                </div>
                {output.stdout && (
                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-[var(--ds-radius-sm)] bg-[#0F172A] p-3 font-mono text-xs text-[#F8FAFC]">
                    {output.stdout}
                  </pre>
                )}
                {output.error && (
                  <p className="rounded-[var(--ds-radius-sm)] border border-[#FCA5A5]/30 bg-[#7F1D1D]/30 p-2.5 font-mono text-xs text-[#FEE2E2]">
                    {output.error}
                  </p>
                )}
              </div>
            )}
          </div>
        }
      >
        <label htmlFor={`tutorial-editor-${languageSlug}`} className="sr-only">
          Editable {languageName} example code
        </label>
        <textarea
          id={`tutorial-editor-${languageSlug}`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault()
              void handleRun()
            }
          }}
          spellCheck={false}
          rows={Math.max(5, Math.min(16, code.split("\n").length + 1))}
          className="block w-full resize-y bg-[#0F172A] px-4 py-4 font-mono text-[13px] leading-6 text-[#F8FAFC] caret-[#F59E0B] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4F7DF3]"
        />
      </EditorFrame>

      <details className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-4">
        <summary className="min-h-11 cursor-pointer py-3 text-xs font-semibold text-[var(--ds-text)]">
          Show {outputLabel.toLowerCase()}
        </summary>
        <p className="mb-2 text-xs text-[var(--ds-text-muted)]">
          Reference expectation written for this example. Not an execution result.
        </p>
        <pre className="mb-3 overflow-x-auto rounded-[var(--ds-radius-sm)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-3 font-mono text-xs text-[var(--ds-text)]">
          {expectedOutput}
        </pre>
      </details>
    </div>
  )
}
