"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Terminal, Trophy, ArrowRight, Code2, CheckCircle2, Clock } from "lucide-react"
import { LandingContainer, EmptyState } from "./shared"
import { cn } from "@/lib/utils"

export interface DsaProblemItem {
  id: string
  title: string
  difficulty: "Easy" | "Medium" | "Hard"
  category: string
  solved?: boolean
}

// Actual curated foundational problems from DSA curriculum
const CURATED_DSA_PROBLEMS: DsaProblemItem[] = [
  {
    id: "algorithmic-sprint-42",
    title: "Algorithmic Sprint #42",
    difficulty: "Medium",
    category: "Graphs & Heuristics",
  },
  {
    id: "two-sum",
    title: "Two Sum & Two-Pointer Invariants",
    difficulty: "Easy",
    category: "Arrays & HashMaps",
  },
  {
    id: "lru-cache",
    title: "LRU Cache Design & Synchronization",
    difficulty: "Medium",
    category: "Linked Lists & HashMaps",
  },
  {
    id: "binary-tree-level-order",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    category: "Trees & BFS",
  },
  {
    id: "trapping-rain-water",
    title: "Trapping Rain Water (Monotonic Stack)",
    difficulty: "Hard",
    category: "Dynamic Programming",
  },
]

export interface HackathonRecord {
  id: string
  title: string
  description?: string
  category?: string
  prize_pool?: string
  participants_count?: number
  deadline?: string
  status?: string
}

interface ChallengesAndDsaProps {
  hackathons?: HackathonRecord[]
}

/**
 * 11 — DSA / CHALLENGES / HACKATHONS (Sections 27 & 28)
 * DSA section built around actual problem topics and solve actions.
 * Hackathons section rendered ONLY when genuine database records exist; otherwise clean empty state.
 */
export function ChallengesAndDsaSection({ hackathons = [] }: ChallengesAndDsaProps) {
  const [activeTab, setActiveTab] = useState<"dsa" | "hackathons">("dsa")

  const activeHackathons = hackathons.filter(
    (h) => h.status === "active" || h.status === "registration_open" || !h.status
  )

  return (
    <section id="challenges" className="w-full py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-blue-50 text-[#0D6EFD] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/80 dark:border-white/10 mb-3">
              <span>Practice &amp; Benchmarks</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Competitive Hackathons &amp; Challenges
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Test your logic against compiler test suites, memory invariants, and timed challenges.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#0F131B] border border-slate-200 dark:border-white/10 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("dsa")}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer select-none",
                activeTab === "dsa"
                  ? "bg-[#0D6EFD] text-white shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              )}
            >
              DSA Problems
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("hackathons")}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer select-none",
                activeTab === "hackathons"
                  ? "bg-[#0D6EFD] text-white shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              )}
            >
              Active Challenges
            </button>
          </div>
        </div>

        {/* Tab 1: DSA Practice Arena (Curated Real Problems) */}
        {activeTab === "dsa" && (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CURATED_DSA_PROBLEMS.map((problem) => {
                const diffColor =
                  problem.difficulty === "Easy"
                    ? "text-[#0D6EFD] dark:text-[#38BDF8] bg-blue-50 dark:bg-white/5 border-blue-200/80 dark:border-white/10"
                    : problem.difficulty === "Medium"
                    ? "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-white/5 border-amber-200/80 dark:border-white/10"
                    : "text-slate-900 dark:text-slate-200 bg-slate-100 dark:bg-white/5 border-slate-300 dark:border-white/10"

                return (
                  <div
                    key={problem.id}
                    className="group flex items-center justify-between p-4 sm:p-5 rounded-xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 hover:border-[#0D6EFD]/60 dark:hover:border-[#0D6EFD]/60 transition-all duration-150 shadow-2xs"
                  >
                    <div className="min-w-0 pr-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border",
                            diffColor
                          )}
                        >
                          {problem.difficulty}
                        </span>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {problem.category}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                        {problem.title}
                      </h3>
                    </div>

                    <Link
                      href={`/dsa`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0D6EFD] text-slate-800 hover:text-white dark:bg-white/5 dark:text-slate-300 dark:hover:bg-[#0D6EFD] dark:hover:text-white text-xs font-semibold transition-all shrink-0 cursor-pointer"
                    >
                      <span>Solve</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )
              })}
            </div>

            <div className="pt-4 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Executable in-browser compiler with test assertions
              </span>
              <Link
                href="/dsa"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6EFD] dark:text-[#38BDF8] hover:underline"
              >
                <span>Open Full DSA Arena</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Tab 2: Active Hackathons & Challenges (Rule 28) */}
        {activeTab === "hackathons" && (
          <div>
            {activeHackathons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {activeHackathons.map((hackathon) => (
                  <div
                    key={hackathon.id}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between"
                  >
                    <div>
                      {hackathon.category && (
                        <span className="text-[10px] font-mono uppercase text-slate-500 font-semibold mb-2 block">
                          {hackathon.category}
                        </span>
                      )}
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {hackathon.title}
                      </h3>
                      {hackathon.description && (
                        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                          {hackathon.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                      {hackathon.deadline && (
                        <span className="font-mono text-slate-500 text-[11px]">
                          Deadline: {new Date(hackathon.deadline).toLocaleDateString()}
                        </span>
                      )}
                      <Link
                        href={`/challenges/${hackathon.id}`}
                        className="font-semibold text-[#0D6EFD] dark:text-[#38BDF8]"
                      >
                        Details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Honest Empty State per Rule 3 & 28 */
              <EmptyState
                title="No active challenges right now."
                description="Upcoming engineering sprints and hackathons will be announced here."
                action={{
                  label: "Explore Courses →",
                  href: "/courses",
                }}
              />
            )}
          </div>
        )}
      </LandingContainer>
    </section>
  )
}
