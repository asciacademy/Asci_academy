import { Suspense } from "react"
import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DiscoverHub } from "@/components/discover/discover-hub"
import type { DiscoverTabId } from "@/components/discover/types"
import { DiscoverSkeletonGrid } from "@/components/discover/discover-skeleton"

export const metadata: Metadata = {
  title: "Discover Opportunities — Jobs, Internships, Hackathons & Competitions | ASCI Academy",
  description:
    "Explore verified engineering jobs, summer fellowships, hackathons with prize pools, and open project capstones. Directly connected with your ASCI learning credentials.",
}

interface DiscoverPageProps {
  searchParams: Promise<{
    tab?: string
  }>
}

export default async function DiscoverPage({ searchParams }: DiscoverPageProps) {
  const params = await searchParams
  const initialTab = params.tab as DiscoverTabId | undefined

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
              <div className="h-10 bg-secondary rounded-xl w-1/3 animate-pulse" />
              <DiscoverSkeletonGrid count={6} />
            </div>
          }
        >
          <DiscoverHub initialTab={initialTab} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
