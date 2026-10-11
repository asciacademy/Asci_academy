"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  Play,
  Check,
  CheckCircle2,
  FileCode2,
  Terminal,
  FolderGit2,
  Cpu,
  Layers,
  ShieldCheck,
  ArrowRight,
  GitBranch,
  RefreshCw,
  BookOpen,
  Edit3,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type ShowcaseTab = "learn" | "practice" | "build"

/**
 * ============================================================================
 * PHASE 09 — INSIDE ASCI (PRODUCT PROOF WORKSPACE)
 * ============================================================================
 * Specifications:
 * - Heading: "Everything you need to learn by doing."
 * - Interactive Tabs: LEARN, PRACTICE, BUILD
 * - Tab indicators: Sapphire active, muted text inactive, smooth indicator movement.
 * - Coherent State Transition: Fade + small horizontal movement + slight scale (200-400ms).
 * - No piecemeal per-element animation. The interface animates as a single coherent state.
 * - Large product frame without random floating UI around it.
 * - LEARN VIEW: course navigation, lesson content, progress, exercise, notes.
 * - PRACTICE VIEW: problem, difficulty, code editor, test cases, result.
 * - BUILD VIEW: project, requirements, architecture, repository, progress.
 */
export function LearnByDoing() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("learn")
  const [mobileSubView, setMobileSubView] = useState<"primary" | "secondary">("primary")
  const [practiceRunning, setPracticeRunning] = useState(false)
  const [practiceExecuted, setPracticeExecuted] = useState(true)
  const shouldReduceMotion = useReducedMotion()

  const handleTabChange = (tab: ShowcaseTab) => {
    setActiveTab(tab)
    setMobileSubView("primary")
  }

  const handleRunPractice = () => {
    setPracticeRunning(true)
    setTimeout(() => {
      setPracticeRunning(false)
      setPracticeExecuted(true)
    }, 450)
  }

  const handleTabKeyDown = (e: React.KeyboardEvent) => {
    const tabs: ShowcaseTab[] = ["learn", "practice", "build"]
    const currentIndex = tabs.indexOf(activeTab)
    if (e.key === "ArrowRight") {
      e.preventDefault()
      const nextIndex = (currentIndex + 1) % tabs.length
      handleTabChange(tabs[nextIndex])
      document.getElementById(`tab-${tabs[nextIndex]}`)?.focus()
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      const prevIndex = (currentIndex - 1 + tabs.length) % tabs.length
      handleTabChange(tabs[prevIndex])
      document.getElementById(`tab-${tabs[prevIndex]}`)?.focus()
    } else if (e.key === "Home") {
      e.preventDefault()
      handleTabChange(tabs[0])
      document.getElementById(`tab-${tabs[0]}`)?.focus()
    } else if (e.key === "End") {
      e.preventDefault()
      handleTabChange(tabs[tabs.length - 1])
      document.getElementById(`tab-${tabs[tabs.length - 1]}`)?.focus()
    }
  }

  return (
    <section
      id="inside-asci"
      aria-label="Inside the ASCI Product Workspace"
      className="relative w-full py-20 sm:py-24 lg:py-28 2xl:py-32 bg-white dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border transition-colors select-none"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* SECTION HEADER                                                   */}
        {/* ================================================================ */}
        <div className="max-w-[760px] 2xl:max-w-[840px] mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-action-sapphire">
              PRODUCT DEMONSTRATION
            </span>
          </div>

          <h2 className="font-ui text-[28px] xs:text-[34px] sm:text-[42px] lg:text-[46px] 2xl:text-[52px] font-bold tracking-[-0.025em] text-obsidian dark:text-pearl leading-[1.12]">
            Everything you need to learn by doing.
          </h2>

          <p className="mt-3.5 sm:mt-4 font-ui text-[15px] sm:text-[17px] 2xl:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            No switching between disconnected tutorial tabs, local compiler configs, and
            external problem platforms. ASCI unifies structured reading, live
            code problem-solving, and production systems architecture into a
            single verified workspace.
          </p>
        </div>

        {/* ================================================================ */}
        {/* INTERACTIVE TABS: LEARN · PRACTICE · BUILD                       */}
        {/* Sapphire active indicator, muted inactive, smooth layoutId       */}
        {/* ================================================================ */}
        <div className="flex items-center justify-between gap-3 mb-6 border-b border-pearl-border dark:border-obsidian-border pb-3">
          <div
            role="tablist"
            aria-label="Inside ASCI Workspace Navigation"
            onKeyDown={handleTabKeyDown}
            className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center gap-1 sm:gap-1.5 p-1 rounded-[10px] bg-[#F1F5F9] dark:bg-obsidian-surface border border-pearl-border dark:border-obsidian-border"
          >
            {(
              [
                { id: "learn", label: "LEARN", subtitle: "Course Workspace" },
                { id: "practice", label: "PRACTICE", subtitle: "Problem Arena" },
                { id: "build", label: "BUILD", subtitle: "Systems Capstone" },
              ] as const
            ).map((tab) => {
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    "relative flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-[8px] font-mono text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.05em] select-none cursor-pointer min-h-[44px]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian",
                    isSelected
                      ? "text-action-sapphire"
                      : "text-[#64748B] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl active:bg-pearl-border/40"
                  )}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="inside-asci-active-tab"
                      className="absolute inset-0 bg-white dark:bg-obsidian rounded-[8px] border border-action-sapphire/30 dark:border-action-sapphire/40 shadow-[0_1px_3px_0_rgba(0,115,230,0.08)]"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span className="relative z-10 hidden md:inline font-ui font-normal text-[11px] text-[#94A3B8] dark:text-[#64748B] lowercase">
                    ({tab.subtitle})
                  </span>
                </button>
              )
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
            <span>Interactive Live Environment</span>
          </div>
        </div>

        {/* ================================================================ */}
        {/* LARGE PRODUCT FRAME                                              */}
        {/* Clean, realistic developer interface (hero visual of the section) */}
        {/* ================================================================ */}
        <div className="rounded-[12px] border border-pearl-border dark:border-obsidian-border bg-white dark:bg-obsidian-surface shadow-[0_4px_24px_-4px_rgba(0,115,230,0.06),0_2px_8px_rgba(11,14,20,0.04)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)] overflow-hidden transition-all">
          {/* Top Window Chrome */}
          <div className="px-4 py-3 bg-[#F8FAFC] dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
              </div>
              <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                <span>asci.academy/workspace/</span>
                <span className="text-action-sapphire font-semibold">{activeTab}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-obsidian-surface border border-pearl-border dark:border-obsidian-border font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
                <span>STATE: ACTIVE WORKBENCH</span>
              </div>
            </div>
          </div>

          {/* Mobile Single-Interface-at-a-Time Sub-Selector (lg:hidden) */}
          <div className="lg:hidden p-2.5 bg-[#F1F5F9] dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border">
            <div
              role="tablist"
              aria-label="Sub-view interface selection"
              className="grid grid-cols-2 gap-1 p-1 bg-white dark:bg-obsidian-surface rounded-[8px] border border-pearl-border dark:border-obsidian-border"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mobileSubView === "primary"}
                onClick={() => setMobileSubView("primary")}
                className={cn(
                  "min-h-[42px] px-3 py-1.5 rounded-[6px] font-mono text-[11px] font-semibold transition-all select-none cursor-pointer flex items-center justify-center",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire",
                  mobileSubView === "primary"
                    ? "bg-action-sapphire text-white shadow-sm"
                    : "text-[#64748B] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl active:bg-pearl-border/40"
                )}
              >
                {activeTab === "learn" && "Active Lesson & Notes"}
                {activeTab === "practice" && "Editor & Result"}
                {activeTab === "build" && "Architecture Flow"}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileSubView === "secondary"}
                onClick={() => setMobileSubView("secondary")}
                className={cn(
                  "min-h-[42px] px-3 py-1.5 rounded-[6px] font-mono text-[11px] font-semibold transition-all select-none cursor-pointer flex items-center justify-center",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire",
                  mobileSubView === "secondary"
                    ? "bg-action-sapphire text-white shadow-sm"
                    : "text-[#64748B] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl active:bg-pearl-border/40"
                )}
              >
                {activeTab === "learn" && "Course Navigation"}
                {activeTab === "practice" && "Problem & Tests"}
                {activeTab === "build" && "Requirements & Repo"}
              </button>
            </div>
          </div>

          {/* ============================================================== */}
          {/* VIEWPORT BODY: COHERENT STATE TRANSITION                        */}
          {/* Fade + small horizontal movement + slight scale (280ms)         */}
          {/* ============================================================== */}
          <div className="min-h-[480px] p-0 overflow-hidden">
            <AnimatePresence mode="wait">
              {/* ------------------------------------------------------------ */}
              {/* VIEW 1: LEARN VIEW                                           */}
              {/* Show: course navigation, lesson content, progress, exercise, notes */}
              {/* ------------------------------------------------------------ */}
              {activeTab === "learn" && (
                <motion.div
                  key="learn-view"
                  role="tabpanel"
                  id="panel-learn"
                  aria-labelledby="tab-learn"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 10, scale: 0.995 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -10, scale: 0.995 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 w-full"
                >
                  {/* Course Navigation Sidebar (4 cols on desktop, secondary on mobile) */}
                  <div
                    className={cn(
                      "lg:col-span-4 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-pearl-border dark:border-obsidian-border bg-[#F8FAFC]/50 dark:bg-obsidian/30 flex-col justify-between",
                      mobileSubView === "secondary" ? "flex" : "hidden lg:flex"
                    )}
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] font-semibold text-action-sapphire block mb-1">
                        COURSE NAVIGATION
                      </span>
                      <h3 className="font-ui text-[16px] font-semibold text-obsidian dark:text-pearl">
                        CS-301: Systems Programming in C
                      </h3>
                      <p className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                        Module 04: Pointers &amp; Virtual Addressing
                      </p>

                      {/* Progress Indicator */}
                      <div className="mt-4 p-3 rounded-[8px] bg-white dark:bg-obsidian border border-pearl-border dark:border-obsidian-border">
                        <div className="flex items-center justify-between font-mono text-[11px] text-[#475569] dark:text-[#94A3B8] mb-1.5 [font-feature-settings:'tnum'_1]">
                          <span>Lesson Progress</span>
                          <span className="font-bold text-action-sapphire">3 of 5 (60%)</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] dark:bg-obsidian-surface overflow-hidden">
                          <div className="w-[60%] h-full bg-action-sapphire rounded-full" />
                        </div>
                      </div>

                      {/* Step-by-Step Lessons Checklist */}
                      <div className="mt-5 space-y-1 text-[13px] font-ui">
                        <div className="flex items-center gap-2 p-2 rounded-[6px] text-[#64748B] dark:text-[#94A3B8]">
                          <Check size={14} className="text-action-sapphire shrink-0" />
                          <span className="truncate">01. Virtual Address Space Anatomy</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded-[6px] text-[#64748B] dark:text-[#94A3B8]">
                          <Check size={14} className="text-action-sapphire shrink-0" />
                          <span className="truncate">02. Pointer Arithmetic &amp; Casting</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded-[6px] bg-action-sapphire/10 text-action-sapphire font-semibold border border-action-sapphire/20">
                          <Play size={12} className="fill-action-sapphire shrink-0" />
                          <span className="truncate">03. Custom Arena Allocator</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded-[6px] text-[#94A3B8] dark:text-[#64748B]">
                          <span className="w-3.5 h-3.5 rounded-full border border-pearl-border dark:border-obsidian-border shrink-0" />
                          <span className="truncate">04. Buddy Allocator &amp; Free Lists</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded-[6px] text-[#94A3B8] dark:text-[#64748B]">
                          <span className="w-3.5 h-3.5 rounded-full border border-pearl-border dark:border-obsidian-border shrink-0" />
                          <span className="truncate">05. Cache Lines &amp; Coherence</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-3 border-t border-pearl-border dark:border-obsidian-border font-mono text-[11px] text-[#64748B]">
                      <span>Track ID: SYS-04-MEM</span>
                    </div>
                  </div>

                  {/* Lesson Content, Exercise & Engineering Notes (8 cols on desktop, primary on mobile) */}
                  <div
                    className={cn(
                      "lg:col-span-8 p-6 sm:p-7 flex-col justify-between",
                      mobileSubView === "primary" ? "flex" : "hidden lg:flex"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3 pb-3 border-b border-pearl-border dark:border-obsidian-border">
                        <span className="font-mono text-[11px] text-action-sapphire uppercase font-bold tracking-[0.05em]">
                          LESSON 03 • CORE CONCEPT
                        </span>
                        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                          EST. TIME: 25 MIN
                        </span>
                      </div>

                      <h3 className="font-ui text-[20px] sm:text-[22px] font-bold text-obsidian dark:text-pearl">
                        Custom Arena Allocator Invariants
                      </h3>

                      <p className="mt-3 font-ui text-[14px] sm:text-[15px] leading-[1.65] text-[#334155] dark:text-[#CBD5E1]">
                        An arena allocator pre-allocates a contiguous memory page and increments
                        an internal offset pointer for sequential allocations in $O(1)$ constant time.
                        Individual elements are not freed separately; the entire buffer resets
                        simultaneously, preventing memory fragmentation.
                      </p>

                      {/* Engineering Notes & Scratchpad */}
                      <div className="mt-5 p-4 rounded-[10px] bg-[#F8FAFC] dark:bg-obsidian border border-pearl-border dark:border-obsidian-border space-y-2">
                        <div className="flex items-center gap-2">
                          <Edit3 size={13} className="text-action-sapphire" />
                          <span className="font-mono text-[10.5px] uppercase font-bold text-[#64748B] dark:text-[#94A3B8] tracking-[0.04em]">
                            ENGINEERING NOTES &amp; INVARIANTS
                          </span>
                        </div>
                        <div className="space-y-1.5 font-mono text-[12px] text-[#334155] dark:text-[#CBD5E1]">
                          <div className="flex items-center gap-2">
                            <span className="text-action-sapphire font-bold">✓</span>
                            <span>Alignment: (uintptr_t)addr &amp; 7 == 0 (8-byte word aligned)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-action-sapphire font-bold">✓</span>
                            <span>Boundary check: offset + requested_size &lt;= total_capacity</span>
                          </div>
                          <div className="flex items-center gap-2 text-[#64748B] dark:text-[#94A3B8]">
                            <span className="text-action-sapphire font-bold">•</span>
                            <span>Reset invariant: arena_reset() zeroes offset; leaves buffer intact</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Active Exercise Footer */}
                    <div className="mt-8 pt-4 border-t border-pearl-border dark:border-obsidian-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase font-semibold text-action-sapphire block">
                          ACTIVE EXERCISE
                        </span>
                        <span className="font-ui text-[13px] text-obsidian dark:text-pearl font-medium">
                          Implement arena_alloc() with alignment check in arena.c
                        </span>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-obsidian px-3 py-1.5 rounded-[6px] border border-pearl-border dark:border-obsidian-border shrink-0">
                        <CheckCircle2 size={13} className="text-action-sapphire" />
                        <span>Clang 18 Verified</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ------------------------------------------------------------ */}
              {/* VIEW 2: PRACTICE VIEW                                        */}
              {/* Show: problem, difficulty, code editor, test cases, result   */}
              {/* ------------------------------------------------------------ */}
              {activeTab === "practice" && (
                <motion.div
                  key="practice-view"
                  role="tabpanel"
                  id="panel-practice"
                  aria-labelledby="tab-practice"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 10, scale: 0.995 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -10, scale: 0.995 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 w-full"
                >
                  {/* Problem Specification & Constraints (5 cols on desktop, secondary on mobile) */}
                  <div
                    className={cn(
                      "lg:col-span-5 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-pearl-border dark:border-obsidian-border bg-[#F8FAFC]/50 dark:bg-obsidian/30 flex-col justify-between",
                      mobileSubView === "secondary" ? "flex" : "hidden lg:flex"
                    )}
                  >
                    <div>
                      {/* Difficulty Badge & Problem Header */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-[4px] bg-action-sapphire/10 text-action-sapphire border border-action-sapphire/20 uppercase">
                          PROBLEM #208 • MEDIUM
                        </span>
                        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                          O(1) RUNTIME
                        </span>
                      </div>

                      <h3 className="font-ui text-[18px] sm:text-[20px] font-bold text-obsidian dark:text-pearl">
                        Least Recently Used (LRU) Cache
                      </h3>

                      <p className="mt-3 font-ui text-[13px] sm:text-[14px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
                        Design a data structure that follows the constraints of a Least Recently
                        Used (LRU) cache. Implement the <code className="font-mono text-action-sapphire">get</code> and{" "}
                        <code className="font-mono text-action-sapphire">put</code> methods with an average time complexity of $O(1)$.
                      </p>

                      {/* Formal Boundary Constraints */}
                      <div className="mt-4 p-3 rounded-[8px] bg-white dark:bg-obsidian border border-pearl-border dark:border-obsidian-border space-y-1 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                        <div>• Capacity: 1 &lt;= capacity &lt;= 3,000</div>
                        <div>• 0 &lt;= key, value &lt;= 10,000</div>
                        <div>• At most 200,000 calls to get and put</div>
                      </div>
                    </div>

                    {/* Test Cases Panel */}
                    <div className="mt-6 pt-4 border-t border-pearl-border dark:border-obsidian-border space-y-2">
                      <span className="font-mono text-[10px] uppercase font-bold text-[#64748B] dark:text-[#94A3B8] tracking-[0.04em] block">
                        TEST CASES
                      </span>
                      <div className="space-y-1.5 font-mono text-[11px]">
                        <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-obsidian border border-pearl-border dark:border-obsidian-border text-obsidian dark:text-pearl">
                          <span>Test 1: LRUCache(2), put(1,1), get(1)</span>
                          <span className="text-action-sapphire font-bold">PASS</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-obsidian border border-pearl-border dark:border-obsidian-border text-obsidian dark:text-pearl">
                          <span>Test 2: Evict key 2 on capacity overflow</span>
                          <span className="text-action-sapphire font-bold">PASS</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Monaco-Style Code Editor & Execution Runner (7 cols on desktop, primary on mobile) */}
                  <div
                    className={cn(
                      "lg:col-span-7 bg-obsidian text-pearl p-5 sm:p-6 flex-col justify-between font-mono text-[12px]",
                      mobileSubView === "primary" ? "flex" : "hidden lg:flex"
                    )}
                  >
                    <div>
                      {/* Editor Header Bar */}
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-obsidian-border text-[11px]">
                        <div className="flex items-center gap-2">
                          <FileCode2 size={14} className="text-action-sapphire" />
                          <span className="text-pearl font-semibold">lru_cache.cpp</span>
                        </div>
                        <span className="text-[#64748B]">C++20 • GCC 13.2</span>
                      </div>

                      {/* Syntax Highlighted Code Content */}
                      <pre className="overflow-x-auto text-[#CBD5E1] leading-[1.65] py-1 [font-feature-settings:'tnum'_1]">
                        <code>
                          <span className="text-action-sapphire font-semibold">class</span>{" "}
                          <span className="text-pearl font-bold">LRUCache</span> {"{\n"}
                          <span className="text-action-sapphire">private</span>:{"\n"}
                          {"  "}<span className="text-action-sapphire">int</span> capacity;{"\n"}
                          {"  "}std::list&lt;std::pair&lt;<span className="text-action-sapphire">int</span>, <span className="text-action-sapphire">int</span>&gt;&gt; dll;{"\n"}
                          {"  "}std::unordered_map&lt;<span className="text-action-sapphire">int</span>, std::list&lt;...&gt;::iterator&gt; map;{"\n"}
                          <span className="text-action-sapphire">public</span>:{"\n"}
                          {"  "}<span className="text-pearl font-bold">LRUCache</span>(<span className="text-action-sapphire">int</span> cap) : capacity(cap) {}
                          {"\n"}
                          {"  "}<span className="text-action-sapphire">int</span> <span className="text-pearl">get</span>(<span className="text-action-sapphire">int</span> key) {"{\n"}
                          {"    "}<span className="text-action-sapphire">auto</span> it = map.find(key);{"\n"}
                          {"    "}<span className="text-action-sapphire">if</span> (it == map.end()) <span className="text-action-sapphire">return</span> -1;
                          {"\n"}
                          {"    "}dll.splice(dll.begin(), dll, it-&gt;second);{"\n"}
                          {"    "}<span className="text-action-sapphire">return</span> it-&gt;second-&gt;second;{"\n"}
                          {"  }"}
                        </code>
                      </pre>
                    </div>

                    {/* Result & Runner Control Bar */}
                    <div className="mt-6 pt-4 border-t border-obsidian-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        onClick={handleRunPractice}
                        disabled={practiceRunning}
                        aria-busy={practiceRunning}
                        className={cn(
                          "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-action-sapphire hover:bg-brand-sapphire text-white text-[12px] font-semibold min-h-[46px] transition-all select-none active:translate-y-[1px]",
                          "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
                        )}
                      >
                        {practiceRunning ? (
                          <>
                            <RefreshCw size={13} className="animate-spin" aria-hidden="true" />
                            <span>Executing Invariants...</span>
                          </>
                        ) : (
                          <>
                            <Play size={12} className="fill-white" aria-hidden="true" />
                            <span>Run Test Suite (Ctrl+↵)</span>
                          </>
                        )}
                      </button>

                      {practiceExecuted && (
                        <div className="flex items-center gap-3 text-[11px] text-[#94A3B8]">
                          <span className="text-action-sapphire font-bold">✓ Accepted (4/4 Passed)</span>
                          <span>•</span>
                          <span className="[font-feature-settings:'tnum'_1]">8ms (p99)</span>
                          <span>•</span>
                          <span className="[font-feature-settings:'tnum'_1]">4.1 MB</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ------------------------------------------------------------ */}
              {/* VIEW 3: BUILD VIEW                                           */}
              {/* Show: project, requirements, architecture, repository, progress */}
              {/* ------------------------------------------------------------ */}
              {activeTab === "build" && (
                <motion.div
                  key="build-view"
                  role="tabpanel"
                  id="panel-build"
                  aria-labelledby="tab-build"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 10, scale: 0.995 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -10, scale: 0.995 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 w-full"
                >
                  {/* Project Specs & Requirements (5 cols on desktop, secondary on mobile) */}
                  <div
                    className={cn(
                      "lg:col-span-5 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-pearl-border dark:border-obsidian-border bg-[#F8FAFC]/50 dark:bg-obsidian/30 flex-col justify-between",
                      mobileSubView === "secondary" ? "flex" : "hidden lg:flex"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] font-bold text-action-sapphire uppercase">
                          CAPSTONE PROJECT
                        </span>
                        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                          RUST • 36 HOURS
                        </span>
                      </div>

                      <h3 className="font-ui text-[18px] sm:text-[20px] font-bold text-obsidian dark:text-pearl">
                        Concurrent Key-Value Storage Engine
                      </h3>

                      <p className="mt-3 font-ui text-[13px] sm:text-[14px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
                        Implement an embedded storage engine with write-ahead logging (WAL),
                        in-memory skiplist memtables, and append-only SSTables with crash consistency.
                      </p>

                      {/* Requirements List */}
                      <div className="mt-5 space-y-2">
                        <span className="font-mono text-[10px] uppercase font-bold text-[#64748B] dark:text-[#94A3B8] tracking-[0.04em] block">
                          CORE REQUIREMENTS
                        </span>
                        <div className="space-y-1.5 font-ui text-[12px] text-[#334155] dark:text-[#CBD5E1]">
                          <div className="flex items-start gap-2">
                            <Check size={14} className="text-action-sapphire shrink-0 mt-0.5" />
                            <span>Append-only Write-Ahead Log (WAL) with strict fsync durability</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <Check size={14} className="text-action-sapphire shrink-0 mt-0.5" />
                            <span>Concurrent reader-writer lock with zero read-lock contention</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <Check size={14} className="text-action-sapphire shrink-0 mt-0.5" />
                            <span>Crash recovery replay verifies state consistency across crash points</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Repository Metadata */}
                    <div className="mt-6 pt-4 border-t border-pearl-border dark:border-obsidian-border flex items-center justify-between font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                      <div className="flex items-center gap-1.5">
                        <FolderGit2 size={14} className="text-action-sapphire" />
                        <span>asci-labs/storage-engine-rs</span>
                      </div>
                      <span className="font-bold text-obsidian dark:text-pearl">main (38 commits)</span>
                    </div>
                  </div>

                  {/* Architecture & Progress State (7 cols on desktop, primary on mobile) */}
                  <div
                    className={cn(
                      "lg:col-span-7 p-5 sm:p-6 flex-col justify-between bg-white dark:bg-obsidian-surface",
                      mobileSubView === "primary" ? "flex" : "hidden lg:flex"
                    )}
                  >
                    <div>
                      {/* Progress bar and milestone */}
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-pearl-border dark:border-obsidian-border">
                        <span className="font-mono text-[11px] font-bold text-action-sapphire uppercase tracking-[0.05em]">
                          DATA FLOW ARCHITECTURE
                        </span>
                        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] [font-feature-settings:'tnum'_1]">
                          Milestone 3 of 4 (75% Complete)
                        </span>
                      </div>

                      {/* Technical Architecture Schematic */}
                      <div className="p-4 rounded-[10px] bg-[#F8FAFC] dark:bg-obsidian border border-pearl-border dark:border-obsidian-border space-y-3 font-mono text-[11px]">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded bg-white dark:bg-obsidian-surface border border-pearl-border dark:border-obsidian-border">
                          <span className="text-[#334155] dark:text-[#CBD5E1]">1. Client Write Request</span>
                          <span className="text-action-sapphire font-semibold">put(key, val)</span>
                        </div>
                        <div className="flex justify-center text-[#94A3B8]">↓ (synchronous durability)</div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded bg-white dark:bg-obsidian-surface border border-pearl-border dark:border-obsidian-border">
                          <span className="text-[#334155] dark:text-[#CBD5E1]">2. WAL Append + In-Memory MemTable</span>
                          <span className="text-action-sapphire font-semibold">O(1) Sequential Append</span>
                        </div>
                        <div className="flex justify-center text-[#94A3B8]">↓ (background compaction)</div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded bg-white dark:bg-obsidian-surface border border-pearl-border dark:border-obsidian-border">
                          <span className="text-[#334155] dark:text-[#CBD5E1]">3. Immutable SSTable on Disk</span>
                          <span className="text-action-sapphire font-semibold">Binary Search B+ Tree</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress & Verification Footer */}
                    <div className="mt-6 pt-4 border-t border-pearl-border dark:border-obsidian-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                        <ShieldCheck size={15} className="text-action-sapphire" />
                        <span>38 / 38 Unit &amp; Fuzz Tests Passing</span>
                      </div>

                      <Link
                        href="/projects"
                        className="inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold text-action-sapphire hover:text-brand-sapphire transition-colors group min-h-[44px] -mr-1 px-2 py-1 rounded-[8px]"
                      >
                        <span>Inspect Capstone Spec</span>
                        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export { LearnByDoing as ProductShowcase }
