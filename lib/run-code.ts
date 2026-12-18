// Runs learner code inside a Web Worker (browser only).
// JavaScript: disposable worker per run with timeout.
// Python: real Pyodide inside a dedicated Web Worker (no JS transpilation fallback),
// killed and recreated on timeout.

import type { UnifiedExecutionResult, UnifiedExecutionStatus } from "@/lib/execution/types"

export type TestCase = { args: unknown[]; expected: unknown }
export type CaseResult = { ok: boolean; got?: string; error?: string }
export type RunResult = {
  results?: CaseResult[]
  error?: string
  status: UnifiedExecutionStatus
  language: "javascript" | "python"
  engine: string
  totalTests: number
  passedTests: number
  runtimeMs: number | null
  memoryMB: null
  stdout?: string
  errorMessage?: string
}

export interface RunOptions {
  timeoutMs?: number
  loadTimeoutMs?: number
}

const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/"
const DEFAULT_JS_TIMEOUT_MS = 3000
const DEFAULT_PY_TIMEOUT_MS = 5000
const DEFAULT_PY_LOAD_TIMEOUT_MS = 90_000

// Key-sorted JSON so {a,b} and {b,a} compare equal.
const JS_WORKER = `
function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
}
self.onmessage = (e) => {
  const { code, fn, cases } = e.data;
  let f;
  try { f = new Function(code + '\\n;return typeof ' + fn + ' === "function" ? ' + fn + ' : undefined;')(); }
  catch (err) { postMessage({ kind: 'compile_error', error: String(err) }); return; }
  if (!f) { postMessage({ kind: 'compile_error', error: 'Define a function named ' + fn }); return; }
  const started = performance.now();
  const results = cases.map((c) => {
    try { const got = canon(f(...structuredClone(c.args))); return { ok: got === canon(c.expected), got }; }
    catch (err) { return { ok: false, error: String(err) }; }
  });
  postMessage({ results, runtimeMs: Math.round((performance.now() - started) * 100) / 100 });
};`

const PY_TEST_HARNESS = `
import json
def _norm(v):
    if isinstance(v, bool) or v is None: return v
    if isinstance(v, float) and v.is_integer(): return int(v)
    if isinstance(v, (list, tuple)): return [_norm(x) for x in v]
    if isinstance(v, dict): return {str(k): _norm(x) for k, x in v.items()}
    return v
def _canon(v): return json.dumps(_norm(v), sort_keys=True, separators=(',', ':'))
_p = json.loads(payload)
_ns = {}
try:
    _compiled = compile(_p['code'], 'solution.py', 'exec')
except SyntaxError as _e:
    _out = {'kind': 'compile_error', 'error': type(_e).__name__ + ': ' + str(_e)}
else:
    try:
        exec(_compiled, _ns)
        _f = _ns.get(_p['fn'])
        if not callable(_f):
            _out = {'kind': 'compile_error', 'error': 'Define a function named ' + _p['fn']}
        else:
            _res = []
            for _c in _p['cases']:
                try:
                    _got = _canon(_f(*_c['args']))
                    _res.append({'ok': _got == _canon(_c['expected']), 'got': _got})
                except Exception as _e:
                    _res.append({'ok': False, 'error': type(_e).__name__ + ': ' + str(_e)})
            _out = {'results': _res}
    except Exception as _e:
        _out = {'kind': 'runtime_error', 'error': type(_e).__name__ + ': ' + str(_e)}
json.dumps(_out)
`

const PY_SCRIPT_HARNESS = `
import json, io, contextlib
_p = json.loads(payload)
_ns = {}
_buf = io.StringIO()
try:
    _compiled = compile(_p['code'], 'main.py', 'exec')
except SyntaxError as _e:
    _out = {'kind': 'compile_error', 'stdout': '', 'error': type(_e).__name__ + ': ' + str(_e)}
else:
    try:
        with contextlib.redirect_stdout(_buf), contextlib.redirect_stderr(_buf):
            exec(_compiled, _ns)
        _out = {'kind': 'ok', 'stdout': _buf.getvalue()}
    except Exception as _e:
        _out = {'kind': 'runtime_error', 'stdout': _buf.getvalue(), 'error': type(_e).__name__ + ': ' + str(_e)}
json.dumps(_out)
`

const PY_WORKER = `
importScripts('${PYODIDE}pyodide.js');
let py;
loadPyodide({ indexURL: '${PYODIDE}' }).then(
  (p) => { py = p; postMessage({ ready: true }); },
  (e) => postMessage({ loadError: String(e) })
);
self.onmessage = (e) => {
  if (!py) { postMessage({ kind: 'unavailable', error: 'Python runtime is not ready.' }); return; }
  const data = e.data || {};
  const started = performance.now();
  try {
    py.globals.set('payload', JSON.stringify(data));
    const harness = data.kind === 'script' ? ${JSON.stringify(PY_SCRIPT_HARNESS)} : ${JSON.stringify(PY_TEST_HARNESS)};
    const parsed = JSON.parse(py.runPython(harness));
    parsed.runtimeMs = Math.round((performance.now() - started) * 100) / 100;
    postMessage(parsed);
  } catch (err) {
    postMessage({ kind: 'runtime_error', error: String(err), runtimeMs: Math.round((performance.now() - started) * 100) / 100 });
  }
};`

const workerFrom = (src: string) =>
  new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })))

type RawWorkerReply = {
  kind?: "ok" | "compile_error" | "runtime_error" | "unavailable"
  results?: CaseResult[]
  stdout?: string
  error?: string
  runtimeMs?: number
  timedOut?: boolean
}

function classifyError(error: string, kind?: string): UnifiedExecutionStatus {
  if (kind === "unavailable") return "unavailable"
  if (kind === "compile_error") return "compile_error"
  if (kind === "runtime_error") return "runtime_error"
  if (/^(SyntaxError|IndentationError|TabError|Define a function named )/i.test(error.trim())) {
    return "compile_error"
  }
  return "runtime_error"
}

function ask(
  w: Worker,
  msg: unknown,
  ms: number,
  onTimeout: () => void
): Promise<RawWorkerReply> {
  return new Promise((resolve) => {
    const t = setTimeout(() => {
      onTimeout()
      resolve({
        timedOut: true,
        error: `Stopped after ${ms / 1000} seconds. Is there an infinite loop?`,
      })
    }, ms)
    w.onmessage = (e) => {
      clearTimeout(t)
      resolve((e.data ?? {}) as RawWorkerReply)
    }
    w.onerror = (e) => {
      clearTimeout(t)
      resolve({
        kind: "unavailable",
        error: e.message || "The code could not run.",
      })
    }
    w.postMessage(msg)
  })
}

let python: { worker: Worker; ready: Promise<string | null> } | null = null

export function resetPythonWorker(): void {
  if (python) {
    python.worker.terminate()
    python = null
  }
}

function ensurePythonWorker(): { worker: Worker; ready: Promise<string | null> } {
  if (!python) {
    const worker = workerFrom(PY_WORKER)
    const ready = new Promise<string | null>((resolve) => {
      worker.onmessage = (e) =>
        resolve(e.data?.ready ? null : e.data?.loadError ?? "Python could not load.")
      worker.onerror = () => resolve("Python could not load. Check your connection.")
    })
    python = { worker, ready }
  }
  return python
}

function normalizeTestReply(
  language: "javascript" | "python",
  engine: string,
  totalTests: number,
  reply: RawWorkerReply
): RunResult {
  if (reply.timedOut) {
    return {
      status: "timeout",
      language,
      engine,
      totalTests,
      passedTests: 0,
      runtimeMs: null,
      memoryMB: null,
      error: reply.error,
      errorMessage: reply.error,
    }
  }
  if (reply.error) {
    const status = classifyError(reply.error, reply.kind)
    return {
      status,
      language,
      engine,
      totalTests,
      passedTests: 0,
      runtimeMs: reply.runtimeMs ?? null,
      memoryMB: null,
      stdout: reply.stdout,
      error: reply.error,
      errorMessage: reply.error,
    }
  }
  const results = reply.results ?? []
  const passedTests = results.filter((r) => r.ok).length
  const hasRuntimeError = results.some((r) => !r.ok && Boolean(r.error))
  const status: UnifiedExecutionStatus =
    totalTests === 0
      ? "unavailable"
      : passedTests === totalTests
      ? "passed"
      : hasRuntimeError
      ? "runtime_error"
      : "failed"

  return {
    status,
    language,
    engine,
    totalTests,
    passedTests,
    runtimeMs: reply.runtimeMs ?? null,
    memoryMB: null,
    results,
    stdout: reply.stdout,
    errorMessage: hasRuntimeError ? results.find((r) => r.error)?.error : undefined,
  }
}

export async function runTests(
  language: "javascript" | "python",
  code: string,
  fn: string,
  cases: TestCase[],
  options: RunOptions = {}
): Promise<RunResult> {
  const engine = language === "python" ? "Pyodide v0.27.2 (Web Worker)" : "JavaScript (Web Worker)"

  if (typeof Worker === "undefined" || typeof URL.createObjectURL !== "function") {
    const message = "This environment does not support Web Worker code execution."
    return {
      status: "unavailable",
      language,
      engine,
      totalTests: cases.length,
      passedTests: 0,
      runtimeMs: null,
      memoryMB: null,
      error: message,
      errorMessage: message,
    }
  }

  const msg = { kind: "tests", code, fn, cases }
  if (language === "python") {
    const timeoutMs = Math.max(100, Math.min(options.timeoutMs ?? DEFAULT_PY_TIMEOUT_MS, 15_000))
    const loadTimeoutMs = Math.max(100, Math.min(options.loadTimeoutMs ?? DEFAULT_PY_LOAD_TIMEOUT_MS, 120_000))
    let p: { worker: Worker; ready: Promise<string | null> }
    try {
      p = ensurePythonWorker()
    } catch {
      const message = "Python Web Worker could not start."
      return {
        status: "unavailable",
        language,
        engine,
        totalTests: cases.length,
        passedTests: 0,
        runtimeMs: null,
        memoryMB: null,
        error: message,
        errorMessage: message,
      }
    }

    const loadError = await Promise.race([
      p.ready,
      new Promise<string>((r) => setTimeout(() => r("Python took too long to load."), loadTimeoutMs)),
    ])
    if (loadError) {
      p.worker.terminate()
      python = null
      return {
        status: /took too long/i.test(loadError) ? "timeout" : "unavailable",
        language,
        engine,
        totalTests: cases.length,
        passedTests: 0,
        runtimeMs: null,
        memoryMB: null,
        error: loadError,
        errorMessage: loadError,
      }
    }
    const reply = await ask(p.worker, msg, timeoutMs, () => {
      p.worker.terminate()
      python = null
    })
    return normalizeTestReply("python", engine, cases.length, reply)
  }

  const timeoutMs = Math.max(100, Math.min(options.timeoutMs ?? DEFAULT_JS_TIMEOUT_MS, 10_000))
  const w = workerFrom(JS_WORKER)
  try {
    const reply = await ask(w, msg, timeoutMs, () => w.terminate())
    return normalizeTestReply("javascript", engine, cases.length, reply)
  } finally {
    w.terminate()
  }
}

/**
 * Runs a standalone Python script inside the real Pyodide Web Worker with a hard timeout.
 * Never transpiles or executes Python as JavaScript.
 */
export async function runPythonScript(
  code: string,
  options: RunOptions = {}
): Promise<UnifiedExecutionResult> {
  const engine = "Pyodide v0.27.2 (Web Worker)"

  if (typeof Worker === "undefined" || typeof URL.createObjectURL !== "function") {
    return {
      status: "unavailable",
      language: "python",
      engine,
      totalTests: 0,
      passedTests: 0,
      runtimeMs: null,
      memoryMB: null,
      stdout: "",
      testResults: [],
      errorMessage: "Web Worker Python runtime is unavailable in this environment.",
    }
  }

  const timeoutMs = Math.max(100, Math.min(options.timeoutMs ?? DEFAULT_PY_TIMEOUT_MS, 15_000))
  const loadTimeoutMs = Math.max(100, Math.min(options.loadTimeoutMs ?? DEFAULT_PY_LOAD_TIMEOUT_MS, 120_000))

  let p: { worker: Worker; ready: Promise<string | null> }
  try {
    p = ensurePythonWorker()
  } catch {
    return {
      status: "unavailable",
      language: "python",
      engine,
      totalTests: 0,
      passedTests: 0,
      runtimeMs: null,
      memoryMB: null,
      stdout: "",
      testResults: [],
      errorMessage: "Python Web Worker could not start.",
    }
  }

  const loadError = await Promise.race([
    p.ready,
    new Promise<string>((r) => setTimeout(() => r("Python took too long to load."), loadTimeoutMs)),
  ])
  if (loadError) {
    p.worker.terminate()
    python = null
    return {
      status: /took too long/i.test(loadError) ? "timeout" : "unavailable",
      language: "python",
      engine,
      totalTests: 0,
      passedTests: 0,
      runtimeMs: null,
      memoryMB: null,
      stdout: "",
      testResults: [],
      errorMessage: loadError,
    }
  }

  const reply = await ask(p.worker, { kind: "script", code }, timeoutMs, () => {
    p.worker.terminate()
    python = null
  })

  if (reply.timedOut) {
    return {
      status: "timeout",
      language: "python",
      engine,
      totalTests: 0,
      passedTests: 0,
      runtimeMs: null,
      memoryMB: null,
      stdout: reply.stdout ?? "",
      testResults: [],
      errorMessage: reply.error,
    }
  }

  if (reply.error) {
    return {
      status: classifyError(reply.error, reply.kind),
      language: "python",
      engine,
      totalTests: 0,
      passedTests: 0,
      runtimeMs: reply.runtimeMs ?? null,
      memoryMB: null,
      stdout: reply.stdout ?? "",
      testResults: [],
      errorMessage: reply.error,
    }
  }

  return {
    status: "passed",
    language: "python",
    engine,
    totalTests: 0,
    passedTests: 0,
    runtimeMs: reply.runtimeMs ?? null,
    memoryMB: null,
    stdout: reply.stdout ?? "",
    testResults: [],
  }
}
