"use client"

import { useState, useCallback } from "react"
import type { UnifiedExecutionResult, UnifiedExecutionStatus } from "@/lib/execution/types"

export interface JavaExecutionResult {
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

/**
 * Browser Java hook routed exclusively through ASCI's single server-side Java adapter
 * (/api/execution/java). Direct calls to the public emkc.org Piston API have been removed.
 */
export function useJava() {
  const [isLoading, setIsLoading] = useState(false)
  const [isReady] = useState(false)

  const runJava = useCallback(async (code: string, stdin?: string, expectedOutput?: string): Promise<JavaExecutionResult> => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/execution/java", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, stdin, expectedOutput }),
      })

      const data = await response.json() as Partial<UnifiedExecutionResult> & { error?: string }
      const status: UnifiedExecutionStatus =
        data.status === "passed" ||
        data.status === "failed" ||
        data.status === "compile_error" ||
        data.status === "runtime_error" ||
        data.status === "timeout" ||
        data.status === "unavailable"
          ? data.status
          : "unavailable"

      const stage: JavaExecutionResult["stage"] =
        status === "passed"
          ? "success"
          : status === "compile_error"
          ? "compilation"
          : status === "timeout"
          ? "timeout"
          : status === "unavailable"
          ? "unavailable"
          : "runtime"

      return {
        status,
        success: status === "passed",
        output: data.stdout ?? "",
        error: data.errorMessage ?? data.error,
        result: null,
        executionMs: data.runtimeMs ?? null,
        compileMs: null,
        engine: data.engine ?? "Java Server Adapter",
        exitCode: status === "passed" ? 0 : status === "timeout" ? 124 : 1,
        stage,
      }
    } catch (error) {
      return {
        status: "unavailable",
        success: false,
        output: "",
        error:
          error instanceof Error
            ? `Java execution service unavailable: ${error.message}`
            : "Java execution service unavailable.",
        executionMs: null,
        compileMs: null,
        engine: "Java Server Adapter",
        exitCode: 1,
        stage: "unavailable",
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  return {
    isLoading,
    isReady,
    runJava,
    engineName: "Java (read-and-predict until server judge is enabled)",
  }
}
