"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Play,
  Star,
  CheckCircle2,
  Terminal,
  Layers,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Award,
} from "lucide-react"
import { P1Container, P1Button, P1Badge } from "./shared"
import { TechBadge } from "./tech-logos"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY — PHASE 0 HERO EXPERIENCE
 * ============================================================================
 *
 * Rules Enforced:
 *   - Rule 01: Simple components, strong hierarchy, precise alignment.
 *              No floating jitter, no neon blobs, no excessive animations.
 *   - Rule 02: Master Container alignment (1280px / 1360px).
 *   - Rule 03: Strict 12-column grid (7 cols left, 5 cols right, 24px gap).
 *   - Rule 05: H1 56–72px typography scale.
 *   - Rule 06: Paragraph max-width strictly 560px.
 *   - Rule 11 & 12: Real technology logos inside 24-28px neutral containers.
 *   - Rule 18: Button system (Primary filled + Secondary outlined).
 */

const ease = [0.16, 1, 0.3, 1] as const

export function P1Hero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#262630]/60 bg-[#08080A] py-16 sm:py-20 lg:py-24">
      {/* Subtle architectural background grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <P1Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">

          {/* ════════════════════════════════════════════════════════════════
              LEFT COLUMN — 7 COLUMNS (Heading, Context, Actions, Proof)
              ════════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-7 flex flex-col justify-center">

            {/* Eyebrow Badge (Rule 14 & 22) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex items-center gap-2 mb-4 sm:mb-5"
            >
              <P1Badge variant="accent" dot>
                Career-Oriented Education
              </P1Badge>
              <span className="text-xs text-[#6B7280] font-medium hidden sm:inline">
                Verified Curricula &amp; Capstones
              </span>
            </motion.div>

            {/* Main Headline (Rule 05: H1 56–72px) */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease, delay: 0.05 }}
              className="text-3xl sm:text-5xl lg:text-[60px] font-bold tracking-tight text-white leading-[1.08]"
            >
              Learn Skills. Build Projects.{" "}
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#D946EF] bg-clip-text text-transparent">
                Get Career-Ready.
              </span>
            </motion.h1>

            {/* Hero Paragraph (Rule 06: max-width 560px) */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease, delay: 0.1 }}
              className="mt-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed max-w-[560px]"
            >
              Master high-demand engineering skills through structured roadmaps, interactive environments,
              and real-world production capstones designed for modern software roles.
            </motion.p>

            {/* Primary & Secondary Buttons (Rule 18) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <P1Button variant="primary" size="md" href="/courses">
                Explore Courses
                <ArrowRight className="w-4 h-4 ml-1" />
              </P1Button>
              <P1Button variant="secondary" size="md" href="/paths">
                <Layers className="w-4 h-4 text-[#9CA3AF]" />
                View Career Paths
              </P1Button>
            </motion.div>

            {/* Technology Logo Row (Rule 11 & 12: Real tech logos in controlled 24-28px surfaces) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease, delay: 0.2 }}
              className="mt-10 pt-8 border-t border-[#262630]/60 flex flex-col gap-3"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Core Technologies Covered
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <TechBadge name="Python" size="md" />
                <TechBadge name="React" size="md" />
                <TechBadge name="Next.js" size="md" />
                <TechBadge name="TypeScript" size="md" />
                <TechBadge name="Docker" size="md" />
                <TechBadge name="SQL" size="md" />
                <TechBadge name="AWS" size="md" />
              </div>
            </motion.div>

          </div>

          {/* ════════════════════════════════════════════════════════════════
              RIGHT COLUMN — 5 COLUMNS (Mathematically Aligned Workspace Card)
              ════════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.1 }}
              className="w-full bg-[#121217] border border-[#262630] rounded-2xl overflow-hidden shadow-sm"
            >
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#16161D] border-b border-[#262630]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]/60" />
                  <span className="ml-2 font-mono text-[11px] text-[#6B7280] font-medium">
                    asci-engine // production-build
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-[10px] font-mono text-[#10B981] uppercase tracking-wide">
                    Live Runner
                  </span>
                </div>
              </div>

              {/* Featured Course Preview Box (Rule 08 Internal Grid & Rule 10 16:9 ratio) */}
              <div className="p-5 flex flex-col">
                {/* 16:9 Thumbnail preview */}
                <div className="w-full aspect-[16/9] rounded-xl bg-gradient-to-br from-[#1C1C24] to-[#121217] border border-[#262630] relative overflow-hidden flex flex-col justify-between p-3.5">
                  <div className="flex items-center justify-between">
                    <P1Badge variant="accent" size="sm">
                      FEATURED
                    </P1Badge>
                    <span className="text-[11px] font-mono font-medium text-[#9CA3AF] bg-[#0B0B0F]/80 px-2 py-0.5 rounded-md border border-white/5">
                      48 Hours
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <TechBadge name="React" size="sm" showLabel={false} />
                      <TechBadge name="Next.js" size="sm" showLabel={false} />
                      <TechBadge name="TypeScript" size="sm" showLabel={false} />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white">
                      <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Course Title & Instructor */}
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-[#7C3AED] uppercase tracking-wider">
                      Full-Stack Architecture
                    </span>
                    <div className="flex items-center gap-1 text-xs font-medium text-[#E5E7EB]">
                      <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                      <span>4.9</span>
                      <span className="text-[#6B7280]">(12.4K)</span>
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-white leading-snug line-clamp-1">
                    Production Full-Stack React 19 &amp; Next.js 15
                  </h3>

                  <p className="text-xs text-[#9CA3AF] mt-1.5 line-clamp-2 leading-relaxed">
                    Build production systems with server actions, real-time pipelines, and cloud database optimization.
                  </p>
                </div>

                {/* Telemetry / Trust Grid */}
                <div className="mt-5 pt-4 border-t border-[#262630] grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-[#262630]/60">
                    <div className="text-sm font-bold text-white font-mono">50K+</div>
                    <div className="text-[10px] text-[#6B7280] mt-0.5">Learners</div>
                  </div>
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-[#262630]/60">
                    <div className="text-sm font-bold text-white font-mono">200+</div>
                    <div className="text-[10px] text-[#6B7280] mt-0.5">Projects</div>
                  </div>
                  <div className="p-2 rounded-lg bg-white/[0.02] border border-[#262630]/60">
                    <div className="text-sm font-bold text-[#10B981] font-mono">94%</div>
                    <div className="text-[10px] text-[#6B7280] mt-0.5">Placement</div>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-4">
                  <Link
                    href="/courses"
                    className="w-full flex items-center justify-center gap-2 h-10 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-semibold border border-[#262630] hover:border-[#3E3E4C] transition-colors"
                  >
                    <span>Inspect Course Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </P1Container>
    </section>
  )
}
