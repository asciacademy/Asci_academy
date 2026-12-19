import { Skeleton } from "@/components/ui/skeleton"

export default function ContactLoading() {
  return (
    <main className="mx-auto w-full max-w-[1240px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Skeleton className="h-10 w-64" />
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <Skeleton className="h-52 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    </main>
  )
}
