import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { getPublishedOpportunities } from "@/lib/intelligence/db"
import { JobsView } from "@/components/career/jobs-view"
import type { OpportunityMode } from "@/types/opportunities"
import type { DeadlineFilter, SortOption } from "@/lib/intelligence/types"

export const metadata: Metadata = {
  title: "Engineering Jobs — Career Opportunities | ASCI Academy",
  description:
    "Direct engineering openings, software development careers, and high-growth tech positions. Continuously verified across official company career APIs.",
}

interface JobsPageProps {
  searchParams: Promise<{
    dept?: string
    mode?: string
    exp?: string
    employment?: string
    skills?: string
    country?: string
    city?: string
    org?: string
    deadline?: string
    sort?: string
    q?: string
    page?: string
  }>
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const params = await searchParams
  const department = params.dept && params.dept !== "All Departments" ? params.dept : undefined
  const rawMode = params.mode?.toLowerCase()
  const activeMode =
    rawMode === "offline"
      ? "in-person"
      : rawMode && ["online", "hybrid", "in-person"].includes(rawMode)
      ? (rawMode as OpportunityMode)
      : undefined

  const experienceLevel = params.exp && params.exp !== "all" ? params.exp : undefined
  const employmentType = params.employment && params.employment !== "all" ? params.employment : undefined
  const skills = params.skills ? params.skills.split(",").map((s) => s.trim()) : undefined
  const country = params.country || undefined
  const city = params.city || undefined
  const organization = params.org || undefined
  const deadlineFilter =
    params.deadline && ["closing_today", "this_week", "this_month", "later"].includes(params.deadline)
      ? (params.deadline as DeadlineFilter)
      : undefined
  const searchQuery = params.q || undefined
  const sortBy =
    params.sort && ["recommended", "newest", "closing_soon", "popular", "deadline", "prize_pool"].includes(params.sort)
      ? (params.sort as SortOption)
      : "recommended"

  const currentPage = Math.max(1, parseInt(params.page || "1", 10))
  const pageSize = 18
  const offset = (currentPage - 1) * pageSize

  // Query real database-backed jobs
  const catalogResult = await getPublishedOpportunities({
    type: "job",
    department,
    mode: activeMode,
    experienceLevel,
    employmentType,
    skills,
    country,
    city,
    organization,
    deadlineFilter,
    search: searchQuery,
    sort: sortBy,
    limit: pageSize,
    offset,
    excludeExpired: true,
  })

  return (
    <div className="min-h-screen bg-white lg:bg-[#DEEDFC] dark:bg-background text-foreground flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <JobsView
            initialJobs={catalogResult.opportunities}
            initialTotalCount={catalogResult.totalCount}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}
