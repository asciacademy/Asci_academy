import { Skeleton } from "@/components/ui/skeleton"

export default function OnboardingLoading() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-[560px] flex-col justify-center space-y-5 px-4 py-12">
      <Skeleton className="h-9 w-56" />
      <Skeleton className="h-64 w-full" />
    </main>
  )
}
