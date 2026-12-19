"use client"

import React from "react"
import Link from "next/link"
import { Play, CheckCircle2, Terminal, Code2, BookOpen, ArrowRight, ShieldCheck } from "lucide-react"
import { LandingContainer } from "./shared"
import { cn } from "@/lib/utils"

interface UserActiveEnrollment {
  courseId: string
  courseTitle: string
  slug: string
  currentLessonTitle?: string
  currentLessonId?: string
  completedLessons: number
  totalLessons: number
  progressPercent: number
}

interface LmsPreviewProps {
  user?: {
    id: string
    email?: string
    user_metadata?: { name?: string; full_name?: string }
  } | null
  activeEnrollment?: UserActiveEnrollment | null
}

/**
 * 08 — PRODUCT / LMS PREVIEW (Sections 21, 22, 23, 24)
 * Authenticated: Shows real active course, actual progress, and Continue Learning action.
 * Anonymous: Shows authentic product explanation of the ASCI IDE/runtime without fake user stats.
 */
export function LmsProductPreview({ user, activeEnrollment }: LmsPreviewProps) {
  const isAuthenticated = !!user

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-[#0B0E14] text-white border-b border-white/10 relative overflow-hidden">
      <LandingContainer>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-white/5 text-[#38BDF8] border border-white/10 mb-3">
              <span>{isAuthenticated ? "Your Learning Workspace" : "The Learning Environment"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-[1.15]">
              {isAuthenticated ? "Continue Your Engineering Journey" : "Learn by Writing and Executing Code"}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
              {isAuthenticated
                ? "Pick up right where you left off in your active course."
                : "No passive videos. In-browser compilers, structured curriculum modules, and automated test runners."}
            </p>
          </div>

          <div className="shrink-0">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D6EFD] hover:bg-[#1C49C2] text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs group"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 text-xs sm:text-sm font-semibold transition-colors group"
              >
                <span>Explore Environment</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>

        {/* ==================================================================== */}
        {/* AUTHENTICATED STATE: REAL NEXT ACTION                                */}
        {/* ==================================================================== */}
        {isAuthenticated && (
          <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-[#0F131B] border border-white/10 shadow-xs">
            {activeEnrollment ? (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                    Active Course
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                    {activeEnrollment.courseTitle}
                  </h3>
                  {activeEnrollment.currentLessonTitle && (
                    <p className="mt-1 text-xs sm:text-sm text-slate-400">
                      Next Lesson:{" "}
                      <span className="text-white font-medium">
                        {activeEnrollment.currentLessonTitle}
                      </span>
                    </p>
                  )}

                  {/* Calculated Real Progress (Rule 24) */}
                  <div className="mt-4 flex items-center gap-4 max-w-md">
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0D6EFD] rounded-full"
                        style={{ width: `${activeEnrollment.progressPercent}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-slate-300 font-semibold shrink-0">
                      {activeEnrollment.completedLessons} / {activeEnrollment.totalLessons} lessons ({activeEnrollment.progressPercent}%)
                    </span>
                  </div>
                </div>

                <Link
                  href={
                    activeEnrollment.currentLessonId
                      ? `/learn/${activeEnrollment.courseId}/${activeEnrollment.currentLessonId}`
                      : `/courses/${activeEnrollment.slug || activeEnrollment.courseId}`
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0D6EFD] hover:bg-[#1C49C2] text-white font-semibold text-sm transition-colors shadow-2xs group shrink-0"
                >
                  <span>Continue Learning</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Start your first course</h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Browse foundational or advanced tracks to begin tracking your progress.
                  </p>
                </div>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D6EFD] text-white text-xs sm:text-sm font-semibold hover:bg-[#1C49C2] transition-colors shrink-0"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* ==================================================================== */}
        {/* PRODUCT WORKBENCH PREVIEW (Authentic IDE / Compiler Interface)       */}
        {/* ==================================================================== */}
        <div className="rounded-2xl border border-white/10 bg-[#0F131B] shadow-2xl overflow-hidden">
          {/* Top Titlebar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#121821] px-4 py-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-amber-500/70" />
              <span className="w-3 h-3 rounded-full bg-blue-500/70" />
              <span className="ml-2 font-mono text-slate-400 text-[11px]">
                asci-workbench · python3 / binary_search.py
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400">Environment: Ready</span>
              <span className="w-2 h-2 rounded-full bg-[#0D6EFD]" />
            </div>
          </div>

          {/* Workbench Body: [ Curriculum Sidebar ] [ Code Editor ] [ Test Output ] */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
            {/* Left: Curriculum Module Nav */}
            <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0B0E14] p-4 text-xs font-mono">
              <div className="text-[10px] uppercase text-slate-500 font-bold mb-3 tracking-wider">
                Curriculum Modules
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 text-white font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0D6EFD]" />
                  <span>01. Array Invariants</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg text-slate-400 hover:text-white transition-colors">
                  <span className="w-3.5 h-3.5 rounded-full border border-slate-600 flex items-center justify-center text-[9px]">2</span>
                  <span>02. Binary Search Logic</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg text-slate-400 hover:text-white transition-colors">
                  <span className="w-3.5 h-3.5 rounded-full border border-slate-600 flex items-center justify-center text-[9px]">3</span>
                  <span>03. Boundary Conditions</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg text-slate-400 hover:text-white transition-colors">
                  <span className="w-3.5 h-3.5 rounded-full border border-slate-600 flex items-center justify-center text-[9px]">4</span>
                  <span>04. Memory Analysis</span>
                </div>
              </div>
            </div>

            {/* Center: Real Code Editor Preview */}
            <div className="lg:col-span-6 p-4 sm:p-5 bg-[#0F131B] font-mono text-xs leading-relaxed overflow-x-auto">
              <div className="text-slate-500 mb-2"># Implementing Binary Search with strictly tested loop invariant</div>
              <pre className="text-slate-300">
                <code>{`def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1

    # Invariant: target is in nums[left..right] if present
    while left <= right:
        mid = left + (right - left) // 2
        
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
            
    return -1`}</code>
              </pre>
            </div>

            {/* Right: Test Runner Execution Output */}
            <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0B0E14] p-4 text-xs font-mono flex flex-col justify-between">
              <div>
                <div className="text-[10px] uppercase text-slate-500 font-bold mb-3 tracking-wider">
                  Test Execution Suite
                </div>
                <div className="space-y-2 text-[11px]">
                  <div className="flex items-center justify-between p-2 rounded bg-white/5 text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-[#38BDF8]" />
                      <span>test_even_elements</span>
                    </span>
                    <span className="text-[#38BDF8]">PASS</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-white/5 text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-[#38BDF8]" />
                      <span>test_target_not_found</span>
                    </span>
                    <span className="text-[#38BDF8]">PASS</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-white/5 text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-[#38BDF8]" />
                      <span>test_boundary_single</span>
                    </span>
                    <span className="text-[#38BDF8]">PASS</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-[11px] text-slate-400">
                <span>Result: 3 / 3 Passed</span>
                <div className="mt-1 text-slate-500">Complexity: O(log N) Time · O(1) Space</div>
              </div>
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
