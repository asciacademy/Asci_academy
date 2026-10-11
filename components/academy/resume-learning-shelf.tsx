"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { BookOpen, ArrowRight, Play, Sparkles } from "lucide-react"
import { useAuth } from "@/context/auth-context"
import { getEnrollments, type EnrollmentItem } from "@/lib/user-learning-store"

function useAuthSafe() {
  try {
    return useAuth()
  } catch {
    return { user: null, isAuthenticated: false, isLoading: false }
  }
}

export function ResumeLearningShelf() {
  const { user, isAuthenticated } = useAuthSafe()
  const [mounted, setMounted] = useState(false)
  const [activeEnrollment, setActiveEnrollment] = useState<EnrollmentItem | null>(null)

  useEffect(() => {
    setMounted(true)
    if (user || isAuthenticated) {
      const items = getEnrollments()
      if (items && items.length > 0) {
        setActiveEnrollment(items[0])
      }
    }
  }, [user, isAuthenticated])

  // Guest or Static / SSR state
  if (!mounted || (!user && !isAuthenticated)) {
    return (
      <div className="rounded-2xl border border-[#E6E6E3] bg-[#FAFAF8] p-5 shadow-xs transition-all dark:border-[#232D3F] dark:bg-[#111722]/60">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#E6E6E3] bg-white text-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14]">
              <BookOpen className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B74400] dark:text-[#FF9B6A]">
                Structured Engineering Path
              </p>
              <h3 className="text-sm font-bold text-[#171717] dark:text-white">
                Learn with verified curriculum, hands-on practice, and real capstones
              </h3>
            </div>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
            <Link
              href="/courses"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#F05A00] px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#D94F00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00]"
            >
              <span>Explore courses</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/practice"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#E6E6E3] bg-white px-3.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#FAFAF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white dark:hover:bg-[#151D2A]"
            >
              <span>Start coding</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Authenticated state with active enrollment
  if (activeEnrollment) {
    const targetSlug = activeEnrollment.slug || activeEnrollment.id
    return (
      <div className="rounded-2xl border border-[#F05A00]/30 bg-white p-5 shadow-sm transition-all dark:border-[#F05A00]/40 dark:bg-[#111722]">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF2EB] text-[#F05A00] dark:bg-[#F05A00]/15 dark:text-[#FF9B6A]">
              <Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F05A00]">
                  Continue Learning
                </span>
                <span className="text-xs text-[#8C95A6]">·</span>
                <span className="font-mono text-xs text-[#667085] dark:text-[#A7B0BF]">
                  {activeEnrollment.category || "In Progress"}
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#171717] dark:text-white sm:text-base">
                {activeEnrollment.title}
              </h3>
            </div>
          </div>
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
            <Link
              href={`/courses/${targetSlug}`}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#F05A00] px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#D94F00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00]"
            >
              <span>Continue course</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#E6E6E3] bg-white px-3.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#FAFAF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white"
            >
              <span>Student dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Authenticated state without enrollments yet
  return (
    <div className="rounded-2xl border border-[#E6E6E3] bg-white p-5 shadow-xs transition-all dark:border-[#232D3F] dark:bg-[#111722]">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FAFAF8] text-[#171717] dark:bg-[#0B0E14] dark:text-white">
            <Sparkles className="size-5 text-[#F05A00]" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B74400] dark:text-[#FF9B6A]">
              Ready to build
            </p>
            <h3 className="text-sm font-bold text-[#171717] dark:text-white">
              No active course enrollments yet. Select your first course to begin.
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/courses"
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#F05A00] px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#D94F00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00]"
          >
            <span>Browse courses</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
