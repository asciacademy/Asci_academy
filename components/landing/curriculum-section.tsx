"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, Check } from "lucide-react"
import { TechnologyLogo, TechnologyKey } from "@/components/landing/design-system/technology-logo"
import { cn } from "@/lib/utils"

export interface CurriculumTrack {
  number: string
  title: string
  subtitle: string
  description: string
  topics: string[]
  logos: TechnologyKey[]
  moduleInfo: string
  level: string
  href: string
  layoutType: "large" | "medium" | "featured"
}

const CURRICULUM_TRACKS: CurriculumTrack[] = [
  // 01 — PROGRAMMING
  {
    number: "01",
    title: "PROGRAMMING",
    subtitle: "Language Runtimes & Foundational Syntax",
    description:
      "Master memory mental models, type safety, asynchronous idioms, and local version control across primary industry runtime languages.",
    topics: ["Python", "Java", "JavaScript", "TypeScript", "Git"],
    logos: ["python", "java", "javascript", "typescript", "git"],
    moduleInfo: "18 Modules • 142 Lessons",
    level: "Beginner to Intermediate",
    href: "/courses",
    layoutType: "large",
  },

  // 02 — COMPUTER SCIENCE
  {
    number: "02",
    title: "COMPUTER SCIENCE",
    subtitle: "Core Invariants & Systems Theory",
    description:
      "Understand algorithmic complexity, deterministic relational indexing, process scheduling, and socket protocols from first principles.",
    topics: ["DSA", "DBMS", "Operating Systems", "Computer Networks", "OOP"],
    logos: ["cpp", "c", "linux"],
    moduleInfo: "52 Modules • 474 Katas",
    level: "Foundational & Core",
    href: "/dsa",
    layoutType: "medium",
  },

  // 03 — SOFTWARE ENGINEERING
  {
    number: "03",
    title: "SOFTWARE ENGINEERING",
    subtitle: "Full-Stack & Cloud Architecture",
    description:
      "Engineer production web applications with resilient reactive frontends, concurrent backend services, relational persistence, and cloud infrastructure.",
    topics: ["Frontend", "Backend", "APIs", "Databases", "Cloud"],
    logos: ["react", "nodejs", "postgresql", "aws"],
    moduleInfo: "38 Modules • Production Capstones",
    level: "Intermediate to Advanced",
    href: "/courses",
    layoutType: "medium",
  },

  // 04 — ADVANCED ENGINEERING
  {
    number: "04",
    title: "ADVANCED ENGINEERING",
    subtitle: "Distributed Systems & Scalability",
    description:
      "Design fault-tolerant distributed systems, Raft consensus protocols, write-ahead logs, cache invalidation, and horizontally partitioned storage.",
    topics: ["System Design", "Distributed Systems", "Microservices", "Scalability"],
    logos: ["go", "docker", "kubernetes", "redis"],
    moduleInfo: "26 Modules • Architecture Teardowns",
    level: "Advanced & Staff Level",
    href: "/courses#systems",
    layoutType: "large",
  },

  // 05 — AI
  {
    number: "05",
    title: "AI",
    subtitle: "Vector Systems, RAG & Autonomous Agents",
    description:
      "Build production AI systems from embeddings and dense-sparse hybrid vector search up to tool-augmented agents using Model Context Protocol (MCP).",
    topics: [
      "Machine Learning",
      "Deep Learning",
      "LLMs",
      "Generative AI",
      "RAG",
      "AI Agents",
      "MCP",
    ],
    logos: ["python", "pytorch", "fastapi"],
    moduleInfo: "23 Modules • Active RAG Pipelines",
    level: "Advanced & Applied",
    href: "/courses#ai",
    layoutType: "featured",
  },
]

/**
 * ============================================================================
 * PHASE 08 — CURRICULUM DISCOVERY SECTION
 * ============================================================================
 * Specifications:
 * - Heading: "From fundamentals to advanced engineering."
 * - 5 Distinct Categories:
 *   01 PROGRAMMING (Python, Java, JavaScript, TypeScript, Git)
 *   02 COMPUTER SCIENCE (DSA, DBMS, Operating Systems, Computer Networks, OOP)
 *   03 SOFTWARE ENGINEERING (Frontend, Backend, APIs, Databases, Cloud)
 *   04 ADVANCED ENGINEERING (System Design, Distributed Systems, Microservices, Scalability)
 *   05 AI (Machine Learning, Deep Learning, LLMs, Generative AI, RAG, AI Agents, MCP)
 * - Desktop: Asymmetric editorial composition:
 *   Row 1: Large (7 cols) + Small (5 cols)
 *   Row 2: Small (5 cols) + Large (7 cols)
 *   Row 3: Full-width Featured AI (12 cols)
 * - Mobile: Vertical stack with collapsible/expandable topic groups.
 * - Interaction: Hover border transition, small logo emphasis, arrow movement.
 */
export function CurriculumSection() {
  const [progTrack, csTrack, seTrack, advTrack, aiTrack] = CURRICULUM_TRACKS

  return (
    <section
      id="curriculum"
      aria-label="ASCI Engineering Curriculum Matrix"
      className="relative w-full py-20 sm:py-24 lg:py-28 2xl:py-32 bg-white dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border transition-colors select-none"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* SECTION HEADER                                                   */}
        {/* ================================================================ */}
        <div className="max-w-[760px] 2xl:max-w-[840px] mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-action-sapphire">
              CURRICULUM DIRECTORY
            </span>
          </div>

          <h2 className="font-ui text-[28px] xs:text-[34px] sm:text-[42px] lg:text-[46px] 2xl:text-[52px] font-bold tracking-[-0.025em] text-obsidian dark:text-pearl leading-[1.12]">
            From fundamentals to advanced engineering.
          </h2>

          <p className="mt-3.5 sm:mt-4 font-ui text-[15px] sm:text-[17px] 2xl:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            A structured engineering curriculum spanning programming foundations,
            core computer science, systems architecture, and production AI.
          </p>
        </div>

        {/* ================================================================ */}
        {/* EDITORIAL ASYMMETRIC GRID                                        */}
        {/* Row 1: Large (7 cols) + Small (5 cols)                           */}
        {/* Row 2: Small (5 cols) + Large (7 cols)                           */}
        {/* Row 3: Full-width Showcase (12 cols)                             */}
        {/* ================================================================ */}
        <div className="rounded-[12px] border border-pearl-border dark:border-obsidian-border bg-white dark:bg-obsidian-surface overflow-hidden divide-y divide-pearl-border dark:divide-obsidian-border">
          {/* ── ROW 1: 01 PROGRAMMING (Large 7) & 02 COMPUTER SCIENCE (Small 5) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-pearl-border dark:divide-obsidian-border">
            <div className="lg:col-span-7">
              <CurriculumCard track={progTrack} isLarge />
            </div>
            <div className="lg:col-span-5">
              <CurriculumCard track={csTrack} />
            </div>
          </div>

          {/* ── ROW 2: 03 SOFTWARE ENGINEERING (Small 5) & 04 ADVANCED ENGINEERING (Large 7) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-pearl-border dark:divide-obsidian-border">
            <div className="lg:col-span-5">
              <CurriculumCard track={seTrack} />
            </div>
            <div className="lg:col-span-7">
              <CurriculumCard track={advTrack} isLarge />
            </div>
          </div>

          {/* ── ROW 3: 05 AI (Showcase 12 cols) ── */}
          <div className="w-full">
            <CurriculumCard track={aiTrack} isFeatured />
          </div>
        </div>

        {/* Bottom Catalog Action Bar */}
        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-pearl-border dark:border-obsidian-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-y-1 font-mono text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
            <span className="font-semibold text-obsidian dark:text-pearl">CURRICULUM TRACKS</span>
            <span className="mx-2 text-[#CBD5E1] dark:text-[#334155]">•</span>
            <span>STRUCTURED MODULES</span>
            <span className="mx-2 text-[#CBD5E1] dark:text-[#334155]">•</span>
            <span>FOUNDATIONAL TO ADVANCED</span>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-2 font-ui text-[13.5px] font-semibold text-action-sapphire hover:text-brand-sapphire transition-colors group px-2 py-1"
          >
            <span>Explore Complete Curriculum Directory</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-150" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/**
 * ============================================================================
 * INDIVIDUAL CURRICULUM DISCIPLINE CARD
 * ============================================================================
 * Anatomical consistency:
 * - Number (01-05)
 * - Title & Subtitle
 * - Description
 * - Logo Cluster (subdued default, brand colors on hover)
 * - Topic List (expandable on mobile)
 * - Module Information Badge
 * - Explore CTA with animated arrow
 */
function CurriculumCard({
  track,
  isLarge = false,
  isFeatured = false,
}: {
  track: CurriculumTrack
  isLarge?: boolean
  isFeatured?: boolean
}) {
  const [mobileExpanded, setMobileExpanded] = useState(false)

  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between p-5 xs:p-6 sm:p-7 lg:p-8 2xl:p-9 transition-colors duration-150 ease-out",
        "bg-white hover:bg-[#F8FAFC]/80 dark:bg-obsidian-surface dark:hover:bg-[#141B26]"
      )}
    >
      <div>
        {/* Top Header Row: Category Number, Title & Module Information */}
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 sm:gap-3 mb-4 pb-3.5 border-b border-pearl-border/80 dark:border-obsidian-border/80">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[14px] font-bold text-action-sapphire [font-feature-settings:'tnum'_1]">
              {track.number}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] font-bold text-obsidian dark:text-pearl">
              {track.title}
            </span>
          </div>

          {/* Module Information Badge */}
          <span className="font-mono text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-obsidian text-[#475569] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border font-medium [font-feature-settings:'tnum'_1] self-start xs:self-auto">
            {track.moduleInfo}
          </span>
        </div>

        {/* Card Title & Subtitle */}
        <h3
          className={cn(
            "font-ui font-bold text-obsidian dark:text-pearl tracking-[-0.015em] leading-[1.25] group-hover:text-action-sapphire transition-colors",
            isFeatured ? "text-[22px] sm:text-[24px]" : isLarge ? "text-[20px] sm:text-[22px]" : "text-[18px] sm:text-[19px]"
          )}
        >
          {track.subtitle}
        </h3>

        {/* Short Description */}
        <p className="mt-2.5 font-ui text-[13.5px] sm:text-[14px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
          {track.description}
        </p>

        {/* Logo Cluster (Small, clean, non-decorative toolchains) */}
        <div className="mt-5 pt-3 border-t border-pearl-border/60 dark:border-obsidian-border/60">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#94A3B8] dark:text-[#64748B] font-semibold">
              TOOLCHAINS &amp; RUNTIMES
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {track.logos.map((logoKey) => (
              <div
                key={logoKey}
                className="w-7 h-7 rounded-[6px] bg-[#F8FAFC] dark:bg-obsidian border border-pearl-border dark:border-obsidian-border flex items-center justify-center p-1 filter grayscale opacity-75 dark:opacity-65 transition-all duration-200 group-hover:grayscale-0 group-hover:opacity-100"
              >
                <TechnologyLogo name={logoKey} size="sm" variant="interactive" />
              </div>
            ))}
          </div>
        </div>

        {/* Topic List (Desktop: fully visible / Mobile: interactive expand/collapse toggle) */}
        <div className="mt-5">
          {/* Mobile Accordion Toggle */}
          <button
            type="button"
            id={`curriculum-toggle-${track.number}`}
            aria-expanded={mobileExpanded}
            aria-controls={`curriculum-topics-${track.number}`}
            onClick={() => setMobileExpanded(!mobileExpanded)}
            className="sm:hidden w-full flex items-center justify-between py-2.5 min-h-[44px] text-[12.5px] font-mono text-action-sapphire font-semibold border-y border-pearl-border/60 dark:border-obsidian-border/60 mb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire rounded-[4px]"
          >
            <span>{mobileExpanded ? "Hide Topics" : `View ${track.topics.length} Covered Topics`}</span>
            <ChevronDown size={14} className={cn("transition-transform duration-150", mobileExpanded && "rotate-180")} aria-hidden="true" />
          </button>

          <div
            id={`curriculum-topics-${track.number}`}
            role="region"
            aria-labelledby={`curriculum-toggle-${track.number}`}
            className={cn(
              "space-y-1.5 transition-all duration-200",
              "hidden sm:block",
              mobileExpanded && "block!"
            )}
          >
            <div className={cn(
              "grid gap-1.5",
              isFeatured ? "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7" : isLarge ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
            )}>
              {track.topics.map((topic) => (
                <div
                  key={topic}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] bg-[#F8FAFC] dark:bg-obsidian/60 border border-pearl-border/60 dark:border-obsidian-border/60 text-[12px] text-[#334155] dark:text-[#CBD5E1]"
                >
                  <Check size={11} className="text-action-sapphire shrink-0" />
                  <span className="font-ui font-medium truncate">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer: Level Metadata + Explore CTA */}
      <div className="mt-7 pt-4 border-t border-pearl-border/80 dark:border-obsidian-border/80 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#64748B] dark:text-[#94A3B8]">
          {track.level}
        </span>

        <Link
          href={track.href}
          aria-label={`Explore ${track.title} curriculum`}
          className="inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold text-action-sapphire hover:text-brand-sapphire transition-colors group/cta px-2 py-1 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
        >
          <span>Explore</span>
          <ArrowRight
            size={13}
            className="group-hover/cta:translate-x-1 transition-transform duration-150 ease-out"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  )
}
