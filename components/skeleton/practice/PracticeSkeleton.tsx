import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"
import { SkeletonBadge } from "../SkeletonBadge"
import { SkeletonButton } from "../SkeletonButton"

export interface PracticeSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function PracticeSkeleton({ className, ...props }: PracticeSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading coding practice arena"
      className={cn("space-y-6 max-w-5xl mx-auto p-4 sm:p-6", className)}
      {...props}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <Skeleton className="h-8 w-60" rounded="sm" />
          <Skeleton className="h-4 w-80" rounded="xs" />
        </div>
        <SkeletonBadge size="md" width="w-32" />
      </div>

      <div className="p-6 rounded-2xl border border-border/80 bg-card space-y-4">
        <div className="flex justify-between items-center">
          <SkeletonBadge size="sm" width="w-28" />
          <Skeleton className="h-3 w-20" rounded="xs" />
        </div>
        <Skeleton className="h-7 w-2/3" rounded="sm" />
        <Skeleton className="h-3.5 w-full" rounded="xs" />
        <div className="flex items-center gap-2 pt-2">
          <Skeleton className="h-6 w-16" rounded="md" />
          <Skeleton className="h-6 w-20" rounded="md" />
        </div>
      </div>

      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="p-4 rounded-xl border border-border/60 bg-card flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-4" rounded="full" />
              <div className="space-y-1">
                <Skeleton className="h-4 w-48" rounded="xs" />
                <Skeleton className="h-3 w-28" rounded="xs" />
              </div>
            </div>
            <SkeletonButton size="sm" className="w-20 h-8" />
          </div>
        ))}
      </div>
    </div>
  )
}
