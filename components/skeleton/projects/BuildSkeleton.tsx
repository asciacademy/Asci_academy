import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"
import { SkeletonBadge } from "../SkeletonBadge"
import { SkeletonButton } from "../SkeletonButton"
import { ProjectSkeleton } from "./ProjectSkeleton"

export interface BuildSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function BuildSkeleton({ className, ...props }: BuildSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading build experience and projects"
      className={cn("max-w-[1240px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10", className)}
      {...props}
    >
      {/* 1. Header Skeleton */}
      <div className="space-y-3">
        <SkeletonBadge size="sm" width="w-28" />
        <Skeleton className="h-9 w-72 sm:w-96" rounded="sm" />
        <Skeleton className="h-4 w-full max-w-xl" rounded="xs" />
      </div>

      {/* 2. Continue Building Banner Skeleton */}
      <div className="p-6 sm:p-8 rounded-3xl border border-border/80 bg-card space-y-5">
        <div className="flex items-center justify-between">
          <SkeletonBadge size="sm" width="w-36" />
          <Skeleton className="h-3 w-24" rounded="xs" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-7 w-2/3" rounded="sm" />
          <Skeleton className="h-4 w-full max-w-2xl" rounded="xs" />
        </div>
        <div className="space-y-2 pt-2">
          <div className="flex justify-between">
            <Skeleton className="h-3 w-32" rounded="xs" />
            <Skeleton className="h-3 w-12" rounded="xs" />
          </div>
          <Skeleton className="h-2.5 w-full rounded-full" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border/60">
          <Skeleton className="h-4 w-40" rounded="xs" />
          <SkeletonButton size="sm" className="w-36 h-9" />
        </div>
      </div>

      {/* 3. Recommended Projects Grid Skeleton */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-52" rounded="sm" />
          <Skeleton className="h-3 w-28" rounded="xs" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ProjectSkeleton />
          <ProjectSkeleton />
        </div>
      </div>

      {/* 4. My Projects Section Skeleton */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-44" rounded="sm" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-20" rounded="md" />
            <Skeleton className="h-8 w-24" rounded="md" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ProjectSkeleton />
          <ProjectSkeleton />
        </div>
      </div>
    </div>
  )
}
