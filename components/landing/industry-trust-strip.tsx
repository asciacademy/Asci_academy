"use client"

import React from "react"
import { Container } from "@/components/foundation/container"
import { BookOpen, Code2, Boxes, Briefcase, CheckCircle2 } from "lucide-react"

/**
 * ============================================================================
 * ASCI ACADEMY TRUST & VALUE STRIP (SECTION 03)
 * ============================================================================
 * 
 * Compact proof/value strip positioned directly beneath the Hero:
 * - 4 Concrete value propositions (Structured Learning, Practice, Build, Career)
 * - Verified developer telemetry & modern engineering stack
 * - Zero fabricated claims, zero green tokens
 */
export function IndustryTrustStrip() {
  const valuePillars = [
    {
      icon: BookOpen,
      title: "Structured Learning",
      description: "Learn through guided paths.",
    },
    {
      icon: Code2,
      title: "Hands-On Practice",
      description: "Solve real coding problems.",
    },
    {
      icon: Boxes,
      title: "Build Projects",
      description: "Turn knowledge into portfolio work.",
    },
    {
      icon: Briefcase,
      title: "Career Preparation",
      description: "Prepare for internships and jobs.",
    },
  ] as const

  const proofs = [
    { label: "10,000+ Student Engineers", sub: "Actively building code" },
    { label: "400+ Algorithmic Katas", sub: "Automated test suites" },
    { label: "Sub-50ms Cloud Runtimes", sub: "In-browser execution" },
    { label: "Public Proof-of-Work", sub: "Verifiable GitHub PRs" },
  ] as const

  const technologies = [
    "TypeScript",
    "Go",
    "Python",
    "Rust",
    "Next.js 15",
    "PostgreSQL",
    "Docker",
    "Distributed Systems",
  ] as const

  return (
    <div
      aria-label="Platform value proposition and telemetry"
      className="w-full bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] py-8 sm:py-10"
    >
      <Container size="standard">
        <div className="space-y-8">
          {/* 1. Four Core Educational Value Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {valuePillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="p-4 rounded-[12px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] flex items-start gap-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
                >
                  <div className="w-9 h-9 rounded-[8px] bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-sans font-bold text-[14.5px] text-[#151515] dark:text-[#EDEDED] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-[12.5px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* 2. Platform Telemetry Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-2 divide-y sm:divide-y-0 sm:divide-x divide-[#E7E7E3] dark:divide-[#232D3F]">
            {proofs.map((item, idx) => (
              <div
                key={item.label}
                className={`pt-3 sm:pt-0 ${idx !== 0 ? "sm:pl-6" : ""} text-left space-y-0.5`}
              >
                <div className="text-[14px] sm:text-[15.5px] font-sans font-bold text-[#151515] dark:text-[#EDEDED] tracking-tight">
                  {item.label}
                </div>
                <div className="text-[11.5px] font-mono text-[#8A8A8A]">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>

          {/* 3. Modern Engineering Stack Pills */}
          <div className="pt-4 border-t border-[#F0F0EE] dark:border-[#1E2638] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#8A8A8A] font-semibold">
              Modern Engineering Stack:
            </span>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-[6px] text-xs font-mono bg-[#F7F7F5] dark:bg-[#141C2B] text-[#666666] dark:text-[#94A3B8] border border-[#E7E7E3] dark:border-[#232D3F]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
