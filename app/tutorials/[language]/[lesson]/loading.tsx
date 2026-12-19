import { Skeleton } from "@/components/ui/skeleton"

export default function TutorialLessonLoading() {
  return (
    <main className="mx-auto w-full max-w-[1240px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-5 w-48" />
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Skeleton className="h-80 w-full" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-56 w-full" />
        </div>
      </div>
    </main>
  )
}
