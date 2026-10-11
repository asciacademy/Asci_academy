"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Terminal, ArrowRight, AlertTriangle, Cpu, CheckCircle2, ShieldCheck } from "lucide-react"

interface DiagnosticScenario {
  id: string
  title: string
  problemName: string
  userQuestion: string
  codeSnippet: string
  diagnosis: string
  solutionHint: string
  complexityBefore: string
  complexityAfter: string
}

const SCENARIOS: DiagnosticScenario[] = [
  {
    id: "tle-fib",
    title: "TLE on Overlapping Subproblems",
    problemName: "70. Climbing Stairs",
    userQuestion: "My recursive solution returns Time Limit Exceeded (TLE) on n=45. Why is it timing out?",
    codeSnippet: `def climbStairs(n: int) -> int:
    # Exponential recursive branch
    if n <= 2: return n
    return climbStairs(n - 1) + climbStairs(n - 2)`,
    diagnosis: "Identical subproblems are being recomputed thousands of times in a binary recursion tree. For n=45, the call tree executes 2^45 ≈ 3.5×10^13 operations, exceeding the standard 1.0s runtime budget.",
    solutionHint: "Notice that climbStairs(n) only depends on the previous two states: f(n-1) and f(n-2). Maintain two scalar registers to reduce asymptotic time from exponential to linear.",
    complexityBefore: "O(2^N) Time · O(N) Stack",
    complexityAfter: "O(N) Time · O(1) Memory",
  },
  {
    id: "space-dp",
    title: "Space Optimization in 2D DP",
    problemName: "64. Minimum Path Sum",
    userQuestion: "How do I optimize my O(M×N) grid DP matrix into an O(N) rolling buffer?",
    codeSnippet: `dp = [[0] * n for _ in range(m)]
for i in range(m):
    for j in range(n):
        dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])`,
    diagnosis: "During row transitions, the recurrence relation only references dp[i-1][j] (the cell directly above) and dp[i][j-1] (the cell to the left). Rows i-2 and earlier are never read again.",
    solutionHint: "Maintain a single 1D array of size N. Overwrite dp[j] in-place with grid[i][j] + min(dp[j], dp[j-1]), preserving O(1) row memory.",
    complexityBefore: "O(M × N) Space",
    complexityAfter: "O(N) 1D Buffer",
  },
  {
    id: "binary-search",
    title: "Infinite Loop in Binary Search",
    problemName: "34. First & Last Position of Element",
    userQuestion: "My while loop hangs indefinitely when the target element is at the upper search boundary.",
    codeSnippet: `while left < right:
    mid = (left + right) // 2
    if nums[mid] <= target:
        left = mid # Freezes here when right = left + 1!
    else:
        right = mid - 1`,
    diagnosis: "Integer division (left + right) // 2 rounds toward negative infinity. When right = left + 1, mid evaluates to left. When nums[mid] <= target, setting left = mid creates an invariant failure where left never advances, causing an infinite loop.",
    solutionHint: "Bias the mid calculation upward using mid = (left + right + 1) // 2 when branching left = mid, or maintain a strict left <= right invariant with right = mid - 1.",
    complexityBefore: "Infinite Loop Hang",
    complexityAfter: "O(log N) Clean Exit",
  },
]

export function AxelMentorShowcase() {
  const [selectedScenario, setSelectedScenario] = useState<DiagnosticScenario>(SCENARIOS[0])

  return (
    <section aria-labelledby="diagnostics-heading" className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0073E6] uppercase tracking-wider mb-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>STATIC ANALYSIS &amp; RUNTIME TRACING</span>
          </div>
          <h2
            id="diagnostics-heading"
            className="text-2xl sm:text-[32px] font-bold font-sans text-[#112C4D] dark:text-white tracking-tight"
          >
            Automated Invariant Diagnostics &amp; Complexity Profiling
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#555555] dark:text-[#94A3B8] max-w-md font-sans">
          Identify asymptotic bottlenecks, recursion stack overflows, and edge-case boundary errors with non-spoiler invariant hints.
        </p>
      </div>

      {/* Interactive Scenario Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedScenario(s)}
            className={`px-3 py-2 rounded-[8px] whitespace-nowrap transition-all cursor-pointer font-sans font-medium ${
              selectedScenario.id === s.id
                ? "bg-[#0073E6] text-white font-semibold shadow-xs"
                : "bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] dark:text-[#94A3B8] hover:text-[#0073E6] dark:hover:text-white"
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Main Terminal Interface (Deep Slate/Navy Container) */}
      <div className="rounded-[14px] border border-[#1E293B] bg-[#0F172A] text-[#EDEDED] shadow-xl overflow-hidden font-mono text-xs">
        
        {/* Terminal Header */}
        <div className="bg-[#111C33] border-b border-[#1E293B] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFC700]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#05C165]/80" />
            </div>
            <span className="text-white font-bold text-[11px]">
              ASCI Diagnostic Engine (v4.2) · {selectedScenario.problemName}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#05C165] animate-pulse" />
            <span className="text-[#94A3B8]">Online Analysis</span>
          </div>
        </div>

        {/* Chat / Terminal Body */}
        <div className="p-5 space-y-4 max-h-[380px] overflow-y-auto bg-[#080D1A]">
          {/* User Query Block */}
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-[6px] bg-[#1E293B] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              &gt;_
            </div>
            <div className="space-y-2 max-w-xl">
              <div className="p-3 rounded-[8px] bg-[#111C33] border border-[#1E293B] text-white leading-relaxed font-sans text-xs">
                {selectedScenario.userQuestion}
              </div>
              
              <div className="p-2.5 rounded-[6px] bg-[#0A0F1D] border border-[#1E293B] text-[11px] text-[#94A3B8]">
                <pre><code>{selectedScenario.codeSnippet}</code></pre>
              </div>
            </div>
          </div>

          {/* Engine Telemetry Analysis */}
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-[6px] bg-[#0073E6] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 shadow-xs">
              <Cpu className="w-3.5 h-3.5" />
            </div>
            <div className="space-y-3 max-w-xl text-[#EDEDED]">
              <div className="p-3.5 rounded-[8px] bg-[#0E1726] border border-[#0073E6]/30 space-y-2">
                <div className="text-[#60A5FA] font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Asymptotic Bottleneck Identified</span>
                </div>
                <p className="text-xs leading-relaxed text-[#CBD5E1] font-sans">
                  {selectedScenario.diagnosis}
                </p>
                <div className="pt-2 border-t border-[#1E293B] text-xs font-sans">
                  <strong className="text-white">Invariant Recommendation: </strong>
                  <span className="text-[#94A3B8]">{selectedScenario.solutionHint}</span>
                </div>
              </div>

              {/* Complexity Metric Diff */}
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="p-2 rounded-[6px] bg-[#0A0F1D] border border-[#1E293B]">
                  <span className="text-rose-400 font-semibold">Current: </span>
                  <span className="text-[#94A3B8]">{selectedScenario.complexityBefore}</span>
                </div>
                <div className="p-2 rounded-[6px] bg-[#0A0F1D] border border-[#0073E6]/40">
                  <span className="text-[#60A5FA] font-semibold">Optimized: </span>
                  <span className="text-white">{selectedScenario.complexityAfter}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Terminal Action Bar */}
        <div className="bg-[#111C33] border-t border-[#1E293B] px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#94A3B8] flex-1">
            <span className="text-[#0073E6] font-bold">&gt;</span>
            <span className="text-xs text-[#94A3B8]">
              Automated invariant tracing is embedded in all 474 practice arena problems.
            </span>
          </div>

          <Link
            href="/dsa"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] bg-[#0073E6] hover:bg-[#005CB8] text-white font-semibold text-xs transition-colors shrink-0 shadow-xs cursor-pointer font-sans"
          >
            <span>Open Practice Arena</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  )
}
