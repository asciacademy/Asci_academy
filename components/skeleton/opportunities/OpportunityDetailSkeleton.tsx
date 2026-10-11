import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"
import { SkeletonButton } from "../SkeletonButton"

export interface OpportunityDetailSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function OpportunityDetailSkeleton({ className, ...props }: OpportunityDetailSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading opportunity briefing"
      className={cn("max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 select-none", className)}
      {...props}
    >
      {/* Breadcrumb Skeleton */}
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-20" rounded="xs" />
        <Skeleton className="h-4 w-4" rounded="xs" />
        <Skeleton className="h-4 w-32" rounded="xs" />
      </div>

      {/* Header Banner / Card */}
      <div className="p-6 sm:p-8 rounded-2xl border border-border/80 bg-card space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <Skeleton className="size-16 rounded-2xl shrink-0" />
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-28" rounded="xs" />
                <Skeleton className="h-4 w-16" rounded="xs" />
              </div>
              <Skeleton className="h-7 w-72 sm:w-96" rounded="sm" />
              <div className="flex items-center gap-3 pt-1">
                <Skeleton className="h-4 w-24" rounded="xs" />
                <Skeleton className="h-4 w-32" rounded="xs" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Skeleton className="size-10 rounded-xl" />
            <SkeletonButton size="lg" className="w-36 h-11 rounded-xl" />
          </div>
        </div>

        {/* Quick Facts Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border/60">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-secondary/30 space-y-1.5">
              <Skeleton className="h-3 w-16" rounded="xs" />
              <Skeleton className="h-5 w-24" rounded="xs" />
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Layout (Content + Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl border border-border/70 bg-card space-y-4">
            <Skeleton className="h-6 w-44" rounded="sm" />
            <Skeleton className="h-4 w-full" rounded="xs" />
            <Skeleton className="h-4 w-full" rounded="xs" />
            <Skeleton className="h-4 w-3/4" rounded="xs" />
          </div>

          <div className="p-6 rounded-2xl border border-border/70 bg-card space-y-4">
            <Skeleton className="h-6 w-36" rounded="sm" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-7 w-20 rounded-lg" />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-border/70 bg-card space-y-4">
            <Skeleton className="h-5 w-32" rounded="sm" />
            <Skeleton className="h-4 w-full" rounded="xs" />
            <Skeleton className="h-4 w-2/3" rounded="xs" />
            <SkeletonButton size="md" className="w-full h-10 rounded-xl mt-2" />
          </div>
        </div>
      </div>
    </div>
  )
}
