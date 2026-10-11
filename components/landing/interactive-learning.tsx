"use client"

import React, { useState } from "react"
import { Sparkles, Cpu, Database, Network, Binary, Code2, ArrowRight, Play, RefreshCw, CheckCircle2 } from "lucide-react"

type SimulationMode = "algorithm" | "memory" | "network" | "database" | "system"

export function LandingInteractiveLearning() {
  const [activeTab, setActiveTab] = useState<SimulationMode>("algorithm")
  const [arrayStep, setArrayStep] = useState(2)

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8FF] dark:bg-[#0B0F17] border-b border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6] text-xs font-mono font-bold uppercase tracking-wider">
            THREE CORE EXPERIENCES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
            Learn by doing.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed font-normal">
            Move beyond static documentation. Step through low-level memory allocations, inspect network packet lifecycles, and stress-test database indexes with interactive visual simulations.
          </p>
        </div>

        {/* 3 Core Experience Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Interactive Lessons */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-7 border border-[#E2E8F0] dark:border-slate-800 shadow-2xs flex flex-col justify-between hover:border-[#0073E6] transition-all">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center font-mono font-bold text-sm">
                01
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                Interactive Lessons
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                Short 10-minute micro-lessons structured around a continuous loop:
              </p>
              <div className="space-y-2 pt-1 font-mono text-xs">
                <div className="p-2.5 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 text-[#0F172A] dark:text-white flex items-center gap-2 border border-[#E2E8F0] dark:border-slate-700/60">
                  <span className="w-2 h-2 rounded-full bg-[#0073E6]" />
                  <span>Concept: Theoretical Foundation</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 text-[#0F172A] dark:text-white flex items-center gap-2 border border-[#E2E8F0] dark:border-slate-700/60">
                  <span className="w-2 h-2 rounded-full bg-[#0073E6]" />
                  <span>Example: Real-world Incident Trace</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 text-[#0F172A] dark:text-white flex items-center gap-2 border border-[#E2E8F0] dark:border-slate-700/60">
                  <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                  <span>Experiment: Live Compiler Sandbox</span>
                </div>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E8F0] dark:border-slate-800 text-xs text-[#0073E6] font-bold flex items-center gap-1">
              <span>View structured syllabi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Simulations */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-7 border border-[#E2E8F0] dark:border-slate-800 shadow-2xs flex flex-col justify-between hover:border-[#0073E6] transition-all">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center font-mono font-bold text-sm">
                02
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                Deep System Simulations
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                Step-by-step visualizations of abstract systems you can&apos;t easily see in a terminal:
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
                <span className="p-2 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 text-center text-[#0F172A] dark:text-slate-200 border border-[#E2E8F0] dark:border-slate-700/60">
                  Algorithms
                </span>
                <span className="p-2 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 text-center text-[#0F172A] dark:text-slate-200 border border-[#E2E8F0] dark:border-slate-700/60">
                  Memory &amp; Heap
                </span>
                <span className="p-2 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 text-center text-[#0F172A] dark:text-slate-200 border border-[#E2E8F0] dark:border-slate-700/60">
                  TCP/IP &amp; Quic
                </span>
                <span className="p-2 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 text-center text-[#0F172A] dark:text-slate-200 border border-[#E2E8F0] dark:border-slate-700/60">
                  B-Trees &amp; WAL
                </span>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E8F0] dark:border-slate-800 text-xs text-[#0073E6] font-bold flex items-center gap-1">
              <span>Interactive visualizer demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Code Playground */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-7 border border-[#E2E8F0] dark:border-slate-800 shadow-2xs flex flex-col justify-between hover:border-[#0073E6] transition-all">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center font-mono font-bold text-sm">
                03
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                Multi-Language Playground
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                Zero local setup. Compile and benchmark code instantly in isolated WebAssembly runtimes:
              </p>
              <div className="space-y-2 pt-1 font-mono text-xs">
                <div className="flex items-center justify-between p-2 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700/60">
                  <span className="font-bold text-[#0F172A] dark:text-white">Write</span>
                  <span className="text-slate-500">C++, Rust, Go, Python, Java</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700/60">
                  <span className="font-bold text-[#0F172A] dark:text-white">Run &amp; Debug</span>
                  <span className="text-[#0073E6]">14ms Cold Starts</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-[#F2F3FF] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700/60">
                  <span className="font-bold text-[#0F172A] dark:text-white">Understand</span>
                  <span className="text-[#0073E6]">Memory Flamegraphs</span>
                </div>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E8F0] dark:border-slate-800 text-xs text-[#0073E6] font-bold flex items-center gap-1">
              <span>Launch instant sandbox</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Live Interactive Simulation Widget */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-slate-800">
            <div>
              <span className="text-xs font-mono font-bold text-[#0073E6] uppercase tracking-wider">
                Live Simulation Showcase
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
                Two-Pointer Array Partitioning (Dutch National Flag)
              </h3>
            </div>

            {/* Simulation Tabs */}
            <div className="flex items-center gap-1 bg-[#F2F3FF] dark:bg-slate-800 p-1 rounded-full text-xs font-mono border border-[#E2E8F0] dark:border-slate-700">
              <button
                type="button"
                onClick={() => setArrayStep((prev) => (prev > 0 ? prev - 1 : 0))}
                className="px-3.5 py-1.5 rounded-full text-[#64748B] hover:text-[#0F172A] dark:hover:text-white active:scale-95 transition-all"
              >
                Previous Step
              </button>
              <button
                type="button"
                onClick={() => setArrayStep((prev) => (prev < 4 ? prev + 1 : 0))}
                className="px-4 py-1.5 rounded-full bg-[#0073E6] hover:bg-[#1C49C2] text-white font-bold transition-all shadow-xs active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0073E6] outline-none"
              >
                Step Forward ({arrayStep + 1}/5)
              </button>
            </div>
          </div>

          {/* Visualization Canvas */}
          <div className="py-8 space-y-6">
            <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
              {[
                { val: 0, color: "bg-primary", label: "0 (Low)" },
                { val: 0, color: "bg-primary", label: "0 (Low)" },
                { val: 1, color: "bg-[#0073E6]", label: "1 (Mid)" },
                { val: 2, color: "bg-[#7C3AED]", label: "2 (High)" },
                { val: 1, color: "bg-[#0073E6]", label: "1 (Mid)" },
                { val: 2, color: "bg-[#7C3AED]", label: "2 (High)" },
              ].map((item, idx) => {
                const isPivot = idx === arrayStep
                return (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div
                      className={`w-14 sm:w-16 h-14 sm:h-16 rounded-xl flex items-center justify-center text-white font-mono font-bold text-lg sm:text-xl shadow-xs transition-all duration-300 ${
                        item.color
                      } ${isPivot ? "ring-4 ring-[#0073E6] scale-110 -translate-y-1" : "opacity-90"}`}
                    >
                      {item.val}
                    </div>
                    <span className="text-[10px] font-mono text-[#64748B] dark:text-slate-400">
                      idx[{idx}]
                    </span>
                    {isPivot && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0073E6] text-white font-bold animate-bounce">
                        pointer
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="max-w-xl mx-auto p-4 rounded-xl bg-[#FAF8FF] dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700/60 text-center text-xs font-mono text-[#0F172A] dark:text-slate-300">
              <span className="text-[#0073E6] font-bold">Step {arrayStep + 1}:</span>{" "}
              {arrayStep === 0 && "Initialize low = 0, mid = 0, high = n-1. Invariant: 0..low-1 are zeroes."}
              {arrayStep === 1 && "nums[mid] is 0. Swap nums[low] and nums[mid], increment low and mid."}
              {arrayStep === 2 && "nums[mid] is 1. Element is already in the middle partition. Increment mid."}
              {arrayStep === 3 && "nums[mid] is 2. Swap with nums[high], decrement high without advancing mid."}
              {arrayStep === 4 && "mid > high. Array partitioned in-place in exactly O(N) time with O(1) space."}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
