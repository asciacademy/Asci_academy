"use client"

import React, { useState } from "react"
import {
  BookOpen,
  Code2,
  Layers,
  ShieldCheck,
  Check,
  Terminal,
  FileCode2,
  ArrowRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface StageItem {
  number: string
  title: string
  tagline: string
  description: string
  icon: React.ElementType
  previewTitle: string
  previewBadge: string
  previewSnippet: string
  previewMetric: string
  previewStatus: string
}

const STAGES: StageItem[] = [
  {
    number: "01",
    title: "LEARN",
    tagline: "Understand the concept.",
    description:
      "Deconstruct foundational computer science from first principles. Trace virtual memory layouts, analyze distributed system specs, and internalize invariants before typing code.",
    icon: BookOpen,
    previewTitle: "Specification & Memory Blueprint",
    previewBadge: "C99 Specification",
    previewSnippet: "struct Arena {\n  uint8_t *buffer;\n  size_t  offset;\n  size_t  capacity;\n};\nvoid arena_init(Arena *a, void *mem, size_t cap);",
    previewMetric: "Memory Model Invariants Defined",
    previewStatus: "SPEC VERIFIED",
  },
  {
    number: "02",
    title: "PRACTICE",
    tagline: "Solve problems.",
    description:
      "Test mental models against deterministic compiler constraints and 474 algorithmic katas. Step through pointer transitions, queue states, and edge-case boundary benchmarks.",
    icon: Code2,
    previewTitle: "Compiler Assertions & Test Suite",
    previewBadge: "Interactive Sandbox",
    previewSnippet: "assert(arena_alloc(&arena, 64) != NULL);\n// Invariant: 8-byte pointer boundary\nuintptr_t aligned = ((uintptr_t)p + 7) & ~7;\nassert((uintptr_t)aligned % 8 == 0);",
    previewMetric: "4 / 4 Passing • 4ms Execution",
    previewStatus: "PASSING ALL TESTS",
  },
  {
    number: "03",
    title: "BUILD",
    tagline: "Apply the skill.",
    description:
      "Synthesize concepts into real production systems. Implement crash-consistent storage engines, multi-leader CRDT canvases, and asynchronous rate limiters without toy shortcuts.",
    icon: Layers,
    previewTitle: "Production Capstone Architecture",
    previewBadge: "Go & WebSockets",
    previewSnippet: "// Multi-leader state convergence with Lamport clock\nfunc (s *StateEngine) ApplyDelta(op Operation) {\n    if op.Clock > s.Clock { s.Clock = op.Clock }\n    s.Canvas.Apply(op.Payload)\n}",
    previewMetric: "Sub-4ms Sync • Zero-Data-Loss",
    previewStatus: "CONVERGENCE VERIFIED",
  },
  {
    number: "04",
    title: "PROVE",
    tagline: "Show your work.",
    description:
      "Generate immutable proof of engineering capability. Every track terminates in inspectable GitHub pull requests, line-by-line peer reviews, and cryptographically verified credentials.",
    icon: ShieldCheck,
    previewTitle: "Cryptographic Credential & Transcript",
    previewBadge: "SHA-256 Verified",
    previewSnippet: "CERT_ID: ASCI-2026-SYS-9842\nSHA-256: 8f2a9c1e7b4d08f3e2a561c94d8e3b7a1f2c9e4b6d08f3a5e1c7b2d9a4e8f1c3\nAUDIT_STATUS: REPOSITORY CODE REVIEW COMPLETED\nISSUER: ASCI ACADEMY REGISTRY",
    previewMetric: "Publicly Verifiable on asci.academy/verify",
    previewStatus: "SIGNATURE AUTHENTIC",
  },
]

/**
 * ============================================================================
 * PHASE 07 — LEARNING MODEL (CORE PHILOSOPHY)
 * ============================================================================
 * Specifications:
 * - Heading: "Learning should lead to doing."
 * - 4 Stages: 01 LEARN (Understand the concept.), 02 PRACTICE (Solve problems.),
 *   03 BUILD (Apply the skill.), 04 PROVE (Show your work.)
 * - Visual Structure: Not generic cards. Numbers, titles, short descriptions,
 *   thin dividers, small icons.
 * - Desktop: Horizontal editorial sequence.
 * - Mobile: Vertical sequence with connecting track.
 * - Interaction: Hover/focus on a stage reveals a small supporting visual
 *   (small coding interface preview, project interface preview, etc.).
 * - Motion: Subtle progressive line revelation, completely functional without animation.
 */
export function WhatIsAsci() {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(1) // Default to PRACTICE (stage 02) to showcase interactive code
  const activeStage = STAGES[activeStageIndex]

  return (
    <section
      aria-label="The ASCI Learning Philosophy"
      className="relative w-full py-20 sm:py-24 lg:py-28 2xl:py-32 bg-white dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border transition-colors"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* SECTION HEADER                                                   */}
        {/* ================================================================ */}
        <div className="max-w-[760px] 2xl:max-w-[840px] mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-action-sapphire">
              THE ASCI LEARNING LOOP
            </span>
          </div>

          <h2 className="font-ui text-[28px] xs:text-[34px] sm:text-[42px] lg:text-[46px] 2xl:text-[52px] font-bold tracking-[-0.025em] text-obsidian dark:text-pearl leading-[1.12]">
            Learning should lead to doing.
          </h2>

          <p className="mt-3.5 sm:mt-4 font-ui text-[15px] sm:text-[17px] 2xl:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            Passive tutorial consumption creates the illusion of understanding. True
            engineering capability is formed through an iterative four-step loop:
            understand foundational concepts, solve invariant-tested problems,
            build production systems, and prove your work with verifiable evidence.
          </p>
        </div>

        {/* ================================================================ */}
        {/* EDITORIAL PROGRESSION (HORIZONTAL DESKTOP, VERTICAL MOBILE)      */}
        {/* Thin dividers, numbers, titles, taglines, small icons            */}
        {/* ================================================================ */}
        <div className="relative">
          {/* Subtle Top Progressive Connecting Hairline on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-0 left-0 right-0 h-0.5 bg-pearl-border dark:bg-obsidian-border"
          >
            <div
              className="h-full bg-action-sapphire transition-all duration-300 ease-out"
              style={{
                width: `${((activeStageIndex + 1) / STAGES.length) * 100}%`,
              }}
            />
          </div>

          {/* Sequence Grid: 4 Columns with Thin Hairline Dividers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:divide-x divide-pearl-border dark:divide-obsidian-border border-t border-x border-pearl-border dark:border-obsidian-border rounded-t-[10px] overflow-hidden bg-white dark:bg-obsidian">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon
              const isActive = activeStageIndex === idx

              return (
                <div
                  key={stage.number}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveStageIndex(idx)}
                  onFocus={() => setActiveStageIndex(idx)}
                  onClick={() => setActiveStageIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setActiveStageIndex(idx)
                    }
                  }}
                  className={cn(
                    "group relative flex flex-col justify-between p-6 sm:p-7 text-left transition-colors duration-150 cursor-pointer",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-inset",
                    // Bottom border on mobile between stacked stages
                    idx < STAGES.length - 1 && "border-b lg:border-b-0 border-pearl-border dark:border-obsidian-border",
                    // Active surface tint
                    isActive
                      ? "bg-[#F8FAFC] dark:bg-obsidian-surface/80"
                      : "hover:bg-[#F8FAFC]/60 dark:hover:bg-obsidian-surface/40"
                  )}
                >
                  <div>
                    {/* Top Row: Monospace Stage Number + Small Functional Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={cn(
                          "font-mono text-[14px] font-bold tracking-[0.06em] [font-feature-settings:'tnum'_1] transition-colors",
                          isActive
                            ? "text-action-sapphire"
                            : "text-[#64748B] dark:text-[#94A3B8] group-hover:text-action-sapphire"
                        )}
                      >
                        {stage.number}
                      </span>

                      <div
                        className={cn(
                          "w-7 h-7 rounded-[6px] flex items-center justify-center border transition-colors",
                          isActive
                            ? "bg-action-sapphire/10 border-action-sapphire/30 text-action-sapphire"
                            : "bg-[#F1F5F9] dark:bg-[#111722] border-pearl-border dark:border-obsidian-border text-[#64748B] dark:text-[#94A3B8] group-hover:text-obsidian dark:group-hover:text-pearl"
                        )}
                        aria-hidden="true"
                      >
                        <Icon size={14} />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-ui text-[18px] sm:text-[19px] font-bold text-obsidian dark:text-pearl tracking-[-0.015em] mb-1">
                      {stage.title}
                    </h3>

                    {/* Tagline */}
                    <p className="font-ui text-[13.5px] font-semibold text-action-sapphire mb-3">
                      {stage.tagline}
                    </p>

                    {/* Short Description */}
                    <p className="font-ui text-[13.5px] sm:text-[14px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
                      {stage.description}
                    </p>
                  </div>

                  {/* Stage Footnote Action Indicator */}
                  <div className="mt-8 pt-4 border-t border-pearl-border/60 dark:border-obsidian-border/60 flex items-center justify-between text-[11px] font-mono">
                    <span
                      className={cn(
                        "uppercase tracking-[0.05em] font-medium transition-colors",
                        isActive ? "text-action-sapphire font-semibold" : "text-[#94A3B8] dark:text-[#64748B]"
                      )}
                    >
                      Stage {stage.number}
                    </span>

                    <span
                      className={cn(
                        "transition-transform duration-150 font-bold",
                        isActive
                          ? "text-action-sapphire translate-x-1"
                          : "text-[#CBD5E1] dark:text-[#334155] group-hover:text-action-sapphire"
                      )}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* ================================================================ */}
          {/* INTERACTION: CONTEXTUAL SUPPORTING PREVIEW WINDOW                */}
          {/* Dynamically reveals the supporting visual for the active stage   */}
          {/* ================================================================ */}
          <div className="rounded-b-[10px] bg-[#0B0E14] text-pearl border border-pearl-border dark:border-obsidian-border border-t-0 p-4 sm:p-5 transition-colors">
            {/* Header info row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#232D3F]">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] font-bold text-action-sapphire">
                  STAGE {activeStage.number} {"//"} {activeStage.title}
                </span>
                <span className="text-[#64748B] dark:text-[#64748B] hidden sm:inline">•</span>
                <span className="font-ui text-[13px] font-semibold text-pearl">
                  {activeStage.previewTitle}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-[11px]">
                <span className="flex items-center gap-1.5 text-action-sapphire font-semibold">
                  <Check size={13} className="stroke-[3]" aria-hidden="true" />
                  <span>{activeStage.previewStatus}</span>
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-[#334155]">•</span>
                <span className="[font-feature-settings:'tnum'_1] text-[#94A3B8] font-medium">
                  {activeStage.previewMetric}
                </span>
              </div>
            </div>

            {/* Code / Visual Interface Sandbox */}
            <pre
              tabIndex={0}
              role="region"
              aria-label={`${activeStage.title} supporting preview`}
              className="mt-3 text-[12px] font-mono leading-[1.65] text-[#CBD5E1] overflow-x-auto [font-feature-settings:'tnum'_1] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-action-sapphire/50 rounded-[4px] py-1"
            >
              <code>{activeStage.previewSnippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
