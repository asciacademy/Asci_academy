"use client"

import React from "react"
import { Terminal, ShieldCheck, GitBranch, Layers } from "lucide-react"
import { LandingContainer, SectionHeader } from "./shared"

const WHY_ASCI_PILLARS = [
  {
    icon: Terminal,
    title: "Executable Code, Not Passive Videos",
    description: "Concepts are taught through interactive runtimes, memory pointers, and compiler sandboxes. You write code and verify invariants from the very first lesson.",
  },
  {
    icon: Layers,
    title: "First Principles to Distributed Systems",
    description: "Curriculums avoid shallow syntax tutorials. You study how systems actually work: memory layouts, cache invalidation, database concurrency, and distributed protocols.",
  },
  {
    icon: GitBranch,
    title: "Verifiable Portfolios, Not Inflated Claims",
    description: "Every capstone requires clean code submissions, passing unit tests, and documented architectures that technical interviewers can evaluate directly.",
  },
  {
    icon: ShieldCheck,
    title: "Open, Self-Paced Progression",
    description: "Structured roadmaps designed for mastery. Learn according to your schedule with comprehensive resources, diagnostic tests, and automated grading.",
  },
]

/**
 * 16 — WHY ASCI
 * Clear, grounded explanation of the platform's pedagogical and engineering philosophy.
 */
export function WhyAsciSection() {
  return (
    <section className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <SectionHeader
          title="Why ASCI Academy"
          description="Built by engineers for students who want to build real software."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_ASCI_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0073E6] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/80 dark:border-white/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </LandingContainer>
    </section>
  )
}
