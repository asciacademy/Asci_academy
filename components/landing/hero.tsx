import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  Play,
  Check,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { HeroCodeEditor } from "@/components/landing/hero-code-editor"

/**
 * ============================================================================
 * ASCI ACADEMY HERO SECTION (RSC & LCP ACCELERATED)
 * ============================================================================
 * Design Principles:
 * - Simple, calm, and uncluttered
 * - Primary User Task: Understand ASCI within seconds
 * - Left: Eyebrow, Chosen Headline ("Build your engineering foundation."),
 *         Concise supporting copy, Primary CTA ("Start Learning →"),
 *         Secondary CTA ("Explore Curriculum"), Capability row (DSA, AI / ML, SYSTEM DESIGN, PROJECTS)
 *         Zero fake statistics, zero banned marketing buzzwords.
 * - Right: Realistic ASCI learning interface showing course title, lesson navigation,
 *          lesson content, code/editor region, progress, and exercise assertions.
 *          Subtle border, subtle depth, clean browser frame, small Sapphire accents.
 *          Zero robots, zero 3D mascots, zero AI brains, zero glowing spheres.
 * - Mobile: Content first, CTA second, Product visual third (single column reflow).
 * - Performance: Server Component rendering. Compositor CSS animation ensures LCP
 *   is painted in the first frame with 0ms JavaScript hydration blocking.
 */
export function LandingHero() {
  return (
    <section className="relative w-full py-14 sm:py-18 lg:py-24 2xl:py-28 bg-pearl dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border transition-colors overflow-hidden">
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 xl:gap-14 2xl:gap-16 items-center">
          {/* ================================================================ */}
          {/* LEFT COLUMN: EDITORIAL CONTENT & ACTION (Cols 1–5 / 1–6)         */}
          {/* Performance: Animate via compositor CSS keyframes (LCP 0ms wait) */}
          {/* ================================================================ */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start animate-hero-lcp">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
              <span className="font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.08em] font-semibold text-action-sapphire">
                ASCI ACADEMY
              </span>
            </div>

            {/* Final Chosen Headline (Responsive scale: 30px mobile, 40px tablet, 52px desktop, 58px 1440+) */}
            <h1 className="font-ui text-[30px] xs:text-[34px] sm:text-[42px] lg:text-[50px] 2xl:text-[58px] font-bold tracking-[-0.03em] leading-[1.12] sm:leading-[1.08] text-obsidian dark:text-pearl">
              Build your engineering foundation.
            </h1>

            {/* Concise Supporting Paragraph (Free of marketing buzzwords, 2-3 lines) */}
            <p className="mt-3.5 sm:mt-5 font-ui text-[14.5px] xs:text-[15.5px] sm:text-[17px] 2xl:text-[18px] leading-[1.6] text-[#475569] dark:text-[#94A3B8] max-w-[500px] 2xl:max-w-[540px]">
              A practical computer science academy to learn data structures,
              systems architecture, and production engineering through hands-on code
              and compiler verification.
            </p>

            {/* CTA Button Pair: Primary visually dominates */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href="/courses"
                className={cn(
                  "inline-flex items-center justify-center gap-2 min-h-[48px] px-6 text-[14px] font-ui font-semibold rounded-[10px]",
                  "bg-action-sapphire hover:bg-brand-sapphire text-white shadow-[0_1px_2px_rgba(0,115,230,0.2)] transition-all duration-150 ease-out",
                  "hover:-translate-y-[1px] active:scale-[0.98]",
                  "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian"
                )}
              >
                <span>Start Learning</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                href="#curriculum"
                className={cn(
                  "inline-flex items-center justify-center min-h-[48px] px-5 text-[14px] font-ui font-medium rounded-[10px]",
                  "bg-white hover:bg-pearl text-obsidian border border-pearl-border",
                  "dark:bg-obsidian-surface dark:hover:bg-[#18212F] dark:text-pearl dark:border-obsidian-border",
                  "transition-all duration-150 ease-out",
                  "hover:-translate-y-[1px] active:scale-[0.98]",
                  "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian"
                )}
              >
                Explore Curriculum
              </Link>
            </div>

            {/* Small Capability Row (Under CTA, zero fake metrics) */}
            <div className="mt-7 sm:mt-10 pt-5 sm:pt-6 border-t border-pearl-border/80 dark:border-obsidian-border/80 w-full max-w-[480px]">
              <div className="flex flex-wrap items-center justify-between gap-y-1.5 text-[10.5px] xs:text-[11px] font-mono tracking-[0.05em] text-[#64748B] dark:text-[#94A3B8] uppercase">
                <span className="font-semibold text-obsidian dark:text-pearl">DSA</span>
                <span className="text-[#CBD5E1] dark:text-[#334155]">•</span>
                <span className="font-semibold text-obsidian dark:text-pearl">AI / ML</span>
                <span className="text-[#CBD5E1] dark:text-[#334155]">•</span>
                <span className="font-semibold text-obsidian dark:text-pearl">SYSTEM DESIGN</span>
                <span className="text-[#CBD5E1] dark:text-[#334155]">•</span>
                <span className="font-semibold text-obsidian dark:text-pearl">PROJECTS</span>
              </div>
            </div>
          </div>

          {/* ================================================================ */}
          {/* RIGHT COLUMN: REALISTIC ASCI LEARNING INTERFACE (Cols 7–12)      */}
          {/* Subtle Perspective, Small Shadow, Restrained Sapphire Glow       */}
          {/* ================================================================ */}
          <div className="lg:col-span-6 xl:col-span-7 mt-4 lg:mt-0 animate-hero-preview [perspective:1400px]">
            <div className="relative group">
              {/* Realistic Product Frame with Subtle Perspective Tilt */}
              <div className="rounded-[10px] border border-pearl-border dark:border-obsidian-border bg-white dark:bg-obsidian-surface shadow-[0_4px_20px_-4px_rgba(0,115,230,0.06),0_1px_4px_rgba(11,14,20,0.03)] dark:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.5)] overflow-hidden transition-transform duration-300 lg:[transform:rotateX(1deg)_rotateY(-1.5deg)] lg:group-hover:[transform:rotateX(0deg)_rotateY(0deg)]">
                {/* 1. Clean Browser Frame Window Header */}
                <div className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
                  </div>
                  <div className="px-3 py-0.5 rounded-[4px] bg-white dark:bg-obsidian-surface border border-pearl-border/80 dark:border-obsidian-border/80 font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] tracking-tight truncate max-w-[160px] xs:max-w-[220px] sm:max-w-[280px]">
                    asci.academy/courses/systems-c/module-03/arena-allocator
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-action-sapphire">
                    <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
                    <span className="hidden sm:inline">COMPILER: READY</span>
                  </div>
                </div>

              {/* 2. Course Subheader & Progress */}
              <div className="px-5 py-3 border-b border-pearl-border dark:border-obsidian-border bg-white dark:bg-obsidian-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-action-sapphire font-semibold block">
                    COURSE: SYSTEMS PROGRAMMING IN C
                  </span>
                  <div className="font-ui text-[15px] font-semibold text-obsidian dark:text-pearl tracking-[-0.01em]">
                    Module 03: Memory Management &amp; Paging
                  </div>
                </div>

                {/* Real Progress Indicator */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="flex flex-col items-end">
                    <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8] font-medium [font-feature-settings:'tnum'_1]">
                      68% Completed
                    </span>
                    <span className="font-mono text-[9px] text-[#94A3B8] dark:text-[#64748B] uppercase">
                      4 / 6 Lessons
                    </span>
                  </div>
                  <div className="w-18 h-1.5 rounded-full bg-[#E2E8F0] dark:bg-obsidian overflow-hidden">
                    <div className="w-[68%] h-full bg-action-sapphire rounded-full" />
                  </div>
                </div>
              </div>

              {/* 3. Product Workspace: Lesson Navigation + Code Editor + Exercise */}
              {/* Mobile Active Lesson Status Bar (< md) */}
              <div className="md:hidden px-4 py-2 bg-[#F8FAFC]/90 dark:bg-obsidian/70 border-b border-pearl-border dark:border-obsidian-border flex items-center justify-between font-mono text-[10.5px]">
                <div className="flex items-center gap-1.5 text-action-sapphire font-semibold truncate">
                  <Play size={10} className="fill-action-sapphire shrink-0" />
                  <span className="truncate">04. Arena Allocator Invariants</span>
                </div>
                <span className="text-[#64748B] dark:text-[#94A3B8] shrink-0 ml-2">
                  Lesson 4/6
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[340px]">
                {/* Lesson Navigation & Micro Content (5 of 12) - Visible on tablet and desktop */}
                <div className="hidden md:flex md:col-span-5 border-b md:border-b-0 md:border-r border-pearl-border dark:border-obsidian-border bg-[#F8FAFC]/60 dark:bg-obsidian/40 p-4 flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#94A3B8] dark:text-[#64748B] font-semibold mb-2.5 block">
                      LESSON SEQUENCE
                    </span>

                    <div className="space-y-1 font-ui text-[12px]">
                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-[6px] text-[#64748B] dark:text-[#94A3B8]">
                        <Check size={13} className="text-action-sapphire shrink-0" />
                        <span className="truncate">01. Virtual Memory Layout</span>
                      </div>

                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-[6px] text-[#64748B] dark:text-[#94A3B8]">
                        <Check size={13} className="text-action-sapphire shrink-0" />
                        <span className="truncate">02. 8-Byte Word Alignment</span>
                      </div>

                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-[6px] text-[#64748B] dark:text-[#94A3B8]">
                        <Check size={13} className="text-action-sapphire shrink-0" />
                        <span className="truncate">03. Pointer Arithmetic &amp; Casts</span>
                      </div>

                      {/* Active Lesson */}
                      <div className="flex items-center gap-2 px-2.5 py-2 rounded-[6px] bg-action-sapphire/10 text-action-sapphire font-semibold border border-action-sapphire/20">
                        <Play size={12} className="fill-action-sapphire shrink-0" />
                        <span className="truncate">04. Arena Allocator Invariants</span>
                      </div>

                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-[6px] text-[#94A3B8] dark:text-[#64748B]">
                        <span className="w-3 h-3 rounded-full border border-pearl-border dark:border-obsidian-border shrink-0" />
                        <span className="truncate">05. Free Lists &amp; Fragmentation</span>
                      </div>
                    </div>
                  </div>

                  {/* Lesson Content Callout */}
                  <div className="mt-4 pt-3 border-t border-pearl-border dark:border-obsidian-border">
                    <span className="font-mono text-[9px] uppercase tracking-[0.05em] text-action-sapphire font-semibold block mb-1">
                      CORE CONCEPT
                    </span>
                    <p className="font-ui text-[11px] leading-[1.45] text-[#475569] dark:text-[#94A3B8]">
                      Pre-allocate contiguous memory once. Bump an internal offset
                      pointer for $O(1)$ allocations with zero fragmentation.
                    </p>
                  </div>
                </div>

                {/* Code / Editor Region & Exercise Assertions (7 of 12) - Client Interactive Sub-Component */}
                <HeroCodeEditor />
              </div>
            </div>
          </div>
        </div>

        </div>
      </div>
    </section>
  )
}
