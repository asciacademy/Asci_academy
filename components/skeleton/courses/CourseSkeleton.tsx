import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"
import { SkeletonBadge } from "../SkeletonBadge"
import { SkeletonButton } from "../SkeletonButton"

export interface CourseSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CourseSkeleton({ className, ...props }: CourseSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading course"
      className={cn("space-y-6 max-w-5xl mx-auto p-4 sm:p-6", className)}
      {...props}
    >
      <div className="space-y-2">
        <SkeletonBadge size="sm" width="w-24" />
        <Skeleton className="h-8 w-80 max-w-full" rounded="sm" />
        <Skeleton className="h-4 w-96 max-w-full" rounded="xs" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <Skeleton className="w-full aspect-video rounded-2xl" />
          <div className="space-y-2 pt-2">
            <Skeleton className="h-5 w-40" rounded="sm" />
            <Skeleton className="h-3.5 w-full" rounded="xs" />
            <Skeleton className="h-3.5 w-4/5" rounded="xs" />
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border/80 bg-card space-y-4 h-fit">
          <Skeleton className="h-5 w-32" rounded="sm" />
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/40">
                <Skeleton className="h-3.5 w-3.5" rounded="full" />
                <Skeleton className="h-3 w-40" rounded="xs" />
              </div>
            ))}
          </div>
          <SkeletonButton size="md" className="w-full h-11" />
        </div>
      </div>
    </div>
  )
}
