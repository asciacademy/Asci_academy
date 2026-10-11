"use client"

import React, { useState, useRef } from "react"
import Link from "next/link"
import { useReducedMotion } from "framer-motion"
import { Terminal, Play, RefreshCw, Cpu, Layers, GitBranch, Bug, ArrowRight, Check, Activity } from "lucide-react"
import { AsciBadge } from "./primitives/asci-primitives"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { AppleGlassIcon, AppleGradientVariant } from "./primitives/apple-glass-icon"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, useGsap3DTilt, gsap } from "@/lib/gsap-motion"

/**
 * ============================================================================
 * ASCI PRACTICE ARENA — DRAMATIC DARK TECHNICAL RUNTIME
 * ============================================================================
 * Headline:
 * DON'T JUST WATCH.
 * BUILD THE SKILL.
 * Split-screen simulator:
 * - Left: Code with orange execution stepper and line highlights
 * - Right: Execution flow (Input → Algorithm → Memory → Output, 21ms, PASS)
 * - Bottom: Real-time telemetry (CPU, Mem, Latency, Evaluation)
 * ZERO GREEN TOKENS (Sapphire Blue #0073E6 + ASCI Orange #F05A00).
 */
export function PracticePreviewSection() {
  const [activeTab, setActiveTab] = useState<"dsa" | "challenges" | "system-design" | "ai-labs" | "debugging">("dsa")
  const [isRunning, setIsRunning] = useState(false)
  const [hasRun, setHasRun] = useState(true)
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1)
  const [typedLines, setTypedLines] = useState<number>(4)
  const [executingLine, setExecutingLine] = useState<number | null>(null)
  const containerRef = useGsap3DTilt<HTMLDivElement>(2.5, 1200)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const tabs = [
    { id: "dsa", label: "DSA Simulator", iconComponent: GitBranch, appleVariant: "swift-orange" as AppleGradientVariant },
    { id: "challenges", label: "Coding Challenges", iconComponent: Terminal, appleVariant: "xcode-blue" as AppleGradientVariant },
    { id: "system-design", label: "System Design Playground", iconComponent: Layers, appleVariant: "testflight-cyan" as AppleGradientVariant },
    { id: "ai-labs", label: "AI Labs", iconComponent: Cpu, appleVariant: "metal-purple" as AppleGradientVariant },
    { id: "debugging", label: "Debugging Challenges", iconComponent: Bug, appleVariant: "music-rose" as AppleGradientVariant },
  ] as const

  const runCode = () => {
    setIsRunning(true)
    setTypedLines(1)
    setExecutingLine(0)

    const stepMs = Math.round(180 / playbackSpeed)

    // GSAP-timed simulation steps with line-by-line execution
    setTimeout(() => {
      setTypedLines(2)
      setExecutingLine(1)
    }, stepMs)

    setTimeout(() => {
      setTypedLines(3)
      setExecutingLine(2)
      if (containerRef.current) {
        const nodes = containerRef.current.querySelectorAll(".memory-node")
        if (nodes.length) {
          gsap.fromTo(nodes, { scale: 0.94 }, { scale: 1, duration: 0.3, stagger: 0.05, ease: "back.out(2)" })
        }
      }
    }, stepMs * 2)

    setTimeout(() => {
      setTypedLines(4)
      setExecutingLine(null)
      setIsRunning(false)
      setHasRun(true)

      // Animate progress bar fill with GSAP
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { width: "0%" },
          { width: "100%", duration: 0.55 / playbackSpeed, ease: "power2.out" }
        )
      }

      // Pulse telemetry console
      if (containerRef.current) {
        const consoleBox = containerRef.current.querySelector(".console-telemetry")
        if (consoleBox) {
          gsap.fromTo(consoleBox, { opacity: 0.6, y: 4 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" })
        }
      }
    }, stepMs * 3.6)
  }

  // Smooth re-entrance on tab switch
  React.useEffect(() => {
    if (!containerRef.current || prefersReduced) return
    const lines = containerRef.current.querySelectorAll(".code-line-row")
    const nodes = containerRef.current.querySelectorAll(".memory-node")
    if (lines.length) {
      gsap.fromTo(lines, { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.03, ease: "power2.out" })
    }
    if (nodes.length) {
      gsap.fromTo(nodes, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.35, stagger: 0.05, ease: "back.out(1.5)" })
    }
  }, [activeTab, prefersReduced])

  const tabContent = {
    dsa: {
      file: "sliding_window_maximum.py",
      runtime: "Python 3.12 (V8 Sandbox)",
      code: [
        "from collections import deque",
        "def maxSlidingWindow(nums: list[int], k: int) -> list[int]:",
        "    q, res = deque(), []",
        "    for i, n in enumerate(nums):",
        "        while q and nums[q[-1]] < n: q.pop()",
        "        q.append(i)",
        "        if q[0] == i - k: q.popleft()",
        "        if i >= k - 1: res.append(nums[q[0]])",
        "    return res",
      ],
      nodes: [
        { label: "nums[i]", val: "9", active: true },
        { label: "q[0]", val: "idx: 2", active: true },
        { label: "window", val: "[2, 5, 9]", active: false },
        { label: "output", val: "[3, 7, 9]", active: true },
      ],
      output: "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3\nOutput: [3, 3, 5, 5, 6, 7]\nStatus: Optimal O(N) Time · O(K) Space",
      testsPassed: 28,
      totalTests: 28,
    },
    challenges: {
      file: "lru_cache_implementation.cpp",
      runtime: "C++ 20 (Clang 18)",
      code: [
        "class LRUCache {",
        "    int cap;",
        "    list<pair<int, int>> lruList;",
        "    unordered_map<int, list<pair<int, int>>::iterator> cache;",
        "public:",
        "    int get(int key) { /* O(1) hash lookup & splice */ }",
        "    void put(int key, int value) { /* evict least recently used */ }",
        "};",
      ],
      nodes: [
        { label: "Head", val: "MRU", active: true },
        { label: "Node 1", val: "k:4, v:12", active: true },
        { label: "Node 2", val: "k:1, v:8", active: false },
        { label: "Tail", val: "LRU", active: true },
      ],
      output: "LRUCache(2) initialized.\nput(1, 1); put(2, 2); get(1) -> 1\nput(3, 3); // evicts key 2\nPass 42/42 benchmark assertions.",
      testsPassed: 42,
      totalTests: 42,
    },
    "system-design": {
      file: "rate_limiter_token_bucket.go",
      runtime: "Go 1.22 (Distributed Engine)",
      code: [
        "type TokenBucket struct {",
        "    rate       float64",
        "    capacity   int",
        "    tokens     float64",
        "    lastRefill time.Time",
        "    mu         sync.Mutex",
        "}",
        "func (tb *TokenBucket) Allow() bool { /* atomic refill & consume */ }",
      ],
      nodes: [
        { label: "Bucket Cap", val: "10,000", active: true },
        { label: "Refill Rate", val: "500/sec", active: true },
        { label: "Current Tokens", val: "9,842", active: false },
        { label: "Throttled", val: "0 req", active: true },
      ],
      output: "Concurrency load test: 25,000 requests over 10 parallel workers.\nAccepted: 24,118 | Throttled: 882\nLatency p99: 1.8ms | Memory footprint: 4.2MB",
      testsPassed: 10,
      totalTests: 10,
    },
    "ai-labs": {
      file: "agent_tool_dispatch.py",
      runtime: "Python 3.12 (Vector Sandbox)",
      code: [
        "from langchain.agents import create_openai_tools_agent",
        "tools = [vector_retriever, sql_inspector, code_sandbox]",
        "agent = create_openai_tools_agent(llm, tools, prompt)",
        "executor = AgentExecutor(agent=agent, tools=tools, verbose=True)",
        "result = executor.invoke({'input': 'Analyze churn latency'})",
      ],
      nodes: [
        { label: "Vector Search", val: "Top 4 hits", active: true },
        { label: "Tool Call", val: "sandbox_exec()", active: true },
        { label: "Context Window", val: "3,482 tokens", active: false },
        { label: "Validation", val: "Deterministic", active: true },
      ],
      output: "Agent Execution Trace:\n1. vector_retriever -> 4 chunks retrieved (similarity > 0.88)\n2. sandbox_exec -> output generated in 240ms\nFinal synthesis completed with zero hallucinations.",
      testsPassed: 15,
      totalTests: 15,
    },
    debugging: {
      file: "concurrency_race_condition.rs",
      runtime: "Rust 1.78 (ThreadSanitizer)",
      code: [
        "use std::sync::{Arc, Mutex};",
        "use std::thread;",
        "let counter = Arc::new(Mutex::new(0));",
        "let mut handles = vec![];",
        "for _ in 0..10 {",
        "    let c = Arc::clone(&counter);",
        "    handles.push(thread::spawn(move || { *c.lock().unwrap() += 1; }));",
        "}",
      ],
      nodes: [
        { label: "Arc RefCount", val: "10", active: true },
        { label: "Mutex Guard", val: "Acquired", active: true },
        { label: "Race Detected", val: "None (Fixed)", active: false },
        { label: "Thread Output", val: "Counter: 10", active: true },
      ],
      output: "ThreadSanitizer Report:\nAnalyzed 10 concurrent threads.\nRace conditions detected: 0\nMemory safety invariant preserved via MutexGuard RAII.",
      testsPassed: 20,
      totalTests: 20,
    },
  }

  const cur = tabContent[activeTab]

  return (
    <section
      id="practice"
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#090B0F] text-[#F8FAFC] border-b border-[#232D3F] overflow-hidden"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.2]" coordinateLabel="SYS:ARENA-01 // RUNTIME SANDBOX" showCoordinates />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Transition Identifier & Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-[720px]">
            <SectionHeaderTag
              number="04"
              label="RUNTIME ARENA"
              code="ASCI-EXEC-001 // BROWSER SIMULATOR"
              accent="orange"
            />

            <h2 className="font-ui font-extrabold text-3xl sm:text-4xl lg:text-[46px] leading-[1.06] text-white tracking-tight uppercase">
              Don&apos;t just watch. Build the skill.
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#94A3B8] font-sans leading-relaxed">
              Step through algorithm memory addresses, inspect distributed queues, and test edge cases directly in your browser. Real competence is built by execution.
            </p>
          </div>

          <Link
            href="/practice"
            className="group inline-flex items-center gap-2 text-sm font-sans font-bold text-white hover:text-[#F05A00] transition-colors shrink-0"
          >
            <span>Open Practice Arena</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ============================================================ */}
        {/* RUNTIME SIMULATOR TABS & PLAYBACK SPEED DOCK                 */}
        {/* ============================================================ */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id as any)
                    setHasRun(true)
                  }}
                  className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl text-xs font-mono font-medium transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#111722] text-white border border-[#F05A00] shadow-[0_8px_20px_rgba(240,90,0,0.15)]"
                      : "bg-[#0D1117] text-[#94A3B8] border border-[#232D3F] hover:text-white hover:border-[#38475E]"
                  }`}
                >
                  <AppleGlassIcon icon={tab.iconComponent} variant={tab.appleVariant} size="sm" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* GSAP-style Speed Multiplier Dock */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0D1117] border border-[#232D3F] shrink-0 self-start sm:self-auto font-mono text-[11px]">
            <span className="px-2 text-[#64748B] text-[10px] font-bold">ENGINE SPEED:</span>
            {([0.5, 1, 2] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  playbackSpeed === spd
                    ? "bg-[#F05A00] text-white shadow-xs"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* SPLIT-SCREEN SIMULATOR: Left Code | Right Execution          */}
        {/* ============================================================ */}
        <div
          ref={containerRef}
          className="bg-[#0D1117] rounded-3xl border border-[#232D3F] shadow-[0_24px_60px_rgba(0,0,0,0.5)] overflow-hidden"
        >
          {/* Window Chrome Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#111722] border-b border-[#232D3F]">
            <div className="flex items-center gap-3 font-mono text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]/40" />
              </div>
              <span className="text-[#64748B] ml-2">file:</span>
              <span className="text-white font-semibold">{cur.file}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block font-mono text-[11px] text-[#64748B]">
                {cur.runtime}
              </span>

              <button
                type="button"
                onClick={runCode}
                disabled={isRunning}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#F05A00] hover:bg-[#d95100] text-white text-xs font-mono font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>{isRunning ? "Running..." : "Run Code"}</span>
              </button>
            </div>
          </div>

          {/* Split Pane Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
            {/* LEFT: Code View (7 cols) */}
            <div className="lg:col-span-7 p-5 font-mono text-[12px] leading-relaxed border-b lg:border-b-0 lg:border-r border-[#232D3F] bg-[#090B0F]/80">
              <div className="space-y-1">
                {cur.code.map((line, idx) => {
                  const isCurrent = executingLine === idx
                  return (
                    <div
                      key={idx}
                      className={`code-line-row flex items-center gap-3 px-2 py-0.5 rounded transition-colors ${
                        isCurrent
                          ? "bg-[#0073E6]/15 border-l-2 border-[#0073E6] text-white font-semibold"
                          : "text-[#CBD5E1] hover:bg-[#111722]"
                      }`}
                    >
                      <span className="text-[#475569] select-none w-5 text-right text-[11px]">
                        {idx + 1}
                      </span>
                      <span className="w-3 text-center text-[10px] text-[#F05A00]">
                        {isCurrent ? "▶" : ""}
                      </span>
                      <span className="flex-1 font-mono">{line}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* RIGHT: Execution Flow & Memory (5 cols) */}
            <div className="lg:col-span-5 p-5 bg-[#0D1117] flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-[#232D3F] font-mono text-[11px] text-[#64748B]">
                  <span className="font-bold text-[#0073E6]">EXECUTION FLOW</span>
                  <span>Input ↓ Algorithm ↓ Memory ↓ Output</span>
                </div>

                {/* Live Memory / State Nodes */}
                <div className="mt-4 space-y-2">
                  <div className="text-[10px] font-mono text-[#64748B] uppercase tracking-wider">
                    ACTIVE MEMORY STATE
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {cur.nodes.map((node, i) => (
                      <div
                        key={i}
                        className={`memory-node p-2.5 rounded-xl border font-mono text-xs transition-all ${
                          node.active
                            ? "bg-[#111722] border-[#0073E6]/40 text-[#60A5FA]"
                            : "bg-[#090B0F] border-[#232D3F] text-[#94A3B8]"
                        }`}
                      >
                        <div className="text-[10px] text-[#64748B]">{node.label}</div>
                        <div className="font-bold mt-0.5 text-white">{node.val}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Console Output */}
                <div className="console-telemetry mt-4 p-3 rounded-xl bg-[#090B0F] border border-[#232D3F] font-mono text-[11px] text-[#94A3B8] whitespace-pre-line leading-relaxed">
                  {cur.output}
                </div>
              </div>

              {/* Benchmark assertion footer */}
              <div className="pt-3 border-t border-[#232D3F] flex items-center justify-between font-mono text-xs">
                <span className="text-[#64748B]">Assertions:</span>
                <span className="text-[#0073E6] font-bold">
                  {cur.testsPassed}/{cur.totalTests} PASSED (21ms)
                </span>
              </div>
            </div>
          </div>

          {/* BOTTOM: Real-time Telemetry Bar */}
          <div className="px-5 py-3 bg-[#090B0F] border-t border-[#232D3F] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-[#94A3B8]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6] animate-pulse" />
                <span>SANDBOX: ACTIVE</span>
              </span>
              <span>•</span>
              <span>CPU: <strong className="text-white">38%</strong></span>
              <span>•</span>
              <span>MEM: <strong className="text-white">6.4GB</strong></span>
              <span>•</span>
              <span>LATENCY: <strong className="text-white">21ms</strong></span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#0073E6] font-semibold">ALL TEST SUITES CLEAN</span>
              <span className="px-2 py-0.5 rounded bg-[#0073E6]/15 text-[#60A5FA] font-bold">
                PASS
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
