import { Skeleton } from "@/components/ui/skeleton"

export default function AboutLoading() {
  return (
    <main className="mx-auto w-full max-w-[1240px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-56 w-full" />
    </main>
  )
}
