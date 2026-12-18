"use client"

import React from "react"
import { CheckCircle2, XCircle, Clock, AlertTriangle, AlertCircle, Cpu } from "lucide-react"
import { cn } from "@/lib/utils"

export type VerdictStatus =
  | "ACCEPTED"
  | "WRONG_ANSWER"
  | "TIME_LIMIT_EXCEEDED"
  | "MEMORY_LIMIT_EXCEEDED"
  | "COMPILE_ERROR"
  | "RUNTIME_ERROR"
  | "UNSUPPORTED_LANGUAGE"
  | "EXECUTION_UNAVAILABLE"
  | "PASSED"
  | "FAILED"
  | "TIMEOUT"
  | "UNAVAILABLE"
  | "AC"
  | "WA"
  | "TLE"
  | "MLE"
  | "CE"
  | "RTE"

interface VerdictBadgeProps {
  status: VerdictStatus | string
  short?: boolean
  showIcon?: boolean
  className?: string
  size?: "xs" | "sm" | "md"
}

export function VerdictBadge({
  status,
  short = false,
  showIcon = true,
  className,
  size = "sm",
}: VerdictBadgeProps) {
  const norm = (status || "").toUpperCase()

  let code = "WA"
  let label = "Wrong Answer"
  let colorClass = "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900/60"
  let Icon = XCircle

  if (norm === "UNSUPPORTED_LANGUAGE" || norm === "EXECUTION_UNAVAILABLE" || norm === "UNAVAILABLE") {
    code = "N/A"
    label = norm === "UNSUPPORTED_LANGUAGE" ? "Execution unavailable" : "Unavailable"
    colorClass = "bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600"
    Icon = AlertCircle
  } else if (norm === "ACCEPTED" || norm === "AC" || norm === "PASSED") {
    code = "AC"
    label = "Accepted"
    colorClass = "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-900/60"
    Icon = CheckCircle2
  } else if (norm === "TIME_LIMIT_EXCEEDED" || norm === "TLE" || norm === "TIMEOUT") {
    code = "TLE"
    label = "Time Limit Exceeded"
    colorClass = "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/60"
    Icon = Clock
  } else if (norm === "MEMORY_LIMIT_EXCEEDED" || norm === "MLE") {
    code = "MLE"
    label = "Memory Limit Exceeded"
    colorClass = "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-900/60"
    Icon = Cpu
  } else if (norm === "COMPILE_ERROR" || norm === "CE") {
    code = "CE"
    label = "Compile Error"
    colorClass = "bg-neutral-100 text-neutral-700 border-neutral-300 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700"
    Icon = AlertTriangle
  } else if (norm === "RUNTIME_ERROR" || norm === "RTE") {
    code = "RTE"
    label = "Runtime Error"
    colorClass = "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900/60"
    Icon = AlertCircle
  }

  const sizeClasses = {
    xs: "text-[11px] px-1.5 py-0.5 gap-1",
    sm: "text-xs px-2 py-0.5 gap-1.5",
    md: "text-xs px-2.5 py-1 gap-1.5",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-md border tracking-tight transition-colors",
        sizeClasses[size],
        colorClass,
        className
      )}
    >
      {showIcon && <Icon className="w-3 h-3 shrink-0" />}
      <span>{short ? code : label}</span>
    </span>
  )
}
