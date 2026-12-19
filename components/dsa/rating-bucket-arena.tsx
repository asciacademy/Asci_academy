"use client"

import React, { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import {
  Code2,
  Search,
  Filter,
  CheckCircle2,
  Circle,
  ArrowRight,
  TrendingUp,
  Sparkles,
  ExternalLink,
  Flame,
} from "lucide-react"
import { ALL_PROBLEMS, ProblemDetail } from "@/lib/dsa/problem-catalog"
import {
  RATING_BUCKETS,
  calculateProblemRating,
  RatingBucket,
} from "@/lib/rating-system"
import { cn } from "@/lib/utils"

const STORAGE_SOLVED_KEY = "asci_a2z_solved_v1"

export function RatingBucketArena() {
  const [selectedBucketId, setSelectedBucketId] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all")
  const [solvedIds, setSolvedIds] = useState<Set<string>>(new Set())

  // Load solved set from localStorage
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      try {
        const raw = localStorage.getItem(STORAGE_SOLVED_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed)) {
            setSolvedIds(new Set(parsed))
          }
        }
      } catch {
        // ignore
      }
    })

    const handleStorage = () => {
      try {
        const raw = localStorage.getItem(STORAGE_SOLVED_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed)) {
            setSolvedIds(new Set(parsed))
          }
        }
      } catch {}
    }

    window.addEventListener("storage", handleStorage)
    return () => {
      active = false
      window.removeEventListener("storage", handleStorage)
    }
  }, [])

  // Augment problems with calibrated Elo rating
  const augmentedProblems = useMemo(() => {
    return ALL_PROBLEMS.map((prob) => {
      const rating = calculateProblemRating(prob.difficulty, prob.stepNumber)
      return {
        ...prob,
        rating,
        isSolved: solvedIds.has(prob.id),
      }
    })
  }, [solvedIds])

  // Current bucket info
  const activeBucket = useMemo(() => {
    return (
      RATING_BUCKETS.find((b) => b.id === selectedBucketId) ||
      RATING_BUCKETS[0]
    )
  }, [selectedBucketId])

  // Filtered problems
  const filteredProblems = useMemo(() => {
    return augmentedProblems.filter((p) => {
      // Rating filter
      if (
        selectedBucketId !== "all" &&
        (p.rating < activeBucket.minRating || p.rating > activeBucket.maxRating)
      ) {
        return false
      }

      // Difficulty filter
      if (
        selectedDifficulty !== "all" &&
        p.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()
      ) {
        return false
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase()
        const matchesTitle = p.title.toLowerCase().includes(query)
        const matchesTopic =
          p.stepTitle.toLowerCase().includes(query) ||
          p.subcategoryTitle.toLowerCase().includes(query)
        if (!matchesTitle && !matchesTopic) return false
      }

      return true
    })
  }, [
    augmentedProblems,
    selectedBucketId,
    activeBucket,
    selectedDifficulty,
    searchQuery,
  ])

  // Count by bucket
  const bucketCounts = useMemo(() => {
    const counts: Record<string, number> = { all: augmentedProblems.length }
    for (const b of RATING_BUCKETS) {
      if (b.id === "all") continue
      counts[b.id] = augmentedProblems.filter(
        (p) => p.rating >= b.minRating && p.rating <= b.maxRating
      ).length
    }
    return counts
  }, [augmentedProblems])

  return (
    <div className="space-y-6">
      {/* Bucket Selector Pills (CodeChef Style) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Practice by Rating Tier
          </span>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            {filteredProblems.length} Problems Available
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {RATING_BUCKETS.map((bucket) => {
            const isSelected = selectedBucketId === bucket.id
            const count = bucketCounts[bucket.id] || 0
            return (
              <button
                key={bucket.id}
                onClick={() => setSelectedBucketId(bucket.id)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-2 border cursor-pointer",
                  isSelected
                    ? "bg-[#0D6EFD] text-white border-[#0D6EFD]"
                    : "bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700"
                )}
              >
                <span>{bucket.label}</span>
                <span
                  className={cn(
                    "text-[10px] font-mono px-1.5 py-0.2 rounded",
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          {activeBucket.description}
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search problems by name, data structure, or topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-[#0D6EFD]"
          />
        </div>

        <div className="flex items-center gap-2">
          {["all", "easy", "medium", "hard"].map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs capitalize font-medium border cursor-pointer transition-colors",
                selectedDifficulty === diff
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 border-neutral-900 dark:border-neutral-100"
                  : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800"
              )}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Problems Table */}
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/20 text-neutral-500 dark:text-neutral-400 font-medium">
                <th className="py-2.5 px-4 w-12 text-center">Status</th>
                <th className="py-2.5 px-4">Problem</th>
                <th className="py-2.5 px-4">Rating</th>
                <th className="py-2.5 px-4">Difficulty</th>
                <th className="py-2.5 px-4">Topic / Category</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {filteredProblems.slice(0, 25).map((problem) => {
                const diffColor =
                  problem.difficulty === "Easy"
                    ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60"
                    : problem.difficulty === "Medium"
                    ? "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60"
                    : "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60"

                return (
                  <tr
                    key={problem.id}
                    className="hover:bg-neutral-50/80 dark:hover:bg-neutral-800/40 transition-colors"
                  >
                    {/* Status */}
                    <td className="py-3 px-4 text-center">
                      {problem.isSolved ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 inline" />
                      ) : (
                        <Circle className="w-4 h-4 text-neutral-300 dark:text-neutral-700 inline" />
                      )}
                    </td>

                    {/* Title */}
                    <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                      <Link
                        href={`/dsa/problem/${problem.slug || problem.id}`}
                        className="hover:text-[#0D6EFD] transition-colors"
                      >
                        {problem.title}
                      </Link>
                    </td>

                    {/* Rating Pill */}
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-mono text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded border border-neutral-200 dark:border-neutral-700">
                        {problem.rating}
                      </span>
                    </td>

                    {/* Difficulty */}
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-[11px] font-medium border",
                          diffColor
                        )}
                      >
                        {problem.difficulty}
                      </span>
                    </td>

                    {/* Topic */}
                    <td className="py-3 px-4 text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                      <span>{problem.subcategoryTitle}</span>
                    </td>

                    {/* Action */}
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <Link
                        href={`/dsa/problem/${problem.slug || problem.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-neutral-100 hover:bg-[#0D6EFD] text-neutral-700 hover:text-white dark:bg-neutral-800 dark:text-neutral-300 dark:hover:text-white transition-colors"
                      >
                        <span>Solve</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredProblems.length > 25 && (
          <div className="p-3 text-center border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400">
            Showing first 25 of {filteredProblems.length} problems in this tier. Use search to narrow results.
          </div>
        )}
      </div>
    </div>
  )
}
