import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"
import { SkeletonBadge } from "../SkeletonBadge"
import { SkeletonButton } from "../SkeletonButton"

export interface OpportunitiesSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function OpportunitiesSkeleton({ className, ...props }: OpportunitiesSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading opportunities feed"
      className={cn("space-y-6 max-w-5xl mx-auto p-4 sm:p-6", className)}
      {...props}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <Skeleton className="h-8 w-56" rounded="sm" />
          <Skeleton className="h-4 w-72" rounded="xs" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-28" rounded="lg" />
          <Skeleton className="h-9 w-24" rounded="lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-5 rounded-2xl border border-border/80 bg-card flex flex-col justify-between gap-4 shadow-2xs">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-28" rounded="xs" />
                <SkeletonBadge size="sm" width="w-24" />
              </div>
              <Skeleton className="h-6 w-3/4" rounded="sm" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-3 w-20" rounded="xs" />
                <Skeleton className="h-3 w-16" rounded="xs" />
                <Skeleton className="h-3 w-24" rounded="xs" />
              </div>
              <Skeleton className="h-3 w-full" rounded="xs" />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border/60">
              <Skeleton className="h-4 w-20" rounded="xs" />
              <SkeletonButton size="sm" className="w-24 h-9" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
