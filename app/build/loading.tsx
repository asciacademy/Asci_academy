import { NavbarSkeleton } from "@/components/skeleton/navigation"
import { BuildSkeleton } from "@/components/skeleton/projects/BuildSkeleton"

export default function BuildLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground" aria-busy="true">
      <NavbarSkeleton />
      <main>
        <BuildSkeleton />
      </main>
    </div>
  )
}
