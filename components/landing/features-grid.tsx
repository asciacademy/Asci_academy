"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import type { Variants } from "framer-motion"
import {
  Bot,
  Terminal,
  Code2,
  Users,
  Boxes,
  Trophy,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Cpu,
} from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"
import { cn } from "@/lib/utils"

export interface FeatureItem {
  id: string
  title: string
  description: string
  pill: string
  icon: React.ReactNode
  accentColor: "blue" | "gold"
  actionLabel: string
  href: string
}

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: "ai-mentor",
    title: "AI Mentor Support",
    description: "Get instant Socratic hints, step-by-step reasoning, and debugging guidance from Axel without copy-paste spoon-feeding.",
    pill: "24/7 Socratic Guidance",
    icon: <Bot className="w-5 h-5 text-[#0D6EFD] dark:text-[#38BDF8]" />,
    accentColor: "blue",
    actionLabel: "Ask AI Mentor",
    href: "#ai-companion",
  },
  {
    id: "practice-simple",
    title: "Practice Made Simple",
    description: "Master algorithmic patterns and data structures through bite-sized challenges with automated test-suite verification.",
    pill: "400+ Handcrafted Katas",
    icon: <Code2 className="w-5 h-5 text-[#F59E0B]" />,
    accentColor: "gold",
    actionLabel: "Start Practice",
    href: "#compiler-playground",
  },
  {
    id: "browser-compiler",
    title: "In-Browser Sandbox & Compiler",
    description: "Zero local installation required. Compile and execute TypeScript, Python, Go, and Rust in a low-latency edge runtime.",
    pill: "Edge Runtime • 30+ Techs",
    icon: <Terminal className="w-5 h-5 text-[#0D6EFD] dark:text-[#38BDF8]" />,
    accentColor: "blue",
    actionLabel: "Explore Compiler",
    href: "#compiler-playground",
  },
  {
    id: "live-cohorts",
    title: "Live Cohort Studios",
    description: "Pair with staff engineers in scheduled interactive sessions with live screen sharing, audio rooms, and synced code.",
    pill: "Live Audio & Screen Sync",
    icon: <Users className="w-5 h-5 text-[#F59E0B]" />,
    accentColor: "gold",
    actionLabel: "Join Live Studio",
    href: "#live-classes",
  },
  {
    id: "project-blueprints",
    title: "Production Project Blueprints",
    description: "Build full-stack SaaS, autonomous AI agents, and high-concurrency event streams with public GitHub pull requests.",
    pill: "Verified Pull Requests",
    icon: <Boxes className="w-5 h-5 text-[#0D6EFD] dark:text-[#38BDF8]" />,
    accentColor: "blue",
    actionLabel: "Inspect Projects",
    href: "#build-products",
  },
  {
    id: "contests-sprints",
    title: "Coding Contests & Hackathons",
    description: "Compete in timed algorithmic sprints, college hackathons, and weekend code jams to earn rank on public leaderboards.",
    pill: "Weekly Merit Rankings",
    icon: <Trophy className="w-5 h-5 text-[#F59E0B]" />,
    accentColor: "gold",
    actionLabel: "Enter Contests",
    href: "#community",
  },
]

/**
 * ============================================================================
 * ASCI ACADEMY CORE FEATURES MATRIX (CodeChef 6-Grid Reference)
 * ============================================================================
 * 
 * "Features that drive our learning programs"
 * 
 * Clean, scannable, visual 3x2 grid with recognizable icons, compact 2-sentence
 * descriptions, benefit tags, and direct micro-action links.
 * 
 * Palette: Obsidian (#0B0E14), Pearl (#FFFFFF), Action Sapphire (#0D6EFD), Soft Gold (#F59E0B).
 * Zero green tokens. Strict reduced-motion compliance.
 */
export function FeaturesGrid() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  }

  return (
    <section
      id="features-matrix"
      aria-label="Core Platform Features"
      className="relative py-16 sm:py-24 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F]"
    >
      <Container size="standard">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={containerVariants}
          className="space-y-12 sm:space-y-14"
        >
          {/* 1. Header */}
          <motion.div variants={itemVariants}>
            <SectionHeader
              eyebrow="Engineered for builders • Features that drive our learning programs"
              title="Everything you need to master code for real."
              description="Learn, practice, build and compete in a unified environment designed to take you from foundational syntax to production deployment."
              align="split"
              action={{
                label: "Explore Learning Paths",
                href: "#learning-paths",
              }}
            />
          </motion.div>

          {/* 2. 6-Box Grid (CodeChef signature structure) */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {CORE_FEATURES.map((feature) => {
              const isGold = feature.accentColor === "gold"
              return (
                <div
                  key={feature.id}
                  className={cn(
                    "group relative flex flex-col justify-between p-6 sm:p-7 rounded-[16px] bg-white dark:bg-[#111722] border transition-all duration-200 select-none",
                    "border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 dark:hover:border-[#38BDF8]/40",
                    "hover:-translate-y-[3px] hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)]",
                    "motion-reduce:hover:translate-y-0 motion-reduce:transition-none"
                  )}
                >
                  <div className="space-y-4">
                    {/* Top: Icon + Benefit Tag */}
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-[10px] flex items-center justify-center transition-transform group-hover:scale-105 motion-reduce:transform-none",
                          isGold
                            ? "bg-[#F59E0B]/10 border border-[#F59E0B]/20"
                            : "bg-[#0D6EFD]/10 border border-[#0D6EFD]/20"
                        )}
                      >
                        {feature.icon}
                      </div>

                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626] text-[#666666] dark:text-[#94A3B8]">
                        {feature.pill}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2">
                      <h3 className="font-sans font-bold text-[18px] text-[#151515] dark:text-[#EDEDED] leading-snug group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors">
                        {feature.title}
                      </h3>
                      <p className="font-sans text-[13.5px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom: Action CTA Link */}
                  <div className="pt-6 mt-4 border-t border-[#F0F0EE] dark:border-[#1E2638]">
                    <Link
                      href={feature.href}
                      className="inline-flex items-center gap-1.5 font-sans font-semibold text-[13px] text-[#151515] dark:text-[#EDEDED] group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors"
                    >
                      <span>{feature.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transform transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
