"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Clock, Flame, ArrowRight, CheckCircle2, Award, Zap, Code2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardPotdCardProps {
  problem?: {
    id: string
    slug: string
    title: string
    rating: number
    difficulty: "Easy" | "Medium" | "Hard"
    topics: string[]
    xpReward: number
    isSolved?: boolean
  }
  className?: string
}

const DEFAULT_POTD = {
  id: "3sum-closest",
  slug: "3sum-closest",
  title: "3Sum Closest",
  rating: 1350,
  difficulty: "Medium" as const,
  topics: ["Two Pointers", "Sorting", "Array"],
  xpReward: 150,
  isSolved: false,
}

export function DashboardPotdCard({
  problem = DEFAULT_POTD,
  className,
}: DashboardPotdCardProps) {
  // Live 24-hour countdown timer
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 8,
    minutes: 42,
    seconds: 19,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return { hours: 23, minutes: 59, seconds: 59 }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between transition-colors",
        className
      )}
    >
      <div>
        {/* Header: Title + Countdown Timer */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20">
              <Zap className="w-3 h-3" />
              Problem of the Day
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
            <Clock className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
            <span>
              {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
            </span>
          </div>
        </div>

        {/* Problem Title & Rating metadata */}
        <div className="mt-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 font-sans">
              {problem.title}
            </h3>
            <span className="text-xs px-2 py-0.5 rounded font-mono font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
              {problem.rating} Rating
            </span>
          </div>

          {/* Topics tags */}
          <div className="flex items-center gap-1.5 flex-wrap mt-2">
            {problem.topics.map((topic) => (
              <span
                key={topic}
                className="text-[11px] px-2 py-0.5 rounded bg-neutral-50 dark:bg-neutral-800/60 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer: Reward & Action CTA */}
      <div className="mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <Award className="w-3.5 h-3.5 text-[#0D6EFD]" />
          <span>+{problem.xpReward} XP & Streak +1</span>
        </div>

        {problem.isSolved ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            Solved Today
          </span>
        ) : (
          <Link
            href={`/dsa/problem/${problem.slug}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0D6EFD] hover:bg-[#d95100] text-white transition-colors"
          >
            Solve Problem
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  )
}
