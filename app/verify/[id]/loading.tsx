import { Skeleton } from "@/components/ui/skeleton"

export default function VerifyDetailLoading() {
  return (
    <main className="mx-auto w-full max-w-[1040px] space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-28 w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    </main>
  )
}
