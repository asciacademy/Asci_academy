/**
 * Unified code execution result contract shared by JavaScript, Python, and Java runners.
 */
export type UnifiedExecutionStatus =
  | "passed"
  | "failed"
  | "compile_error"
  | "runtime_error"
  | "timeout"
  | "unavailable"

export type LegacyRunStatus =
  | "ACCEPTED"
  | "WRONG_ANSWER"
  | "COMPILE_ERROR"
  | "RUNTIME_ERROR"
  | "TIME_LIMIT_EXCEEDED"
  | "UNSUPPORTED_LANGUAGE"
  | "EXECUTION_UNAVAILABLE"

export interface ExecutionTestResult {
  testIndex: number
  input: unknown[]
  inputFormatted: string
  expected: unknown
  expectedFormatted: string
  output: unknown
  outputFormatted: string
  passed: boolean
  stdout: string[]
  runtimeMs: number | null
  errorMessage?: string
}

export interface UnifiedExecutionResult {
  status: UnifiedExecutionStatus
  language: string
  engine: string
  totalTests: number
  passedTests: number
  runtimeMs: number | null
  memoryMB: number | null
  stdout: string
  testResults: ExecutionTestResult[]
  errorMessage?: string
  errorStack?: string
}

export function legacyStatusToUnified(status: LegacyRunStatus | string): UnifiedExecutionStatus {
  switch ((status || "").toUpperCase()) {
    case "ACCEPTED":
    case "AC":
    case "PASSED":
      return "passed"
    case "WRONG_ANSWER":
    case "WA":
    case "FAILED":
      return "failed"
    case "COMPILE_ERROR":
    case "CE":
      return "compile_error"
    case "RUNTIME_ERROR":
    case "RTE":
    case "MEMORY_LIMIT_EXCEEDED":
    case "MLE":
      return "runtime_error"
    case "TIME_LIMIT_EXCEEDED":
    case "TLE":
    case "TIMEOUT":
      return "timeout"
    case "UNSUPPORTED_LANGUAGE":
    case "EXECUTION_UNAVAILABLE":
    case "UNAVAILABLE":
    default:
      return "unavailable"
  }
}

export function unifiedStatusToLegacy(status: UnifiedExecutionStatus): LegacyRunStatus {
  switch (status) {
    case "passed":
      return "ACCEPTED"
    case "failed":
      return "WRONG_ANSWER"
    case "compile_error":
      return "COMPILE_ERROR"
    case "runtime_error":
      return "RUNTIME_ERROR"
    case "timeout":
      return "TIME_LIMIT_EXCEEDED"
    case "unavailable":
    default:
      return "EXECUTION_UNAVAILABLE"
  }
}

export function unavailableResult(
  language: string,
  message: string,
  totalTests = 0,
  engine = "Unavailable"
): UnifiedExecutionResult {
  return {
    status: "unavailable",
    language,
    engine,
    totalTests,
    passedTests: 0,
    runtimeMs: null,
    memoryMB: null,
    stdout: "",
    testResults: [],
    errorMessage: message,
  }
}
