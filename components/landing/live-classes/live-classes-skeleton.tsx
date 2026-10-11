import React from "react"
import { cn } from "@/lib/utils"

/**
 * Loading Skeleton state for Live Classes section
 */
export function LiveClassesSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading live schedule">
      {/* Featured Skeleton */}
      <div className="h-[280px] rounded-[16px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F]" />

      {/* Row Skeletons */}
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-[84px] rounded-[14px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F]"
          />
        ))}
      </div>
    </div>
  )
}
