"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Sparkles, ArrowRight, CheckCircle2, RefreshCw } from "lucide-react"
import { cn } from "@/lib/utils"

interface RecommendationItem {
  id: string
  focusNext: string
  recommended: string
  estimated: string
  reason: string
  href: string
}

const SAMPLE_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: "dsa",
    focusNext: "Graph Traversal",
    recommended: "BFS + DFS Simulation",
    estimated: "25 min",
    reason: "Boundary-condition failure detected on cyclic edge cases in your last 3 test runs.",
    href: "/dsa",
  },
  {
    id: "systems",
    focusNext: "Crash Consistency",
    recommended: "Write-Ahead Log Flush Simulator",
    estimated: "30 min",
    reason: "Uncommitted dirty page invariant violated during simulated power-loss test suite.",
    href: "/system-design",
  },
  {
    id: "ai",
    focusNext: "Vector Indexing",
    recommended: "HNSW Hierarchical Graph Traversal",
    estimated: "20 min",
    reason: "Recall dropped below 95% on high-dimensional nearest neighbor queries.",
    href: "/ai-ml",
  },
]

/**
 * ============================================================================
 * PHASE 13 — AXEL (SUPPORTING CAPABILITY)
 * ============================================================================
 * Axel is a supporting capability, NOT the visual identity of ASCI.
 * Heading: Know what to work on next.
 * Visual:
 *   - Simple recommendation card
 *   - Spark icon
 *   - Small Sapphire accent
 *   - Clean typography
 *   - Technical metadata
 *   - Strictly NO: AI robot, face, orb, brain, neural wallpaper, floating chatbot.
 * Motion:
 *   - Recommendation enters with opacity & translateY: 10px.
 *   - Subtle interaction when recommendation changes.
 * Positioning:
 *   - Feels like an intelligent product feature, not the product itself.
 */
export function AxelGuidanceSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [isChanging, setIsChanging] = useState<boolean>(false)

  const activeRec = SAMPLE_RECOMMENDATIONS[activeIndex]

  const handleCycleRecommendation = () => {
    setIsChanging(true)
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SAMPLE_RECOMMENDATIONS.length)
      setIsChanging(false)
    }, 150)
  }

  return (
    <section
      id="axel"
      className="relative w-full py-20 sm:py-24 lg:py-28 2xl:py-32 bg-white dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 2xl:gap-20 items-center">
          {/* ============================================================ */}
          {/* LEFT: Restrained Product Feature Narrative (7 cols)          */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D6EFD]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0D6EFD]">
                DIAGNOSTIC GUIDANCE
              </span>
            </div>

            <h2 className="font-ui text-[28px] xs:text-[32px] sm:text-[38px] lg:text-[44px] 2xl:text-[50px] font-bold tracking-[-0.025em] text-[#0B0E14] dark:text-[#F8FAFC] leading-[1.12]">
              Know what to work on next.
            </h2>

            <p className="mt-3.5 sm:mt-4 font-ui text-[15px] sm:text-[17px] 2xl:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
              Axel operates as quiet diagnostic software. Rather than generating code or answers for
              you, it analyzes your test suite failures, compilation bottlenecks, and invariant
              violations to determine the exact technical concept to tackle next.
            </p>

            <div className="space-y-3 pt-2 font-ui text-[13.5px] sm:text-[14px] text-[#475569] dark:text-[#94A3B8]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#0D6EFD] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Identifies recurring boundary-condition mistakes across your submissions.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#0D6EFD] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Recommends interactive simulations before you attempt complex production capstones.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#0D6EFD] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Schedules targeted invariant reviews to ensure permanent algorithmic retention.</span>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT: Simple Recommendation Card (5 cols)                   */}
          {/* ============================================================ */}
          <div className="lg:col-span-5">
            <div className="max-w-[420px] mx-auto lg:ml-auto rounded-[10px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-[#111722] p-5 xs:p-6 sm:p-7 shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none flex flex-col justify-between">
              {/* Header with small spark icon & subtle Sapphire accent */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E2E8F0] dark:border-[#232D3F]">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-[4px] bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20" aria-hidden="true">
                    <Sparkles size={14} />
                  </div>
                  <span className="font-mono text-[13px] font-bold tracking-wider uppercase text-[#0B0E14] dark:text-[#F8FAFC]">
                    AXEL
                  </span>
                </div>
                
                {/* Interactive Diagnostic Cycle Control */}
                <button
                  type="button"
                  onClick={handleCycleRecommendation}
                  aria-label="Cycle to next diagnostic recommendation"
                  className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] hover:text-[#0D6EFD] flex items-center gap-1.5 transition-colors select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD] rounded-[4px] px-2 py-1 min-h-[44px]"
                  title="Simulate next telemetry event"
                >
                  <RefreshCw size={12} className={cn("transition-transform duration-200", isChanging && "rotate-180")} aria-hidden="true" />
                  <span>Next Diagnostic</span>
                </button>
              </div>

              {/* Context text */}
              <div className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] mb-3">
                Based on your progress:
              </div>

              {/* Recommendation Content with Entry Motion & Live Region Announcement */}
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={cn(
                  "space-y-3.5 transition-all duration-200 ease-out",
                  isChanging ? "opacity-0 translate-y-[10px]" : "opacity-100 translate-y-0"
                )}
              >
                {/* Focus next */}
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] block mb-1">
                    Focus next
                  </span>
                  <div className="font-ui text-[17px] font-bold text-[#0B0E14] dark:text-[#F8FAFC]">
                    {activeRec.focusNext}
                  </div>
                </div>

                {/* Recommended */}
                <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] block mb-1">
                    Recommended:
                  </span>
                  <div className="font-ui text-[14.5px] font-semibold text-[#0D6EFD]">
                    {activeRec.recommended}
                  </div>
                </div>

                {/* Estimated */}
                <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#64748B] dark:text-[#94A3B8]">Estimated:</span>
                  <span className="font-semibold text-[#0B0E14] dark:text-[#F8FAFC] [font-feature-settings:'tnum'_1]">
                    {activeRec.estimated}
                  </span>
                </div>

                {/* Technical Diagnostic Metadata */}
                <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] text-[10.5px] font-mono text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                  <span className="font-semibold text-[#475569] dark:text-[#CBD5E1]">Telemetry: </span>
                  {activeRec.reason}
                </div>
              </div>

              {/* [Start] Button */}
              <div className="mt-6 pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F]">
                <Link
                  href={activeRec.href}
                  aria-label={`Start recommended ${activeRec.recommended}`}
                  className={cn(
                    "w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[6px]",
                    "bg-[#0D6EFD] hover:bg-[#1C49C2] active:translate-y-[1px] text-white font-ui text-[13.5px] font-semibold",
                    "shadow-sm transition-all select-none cursor-pointer",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
                  )}
                >
                  <span>Start</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
