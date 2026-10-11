"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Play, Check, ChevronRight, Terminal, ArrowRight, Zap, Cpu, Sparkles, Building2 } from "lucide-react"

export function LandingDSASection() {
  const [running, setRunning] = useState(false)
  const [completed, setCompleted] = useState(false)

  const handleRunExecution = () => {
    setRunning(true)
    setTimeout(() => {
      setRunning(false)
      setCompleted(true)
    }, 850)
  }

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8FF] dark:bg-[#0B0F17] border-b border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6] text-xs font-mono font-bold uppercase tracking-wider">
            STAGE 02 — ALGORITHMIC ARENA
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
            Turn concepts into muscle memory.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed font-normal">
            474+ curated data structure and algorithm challenges structured across Striver A2Z sheets. Build intuition through automated boundary checking, Big-O telemetric verification, and real company interview benchmarks.
          </p>
        </div>

        {/* Small Visual Representation of: Input → Algorithm → Output */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs shadow-2xs">
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <span className="text-[11px] uppercase font-bold text-[#64748B] dark:text-slate-400">
              Pipeline:
            </span>
            <div className="px-3 py-1.5 rounded-lg bg-[#F2F3FF] dark:bg-slate-800 text-[#0F172A] dark:text-white border border-[#E2E8F0] dark:border-slate-700">
              Input: <code className="text-[#0073E6]">[3, 2, 4], target = 6</code>
            </div>
          </div>

          <div className="text-[#64748B] flex items-center gap-1 font-bold">
            <span>→</span>
            <span className="px-2.5 py-1 rounded-md bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6]">
              Algorithm: Two-Pass Hash Inversion O(N)
            </span>
            <span>→</span>
          </div>

          <div className="px-3 py-1.5 rounded-lg bg-[#0073E6]/15 text-[#0073E6] font-bold border border-[#0073E6]/20">
            Output: <code className="text-[#0073E6]">[1, 2] Verified (0ms)</code>
          </div>
        </div>

        {/* Premium Coding Arena UI */}
        <div className="rounded-2xl bg-[#0F172A] border border-slate-800 shadow-[0_16px_50px_rgba(0,0,0,0.2)] overflow-hidden">
          {/* Top Bar: Problem Name, Company Tags, Difficulty */}
          <div className="p-4 sm:p-5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-mono font-bold text-white text-sm">
                42. Trapping Rain Water
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-mono font-bold text-[11px]">
                Hard
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[11px]">
                Striver Step 7.2
              </span>
            </div>

            {/* Company Tags */}
            <div className="flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[11px] text-slate-400 font-medium">Frequently Asked at:</span>
              <div className="flex gap-1.5">
                {["Google", "Uber", "Amazon", "Gravit"].map((comp) => (
                  <span
                    key={comp}
                    className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Arena Body: Code Editor + Right Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
            {/* Left: Code Editor in JetBrains Mono (8 cols) */}
            <div className="lg:col-span-8 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between space-y-4">
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800 text-[11px]">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-[#0073E6]" />
                    <span>Solution.cpp • C++20 Clang</span>
                  </div>
                  <span>Memory: 16.4 MB</span>
                </div>

                <pre className="text-slate-200 leading-relaxed overflow-x-auto p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <code>{`class Solution {
public:
    int trap(vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int left_max = 0, right_max = 0;
        int trapped_water = 0;

        while (left <= right) {
            if (height[left] <= height[right]) {
                if (height[left] >= left_max) left_max = height[left];
                else trapped_water += left_max - height[left];
                left++;
            } else {
                if (height[right] >= right_max) right_max = height[right];
                else trapped_water += right_max - height[right];
                right--;
            }
        }
        return trapped_water;
    }
};`}</code>
                </pre>
              </div>

              {/* Execution Action Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                  <span>Test cases: 315 / 315</span>
                  <span>Accuracy: 99.4%</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRunExecution}
                    disabled={running}
                    className="px-5 py-2 rounded-full bg-[#0073E6] hover:bg-[#1C49C2] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0073E6] outline-none"
                  >
                    <Play className={`w-3.5 h-3.5 fill-current ${running ? "animate-spin" : ""}`} />
                    <span>{running ? "Compiling..." : completed ? "Re-run Solution" : "Run Solution"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Runtime Telemetry, Axel Hint & Big-O (4 cols) */}
            <div className="lg:col-span-4 p-5 sm:p-6 space-y-4 bg-slate-900/40 flex flex-col justify-between font-mono text-xs">
              <div className="space-y-4">
                <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block">
                  Telemetric Diagnostics
                </span>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block">Runtime Speed</span>
                    <span className="text-xl font-black text-[#0073E6]">
                      {completed ? "0 ms (Beats 100.00%)" : "--"}
                    </span>
                    <span className="text-[10px] text-slate-400">Zero heap allocations</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block">Auxiliary Space</span>
                    <span className="text-xl font-black text-white">
                      {completed ? "O(1) Strict" : "--"}
                    </span>
                    <span className="text-[10px] text-[#0073E6]">Optimal two-pointer pointers</span>
                  </div>

                  {/* Small Axel Note */}
                  <div className="p-3 rounded-xl bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[11px] text-slate-300">
                    <span className="text-[#C084FC] font-bold block mb-1">Axel Code Review:</span>
                    Optimal proof achieved. Monotonic stack would require O(N) space, while two pointers reduced memory to pure register variables.
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Streak: <strong>14 Days</strong></span>
                <Link
                  href="/dsa"
                  className="text-[#0073E6] hover:text-[#1C49C2] font-bold flex items-center gap-1 active:scale-95"
                >
                  <span>Open Full Arena</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
