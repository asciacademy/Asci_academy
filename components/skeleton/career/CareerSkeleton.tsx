import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"
import { SkeletonBadge } from "../SkeletonBadge"
import { SkeletonButton } from "../SkeletonButton"

export interface CareerSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CareerSkeleton({ className, ...props }: CareerSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading career intelligence"
      className={cn("space-y-6 max-w-5xl mx-auto p-4 sm:p-6", className)}
      {...props}
    >
      <div className="space-y-2">
        <Skeleton className="h-8 w-64" rounded="sm" />
        <Skeleton className="h-4 w-96 max-w-full" rounded="xs" />
      </div>

      <div className="p-6 rounded-2xl border border-border/80 bg-card space-y-4">
        <div className="flex items-center justify-between">
          <SkeletonBadge size="sm" width="w-32" />
          <Skeleton className="h-3 w-20" rounded="xs" />
        </div>
        <Skeleton className="h-7 w-3/4" rounded="sm" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="p-3 rounded-xl bg-secondary/30 border border-border/50 space-y-1">
              <Skeleton className="h-3 w-16" rounded="xs" />
              <Skeleton className="h-5 w-24" rounded="xs" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-5 rounded-2xl border border-border/80 bg-card space-y-3">
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-28" rounded="xs" />
              <SkeletonBadge size="sm" width="w-20" />
            </div>
            <Skeleton className="h-5 w-44" rounded="sm" />
            <Skeleton className="h-3 w-full" rounded="xs" />
            <div className="flex justify-between items-center pt-2 border-t border-border/60">
              <Skeleton className="h-4 w-20" rounded="xs" />
              <SkeletonButton size="sm" className="w-24 h-8" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
