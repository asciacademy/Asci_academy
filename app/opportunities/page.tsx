import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { createClient } from "@/utils/supabase/server"
import { getPublishedOpportunities, getOpportunityFeed, getOpportunityPosts } from "@/lib/intelligence/db"
import {
  UnifiedDiscoveryHub,
  OpportunityFeed,
  OpportunityPostsFeed,
  type NavPillar,
} from "@/components/opportunities"
import type { OpportunityType, OpportunityMode } from "@/types/opportunities"
import type { DeadlineFilter, SortOption } from "@/lib/intelligence/types"
import { Flame, Sparkles } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Opportunities Discovery | ASCI Academy",
  description:
    "Fast, unified discovery for hackathons, competitions, internships, jobs, and learning opportunities across the ASCI ecosystem. Indexed and continuously verified.",
}

interface OpportunitiesPageProps {
  searchParams: Promise<{
    pillar?: string
    type?: string
    mode?: string
    country?: string
    city?: string
    skills?: string
    eligibility?: string
    exp?: string
    deadline?: string
    org?: string
    sort?: string
    q?: string
    search?: string
    view?: string
    page?: string
  }>
}

export default async function OpportunitiesPage({ searchParams }: OpportunitiesPageProps) {
  const params = await searchParams
  const rawPillar = (params.pillar || "explore").toLowerCase()
  const activePillar: NavPillar = [
    "explore",
    "learn",
    "practice",
    "compete",
    "career",
  ].includes(rawPillar)
    ? (rawPillar as NavPillar)
    : "explore"

  const rawType = params.type?.toLowerCase()
  const activeType =
    rawType && ["hackathon", "competition", "internship", "job"].includes(rawType)
      ? (rawType as OpportunityType)
      : undefined

  const rawMode = params.mode?.toLowerCase()
  const activeMode =
    rawMode === "offline"
      ? "in-person"
      : rawMode && ["online", "hybrid", "in-person"].includes(rawMode)
      ? (rawMode as OpportunityMode)
      : undefined

  const country = params.country || undefined
  const city = params.city || undefined
  const skills = params.skills ? params.skills.split(",").map((s) => s.trim()) : undefined
  const eligibility = params.eligibility && params.eligibility !== "all" ? params.eligibility : undefined
  const experienceLevel = params.exp && params.exp !== "all" ? params.exp : undefined
  const deadlineFilter =
    params.deadline && ["closing_today", "this_week", "this_month", "later"].includes(params.deadline)
      ? (params.deadline as DeadlineFilter)
      : undefined
  const organization = params.org || undefined
  const searchQuery = params.q || params.search || undefined
  const sortBy =
    params.sort && ["recommended", "newest", "closing_soon", "popular", "deadline", "prize_pool"].includes(params.sort)
      ? (params.sort as SortOption)
      : "recommended"

  const currentPage = Math.max(1, parseInt(params.page || "1", 10))
  const pageSize = 18
  const offset = (currentPage - 1) * pageSize

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isPostsView = params.view === "posts" || params.type === "posts"
  const isFeedView = params.view === "feed" || params.type === "feed"

  // Determine pillar scoping types if no explicit type is selected
  let resolvedType: OpportunityType | OpportunityType[] | undefined = activeType
  let resolvedCategory: string | undefined = undefined

  if (!resolvedType) {
    if (activePillar === "compete") {
      resolvedType = ["hackathon", "competition"]
    } else if (activePillar === "career") {
      resolvedType = ["internship", "job"]
    } else if (activePillar === "learn") {
      resolvedCategory = "learn"
    } else if (activePillar === "practice") {
      resolvedCategory = "practice"
    }
  }

  // Query real database-backed opportunities with indexed filters
  const [catalogResult, feed, postsResult] = await Promise.all([
    !isFeedView && !isPostsView
      ? getPublishedOpportunities({
          type: resolvedType,
          mode: activeMode,
          country,
          city,
          skills,
          eligibility,
          experienceLevel,
          deadlineFilter,
          organization,
          category: resolvedCategory,
          search: searchQuery,
          sort: sortBy,
          limit: pageSize,
          offset,
          excludeExpired: true,
        })
      : Promise.resolve({ opportunities: [], totalCount: 0 }),
    isFeedView ? getOpportunityFeed(user?.id || null) : Promise.resolve(null),
    isPostsView ? getOpportunityPosts({ limit: 40 }) : Promise.resolve({ posts: [], total: 0 }),
  ])

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-background text-foreground flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top subtle bar for sub-views (Feed & Posts) */}
          <div className="flex items-center justify-between pb-4 border-b border-border mb-6 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-muted-foreground font-medium font-mono text-[11px] uppercase tracking-wider">
                Live Verified Intelligence
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/opportunities?view=feed"
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs transition-all ${
                  isFeedView
                    ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary bg-card border border-border"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>For You Feed</span>
              </Link>
              <Link
                href="/opportunities?view=posts"
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs transition-all ${
                  isPostsView
                    ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary bg-card border border-border"
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Community Posts</span>
              </Link>
            </div>
          </div>

          {/* Conditional Views: Feed vs Posts vs Unified Discovery Hub */}
          {isPostsView ? (
            <OpportunityPostsFeed
              initialPosts={postsResult.posts}
              isAdmin={user?.email?.endsWith("@asci.academy") || false}
            />
          ) : isFeedView && feed ? (
            <OpportunityFeed
              feed={feed}
              userName={user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Scholar"}
            />
          ) : (
            <UnifiedDiscoveryHub
              initialOpportunities={catalogResult.opportunities}
              initialTotalCount={catalogResult.totalCount}
              initialPillar={activePillar}
            />
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
