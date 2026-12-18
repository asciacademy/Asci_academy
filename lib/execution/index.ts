import { executeCode } from "@/lib/dsa/code-runner"
import { runTests, type TestCase } from "@/lib/run-code"
import {
  legacyStatusToUnified,
  unavailableResult,
  type UnifiedExecutionResult,
} from "./types"

export * from "./types"

export interface UnifiedRunOptions {
  code: string
  language: "javascript" | "python" | "java" | string
  functionName?: string
  cases?: TestCase[]
  stdin?: string
  expectedOutput?: string
  timeoutMs?: number
}

/**
 * Single frontend execution entrypoint that returns the same UnifiedExecutionResult
 * shape across JavaScript (Web Worker), Python (Pyodide Web Worker), and Java
 * (server-side adapter endpoint /api/execution/java).
 */
export async function executeUnifiedCode(options: UnifiedRunOptions): Promise<UnifiedExecutionResult> {
  const { language, code, functionName = "solve", cases = [], timeoutMs } = options

  if (language === "javascript") {
    const res = await executeCode(
      code,
      functionName,
      cases.map((c) => ({ input: c.args, expected: c.expected })),
      "javascript",
      { timeoutMs }
    )
    return {
      status: legacyStatusToUnified(res.status),
      language: "javascript",
      engine: "JavaScript Web Worker",
      totalTests: res.totalTests,
      passedTests: res.passedTests,
      runtimeMs: res.runtimeMs,
      memoryMB: res.memoryMB,
      stdout: res.testResults.flatMap((t) => t.stdout).join("\n"),
      testResults: res.testResults,
      errorMessage: res.errorMessage,
      errorStack: res.errorStack,
    }
  }

  if (language === "python") {
    const res = await runTests("python", code, functionName, cases, { timeoutMs })
    const results = res.results ?? []
    return {
      status: res.status,
      language: "python",
      engine: res.engine,
      totalTests: res.totalTests,
      passedTests: res.passedTests,
      runtimeMs: res.runtimeMs,
      memoryMB: null,
      stdout: res.stdout ?? "",
      testResults: results.map((r, idx) => ({
        testIndex: idx + 1,
        input: cases[idx]?.args ?? [],
        inputFormatted: (cases[idx]?.args ?? []).map((a) => JSON.stringify(a)).join(", "),
        expected: cases[idx]?.expected,
        expectedFormatted: JSON.stringify(cases[idx]?.expected),
        output: r.got,
        outputFormatted: r.got ?? r.error ?? "",
        passed: r.ok,
        stdout: [],
        runtimeMs: null,
        errorMessage: r.error,
      })),
      errorMessage: res.errorMessage ?? res.error,
    }
  }

  if (language === "java") {
    try {
      const response = await fetch("/api/execution/java", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          stdin: options.stdin,
          expectedOutput: options.expectedOutput,
          timeoutMs,
        }),
      })
      const data = await response.json()
      if (data && typeof data.status === "string") {
        return data as UnifiedExecutionResult
      }
      return unavailableResult(
        "java",
        data?.error || "Java execution service returned an invalid response.",
        options.expectedOutput !== undefined ? 1 : 0,
        "Java Server Adapter"
      )
    } catch {
      return unavailableResult(
        "java",
        "Java execution service is unreachable. Use read-and-predict mode to trace the output.",
        options.expectedOutput !== undefined ? 1 : 0,
        "Java Server Adapter"
      )
    }
  }

  return unavailableResult(
    language,
    `Execution for ${language} is unavailable in this environment.`,
    cases.length
  )
}
