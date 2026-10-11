import * as React from "react"
import { Skeleton } from "@/components/skeleton/Skeleton"
import { SkeletonButton } from "@/components/skeleton/SkeletonButton"

export default function ApplicationsLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading application pipeline"
      className="min-h-screen bg-background text-foreground"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 select-none">
        {/* Header Skeleton */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border/60">
          <div className="space-y-2">
            <Skeleton className="h-8 w-64" rounded="sm" />
            <Skeleton className="h-4 w-96 max-w-full" rounded="xs" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-28 rounded-xl" />
            <SkeletonButton size="md" className="w-36 h-10 rounded-xl" />
          </div>
        </div>

        {/* 4 Pipeline Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl border border-border/70 bg-card space-y-3 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-3 w-20" rounded="xs" />
                <Skeleton className="size-4" rounded="full" />
              </div>
              <Skeleton className="h-8 w-16" rounded="sm" />
              <Skeleton className="h-3 w-32" rounded="xs" />
            </div>
          ))}
        </div>

        {/* Stage Filter Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/40">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-24 rounded-xl shrink-0" />
          ))}
        </div>

        {/* Search Bar Skeleton */}
        <Skeleton className="h-11 w-full rounded-xl" />

        {/* Applications List Skeleton */}
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xs"
            >
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-5 w-20 rounded-md" />
                  <Skeleton className="h-4 w-32 rounded-xs" />
                </div>
                <Skeleton className="h-6 w-56 rounded-sm" />
                <Skeleton className="h-4 w-72 rounded-xs" />
                <div className="p-3 rounded-xl bg-secondary/40 border border-border/40">
                  <Skeleton className="h-4 w-64 rounded-xs" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="h-9 w-28 rounded-xl" />
                <SkeletonButton size="sm" className="w-24 h-9 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
