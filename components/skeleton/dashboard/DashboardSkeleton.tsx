import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"
import { SkeletonBadge } from "../SkeletonBadge"
import { SkeletonButton } from "../SkeletonButton"

export interface DashboardSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DashboardSkeleton({ className, ...props }: DashboardSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading student workspace"
      className={cn("max-w-[1040px] mx-auto space-y-8 py-4 px-4 sm:px-6 select-none", className)}
      {...props}
    >
      {/* 1. Editorial Header Skeleton */}
      <header className="space-y-3 pb-6 border-b border-border/40">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <Skeleton className="h-10 sm:h-12 w-72" rounded="sm" />
          <Skeleton className="h-3 w-48" rounded="xs" />
        </div>
        <Skeleton className="h-4 w-96 max-w-full" rounded="xs" />
      </header>

      {/* 2. NEXT ACTION Hero Skeleton */}
      <div className="p-6 sm:p-7 rounded-2xl border-2 border-border/60 bg-card/60 space-y-4 shadow-xs">
        <div className="flex items-center gap-2">
          <SkeletonBadge size="sm" width="w-28" />
          <Skeleton className="h-4 w-16" rounded="xs" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-7 w-3/4 sm:w-1/2" rounded="sm" />
          <Skeleton className="h-4 w-full sm:w-2/3" rounded="xs" />
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <Skeleton className="h-4 w-64 max-w-full" rounded="xs" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-20 rounded-xl" />
            <SkeletonButton size="md" className="w-32 h-10 rounded-xl" />
          </div>
        </div>
      </div>

      {/* 3. TODAY Tasks List Skeleton */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-40" rounded="sm" />
          <Skeleton className="h-3.5 w-24" rounded="xs" />
        </div>
        <div className="divide-y divide-border/40 border-y border-border/40">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Skeleton className="h-4 w-4" rounded="full" />
                <div className="space-y-1">
                  <Skeleton className="h-4 w-48 sm:w-64" rounded="xs" />
                  <Skeleton className="h-3 w-28" rounded="xs" />
                </div>
              </div>
              <Skeleton className="h-7 w-16 rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      {/* 4. CURRENT MILESTONE Skeleton */}
      <div className="space-y-3 py-4 border-b border-border/40">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-56" rounded="sm" />
          <Skeleton className="h-3.5 w-28" rounded="xs" />
        </div>
        <Skeleton className="h-2 w-full rounded-full" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-40" rounded="xs" />
          <Skeleton className="h-3 w-36" rounded="xs" />
        </div>
      </div>

      {/* 5. SKILL GAPS Skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-5 w-44" rounded="sm" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="p-4 rounded-xl border border-border/60 bg-card/60 space-y-3">
              <div className="flex justify-between items-center">
                <Skeleton className="h-4 w-28" rounded="xs" />
                <SkeletonBadge size="sm" width="w-16" />
              </div>
              <Skeleton className="h-3 w-full" rounded="xs" />
              <div className="flex justify-between items-center pt-1 border-t border-border/40">
                <Skeleton className="h-3 w-20" rounded="xs" />
                <Skeleton className="h-6 w-16 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. RECOMMENDED ENTITIES Skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-5 w-48" rounded="sm" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="p-5 rounded-2xl border border-border/80 bg-card space-y-3 shadow-2xs">
              <SkeletonBadge size="sm" width="w-24" />
              <Skeleton className="h-5 w-3/4" rounded="sm" />
              <Skeleton className="h-3.5 w-full" rounded="xs" />
              <Skeleton className="h-10 w-full rounded-xl" />
              <div className="flex justify-between items-center pt-2 border-t border-border/40">
                <Skeleton className="h-3 w-16" rounded="xs" />
                <SkeletonButton size="sm" className="w-24 h-8" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
