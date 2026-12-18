import { legacyStatusToUnified, type UnifiedExecutionStatus } from "@/lib/execution/types"

/** Local JavaScript practice runner. A disposable worker keeps loops off the UI thread.
 * This is a learning tool, not a server judge or a security boundary for hostile code.
 */
export type RunStatus =
  | "ACCEPTED" | "WRONG_ANSWER" | "COMPILE_ERROR" | "RUNTIME_ERROR"
  | "TIME_LIMIT_EXCEEDED" | "UNSUPPORTED_LANGUAGE" | "EXECUTION_UNAVAILABLE"

export interface SingleTestResult {
  testIndex: number
  input: unknown[]
  inputFormatted: string
  expected: unknown
  expectedFormatted: string
  output: unknown
  outputFormatted: string
  passed: boolean
  stdout: string[]
  runtimeMs: number
}

export interface RunResult {
  status: RunStatus
  unifiedStatus: UnifiedExecutionStatus
  totalTests: number
  passedTests: number
  /** Sum of completed function calls, or null when execution never completed. */
  runtimeMs: number | null
  /** Browser workers do not expose reliable per-program memory measurements. */
  memoryMB: number | null
  testResults: SingleTestResult[]
  errorMessage?: string
  errorStack?: string
}

export const EXECUTION_TIMEOUT_MS = 1500
export const isRunnableLanguage = (language: string) => language === "javascript"

function formatValue(value: unknown): string {
  if (value === undefined) return "undefined"
  if (typeof value === "number" && !Number.isFinite(value)) return String(value)
  return JSON.stringify(value)
}

function equal(actual: unknown, expected: unknown): boolean {
  if (Object.is(actual, expected)) return true
  if (typeof actual === "number" && typeof expected === "number") {
    return Number.isFinite(actual) && Number.isFinite(expected) && Math.abs(actual - expected) < 1e-5
  }
  if (!actual || !expected || typeof actual !== "object" || typeof expected !== "object") return false
  if (Array.isArray(actual) !== Array.isArray(expected)) return false
  const a = actual as Record<string, unknown>
  const b = expected as Record<string, unknown>
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every(key => Object.hasOwn(b, key) && equal(a[key], b[key]))
}

// Kept self-contained because its source is loaded into an isolated worker.
function workerMain() {
  const send = self.postMessage.bind(self)
  const now = performance.now.bind(performance)
  self.onmessage = async (event: MessageEvent<{
    code: string; functionName: string; inputs: unknown[][]
  }>) => {
    const { code, functionName, inputs } = event.data
    self.onmessage = null
    // Only the harness reports results. A solution should return a value, not
    // inject verdict messages into the UI's worker channel.
    Object.defineProperty(self, "postMessage", {
      value: () => { throw new Error("Return your answer from the function; postMessage is reserved for the test runner.") },
      writable: false, configurable: false,
    })
    let logs: string[] = []
    const display = (value: unknown): string => {
      if (value === undefined) return "undefined"
      try { return (JSON.stringify(value) ?? String(value)).slice(0, 4000) }
      catch { return "[Unserializable value]" }
    }
    const log = (prefix: string, args: unknown[]) => {
      if (logs.length < 50) logs.push(prefix + args.map(display).join(" "))
    }
    const consoleProxy = {
      log: (...args: unknown[]) => log("", args),
      warn: (...args: unknown[]) => log("[WARN] ", args),
      error: (...args: unknown[]) => log("[ERROR] ", args),
    }
    let fn: (...args: unknown[]) => unknown
    try {
      const factory = new Function("console", `"use strict";\n${code}\n;return typeof ${functionName} === "function" ? ${functionName} : null;`)
      fn = factory(consoleProxy)
      if (!fn) throw new Error(`Define a function named ${functionName}.`)
    } catch (error) {
      send({ kind: "error", status: "COMPILE_ERROR", message: error instanceof Error ? error.message : String(error) })
      return
    }
    for (let index = 0; index < inputs.length; index++) {
      logs = []
      try {
        const started = now()
        const value = await fn(...structuredClone(inputs[index]))
        const runtimeMs = now() - started
        // Cap transferable output and reject cyclic/non-JSON objects rather than hang the UI.
        const json = JSON.stringify(value)
        if (json && json.length > 100_000) throw new Error("Output exceeds the 100 KB practice limit.")
        if (typeof value === "function" || typeof value === "symbol" || typeof value === "bigint") {
          throw new Error("Return a JSON-compatible value, not a function, symbol, or bigint.")
        }
        const output = value === undefined || typeof value === "number" ? value : JSON.parse(json!)
        send({ kind: "case", index, output, runtimeMs, stdout: logs })
      } catch (error) {
        send({ kind: "error", status: "RUNTIME_ERROR", message: error instanceof Error ? error.message : String(error) })
        return
      }
    }
    send({ kind: "done" })
  }
}

export async function executeCode(
  code: string,
  functionName: string,
  testCases: { input: unknown[]; expected: unknown; isHidden?: boolean }[],
  language = "javascript",
  options: { timeoutMs?: number } = {},
): Promise<RunResult> {
  const empty = (status: RunStatus, errorMessage: string): RunResult => ({
    status, unifiedStatus: legacyStatusToUnified(status), totalTests: testCases.length, passedTests: 0, runtimeMs: null,
    memoryMB: null, testResults: [], errorMessage,
  })
  if (!isRunnableLanguage(language)) {
    return empty("UNSUPPORTED_LANGUAGE", `Execution for ${language} is unavailable. Only JavaScript runs in this browser. Use a local toolchain to self-check; this attempt is not graded and earns no credit.`)
  }
  if (!testCases.length) return empty("EXECUTION_UNAVAILABLE", "This exercise has no executable tests; no verdict can be awarded.")
  if (!/^[A-Za-z_$][\w$]*$/.test(functionName)) return empty("COMPILE_ERROR", "Invalid function name.")
  if (typeof Worker === "undefined" || typeof URL.createObjectURL !== "function") {
    return empty("EXECUTION_UNAVAILABLE", "Your browser does not support the local worker runner. No code was executed or graded.")
  }
  const timeoutMs = Math.max(1, Math.min(options.timeoutMs ?? EXECUTION_TIMEOUT_MS, 5000))
  return new Promise(resolve => {
    let worker: Worker | undefined
    let url: string | undefined
    let timer: ReturnType<typeof setTimeout> | undefined
    let finished = false
    const results: SingleTestResult[] = []
    const finish = (status: RunStatus, errorMessage?: string) => {
      if (finished) return
      finished = true
      clearTimeout(timer)
      worker?.terminate()
      if (url) URL.revokeObjectURL(url)
      resolve({
        status, unifiedStatus: legacyStatusToUnified(status), totalTests: testCases.length,
        passedTests: results.filter(result => result.passed).length,
        runtimeMs: results.length ? results.reduce((sum, result) => sum + result.runtimeMs, 0) : null,
        memoryMB: null, testResults: results, errorMessage,
      })
    }
    try {
      url = URL.createObjectURL(new Blob([`(${workerMain.toString()})()`], { type: "text/javascript" }))
      worker = new Worker(url)
      timer = setTimeout(() => finish("TIME_LIMIT_EXCEEDED", `Stopped after ${timeoutMs} ms wall time (including worker startup). Check for an infinite loop or unresolved promise.`), timeoutMs)
      worker.onerror = event => { event.preventDefault(); finish("EXECUTION_UNAVAILABLE", "The worker could not run. Your browser or site policy may block local execution.") }
      worker.onmessage = (event: MessageEvent) => {
        const message = event.data
        if (message.kind === "error" && (message.status === "COMPILE_ERROR" || message.status === "RUNTIME_ERROR")) finish(message.status, message.message)
        else if (message.kind === "case") {
          const tc = testCases[message.index]
          if (!tc || message.index !== results.length) return
          results.push({
            testIndex: message.index + 1, input: tc.input, inputFormatted: tc.input.map(formatValue).join(", "),
            expected: tc.expected, expectedFormatted: formatValue(tc.expected),
            output: message.output, outputFormatted: formatValue(message.output),
            passed: equal(message.output, tc.expected), stdout: message.stdout, runtimeMs: message.runtimeMs,
          })
        } else if (message.kind === "done") {
          finish(results.length === testCases.length && results.every(result => result.passed) ? "ACCEPTED" : "WRONG_ANSWER")
        }
      }
      worker.postMessage({ code, functionName, inputs: testCases.map(tc => tc.input) })
    } catch {
      finish("EXECUTION_UNAVAILABLE", "Local execution could not start. No verdict or credit was awarded.")
    }
  })
}
