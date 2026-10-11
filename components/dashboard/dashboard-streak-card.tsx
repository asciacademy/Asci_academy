"use client"

import React from "react"
import { Flame, Shield, Check, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardStreakCardProps {
  streakCount?: number
  streakFreezesAvailable?: number
  className?: string
}

export function DashboardStreakCard({
  streakCount = 14,
  streakFreezesAvailable = 2,
  className,
}: DashboardStreakCardProps) {
  // Weekly tracker (Mon–Sun)
  const weekDays = [
    { day: "M", active: true, frozen: false },
    { day: "T", active: true, frozen: false },
    { day: "W", active: true, frozen: false },
    { day: "T", active: true, frozen: false },
    { day: "F", active: true, frozen: true }, // Protected by freeze
    { day: "S", active: true, frozen: false },
    { day: "S", active: true, isToday: true },
  ]

  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between transition-colors",
        className
      )}
    >
      <div>
        {/* Header: Flame + Freeze Shield Count */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-[#F05A00]" />
            <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              Learning Streak
            </span>
          </div>

          <div
            className="flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
            title="Streak Freezes prevent streak resets if you miss a day"
          >
            <Shield className="w-3.5 h-3.5 text-blue-500" />
            <span>{streakFreezesAvailable} Freezes</span>
          </div>
        </div>

        {/* Counter */}
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 font-sans">
            {streakCount}
          </span>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            consecutive days
          </span>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
          Keep solving daily problems to earn +1 Freeze every 7 days.
        </p>

        {/* 7-Day Micro Tracker */}
        <div className="grid grid-cols-7 gap-1.5 mt-4">
          {weekDays.map((item, idx) => (
            <div
              key={idx}
              className={cn(
                "flex flex-col items-center justify-center py-1.5 rounded-lg border text-center transition-colors",
                item.isToday
                  ? "border-[#F05A00] bg-[#F05A00]/5 text-neutral-900 dark:text-neutral-100 font-semibold"
                  : item.frozen
                  ? "border-blue-300 dark:border-blue-800 bg-blue-50/60 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300"
                  : item.active
                  ? "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50 text-neutral-700 dark:text-neutral-300"
                  : "border-neutral-200 dark:border-neutral-800 text-neutral-400"
              )}
            >
              <span className="text-[10px] font-medium leading-none mb-1 text-neutral-400">
                {item.day}
              </span>
              {item.frozen ? (
                <Shield className="w-3 h-3 text-blue-500" />
              ) : item.active ? (
                <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
        <span>Next Milestone: 30 Days</span>
        <span className="text-[#F05A00] font-medium">+1,000 XP Bonus</span>
      </div>
    </div>
  )
}
