import * as React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Skeleton } from "@/components/skeleton/Skeleton"
import { CourseGridSkeleton } from "@/components/skeleton/courses/CourseGridSkeleton"

export default function LearnLoading() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <Navbar />
      <main className="flex-1 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 w-full select-none" aria-busy="true" aria-label="Loading curriculum catalog">
        {/* Header Skeleton */}
        <div className="space-y-3 pb-6 border-b border-border/60">
          <Skeleton className="h-8 w-56 sm:w-72" rounded="sm" />
          <Skeleton className="h-4 w-96 max-w-full" rounded="xs" />
        </div>

        {/* Tab List Skeleton */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/40">
          {["All Courses", "My Learning", "Learning Paths", "Certificates", "Skills"].map((tab) => (
            <Skeleton key={tab} className="h-9 w-28 rounded-xl shrink-0" />
          ))}
        </div>

        {/* Filter Controls Skeleton */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Skeleton className="h-10 w-full sm:w-80 rounded-xl" />
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Skeleton className="h-10 w-32 rounded-xl" />
            <Skeleton className="h-10 w-32 rounded-xl" />
          </div>
        </div>

        {/* Courses Grid Skeleton */}
        <CourseGridSkeleton count={6} columns={3} />
      </main>
      <Footer />
    </div>
  )
}
