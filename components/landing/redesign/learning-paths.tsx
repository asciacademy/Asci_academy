"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react"
import { LandingContainer } from "./shared"
import { LEARNING_PATHS, LearningPath } from "@/lib/learning-paths-data"
import { cn } from "@/lib/utils"

interface PopularLearningPathsProps {
  paths?: LearningPath[]
}

/**
 * 06 — LEARNING PATHS (Section 18)
 * Backend-driven roadmaps derived from actual roadmap data.
 * Displays real stages (01 Python, 02 ML, etc.), real difficulty, and actual course links.
 */
export function PopularLearningPaths({ paths = LEARNING_PATHS }: PopularLearningPathsProps) {
  const [activePathId, setActivePathId] = useState<string>(paths[0]?.id || "ai-engineer")

  const currentPath = paths.find((p) => p.id === activePathId) || paths[0]

  return (
    <section id="roadmaps" className="w-full py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-blue-50 text-[#0073E6] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/80 dark:border-white/10 mb-3">
              <span>Curated Roadmaps</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Curated Engineering Roadmaps
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Sequenced milestones leading from syntax and core theory to distributed capstone systems.
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0073E6] hover:text-[#1C49C2] dark:text-[#38BDF8] dark:hover:text-blue-300 transition-colors shrink-0 group"
          >
            <span>View All 47 Roadmaps</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Roadmap Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {paths.map((p) => {
            const isActive = p.id === activePathId
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePathId(p.id)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer select-none",
                  isActive
                    ? "bg-[#0073E6] text-white shadow-xs"
                    : "bg-white dark:bg-[#0F131B] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20"
                )}
              >
                {p.title}
              </button>
            )
          })}
        </div>

        {/* Active Roadmap Detailed Card */}
        {currentPath && (
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 shadow-xs">
            {/* Roadmap Meta Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-white/5">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {currentPath.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                    {currentPath.difficulty}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {currentPath.role}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href={`/courses?track=${currentPath.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#0073E6] hover:bg-[#1C49C2] text-white transition-colors shadow-2xs group"
                >
                  <span>Explore Roadmap</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Stage-by-Stage Sequential Grid (Derived from actual milestones data) */}
            <div className="mt-8">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4">
                Sequential Stages
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentPath.milestones.map((milestone) => (
                  <div
                    key={milestone.step}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-[#121821] border border-slate-200/80 dark:border-white/5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold text-[#0073E6] dark:text-[#38BDF8]">
                          {String(milestone.step).padStart(2, "0")}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          Stage {milestone.step}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {milestone.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                        {milestone.skills}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Outcomes Summary */}
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-mono text-slate-400 mr-2">Skills Covered:</span>
                {currentPath.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {currentPath.duration}
              </div>
            </div>
          </div>
        )}
      </LandingContainer>
    </section>
  )
}
