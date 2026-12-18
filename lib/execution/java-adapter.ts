import { unavailableResult, type UnifiedExecutionResult } from "./types"

export type JavaExecutionProvider = "disabled" | "self_hosted_piston" | "hosted_judge"

export interface JavaExecutionRequest {
  code: string
  stdin?: string
  expectedOutput?: string
  timeoutMs?: number
}

export interface JavaAdapterConfig {
  provider?: JavaExecutionProvider
  pistonUrl?: string
  pistonApiKey?: string
  judge0Url?: string
  judge0ApiKey?: string
  judge0ApiHost?: string
  fetchImpl?: typeof fetch
}

const DEFAULT_TIMEOUT_MS = 4000
const MAX_TIMEOUT_MS = 5000
const MAX_CODE_BYTES = 32_000
const JUDGE0_JAVA_LANGUAGE_ID = 91 // OpenJDK 17 (Judge0 CE / Cloud)

function resolveProvider(raw?: string): JavaExecutionProvider {
  const normalized = (raw || "disabled").trim().toLowerCase()
  if (normalized === "self_hosted_piston") return "self_hosted_piston"
  if (normalized === "hosted_judge") return "hosted_judge"
  return "disabled"
}

function isPublicEmkcUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl)
    return parsed.hostname === "emkc.org" || parsed.hostname.endsWith(".emkc.org")
  } catch {
    return false
  }
}

function normalizeOutput(value: string): string {
  return value.replace(/\r\n/g, "\n").trim()
}

function clampTimeout(ms?: number): number {
  if (!ms || !Number.isFinite(ms)) return DEFAULT_TIMEOUT_MS
  return Math.max(500, Math.min(Math.round(ms), MAX_TIMEOUT_MS))
}

function buildComparisonResult(
  base: Omit<UnifiedExecutionResult, "status" | "totalTests" | "passedTests" | "testResults">,
  expectedOutput?: string
): UnifiedExecutionResult {
  if (expectedOutput === undefined) {
    return {
      ...base,
      status: "passed",
      totalTests: 0,
      passedTests: 0,
      testResults: [],
    }
  }
  const matched = normalizeOutput(base.stdout) === normalizeOutput(expectedOutput)
  return {
    ...base,
    status: matched ? "passed" : "failed",
    totalTests: 1,
    passedTests: matched ? 1 : 0,
    testResults: [
      {
        testIndex: 1,
        input: [],
        inputFormatted: "(stdin)",
        expected: expectedOutput,
        expectedFormatted: expectedOutput,
        output: base.stdout,
        outputFormatted: base.stdout,
        passed: matched,
        stdout: base.stdout ? base.stdout.split("\n") : [],
        runtimeMs: base.runtimeMs,
      },
    ],
  }
}

/**
 * Single server-side adapter for Java execution.
 *
 * Defaults to "disabled" (returns status: "unavailable") until a commercial-safe backend
 * (self-hosted Piston on a cgroup v2 Docker host, or a hosted Judge0 provider) is selected
 * and configured via environment variables. Public emkc.org is explicitly rejected.
 */
export async function executeJavaOnServer(
  request: JavaExecutionRequest,
  overrides: JavaAdapterConfig = {}
): Promise<UnifiedExecutionResult> {
  const provider = overrides.provider ?? resolveProvider(process.env.JAVA_EXECUTION_PROVIDER)
  const fetchFn = overrides.fetchImpl ?? fetch
  const timeoutMs = clampTimeout(request.timeoutMs)
  const totalTests = request.expectedOutput !== undefined ? 1 : 0

  if (Buffer.byteLength(request.code, "utf8") > MAX_CODE_BYTES) {
    return {
      status: "compile_error",
      language: "java",
      engine: "Java Server Adapter",
      totalTests,
      passedTests: 0,
      runtimeMs: null,
      memoryMB: null,
      stdout: "",
      testResults: [],
      errorMessage: `Java source exceeds maximum allowed size (${MAX_CODE_BYTES} bytes).`,
    }
  }

  if (provider === "disabled") {
    return unavailableResult(
      "java",
      "Java execution is currently disabled while a server-side sandbox provider is selected. Use read-and-predict mode to trace the output.",
      totalTests,
      "Java (read-and-predict only)"
    )
  }

  if (provider === "self_hosted_piston") {
    const pistonUrl = (overrides.pistonUrl ?? process.env.JAVA_PISTON_URL ?? "").trim()
    if (!pistonUrl) {
      return unavailableResult(
        "java",
        "Self-hosted Piston endpoint (JAVA_PISTON_URL) is not configured.",
        totalTests,
        "Self-hosted Piston (unconfigured)"
      )
    }
    if (isPublicEmkcUrl(pistonUrl)) {
      return unavailableResult(
        "java",
        "Public emkc.org Piston API is not permitted. Configure a self-hosted Piston URL.",
        totalTests,
        "Self-hosted Piston (blocked public endpoint)"
      )
    }

    const endpoint = pistonUrl.endsWith("/execute") ? pistonUrl : `${pistonUrl.replace(/\/+$/, "")}/api/v2/execute`
    const apiKey = (overrides.pistonApiKey ?? process.env.JAVA_PISTON_API_KEY ?? "").trim()
    const started = Date.now()
    try {
      const response = await fetchFn(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
        },
        body: JSON.stringify({
          language: "java",
          version: "*",
          files: [{ name: "Main.java", content: request.code }],
          stdin: request.stdin ?? "",
          compile_timeout: timeoutMs,
          run_timeout: timeoutMs,
        }),
        signal: AbortSignal.timeout(timeoutMs + 2000),
      })

      const runtimeMs = Date.now() - started
      if (!response.ok) {
        return unavailableResult(
          "java",
          `Self-hosted Piston returned HTTP ${response.status}.`,
          totalTests,
          "Self-hosted Piston"
        )
      }

      const data = await response.json() as {
        compile?: { code?: number; stderr?: string; stdout?: string; signal?: string }
        run?: { code?: number; stderr?: string; stdout?: string; signal?: string }
      }

      if (data.compile && data.compile.code !== 0) {
        return {
          status: data.compile.signal === "SIGKILL" ? "timeout" : "compile_error",
          language: "java",
          engine: "Self-hosted Piston (Java)",
          totalTests,
          passedTests: 0,
          runtimeMs,
          memoryMB: null,
          stdout: data.compile.stdout ?? "",
          testResults: [],
          errorMessage: data.compile.stderr || "Java compilation failed.",
        }
      }

      const run = data.run
      if (!run) {
        return unavailableResult("java", "Self-hosted Piston returned an incomplete response.", totalTests, "Self-hosted Piston (Java)")
      }
      if (run.signal === "SIGKILL") {
        return {
          status: "timeout",
          language: "java",
          engine: "Self-hosted Piston (Java)",
          totalTests,
          passedTests: 0,
          runtimeMs,
          memoryMB: null,
          stdout: run.stdout ?? "",
          testResults: [],
          errorMessage: `Java execution exceeded the ${timeoutMs} ms time limit.`,
        }
      }
      if (run.code !== 0) {
        const stderr = run.stderr ?? ""
        return {
          status: stderr.includes("error:") && !run.stdout ? "compile_error" : "runtime_error",
          language: "java",
          engine: "Self-hosted Piston (Java)",
          totalTests,
          passedTests: 0,
          runtimeMs,
          memoryMB: null,
          stdout: run.stdout ?? "",
          testResults: [],
          errorMessage: stderr || `Java exited with code ${run.code}.`,
        }
      }

      return buildComparisonResult(
        {
          language: "java",
          engine: "Self-hosted Piston (Java)",
          runtimeMs,
          memoryMB: null,
          stdout: run.stdout ?? "",
        },
        request.expectedOutput
      )
    } catch (err) {
      const isTimeout = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")
      if (isTimeout) {
        return {
          status: "timeout",
          language: "java",
          engine: "Self-hosted Piston (Java)",
          totalTests,
          passedTests: 0,
          runtimeMs: null,
          memoryMB: null,
          stdout: "",
          testResults: [],
          errorMessage: `Java execution timed out after ${timeoutMs} ms.`,
        }
      }
      return unavailableResult(
        "java",
        err instanceof Error ? `Java execution service unavailable: ${err.message}` : "Java execution service unavailable.",
        totalTests,
        "Self-hosted Piston (Java)"
      )
    }
  }

  // Hosted judge (Judge0-compatible HTTP API)
  const judge0Url = (overrides.judge0Url ?? process.env.JUDGE0_API_URL ?? "").trim()
  const judge0Key = (overrides.judge0ApiKey ?? process.env.JUDGE0_API_KEY ?? "").trim()
  const judge0Host = (overrides.judge0ApiHost ?? process.env.JUDGE0_API_HOST ?? "").trim()

  if (!judge0Url || !judge0Key) {
    return unavailableResult(
      "java",
      "Hosted judge provider (JUDGE0_API_URL / JUDGE0_API_KEY) is not configured.",
      totalTests,
      "Hosted Judge (unconfigured)"
    )
  }

  const endpoint = `${judge0Url.replace(/\/+$/, "")}/submissions?base64_encoded=false&wait=true`
  const started = Date.now()
  try {
    const response = await fetchFn(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": judge0Key,
        ...(judge0Host ? { "X-RapidAPI-Host": judge0Host } : {}),
        "X-Auth-Token": judge0Key,
      },
      body: JSON.stringify({
        source_code: request.code,
        language_id: JUDGE0_JAVA_LANGUAGE_ID,
        stdin: request.stdin ?? "",
        cpu_time_limit: Math.max(1, Math.ceil(timeoutMs / 1000)),
        wall_time_limit: Math.max(2, Math.ceil(timeoutMs / 1000) + 1),
        ...(request.expectedOutput !== undefined ? { expected_output: request.expectedOutput } : {}),
      }),
      signal: AbortSignal.timeout(timeoutMs + 3000),
    })

    const runtimeMs = Date.now() - started
    if (!response.ok) {
      return unavailableResult(
        "java",
        `Hosted judge returned HTTP ${response.status}.`,
        totalTests,
        "Hosted Judge (Java)"
      )
    }

    const data = await response.json() as {
      stdout?: string | null
      stderr?: string | null
      compile_output?: string | null
      time?: string | null
      memory?: number | null
      status?: { id?: number; description?: string }
    }

    const statusId = data.status?.id ?? 0
    const reportedRuntimeMs = data.time ? Number.parseFloat(data.time) * 1000 : runtimeMs
    const memoryMB = typeof data.memory === "number" ? Number((data.memory / 1024).toFixed(2)) : null
    const stdout = data.stdout ?? ""

    if (statusId === 6) {
      return {
        status: "compile_error",
        language: "java",
        engine: "Hosted Judge (Java)",
        totalTests,
        passedTests: 0,
        runtimeMs: Number.isFinite(reportedRuntimeMs) ? reportedRuntimeMs : runtimeMs,
        memoryMB,
        stdout,
        testResults: [],
        errorMessage: data.compile_output || data.stderr || "Java compilation failed.",
      }
    }
    if (statusId === 5) {
      return {
        status: "timeout",
        language: "java",
        engine: "Hosted Judge (Java)",
        totalTests,
        passedTests: 0,
        runtimeMs: null,
        memoryMB,
        stdout,
        testResults: [],
        errorMessage: "Java execution exceeded the time limit.",
      }
    }
    if (statusId >= 7 && statusId <= 12) {
      return {
        status: "runtime_error",
        language: "java",
        engine: "Hosted Judge (Java)",
        totalTests,
        passedTests: 0,
        runtimeMs: Number.isFinite(reportedRuntimeMs) ? reportedRuntimeMs : runtimeMs,
        memoryMB,
        stdout,
        testResults: [],
        errorMessage: data.stderr || data.status?.description || "Java runtime error.",
      }
    }
    if (statusId === 4) {
      return {
        status: "failed",
        language: "java",
        engine: "Hosted Judge (Java)",
        totalTests: 1,
        passedTests: 0,
        runtimeMs: Number.isFinite(reportedRuntimeMs) ? reportedRuntimeMs : runtimeMs,
        memoryMB,
        stdout,
        testResults: [
          {
            testIndex: 1,
            input: [],
            inputFormatted: "(stdin)",
            expected: request.expectedOutput ?? "",
            expectedFormatted: request.expectedOutput ?? "",
            output: stdout,
            outputFormatted: stdout,
            passed: false,
            stdout: stdout ? stdout.split("\n") : [],
            runtimeMs: Number.isFinite(reportedRuntimeMs) ? reportedRuntimeMs : runtimeMs,
          },
        ],
        errorMessage: "Output did not match expected result.",
      }
    }
    if (statusId === 3) {
      return buildComparisonResult(
        {
          language: "java",
          engine: "Hosted Judge (Java)",
          runtimeMs: Number.isFinite(reportedRuntimeMs) ? reportedRuntimeMs : runtimeMs,
          memoryMB,
          stdout,
        },
        request.expectedOutput
      )
    }

    return unavailableResult(
      "java",
      data.status?.description || "Hosted judge returned an unsupported status.",
      totalTests,
      "Hosted Judge (Java)"
    )
  } catch (err) {
    const isTimeout = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")
    if (isTimeout) {
      return {
        status: "timeout",
        language: "java",
        engine: "Hosted Judge (Java)",
        totalTests,
        passedTests: 0,
        runtimeMs: null,
        memoryMB: null,
        stdout: "",
        testResults: [],
        errorMessage: `Java execution timed out after ${timeoutMs} ms.`,
      }
    }
    return unavailableResult(
      "java",
      err instanceof Error ? `Hosted judge unavailable: ${err.message}` : "Hosted judge unavailable.",
      totalTests,
      "Hosted Judge (Java)"
    )
  }
}
