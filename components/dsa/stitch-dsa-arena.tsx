"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useAxel } from "@/context/axel-context"
import { POPULAR_SHEETS } from "@/lib/dsa/sheets-index-data"

const CODE_TEMPLATES: Record<string, string> = {
  py: `class Solution:
    def sortList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        # Bottom-up iterative merge sorting to guarantee O(1) space
        if not head or not head.next:
            return head
            
        length = self.getLength(head)
        dummy = ListNode(0, head)
        step = 1
        while step < length:
            dummy.next = self.splitAndMerge(dummy.next, step)
            step <<= 1
        return dummy.next`,
  java: `class Solution {
    public ListNode sortList(ListNode head) {
        if (head == null || head.next == null) return head;
        int length = getLength(head);
        ListNode dummy = new ListNode(0, head);
        for (int step = 1; step < length; step <<= 1) {
            dummy.next = splitAndMerge(dummy.next, step);
        }
        return dummy.next;
    }
}`,
  ts: `function sortList(head: ListNode | null): ListNode | null {
    if (!head || !head.next) return head;
    const length = getLength(head);
    const dummy = new ListNode(0, head);
    for (let step = 1; step < length; step <<= 1) {
        dummy.next = splitAndMerge(dummy.next, step);
    }
    return dummy.next;
}`
}

export function StitchDsaArena() {
  const [selectedLang, setSelectedLang] = useState<"py" | "java" | "ts">("py")
  const [code, setCode] = useState(CODE_TEMPLATES.py)
  const [activeFilter, setActiveFilter] = useState<"all" | "company" | "core">("all")
  const [testResult, setTestResult] = useState<string | null>(null)
  const { openFocus, sendMessage } = useAxel?.() || {}

  const handleLangChange = (lang: "py" | "java" | "ts") => {
    setSelectedLang(lang)
    setCode(CODE_TEMPLATES[lang])
  }

  const handleRunTests = () => {
    setTestResult("Running testcases: 3/3 passed (Runtime: 38ms, Memory: 21.2MB)")
    setTimeout(() => {
      setTestResult(null)
    }, 4000)
  }

  const handleAskAxel = () => {
    if (openFocus) openFocus()
    if (sendMessage) {
      sendMessage(
        "Can you explain the O(1) space bottom-up merge sort approach for Sort Linked List with Socratic questions?"
      )
    }
  }

  return (
    <div className="flex flex-col w-full pb-16 space-y-6 sm:space-y-8">
      {/* 1. Top Metrics Bar (Density & Gamification Strip) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-lowest dark:bg-card border border-outline-variant/30 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* User Performance Stats Block */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🔥</span>
            <div>
              <div className="text-xs sm:text-sm font-bold text-on-surface">7-Day Flame Streak</div>
              <div className="text-[11px] text-tertiary font-semibold">+50 XP Active Multiplier</div>
            </div>
          </div>

          <div className="h-8 w-px bg-outline-variant/30 hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-primary text-[24px]">troubleshoot</span>
            <div>
              <div className="text-xs sm:text-sm font-bold text-on-surface">742 / 1200 ELO</div>
              <div className="text-[11px] text-on-surface-variant">Top 4.2% Algorithmic Index</div>
            </div>
          </div>

          <div className="h-8 w-px bg-outline-variant/30 hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-secondary text-[24px]">monitoring</span>
            <div>
              <div className="text-xs sm:text-sm font-bold text-on-surface">18 Problems Solved</div>
              <div className="text-[11px] text-on-surface-variant">Weekly Target: 85% Completed</div>
            </div>
          </div>
        </div>

        {/* Action Group */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/dsa/benchmarks"
            className="px-4 py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-all shadow-xs flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">speed</span>
            <span>Algorithmic Benchmark</span>
          </Link>
        </div>
      </div>

      {/* 2. Main Arena Split Grid (Visualizers & POTD) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Problem of the Day & Live Sandboxed IDE (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-5 sm:p-6 shadow-xs border border-outline-variant/30 space-y-4">
            {/* Header & Difficulty Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
                  POTD #148
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-tertiary text-xs font-semibold">
                  Medium • Linked Lists
                </span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant text-xs font-medium">
                <span className="material-symbols-outlined text-[16px] text-error">timer</span>
                <span>Resets in: <strong className="font-mono text-on-surface">04:18:22</strong></span>
              </div>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-on-surface">
                Sort Linked List & Constant Heap Space Optimization
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Given the <code className="font-mono px-1 py-0.5 rounded bg-surface-container text-on-surface text-xs">head</code> of a singly linked list, return the list sorted in ascending order. Implement the solution in <strong className="text-on-surface font-semibold">O(n log n)</strong> time and strictly <strong className="text-on-surface font-semibold">O(1)</strong> auxiliary heap memory using an iterative bottom-up merge routine.
              </p>
            </div>

            {/* Socratic Algorithmic Invariant Diagnostic */}
            <div className="bg-primary-fixed/30 dark:bg-primary-fixed/15 rounded-xl p-3.5 flex items-start gap-3 border border-primary-fixed/40">
              <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[16px]">lightbulb</span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs text-primary font-bold block">Algorithmic Invariant Diagnostic:</span>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  Notice standard recursion allocates stack frames proportional to <code className="font-mono px-1 bg-surface-container-lowest rounded text-[11px]">O(log N)</code>. To achieve strictly constant memory, consider a bottom-up split with step sizes of 1, 2, 4, 8...
                </p>
              </div>
              <button
                type="button"
                onClick={handleAskAxel}
                className="text-primary hover:text-primary/80 text-xs font-bold shrink-0 underline"
              >
                Diagnostic Hint
              </button>
            </div>

            {/* Code Editor Surface */}
            <div className="rounded-xl overflow-hidden bg-[#18181b] text-gray-100 shadow-md border border-neutral-800">
              {/* Editor Tabs & Language Selector */}
              <div className="bg-[#27272a] px-3.5 py-2 flex items-center justify-between border-b border-neutral-700">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleLangChange("py")}
                    className={`px-3 py-1 rounded text-xs font-mono font-medium transition-colors ${
                      selectedLang === "py"
                        ? "bg-primary-container text-white"
                        : "text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    Python 3.12
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLangChange("java")}
                    className={`px-3 py-1 rounded text-xs font-mono font-medium transition-colors ${
                      selectedLang === "java"
                        ? "bg-primary-container text-white"
                        : "text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    Java 21
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLangChange("ts")}
                    className={`px-3 py-1 rounded text-xs font-mono font-medium transition-colors ${
                      selectedLang === "ts"
                        ? "bg-primary-container text-white"
                        : "text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    TypeScript
                  </button>
                </div>

                <div className="flex items-center gap-2 text-gray-400">
                  <button
                    type="button"
                    onClick={() => setCode(CODE_TEMPLATES[selectedLang])}
                    title="Reset Boilerplate"
                    className="hover:text-white transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">refresh</span>
                  </button>
                </div>
              </div>

              {/* Code Editor Body */}
              <div className="p-4 font-mono text-xs overflow-x-auto leading-6">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  rows={12}
                  className="w-full bg-transparent resize-none focus:outline-none text-sky-400 font-mono leading-relaxed"
                  spellCheck={false}
                />
              </div>

              {/* Test Cases Bar */}
              <div className="bg-[#202023] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-700">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-gray-400 font-medium">Validation:</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-900/40 text-sky-400 text-xs font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span> Case 1
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-900/40 text-sky-400 text-xs font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span> Case 2
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-900/40 text-sky-400 text-xs font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span> Hidden 3
                  </span>
                </div>
                <span className="text-[11px] font-mono text-gray-400">Runtime: 41ms (P96)</span>
              </div>
            </div>

            {testResult && (
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/30 text-primary dark:text-sky-400 text-xs font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>{testResult}</span>
              </div>
            )}

            {/* Run Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-1.5 text-tertiary text-xs font-semibold">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span>Allocated Memory: 21.4MB • 0 Stack Overflow</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRunTests}
                  className="px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold transition-colors flex items-center gap-1.5 border border-outline-variant/30"
                >
                  <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                  <span>Run Tests</span>
                </button>

                <button
                  type="button"
                  onClick={handleRunTests}
                  className="px-5 py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                >
                  <span>Submit (+150 XP)</span>
                  <span className="material-symbols-outlined text-[16px]">send</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: ASCI Visualizer Suite Launchpad (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-5 sm:p-6 shadow-xs border border-outline-variant/30 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-[11px] uppercase tracking-wider text-primary font-bold">
                    Interactive Sandbox
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold">
                  ASCI Exclusive
                </span>
              </div>

              <h3 className="text-lg font-bold text-on-surface">Visualizer Suite</h3>
              <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                Step through state changes, inspect frame stacks, and compare asymptotic computational curves live.
              </p>

              {/* 4 Visualizer Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* 1. CallStackDive */}
                <div className="p-3.5 rounded-xl bg-surface-container-low dark:bg-muted/40 hover:bg-surface-container transition-all flex flex-col justify-between border border-outline-variant/20 group">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="w-8 h-8 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">account_tree</span>
                      </div>
                      <span className="text-[11px] text-tertiary font-bold">+40 XP</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                      CallStackDive
                    </h4>
                    <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-0.5">
                      Recursive frame depth tracing & tail-call elimination simulator.
                    </p>
                  </div>
                  <Link
                    href="/dsa/visualizer/call-stack"
                    className="mt-3 w-full py-1.5 px-3 rounded-full bg-surface-container-lowest dark:bg-card group-hover:bg-primary group-hover:text-white text-on-surface text-xs font-semibold transition-colors flex items-center justify-center gap-1 border border-outline-variant/20 shadow-xs"
                  >
                    <span>Launch</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </Link>
                </div>

                {/* 2. RAMInspector */}
                <div className="p-3.5 rounded-xl bg-surface-container-low dark:bg-muted/40 hover:bg-surface-container transition-all flex flex-col justify-between border border-outline-variant/20 group">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="w-8 h-8 rounded-lg bg-secondary-fixed text-secondary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">memory</span>
                      </div>
                      <span className="text-[11px] text-tertiary font-bold">+50 XP</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                      RAMInspector
                    </h4>
                    <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-0.5">
                      Stack vs Heap layout, pointer arithmetic & GC sweeps.
                    </p>
                  </div>
                  <Link
                    href="/dsa/visualizer/ram-inspector"
                    className="mt-3 w-full py-1.5 px-3 rounded-full bg-surface-container-lowest dark:bg-card group-hover:bg-primary group-hover:text-white text-on-surface text-xs font-semibold transition-colors flex items-center justify-center gap-1 border border-outline-variant/20 shadow-xs"
                  >
                    <span>Launch</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </Link>
                </div>

                {/* 3. BigORacer */}
                <div className="p-3.5 rounded-xl bg-surface-container-low dark:bg-muted/40 hover:bg-surface-container transition-all flex flex-col justify-between border border-outline-variant/20 group">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="w-8 h-8 rounded-lg bg-tertiary-fixed text-tertiary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">show_chart</span>
                      </div>
                      <span className="text-[11px] text-tertiary font-bold">+30 XP</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                      BigORacer
                    </h4>
                    <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-0.5">
                      Asymptotic speed benchmark: O(1) vs O(log N) vs O(N²) curve race.
                    </p>
                  </div>
                  <Link
                    href="/dsa/visualizer/big-o"
                    className="mt-3 w-full py-1.5 px-3 rounded-full bg-surface-container-lowest dark:bg-card group-hover:bg-primary group-hover:text-white text-on-surface text-xs font-semibold transition-colors flex items-center justify-center gap-1 border border-outline-variant/20 shadow-xs"
                  >
                    <span>Launch</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </Link>
                </div>

                {/* 4. SortingMatrix */}
                <div className="p-3.5 rounded-xl bg-surface-container-low dark:bg-muted/40 hover:bg-surface-container transition-all flex flex-col justify-between border border-outline-variant/20 group">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="w-8 h-8 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">view_column</span>
                      </div>
                      <span className="text-[11px] text-tertiary font-bold">+45 XP</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                      SortingMatrix
                    </h4>
                    <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-0.5">
                      Live element swapping, pivot partitioning & binary tree traversals.
                    </p>
                  </div>
                  <Link
                    href="/dsa/visualizer/sorting"
                    className="mt-3 w-full py-1.5 px-3 rounded-full bg-surface-container-lowest dark:bg-card group-hover:bg-primary group-hover:text-white text-on-surface text-xs font-semibold transition-colors flex items-center justify-center gap-1 border border-outline-variant/20 shadow-xs"
                  >
                    <span>Launch</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Embedded Mini Benchmark Gauge */}
            <div className="mt-4 p-3 bg-surface-container-low dark:bg-muted/40 rounded-xl flex items-center justify-between border border-outline-variant/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-xs text-primary">
                  82%
                </div>
                <div>
                  <div className="text-xs font-bold text-on-surface">Visual Comprehension</div>
                  <div className="text-[11px] text-on-surface-variant">Top percentile in memory diagnostics</div>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline-variant">insights</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Assessment Tracks & Corporate Prep Drill Arena */}
      <div className="w-full flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-on-surface">Curated Assessment Tracks</h3>
            <p className="text-xs text-on-surface-variant">
              Mock coding screens, company-specific hiring tests, and algorithmic benchmarks.
            </p>
          </div>

          {/* Filters Pill Switcher */}
          <div className="flex items-center gap-1 p-1 bg-surface-container-low dark:bg-muted/40 rounded-full border border-outline-variant/20">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                activeFilter === "all"
                  ? "bg-surface-container-lowest dark:bg-card text-on-surface shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              All Tracks
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("company")}
              className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                activeFilter === "company"
                  ? "bg-surface-container-lowest dark:bg-card text-on-surface shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Company Packs
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("core")}
              className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                activeFilter === "core"
                  ? "bg-surface-container-lowest dark:bg-card text-on-surface shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Core CS
            </button>
          </div>
        </div>

        {/* 4 Assessment Track Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Card 1: Google OA */}
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-5 shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                  Tier 1 FAANG
                </span>
                <span className="text-xs text-on-surface-variant font-medium">90 Mins</span>
              </div>
              <h4 className="text-sm font-bold text-on-surface">Google SWE OA Simulator</h4>
              <p className="text-xs text-on-surface-variant mt-1 mb-3 leading-relaxed">
                2 Hard DSA Problems with focus on Dynamic Programming on Trees and Dijkstra shortest paths.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">2 Questions</span>
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">Proctored</span>
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">92% Req</span>
              </div>
            </div>
            <Link
              href="/dsa/simulator/google"
              className="w-full py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1"
            >
              Start Simulator
            </Link>
          </div>

          {/* Card 2: Amazon SDE */}
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-5 shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold">
                  SDE II Drill
                </span>
                <span className="text-xs text-on-surface-variant font-medium">105 Mins</span>
              </div>
              <h4 className="text-sm font-bold text-on-surface">Amazon Systems & DSA Screen</h4>
              <p className="text-xs text-on-surface-variant mt-1 mb-3 leading-relaxed">
                Sliding window arrays, Trie prefix trees, and LRU cache implementations with live benchmark validation.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">3 Questions</span>
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">Code Review</span>
              </div>
            </div>
            <Link
              href="/dsa/simulator/amazon"
              className="w-full py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1"
            >
              Start Simulator
            </Link>
          </div>

          {/* Card 3: Uber High-Throughput */}
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-5 shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-semibold">
                  FinTech / Mobility
                </span>
                <span className="text-xs text-on-surface-variant font-medium">60 Mins</span>
              </div>
              <h4 className="text-sm font-bold text-on-surface">Uber Driver Matching Graph</h4>
              <p className="text-xs text-on-surface-variant mt-1 mb-3 leading-relaxed">
                Bi-directional BFS, geo-hashing indexing (H3), and bipartite graph matching under high concurrency.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">Graphs</span>
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">Real-Time</span>
              </div>
            </div>
            <Link
              href="/dsa/simulator/uber"
              className="w-full py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1"
            >
              Start Simulator
            </Link>
          </div>

          {/* Card 4: Striver A2Z Sheet Access */}
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-5 shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold">
                  Curated Sheet
                </span>
                <span className="text-xs text-primary font-bold">455 Problems</span>
              </div>
              <h4 className="text-sm font-bold text-on-surface">ASCI Master DSA Roadmap</h4>
              <p className="text-xs text-on-surface-variant mt-1 mb-3 leading-relaxed">
                Complete A2Z sheet aligned with Striver, NeetCode 150, and FAANG interview patterns with visual memory guides.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">A2Z Sheet</span>
                <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono text-[10px]">Full Solutions</span>
              </div>
            </div>
            <Link
              href="/dsa/sheet/a2z"
              className="w-full py-2 rounded-full bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container text-xs font-bold transition-colors flex items-center justify-center gap-1"
            >
              Open Sheet View
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
