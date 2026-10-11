import React from "react"
import Link from "next/link"
import {
  TrendingUp,
  Flame,
  Award,
  Layers,
  ArrowRight,
  CheckCircle2,
  GitCommit,
  BookOpen,
  Zap,
} from "lucide-react"
import { LandingContainer, SectionHeader, AsciBadge, AsciButton } from "./shared"
import { cn } from "@/lib/utils"

export function LearningProgressDashboard() {
  const skillNodes = [
    { name: "Python Core", status: "completed" },
    { name: "Data Structures", status: "completed" },
    { name: "Systems Programming", status: "completed" },
    { name: "Distributed RAG", status: "in-progress" },
    { name: "Multi-Agent Evals", status: "locked" },
    { name: "Production Deploy", status: "locked" },
  ]

  return (
    <section className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <SectionHeader
          title="Your Live Engineering Workspace & Progress"
          description="Track your real-time trajectory from foundational programmer to production-ready software engineer."
          action={{
            label: "Open Student Dashboard",
            href: "/dashboard",
          }}
        />

        <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#131B2E] p-6 sm:p-8 shadow-xs">
          {/* Header Row: User Info & Streak */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1C4980] to-[#0073E6] text-white flex items-center justify-center font-bold text-sm shadow-xs">
                AK
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Alex Kumar</span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full font-bold bg-blue-100 text-[#1C4980] dark:bg-blue-950/80 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    Lead Cadet
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                  AI Engineering & Distributed Systems Track
                </div>
              </div>
            </div>

            {/* Streak & Highlights */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 shadow-2xs">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="font-bold">14 Days Streak</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 shadow-2xs">
                <Layers className="w-3.5 h-3.5 text-[#0073E6]" />
                <span className="font-bold">8/12 Capstones</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 shadow-2xs">
                <Award className="w-3.5 h-3.5 text-[#0073E6] dark:text-blue-400" />
                <span className="font-bold">3 Verified</span>
              </div>
            </div>
          </div>

          {/* Main Grid: Track Progress Bars + Next Step Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
            {/* Left 7 cols: Active Tracks Progress */}
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                Track Progression
              </div>

              {/* Progress Bar 1 */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-900 dark:text-white">AI Engineering Track</span>
                  <span className="font-mono font-bold text-[#1C4980] dark:text-blue-400">80%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#1C4980] to-[#0073E6] rounded-full transition-all duration-500"
                    style={{ width: "80%" }}
                  />
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1 flex justify-between">
                  <span>10 of 12 modules completed</span>
                  <span>4 capstone reviews passed</span>
                </div>
              </div>

              {/* Progress Bar 2 */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-900 dark:text-white">Data Structures & Algorithmic Patterns</span>
                  <span className="font-mono font-bold text-amber-600 dark:text-amber-400">60%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all duration-500"
                    style={{ width: "60%" }}
                  />
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1 flex justify-between">
                  <span>284 of 470 problems solved</span>
                  <span>Dynamic Programming next</span>
                </div>
              </div>

              {/* Progress Bar 3 */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-900 dark:text-white">Distributed Systems & System Design</span>
                  <span className="font-mono font-bold text-slate-500 dark:text-slate-400">40%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-slate-400 dark:bg-slate-600 rounded-full transition-all duration-500"
                    style={{ width: "40%" }}
                  />
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1 flex justify-between">
                  <span>3 of 8 modules completed</span>
                  <span>Rate Limiting & Raft Consensus next</span>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Recommended Next Step */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-white dark:bg-[#16213B] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#1C4980] dark:text-blue-400 font-bold">
                  Recommended Action
                </span>

                <div className="text-xs text-slate-400 mt-2">You recently completed:</div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 line-through opacity-70">
                  Vector Indexing & Hybrid Search in Postgres
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10">
                  <div className="text-xs text-slate-400">Up Next in Curriculum:</div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    Multi-Agent Reflection Loops & Sandbox Execution
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Lesson 11 of 12 • 4 coding exercises • Est. 45 mins
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-between w-full h-11 px-4 rounded-xl bg-[#1C4980] hover:bg-[#153a66] text-xs font-bold text-white transition-all shadow-xs"
                >
                  <span>Resume Next Lesson</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Skill Graph Progression */}
          <div className="pt-6 border-t border-slate-200/80 dark:border-white/10">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-3">
              Skill Graph Progression
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto py-2 text-xs font-mono no-scrollbar">
              {skillNodes.map((node, idx) => (
                <React.Fragment key={node.name}>
                  <div
                    className={cn(
                      "px-3.5 py-1.5 rounded-lg border text-center shrink-0 transition-colors select-none",
                      node.status === "completed"
                        ? "bg-blue-50 border-blue-200 text-[#1C4980] dark:bg-blue-950/50 dark:border-blue-800 dark:text-blue-300 font-semibold"
                        : node.status === "in-progress"
                        ? "bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300 font-semibold animate-pulse"
                        : "bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 dark:text-slate-500"
                    )}
                  >
                    {node.name}
                  </div>
                  {idx < skillNodes.length - 1 && (
                    <span className="text-slate-400 dark:text-slate-600 shrink-0">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
