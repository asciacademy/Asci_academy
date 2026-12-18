import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import * as usePythonModule from "@/hooks/use-python"
import { resetPythonWorker, runPythonScript, runTests } from "@/lib/run-code"

type WorkerHandler = (event: { data: unknown }) => void

let workerReplyFactory: (msg: unknown) => Record<string, unknown> | "hang" | "load_error" = () => ({
  kind: "ok",
  stdout: "hello\n",
  runtimeMs: 12,
})
let terminatedCount = 0

class FakePyodideWorker {
  onmessage: WorkerHandler | null = null
  onerror: ((event: { message?: string }) => void) | null = null
  private disposed = false

  constructor(_url: string) {
    queueMicrotask(() => {
      if (this.disposed) return
      const probe = workerReplyFactory({ __init: true })
      if (probe === "load_error") {
        this.onmessage?.({ data: { loadError: "Pyodide CDN unreachable" } })
      } else {
        this.onmessage?.({ data: { ready: true } })
      }
    })
  }

  postMessage(msg: unknown) {
    const reply = workerReplyFactory(msg)
    if (reply === "hang") return
    queueMicrotask(() => {
      if (this.disposed) return
      this.onmessage?.({ data: reply })
    })
  }

  terminate() {
    this.disposed = true
    terminatedCount += 1
  }
}

beforeEach(() => {
  terminatedCount = 0
  workerReplyFactory = () => ({ kind: "ok", stdout: "6\n", runtimeMs: 8 })
  vi.stubGlobal("Worker", FakePyodideWorker)
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:pyodide-test")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
})

afterEach(() => {
  resetPythonWorker()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe("Python Execution - Worker-backed Pyodide (no JS transpilation fallback)", () => {
  it("removes the Python-to-JavaScript fallback exports from hooks/use-python", () => {
    expect("executeFallbackPython" in usePythonModule).toBe(false)
    expect("transpilePythonToJs" in usePythonModule).toBe(false)
    expect(typeof usePythonModule.usePython).toBe("function")
  })

  it("returns passed with captured stdout for valid Python script execution", async () => {
    workerReplyFactory = () => ({ kind: "ok", stdout: "TOTAL_PHASES:6\n", runtimeMs: 14 })
    const result = await runPythonScript('phases = [1,2,3,4,5,6]\nprint(f"TOTAL_PHASES:{len(phases)}")')
    expect(result.status).toBe("passed")
    expect(result.stdout).toBe("TOTAL_PHASES:6\n")
    expect(result.engine).toContain("Pyodide")
    expect(result.runtimeMs).toBe(14)
  })

  it("maps SyntaxError to compile_error and Python exceptions to runtime_error", async () => {
    workerReplyFactory = () => ({ kind: "compile_error", error: "SyntaxError: invalid syntax", stdout: "" })
    const compileRes = await runPythonScript("def broken(:")
    expect(compileRes.status).toBe("compile_error")
    expect(compileRes.errorMessage).toContain("SyntaxError")

    workerReplyFactory = () => ({ kind: "runtime_error", error: "ZeroDivisionError: division by zero", stdout: "" })
    const runtimeRes = await runPythonScript("1 / 0")
    expect(runtimeRes.status).toBe("runtime_error")
    expect(runtimeRes.errorMessage).toContain("ZeroDivisionError")
  })

  it("terminates the worker and returns timeout when Python execution hangs", async () => {
    workerReplyFactory = (msg) => ((msg as { __init?: boolean })?.__init ? { ready: true } : "hang")
    const result = await runPythonScript("while True: pass", { timeoutMs: 100 })
    expect(result.status).toBe("timeout")
    expect(terminatedCount).toBeGreaterThanOrEqual(1)
  })

  it("returns unavailable when Worker API is missing or Pyodide fails to load", async () => {
    workerReplyFactory = () => "load_error"
    const loadFail = await runPythonScript("print(1)")
    expect(loadFail.status).toBe("unavailable")
    expect(loadFail.errorMessage).toContain("Pyodide")

    resetPythonWorker()
    vi.stubGlobal("Worker", undefined)
    const noWorker = await runPythonScript("print(1)")
    expect(noWorker.status).toBe("unavailable")
  })

  it("normalizes runTests('python', ...) for passed and failed test cases", async () => {
    workerReplyFactory = () => ({
      results: [
        { ok: true, got: "5" },
        { ok: false, got: "9" },
      ],
      runtimeMs: 11,
    })
    const failed = await runTests("python", "def add(a, b): return a + b", "add", [
      { args: [2, 3], expected: 5 },
      { args: [4, 4], expected: 8 },
    ])
    expect(failed.status).toBe("failed")
    expect(failed.passedTests).toBe(1)
    expect(failed.totalTests).toBe(2)

    workerReplyFactory = () => ({ results: [{ ok: true, got: "5" }], runtimeMs: 5 })
    const passed = await runTests("python", "def add(a, b): return a + b", "add", [
      { args: [2, 3], expected: 5 },
    ])
    expect(passed.status).toBe("passed")
    expect(passed.passedTests).toBe(1)
  })
})
