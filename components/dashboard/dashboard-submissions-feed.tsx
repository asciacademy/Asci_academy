"use client"

import React from "react"
import Link from "next/link"
import { History, ExternalLink, ArrowRight, Code2, Clock, CheckCircle2 } from "lucide-react"
import { useSubmissions } from "@/lib/submissions-store"
import { VerdictBadge } from "@/components/dsa/verdict-badge"
import { cn } from "@/lib/utils"

interface DashboardSubmissionsFeedProps {
  limit?: number
  className?: string
}

export function DashboardSubmissionsFeed({
  limit = 5,
  className,
}: DashboardSubmissionsFeedProps) {
  const { submissions, stats, isLoaded } = useSubmissions()
  const [nowMs] = React.useState(() => Date.now())
  const displaySubs = submissions.slice(0, limit)

  // Relative time helper
  const getRelativeTime = (timestamp: string) => {
    try {
      const diffMs = nowMs - new Date(timestamp).getTime()
      const diffMins = Math.floor(diffMs / (1000 * 60))
      if (diffMins < 1) return "Just now"
      if (diffMins < 60) return `${diffMins}m ago`
      const diffHours = Math.floor(diffMins / 60)
      if (diffHours < 24) return `${diffHours}h ago`
      const diffDays = Math.floor(diffHours / 24)
      return `${diffDays}d ago`
    } catch {
      return "Recent"
    }
  }

  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 transition-colors overflow-hidden",
        className
      )}
    >
      {/* Feed Header */}
      <div className="p-5 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 font-sans">
              Recent Submissions
            </h3>
            <span className="text-xs px-2 py-0.5 rounded font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
              Live Feed
            </span>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
            Real-time evaluation log across CodeRunner and Online Judge test harnesses.
          </p>
        </div>

        {/* Quick Stats Pill */}
        <div className="flex items-center gap-3 text-xs text-neutral-600 dark:text-neutral-400">
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-400">Accuracy:</span>
            <span className="font-semibold text-neutral-900 dark:text-neutral-100">
              {stats.acceptanceRate}%
            </span>
          </div>
          <span className="text-neutral-300 dark:text-neutral-700">•</span>
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-400">Accepted:</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              {stats.acceptedCount}
            </span>
          </div>
          <Link
            href="/dsa"
            className="inline-flex items-center gap-1 font-medium text-[#0D6EFD] hover:text-[#d95100] transition-colors ml-2"
          >
            <span>All Problems</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/20 text-neutral-500 dark:text-neutral-400 font-medium">
              <th className="py-2.5 px-4">Verdict</th>
              <th className="py-2.5 px-4">Problem</th>
              <th className="py-2.5 px-4">Rating</th>
              <th className="py-2.5 px-4">Language</th>
              <th className="py-2.5 px-4">Runtime</th>
              <th className="py-2.5 px-4">Memory</th>
              <th className="py-2.5 px-4 text-right">Submitted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {displaySubs.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-neutral-500 dark:text-neutral-400">
                  No submissions recorded yet. Head to the Practice Arena to submit your first algorithm.
                </td>
              </tr>
            ) : (
              displaySubs.map((sub) => (
                <tr
                  key={sub.id}
                  className="hover:bg-neutral-50/80 dark:hover:bg-neutral-800/40 transition-colors"
                >
                  {/* Verdict */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <VerdictBadge status={sub.status} size="xs" />
                  </td>

                  {/* Problem Title */}
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100 whitespace-nowrap">
                    <Link
                      href={`/dsa/problem/${sub.problemSlug}`}
                      className="hover:text-[#0D6EFD] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{sub.problemTitle}</span>
                      <ExternalLink className="w-3 h-3 text-neutral-400 shrink-0 opacity-0 group-hover:opacity-100" />
                    </Link>
                  </td>

                  {/* Rating */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-700">
                      {sub.rating}
                    </span>
                  </td>

                  {/* Language */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="font-mono uppercase text-[11px] text-neutral-600 dark:text-neutral-400">
                      {sub.language}
                    </span>
                  </td>

                  {/* Runtime */}
                  <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px] text-neutral-700 dark:text-neutral-300">
                    {sub.runtimeMs} ms
                  </td>

                  {/* Memory */}
                  <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                    {sub.memoryMB} MB
                  </td>

                  {/* Time */}
                  <td className="py-3 px-4 whitespace-nowrap text-right font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                    {getRelativeTime(sub.timestamp)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
