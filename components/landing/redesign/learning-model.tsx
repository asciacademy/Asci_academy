"use client"

import React from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { LandingContainer } from "./shared"

interface LearningArea {
  number: string
  title: string
  action: string
  description: string
  href: string
}

const LEARNING_AREAS: LearningArea[] = [
  {
    number: "01",
    title: "COURSES",
    action: "Learn concepts.",
    description: "Structured curriculums from fundamentals to production systems, with interactive readings and architecture teardowns.",
    href: "/courses",
  },
  {
    number: "02",
    title: "PRACTICE",
    action: "Apply them.",
    description: "Executable in-browser compilers and memory inspectors with instant feedback on unit test passes and edge cases.",
    href: "/dsa",
  },
  {
    number: "03",
    title: "PROJECTS",
    action: "Build with them.",
    description: "Guided engineering capstones requiring real Git commits, architectural decisions, and working software artifacts.",
    href: "/projects",
  },
  {
    number: "04",
    title: "CHALLENGES",
    action: "Test them.",
    description: "Timed algorithmic benchmarks and competitive engineering sprints against hidden constraints and boundary limits.",
    href: "/challenges",
  },
  {
    number: "05",
    title: "CERTIFICATES",
    action: "Show completion.",
    description: "Cryptographically verifiable credentials anchored to your actual code submissions, test suites, and project commits.",
    href: "/verify",
  },
  {
    number: "06",
    title: "CAREER",
    action: "Use your skills.",
    description: "Direct bridge from verified engineering ability to authentic internships, full-time positions, and technical referrals.",
    href: "/career",
  },
]

/**
 * 03 — ASCI LEARNING MODEL (Section 15)
 * Clean, structured typographic section explaining the 6 pillars of the ASCI platform.
 */
export function AsciLearningModel() {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-blue-50 text-[#0D6EFD] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/80 dark:border-white/10 mb-4">
            <span>The ASCI Learning Model</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Everything you need to learn software.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl font-normal">
            A cohesive engineering sequence. Every concept moves from first principles to running code, verifiable projects, and real capability.
          </p>
        </div>

        {/* Structured 6-Area Layout (Clean editorial grid, not decorative noise) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-white/10 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xs">
          {LEARNING_AREAS.map((area) => (
            <Link
              key={area.title}
              href={area.href}
              className="group flex flex-col justify-between p-6 sm:p-8 bg-white dark:bg-[#0F131B] hover:bg-slate-50 dark:hover:bg-[#121821] transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500">
                    {area.number}
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <h3 className="text-sm font-mono font-bold tracking-wider text-[#0D6EFD] dark:text-[#38BDF8]">
                    {area.title}
                  </h3>
                  <span className="text-xs font-medium text-slate-400 dark:text-slate-500">·</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {area.action}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2">
                  {area.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center gap-1 text-xs font-semibold text-[#0D6EFD] dark:text-[#38BDF8]">
                <span>Explore {area.title.toLowerCase()}</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </LandingContainer>
    </section>
  )
}
