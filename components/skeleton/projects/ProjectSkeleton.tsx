import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"
import { SkeletonBadge } from "../SkeletonBadge"
import { SkeletonButton } from "../SkeletonButton"

export interface ProjectSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function ProjectSkeleton({ className, ...props }: ProjectSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading project capstone"
      className={cn("p-6 rounded-2xl border border-border/80 bg-card space-y-5 shadow-2xs", className)}
      {...props}
    >
      <div className="flex items-center justify-between">
        <SkeletonBadge size="sm" width="w-24" />
        <Skeleton className="h-3 w-16" rounded="xs" />
      </div>

      <div className="space-y-2">
        <Skeleton className="h-6 w-3/4" rounded="sm" />
        <Skeleton className="h-3.5 w-full" rounded="xs" />
        <Skeleton className="h-3.5 w-5/6" rounded="xs" />
      </div>

      <div className="p-3 rounded-xl bg-secondary/40 border border-border/60 space-y-1.5">
        <Skeleton className="h-3 w-40" rounded="xs" />
        <Skeleton className="h-3 w-56" rounded="xs" />
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border/60">
        <div className="flex items-center gap-1.5">
          <Skeleton className="h-5 w-14" rounded="md" />
          <Skeleton className="h-5 w-14" rounded="md" />
        </div>
        <SkeletonButton size="sm" className="w-28 h-9" />
      </div>
    </div>
  )
}
