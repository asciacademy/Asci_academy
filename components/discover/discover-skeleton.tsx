"use client"

import React from "react"
import { Skeleton } from "@/components/skeletons/Skeleton"

export interface DiscoverSkeletonGridProps {
  count?: number
  className?: string
}

export function DiscoverSkeletonGrid({
  count = 6,
  className = "",
}: DiscoverSkeletonGridProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading opportunities"
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 ${className}`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-border/70 bg-card p-5 flex flex-col justify-between space-y-4 shadow-2xs animate-pulse"
        >
          <div className="space-y-3.5">
            {/* Top row: Logo, Org & Bookmark */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Skeleton className="size-10 rounded-xl shrink-0" />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <Skeleton className="h-3 w-28 rounded" />
                  <div className="flex items-center gap-1.5">
                    <Skeleton className="h-4 w-14 rounded-md" />
                    <Skeleton className="h-3 w-16 rounded" />
                  </div>
                </div>
              </div>
              <Skeleton className="size-8 rounded-lg shrink-0" />
            </div>

            {/* Title (2 lines) */}
            <div className="space-y-1.5 pt-1">
              <Skeleton className="h-4.5 w-5/6 rounded-md" />
              <Skeleton className="h-4.5 w-3/5 rounded-md" />
            </div>

            {/* Location & Compensation */}
            <div className="flex items-center gap-3 pt-1">
              <Skeleton className="h-3.5 w-24 rounded" />
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-3.5 w-16 rounded" />
            </div>

            {/* Skills */}
            <div className="flex items-center gap-1.5 pt-1">
              <Skeleton className="h-4 w-16 rounded-md" />
              <Skeleton className="h-4 w-14 rounded-md" />
              <Skeleton className="h-4 w-20 rounded-md" />
            </div>
          </div>

          {/* Footer CTA */}
          <div className="pt-3.5 border-t border-border/60 flex items-center justify-between">
            <Skeleton className="h-3 w-20 rounded" />
            <Skeleton className="h-7 w-20 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  )
}
