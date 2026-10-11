"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Terminal,
  Play,
  CheckCircle2,
  Clock,
  Cpu,
  ArrowRight,
  Code2,
  Sparkles,
  Check,
  RotateCcw,
  ChevronRight,
} from "lucide-react"

export function LandingPracticeSection() {
  const [activeTest, setActiveTest] = useState<number>(1)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const [submissionAccepted, setSubmissionAccepted] = useState<boolean>(true)

  const handleRun = () => {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      setSubmissionAccepted(true)
    }, 600)
  }

  return (
    <section id="practice" className="py-20 sm:py-24 lg:py-28 bg-[#FAF8FF] border-b border-[#E2E8F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        
        {/* ==================================================
            1. SECTION HEADER (Exact Specification)
            ================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] text-[#1C49C2] text-xs font-mono font-bold uppercase tracking-wider">
              PRACTICE
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              Don&apos;t just learn it. Build the muscle.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
              Turn concepts into problem-solving ability through hands-on coding challenges and assessments.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/dsa"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1C49C2] hover:bg-[#0073E6] text-white text-sm font-bold transition-all shadow-[0_2px_12px_rgba(28,73,194,0.22)] hover:shadow-[0_4px_18px_rgba(0,115,230,0.32)] active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-[#0073E6] cursor-pointer"
            >
              <span>Start Practicing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* ==================================================
            2. CODING PREVIEW: Realistic Developer Workspace
            Technical, high-fidelity developer tool feel
            ================================================== */}
        <div className="rounded-2xl bg-[#0F172A] border border-slate-800 shadow-[0_16px_50px_rgba(0,0,0,0.2)] overflow-hidden font-mono text-xs">
          
          {/* Top Bar: Problem Name, Difficulty, Tags, Action */}
          <div className="p-4 sm:p-5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm sm:text-base font-bold text-white font-sans tracking-tight">
                1. Two Sum
              </span>
              
              <span className="px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-sky-400 font-bold text-[11px]">
                Easy
              </span>

              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[11px]">
                  Array
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[11px]">
                  Hash Map
                </span>
              </div>
            </div>

            {/* Run / Submit Triggers */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleRun}
                disabled={isRunning}
                className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 active:scale-95 focus:outline-hidden"
              >
                <Play className={`w-3 h-3 text-[#0073E6] fill-current ${isRunning ? "animate-spin" : ""}`} />
                <span>{isRunning ? "Running..." : "Run"}</span>
              </button>

              <Link
                href="/dsa"
                className="px-4 py-1.5 rounded-lg bg-[#0073E6] hover:bg-[#1C49C2] text-white font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95 focus:outline-hidden"
              >
                <span>Submit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Main Code Editor Window with Line Numbers */}
          <div className="p-4 sm:p-6 bg-slate-950/80 border-b border-slate-800 overflow-x-auto">
            <div className="flex items-center justify-between text-slate-500 text-[11px] pb-3 border-b border-slate-850">
              <span className="flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-[#0073E6]" />
                <span className="text-slate-300 font-semibold">twoSum.js</span>
                <span>• JavaScript ES2024</span>
              </span>
              <span>Tab Size: 2</span>
            </div>

            <pre className="pt-4 text-slate-200 leading-relaxed font-mono text-xs sm:text-sm">
              <span className="text-slate-600 select-none pr-4">1</span><span className="text-purple-400">function</span> <span className="text-blue-400 font-bold">twoSum</span>(nums, target) &#123;<br />
              <span className="text-slate-600 select-none pr-4">2</span>    <span className="text-purple-400">const</span> map = <span className="text-purple-400">new</span> <span className="text-amber-300">Map</span>();<br />
              <span className="text-slate-600 select-none pr-4">3</span>    <br />
              <span className="text-slate-600 select-none pr-4">4</span>    <span className="text-purple-400">for</span> (<span className="text-purple-400">let</span> i = <span className="text-sky-400">0</span>; i &lt; nums.length; i++) &#123;<br />
              <span className="text-slate-600 select-none pr-4">5</span>        <span className="text-purple-400">const</span> complement = target - nums[i];<br />
              <span className="text-slate-600 select-none pr-4">6</span>        <span className="text-purple-400">if</span> (map.<span className="text-blue-300">has</span>(complement)) &#123;<br />
              <span className="text-slate-600 select-none pr-4">7</span>            <span className="text-purple-400">return</span> [map.<span className="text-blue-300">get</span>(complement), i];<br />
              <span className="text-slate-600 select-none pr-4">8</span>        &#125;<br />
              <span className="text-slate-600 select-none pr-4">9</span>        map.<span className="text-blue-300">set</span>(nums[i], i);<br />
              <span className="text-slate-600 select-none pr-4">10</span>   &#125;<br />
              <span className="text-slate-600 select-none pr-4">11</span>   <span className="text-purple-400">return</span> [];<br />
              <span className="text-slate-600 select-none pr-4">12</span>&#125;
            </pre>
          </div>

          {/* Bottom Panel: Test Cases & Telemetry (Exact Spec) */}
          <div className="p-4 sm:p-5 bg-slate-900/90 space-y-4">
            
            {/* Status & Submission Metric Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-sky-400 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Submission: Accepted</span>
                </div>

                <div className="flex items-center gap-1.5 text-slate-300 font-bold">
                  <span className="text-sky-400">✓ 3 / 3 passed</span>
                  <span className="text-slate-500">Test Cases</span>
                </div>
              </div>

              {/* Runtime & Memory Telemetry */}
              <div className="flex items-center gap-4 text-slate-300">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500">Runtime:</span>
                  <span className="text-sky-400 font-bold">38 ms</span>
                  <span className="text-[10px] text-slate-500">(Beats 94.2%)</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500">Memory:</span>
                  <span className="text-[#0073E6] font-bold">11.4 MB</span>
                  <span className="text-[10px] text-slate-500">(Beats 88.6%)</span>
                </div>
              </div>
            </div>

            {/* Test Case Inputs / Outputs Inspector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { id: 1, input: "nums = [2,7,11,15], target = 9", expected: "[0,1]", output: "[0,1]" },
                { id: 2, input: "nums = [3,2,4], target = 6", expected: "[1,2]", output: "[1,2]" },
                { id: 3, input: "nums = [3,3], target = 6", expected: "[0,1]", output: "[0,1]" },
              ].map((test) => (
                <div
                  key={test.id}
                  onClick={() => setActiveTest(test.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    activeTest === test.id
                      ? "bg-slate-800 border-[#0073E6]"
                      : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] pb-1 border-b border-slate-800">
                    <span className="text-slate-400 font-bold">Case {test.id}</span>
                    <span className="text-sky-400 font-bold">Passed</span>
                  </div>
                  <div className="pt-1.5 space-y-1 text-[11px]">
                    <div className="text-slate-400 truncate">In: <code className="text-slate-200">{test.input}</code></div>
                    <div className="text-slate-400">Out: <code className="text-sky-400 font-bold">{test.output}</code></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Workspace Action */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-[11px]">
              <span>Compiler: Google V8 Engine • Isolated WebAssembly Sandbox</span>
              
              <Link
                href="/dsa"
                className="text-[#0073E6] hover:text-white transition-colors font-bold flex items-center gap-1"
              >
                <span>Browse all 474 algorithmic problems in Striver A2Z</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
