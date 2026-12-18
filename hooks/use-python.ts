"use client"

import { useState, useCallback } from "react"
import { runPythonScript } from "@/lib/run-code"
import type { UnifiedExecutionStatus } from "@/lib/execution/types"

export interface PythonExecutionResult {
  status: UnifiedExecutionStatus
  success: boolean
  output: string
  error?: string
  result?: string | null
  executionMs: number | null
  compileMs?: number | null
  engine: string
  exitCode: number
  stage: "compilation" | "runtime" | "success" | "timeout" | "unavailable"
}

const PYODIDE_ENGINE_NAME = "Pyodide v0.27.2 (Web Worker)"

/**
 * Browser Python hook backed strictly by real Pyodide inside a Web Worker with a wall-clock timeout.
 * There is no Python-to-JavaScript transpilation fallback.
 */
export function usePython() {
  const [isLoading, setIsLoading] = useState(false)
  const [isWasmLoaded, setIsWasmLoaded] = useState(false)

  const isReady = typeof Worker !== "undefined"

  const runPython = useCallback(async (code: string, timeoutMs = 5000): Promise<PythonExecutionResult> => {
    setIsLoading(true)
    try {
      const res = await runPythonScript(code, { timeoutMs })
      if (res.status !== "unavailable") {
        setIsWasmLoaded(true)
      }

      const stage: PythonExecutionResult["stage"] =
        res.status === "passed"
          ? "success"
          : res.status === "compile_error"
          ? "compilation"
          : res.status === "timeout"
          ? "timeout"
          : res.status === "unavailable"
          ? "unavailable"
          : "runtime"

      return {
        status: res.status,
        success: res.status === "passed",
        output: res.stdout,
        error: res.errorMessage,
        result: null,
        executionMs: res.runtimeMs,
        compileMs: null,
        engine: res.engine,
        exitCode: res.status === "passed" ? 0 : res.status === "timeout" ? 124 : 1,
        stage,
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  return {
    isLoading,
    isReady,
    isWasmLoaded,
    runPython,
    engineName: PYODIDE_ENGINE_NAME,
  }
}
