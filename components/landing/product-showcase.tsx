"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Play, Check, ChevronRight, Sparkles, Terminal, Bot, ArrowRight } from "lucide-react"

export function LandingProductShowcase() {
  const [activeTab, setActiveTab] = useState<"code" | "notes">("code")
  const [codeTested, setCodeTested] = useState(false)
  const [isBenchmarking, setIsBenchmarking] = useState(false)

  const handleBenchmark = () => {
    setIsBenchmarking(true)
    setTimeout(() => {
      setIsBenchmarking(false)
      setCodeTested(true)
    }, 700)
  }

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8FF] dark:bg-[#0B0F17] border-y border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6] text-xs font-mono font-bold uppercase tracking-wider">
            STAGE 01 — PRODUCT EXPERIENCE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
            Stop watching. Start doing.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed font-normal">
            Every concept in ASCI is paired with a live, sandboxed execution environment. You don&apos;t just read about lock-free data structures — you implement them, run thread stress tests, and inspect memory allocation in real time.
          </p>
        </div>

        {/* Large Realistic Product UI Composition */}
        <div className="rounded-2xl bg-[#0F172A] border border-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden">
          {/* Top Window Chrome */}
          <div className="px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-primary/80" />
              </div>
              <div className="hidden sm:flex items-center gap-2 text-slate-400 font-mono text-[11px]">
                <span>CS-302: High-Performance Systems</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-slate-200">Module 4: Lock-Free Ring Buffer</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-[#0073E6] font-semibold bg-[#0073E6]/15 px-2 py-0.5 rounded-full">
                Lesson 3 of 8 (Active Lab)
              </span>
            </div>
          </div>

          {/* Main Workspace: 3-Column Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
            {/* Left: Concept & Socratic Challenge (4 cols) */}
            <div className="lg:col-span-4 p-6 border-b lg:border-b-0 lg:border-r border-slate-800 space-y-5 bg-slate-900/40">
              <div className="space-y-2">
                <span className="text-[11px] font-mono text-[#0073E6] font-bold uppercase">
                  Interactive Concept
                </span>
                <h3 className="text-lg font-bold text-white leading-snug">
                  Atomic Compare-And-Swap (CAS) in Circular Queues
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  In high-frequency trading engines and message brokers, mutex locks create expensive kernel context switches. A ring buffer uses atomic memory operations to achieve zero-contention transfers.
                </p>
              </div>

              {/* Step Checklist */}
              <div className="space-y-2 text-xs">
                <span className="font-mono text-[11px] text-slate-400 font-semibold block uppercase">
                  Lesson Objectives
                </span>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/60 text-slate-300">
                    <Check className="w-3.5 h-3.5 text-[#0073E6] shrink-0" />
                    <span>Initialize memory segment with cache-line padding</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/60 text-slate-300">
                    <Check className="w-3.5 h-3.5 text-[#0073E6] shrink-0" />
                    <span>Implement atomic head and tail pointers</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-[#0073E6]/15 border border-[#0073E6]/30 text-white font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#0073E6] animate-pulse shrink-0" />
                    <span>Verify ring wrap-around without buffer overflow</span>
                  </div>
                </div>
              </div>

              {/* Axel AI Socratic Hint Box */}
              <div className="p-3.5 rounded-2xl bg-[#0073E6]/10 border border-[#0073E6]/25 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#0073E6] font-bold">
                  <Bot className="w-4 h-4" />
                  <span>Axel Socratic Note</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  &ldquo;Notice how bitwise <code className="text-[#38BDF8] bg-slate-800 px-1 rounded font-mono">index &amp; (capacity - 1)</code> is 4x faster than the modulo operator <code className="text-[#38BDF8] bg-slate-800 px-1 rounded font-mono">%</code> on x86 processors.&rdquo;
                </p>
              </div>
            </div>

            {/* Center: Live Code Editor & Execution (5 cols) */}
            <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800 font-mono">
                  <span>ring_buffer.rs (Rust / C++ / Go)</span>
                  <span className="text-slate-500">UTF-8</span>
                </div>

                <pre className="font-mono text-xs text-slate-200 leading-relaxed overflow-x-auto p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <code>{`pub struct LockFreeQueue<T> {
    buffer: Vec<AtomicPtr<T>>,
    capacity: usize,
    head: AtomicUsize,
    tail: AtomicUsize,
}

impl<T> LockFreeQueue<T> {
    pub fn push(&self, item: T) -> bool {
        let current_tail = self.tail.load(Ordering::Acquire);
        let next_tail = (current_tail + 1) & (self.capacity - 1);
        
        // Zero-lock atomic push
        if next_tail == self.head.load(Ordering::Acquire) {
            return false; // Queue full
        }
        self.tail.store(next_tail, Ordering::Release);
        true
    }
}`}</code>
                </pre>
              </div>

              {/* Action Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <span className="text-[11px] text-slate-400 font-mono">
                  Target: 1,000,000 ops/sec
                </span>
                <button
                  type="button"
                  onClick={handleBenchmark}
                  disabled={isBenchmarking}
                  className="px-4 py-2 rounded-full bg-[#0073E6] hover:bg-[#1C49C2] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0073E6] outline-none"
                >
                  <Play className={`w-3.5 h-3.5 fill-current ${isBenchmarking ? "animate-spin" : ""}`} />
                  <span>{isBenchmarking ? "Benchmarking..." : codeTested ? "Re-run Benchmark" : "Execute Benchmark"}</span>
                </button>
              </div>
            </div>

            {/* Right: Live Diagnostics & Concurrency Analyzer (3 cols) */}
            <div className="lg:col-span-3 p-6 space-y-5 bg-slate-900/30 flex flex-col justify-between">
              <div className="space-y-4 text-xs">
                <span className="font-mono text-[11px] text-slate-400 font-bold uppercase tracking-wider block">
                  Concurrency Profiler
                </span>

                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block">Throughput</span>
                    <span className="text-lg font-black font-mono text-[#0073E6]">
                      {codeTested ? "2,480,192 ops/s" : isBenchmarking ? "Measuring..." : "--"}
                    </span>
                    <span className="text-[10px] text-slate-400">Zero mutex contention</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block">Memory Cache Misses</span>
                    <span className="text-lg font-black font-mono text-white">
                      {codeTested ? "0.04%" : isBenchmarking ? "Measuring..." : "--"}
                    </span>
                    <span className="text-[10px] text-[#0073E6]">Hardware prefetch aligned</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block">Thread Safety</span>
                    <span className="text-xs font-bold text-[#0073E6] flex items-center gap-1 mt-1">
                      <Check className="w-3.5 h-3.5" />
                      Zero Race Conditions
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400">
                <span>Earns <strong className="text-[#F59E0B]">25 XP</strong> toward Systems Architect badge</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
