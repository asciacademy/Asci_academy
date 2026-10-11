"use client"

import React, { useState } from "react"
import { Play, Check, Terminal, Cpu } from "lucide-react"

const SNIPPETS: Record<string, { code: string; lang: string; speed: string }> = {
  cpp: {
    lang: "C++20",
    speed: "0.8ms",
    code: `#include <iostream>
#include <vector>

int findMaxSubarray(const std::vector<int>& nums) {
    int maxSoFar = nums[0], currMax = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        currMax = std::max(nums[i], currMax + nums[i]);
        maxSoFar = std::max(maxSoFar, currMax);
    }
    return maxSoFar; // O(N) Kadane's Algorithm
}`,
  },
  python: {
    lang: "Python 3.12",
    speed: "2.1ms",
    code: `def find_max_subarray(nums: list[int]) -> int:
    max_so_far = curr_max = nums[0]
    for n in nums[1:]:
        curr_max = max(n, curr_max + n)
        max_so_far = max(max_so_far, curr_max)
    return max_so_far  # 100% Deterministic Pass`,
  },
  typescript: {
    lang: "TypeScript",
    speed: "1.4ms",
    code: `export function findMaxSubarray(nums: number[]): number {
  let maxSoFar = nums[0], currMax = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currMax = Math.max(nums[i], currMax + nums[i]);
    maxSoFar = Math.max(maxSoFar, currMax);
  }
  return maxSoFar;
}`,
  },
}

export function ClayPracticeSandbox() {
  const [activeLang, setActiveLang] = useState<"cpp" | "python" | "typescript">("cpp")
  const [isRunning, setIsRunning] = useState(false)
  const [hasRun, setHasRun] = useState(false)

  const handleRun = () => {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      setHasRun(true)
    }, 400)
  }

  const current = SNIPPETS[activeLang]

  return (
    <section className="mt-6 p-6 sm:p-8 rounded-[32px] border border-gray-200/90 bg-white" data-purpose="interactive-compiler-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border border-[#715E8D]/20 bg-[#8B7A9F]/15 text-[#715E8D] mb-1.5">
            Interactive Arena
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Compile &amp; Test Live
          </h2>
        </div>

        {/* Language Tabs Pill */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-full border border-gray-200/80">
          {(["cpp", "python", "typescript"] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setActiveLang(lang)
                setHasRun(false)
              }}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${
                activeLang === lang
                  ? "bg-[#715E8D] text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {SNIPPETS[lang].lang}
            </button>
          ))}
        </div>
      </div>

      {/* Editor & Output Box */}
      <div className="rounded-2xl border border-gray-200 bg-[#1E1B24] text-white p-4 font-mono text-xs overflow-hidden">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[11px] text-gray-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 text-gray-300 font-semibold">{current.lang} RUNNER</span>
          </div>

          <button
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFAE34] hover:bg-[#F59E0B] text-gray-950 font-bold rounded-full shadow-sm text-xs cursor-pointer transition-transform active:scale-95"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isRunning ? "Compiling..." : "Run Test"}</span>
          </button>
        </div>

        {/* Code Content */}
        <pre className="overflow-x-auto p-2 text-gray-200 leading-relaxed font-mono">
          <code>{current.code}</code>
        </pre>

        {/* Execution Result Bar */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 font-bold">
              {hasRun ? "✓ 42/42 TEST CASES PASSED (100%)" : "READY TO COMPILE"}
            </span>
          </div>
          <div className="text-gray-400">
            LATENCY: <span className="text-[#FFAE34] font-semibold">{current.speed}</span> • MEM: 14.2MB
          </div>
        </div>
      </div>
    </section>
  )
}
