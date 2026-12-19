"use client"

import React, { useMemo } from "react"
import Link from "next/link"
import { Trophy, TrendingUp, Star, Award, ChevronRight, Shield } from "lucide-react"
import { getDivision, getStarRating, DivisionTier } from "@/lib/rating-system"
import { cn } from "@/lib/utils"

interface DashboardRatingCardProps {
  rating?: number
  highestRating?: number
  className?: string
}

export function DashboardRatingCard({
  rating = 1520,
  highestRating = 1585,
  className,
}: DashboardRatingCardProps) {
  const division = useMemo(() => getDivision(rating), [rating])
  const starInfo = useMemo(() => getStarRating(rating), [rating])

  // Simple sparkline points for visual momentum
  const sparklineData = [1380, 1410, 1400, 1445, 1430, 1480, 1495, 1470, 1510, rating]
  const minVal = Math.min(...sparklineData) - 20
  const maxVal = Math.max(...sparklineData) + 20
  const pointsString = sparklineData
    .map((val, idx) => {
      const x = (idx / (sparklineData.length - 1)) * 120
      const y = 36 - ((val - minVal) / (maxVal - minVal)) * 32
      return `${x},${y}`
    })
    .join(" ")

  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between transition-colors",
        className
      )}
    >
      <div>
        {/* Header row: Division Badge + Star Rating */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold border",
                division.badgeColor
              )}
            >
              {division.division}
            </span>
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {division.title}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold">
            <span className={starInfo.badgeColor}>{starInfo.label}</span>
          </div>
        </div>

        {/* Rating Value & Trajectory */}
        <div className="flex items-baseline justify-between mt-1">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 font-sans">
                {rating.toLocaleString()}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                Elo Rating
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              Peak: <span className="font-medium text-neutral-700 dark:text-neutral-300">{highestRating.toLocaleString()}</span> • Next Tier: <span className="font-medium text-neutral-700 dark:text-neutral-300">{division.maxRating + 1}</span>
            </p>
          </div>

          {/* Sparkline */}
          <div className="w-[120px] h-[36px] flex items-center justify-end">
            <svg className="w-[120px] h-[36px] overflow-visible" viewBox="0 0 120 36">
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#0D6EFD]"
                points={pointsString}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Footer / Division Range Progress Bar */}
      <div className="mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 mb-1.5">
          <span>{division.minRating} pts</span>
          <span className="font-medium text-neutral-700 dark:text-neutral-300">
            {division.division} Progress
          </span>
          <span>{division.maxRating} pts</span>
        </div>

        {/* Progress rail */}
        <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0D6EFD] transition-all duration-300"
            style={{
              width: `${Math.min(
                100,
                Math.max(
                  5,
                  Math.round(
                    ((rating - division.minRating) /
                      (division.maxRating - division.minRating)) *
                      100
                  )
                )
              )}%`,
            }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
            {division.description}
          </span>
          <Link
            href="/dsa"
            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 dark:text-neutral-100 hover:text-[#0D6EFD] dark:hover:text-[#0D6EFD] transition-colors shrink-0 ml-2"
          >
            Practice Arena
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
