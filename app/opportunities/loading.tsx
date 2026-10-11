import { NavbarSkeleton } from "@/components/skeleton/navigation"
import { OpportunitiesSkeleton } from "@/components/skeleton/opportunities/OpportunitiesSkeleton"

export default function OpportunitiesLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground" aria-busy="true">
      <NavbarSkeleton />
      <main className="max-w-[1240px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <OpportunitiesSkeleton />
      </main>
    </div>
  )
}
