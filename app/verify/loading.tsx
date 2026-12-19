import { Skeleton } from "@/components/ui/skeleton"

export default function VerifyLoading() {
  return (
    <main className="mx-auto w-full max-w-[960px] space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-44 w-full" />
    </main>
  )
}
