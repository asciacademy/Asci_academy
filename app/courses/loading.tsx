import { AcademyPageShell } from "@/components/academy/academy-shell"
import { CourseGridSkeleton } from "@/components/skeleton/courses/CourseGridSkeleton"
import { Skeleton } from "@/components/skeleton/Skeleton"

export default function CoursesLoading() {
  return (
    <AcademyPageShell>
      <div
        className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-8 select-none"
        aria-busy="true"
        aria-label="Loading curriculum catalog"
      >
        <div className="space-y-3">
          <Skeleton className="h-4 w-32" rounded="xs" />
          <Skeleton className="h-10 sm:h-12 w-80 max-w-full" rounded="sm" />
          <Skeleton className="h-5 w-96 max-w-full" rounded="xs" />
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-full max-w-sm rounded-xl" />
          <Skeleton className="h-10 w-32 rounded-xl hidden sm:block" />
        </div>
        <CourseGridSkeleton count={8} columns={4} />
      </div>
    </AcademyPageShell>
  )
}
