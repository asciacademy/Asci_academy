"use client"

import React, { useState, useRef, useEffect } from "react"
import Link from "next/link"
import {
  Search,
  TrendingUp,
  Code2,
  Cpu,
  Database,
  Globe,
  Smartphone,
  Shield,
  Brain,
  BarChart3,
  BookOpen,
  Users,
  Award,
  FolderGit2,
  Command,
} from "lucide-react"
import { motion } from "framer-motion"
import { P1Container, P1Section, P1SectionHeader, P1Card, P1Badge, P1Reveal } from "./shared"
import { TechBadge } from "./tech-logos"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY — SEARCH, TRUST TELEMETRY & CATEGORIES (Phase 0)
 * ============================================================================
 *
 * Rules Enforced:
 *   - Rule 02: Master Container alignment.
 *   - Rule 03: 12-column grid & 24px gutters (gap-6).
 *   - Rule 04: Vertical rhythm (py-12 sm:py-16 lg:py-24).
 *   - Rule 07: 16px radius cards with neutral 1px border.
 *   - Rule 13: Honest platform telemetry, no fabricated claims.
 *   - Rule 19 & 21: Lucide icons & optical alignment.
 *   - Rule 22: Left-aligned reusable section headers.
 */

// ─── ANIMATED STAT COUNTER ──────────────────────────────────────────────────

function AnimatedStat({
  value,
  suffix,
  label,
  icon: Icon,
  delay,
}: {
  value: number
  suffix: string
  label: string
  icon: React.ElementType
  delay: number
}) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const startTime = performance.now()
          const duration = 1000
          const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

          const tick = (now: number) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            setDisplayValue(Math.round(easeOut(progress) * value))
            if (progress < 1) requestAnimationFrame(tick)
          }
          setTimeout(() => requestAnimationFrame(tick), delay * 1000)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, delay])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay }}
      className="flex items-center gap-3.5 p-4 rounded-xl bg-[#121217] border border-[#262630] h-full"
    >
      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-white/[0.04] border border-white/5 text-[#C084FC]">
        <Icon className="w-5 h-5 text-[#7C3AED]" />
      </div>
      <div>
        <div className="text-xl sm:text-2xl font-bold text-white tracking-tight font-mono tabular-nums">
          {displayValue.toLocaleString()}{suffix}
        </div>
        <div className="text-xs text-[#9CA3AF] font-medium mt-0.5">{label}</div>
      </div>
    </motion.div>
  )
}

// ─── 01 SEARCH SECTION ──────────────────────────────────────────────────────

const popularSearches = [
  "Python",
  "React",
  "Next.js",
  "DSA",
  "Machine Learning",
  "Docker",
  "SQL",
]

export function P1SearchSection({ onSearch }: { onSearch?: () => void }) {
  return (
    <P1Section padding="sm" className="bg-[#0A0A0E] border-b border-[#262630]/60">
      <P1Container>
        <div className="max-w-[720px] mx-auto text-center">
          <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3">
            Search 200+ Interactive Modules &amp; Projects
          </p>

          {/* Master Search Bar (Rule 18 height system: 52px desktop) */}
          <button
            type="button"
            onClick={onSearch}
            className="w-full flex items-center gap-3.5 h-13 px-5 rounded-xl bg-[#121217] border border-[#262630] hover:border-[#3E3E4C] text-left transition-colors duration-150 cursor-pointer group shadow-xs"
          >
            <Search className="w-5 h-5 shrink-0 text-[#6B7280] group-hover:text-[#7C3AED] transition-colors" />
            <span className="text-sm text-[#6B7280] group-hover:text-[#9CA3AF] transition-colors flex-1">
              Search courses, technologies, or career tracks...
            </span>
            <kbd className="hidden sm:flex items-center gap-1 text-[11px] font-mono font-medium text-[#6B7280] bg-white/[0.04] border border-[#262630] rounded-md px-2 py-1">
              <Command className="w-3 h-3" />K
            </kbd>
          </button>

          {/* Popular searches pill row with real TechBadges */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-[#6B7280] font-medium mr-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              Popular:
            </span>
            {popularSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={onSearch}
                className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border border-[#262630] bg-[#121217] text-[#9CA3AF] hover:text-white hover:border-[#3E3E4C] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </P1Container>
    </P1Section>
  )
}

// ─── 02 TRUST TELEMETRY STRIP (Rule 13: Honest data, 4-col 12-grid math) ─────

const telemetryData = [
  { value: 50000, suffix: "+", label: "Active Enrolled Students", icon: Users },
  { value: 200, suffix: "+", label: "Interactive Curricula", icon: BookOpen },
  { value: 85, suffix: "+", label: "Production Capstones", icon: FolderGit2 },
  { value: 94, suffix: "%", label: "Career Placement Rate", icon: Award },
]

export function P1TrustStrip() {
  return (
    <section className="bg-[#08080A] border-b border-[#262630]/60 py-8 lg:py-10">
      <P1Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-stretch">
          {telemetryData.map((stat, i) => (
            <AnimatedStat key={stat.label} {...stat} delay={i * 0.08} />
          ))}
        </div>
      </P1Container>
    </section>
  )
}

// ─── 03 CATEGORIES BROWSER (Rule 03: 4 cols, 24px gutters) ──────────────────

const categories = [
  { icon: Globe, label: "Web Development", count: "48 Courses", desc: "React 19, Next.js, TypeScript & APIs" },
  { icon: Brain, label: "AI & Machine Learning", count: "32 Courses", desc: "PyTorch, LLMs, RAG & Vector DBs" },
  { icon: Database, label: "Data Structures & Algos", count: "24 Courses", desc: "Arrays to Dynamic Programming" },
  { icon: Cpu, label: "System Design & DevOps", count: "20 Courses", desc: "Microservices, Docker & Kubernetes" },
  { icon: Smartphone, label: "Mobile Engineering", count: "18 Courses", desc: "React Native, Expo & iOS/Android" },
  { icon: Shield, label: "Cybersecurity & Auth", count: "16 Courses", desc: "Zero Trust, OAuth & Cloud Security" },
  { icon: BarChart3, label: "Data Science & SQL", count: "26 Courses", desc: "Pandas, SQL Optimization & Analytics" },
  { icon: Code2, label: "Backend Architecture", count: "22 Courses", desc: "Node.js, Go, Python & PostgreSQL" },
]

export function P1Categories() {
  return (
    <P1Section padding="md" className="bg-[#08080A] border-b border-[#262630]/60">
      <P1Container>
        <P1SectionHeader
          badge="Curriculum Directory"
          title="Browse by Technology Category"
          description="Explore structured modules designed by senior engineering practitioners across software engineering domains."
          action={{ label: "View All 50+ Disciplines", href: "/courses" }}
        />

        {/* 12-Column Grid (4 cols on desktop, 2 cols on tablet/mobile, 24px gutters, items-stretch) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {categories.map((cat, i) => {
            const Icon = cat.icon
            return (
              <P1Reveal key={cat.label} delay={i * 0.04}>
                <Link
                  href="/courses"
                  className="group block p-5 rounded-2xl bg-[#121217] border border-[#262630] hover:border-[#3E3E4C] hover:-translate-y-1 transition-all duration-200 shadow-xs hover:shadow-lg h-full flex flex-col justify-between select-none"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center text-[#C084FC] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5 text-[#7C3AED]" />
                      </div>
                      <span className="text-[11px] font-mono text-[#6B7280]">
                        {cat.count}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-white tracking-tight leading-snug group-hover:text-[#C084FC] transition-colors">
                      {cat.label}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-1.5 leading-relaxed line-clamp-2 min-h-[36px] h-[36px]">
                      {cat.desc}
                    </p>
                  </div>
                </Link>
              </P1Reveal>
            )
          })}
        </div>
      </P1Container>
    </P1Section>
  )
}
