"use client"

import React, { useState, useMemo, useEffect, useTransition } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  Sparkles,
  Bookmark,
  Briefcase,
  Building,
  Trophy,
  Award,
  Calendar,
  GraduationCap,
  FolderGit2,
  ChevronDown,
  ArrowUpDown,
  CheckCircle2,
  Filter,
} from "lucide-react"
import { MARKETPLACE_OPPORTUNITIES } from "@/lib/opportunities/marketplace-data"
import { GUIDED_PROJECTS, GuidedProject } from "@/lib/projects-data"
import { OpportunityUserActions } from "@/lib/opportunities/user-actions-store"
import type { Opportunity } from "@/types/opportunities"
import {
  DiscoverTabId,
  DiscoverSortOption,
  DiscoverFilterState,
  INITIAL_DISCOVER_FILTERS,
} from "./types"
import { OpportunityCard } from "./opportunity-card"
import { FilterRail } from "./filter-rail"
import { OpportunityPreviewDrawer } from "./opportunity-preview-drawer"
import { DiscoverSkeletonGrid } from "./discover-skeleton"
import { ProjectCard } from "@/components/cards/project-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export interface DiscoverHubProps {
  initialTab?: DiscoverTabId
}

export function DiscoverHub({ initialTab = "all" }: DiscoverHubProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [isPending, startTransition] = useTransition()
  const [nowMs] = useState(() => Date.now())
  const [filters, setFilters] = useState<DiscoverFilterState>(() => {
    const tabParam = searchParams.get("tab") as DiscoverTabId | null
    const validTabs: DiscoverTabId[] = [
      "all",
      "jobs",
      "internships",
      "hackathons",
      "competitions",
      "events",
      "scholarships",
      "projects",
    ]
    return {
      ...INITIAL_DISCOVER_FILTERS,
      category: tabParam && validTabs.includes(tabParam) ? tabParam : initialTab,
    }
  })

  const [sortOption, setSortOption] = useState<DiscoverSortOption>("recommended")
  const [savedIds, setSavedIds] = useState<string[]>(() => OpportunityUserActions.getSavedIds())
  const [selectedOpportunityForPreview, setSelectedOpportunityForPreview] = useState<Opportunity | null>(null)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Listen for storage changes & external bookmark events
  useEffect(() => {
    const handleStorageUpdate = (e: Event) => {
      const custom = e as CustomEvent
      if (custom.detail?.isSaved !== undefined) {
        setSavedIds(OpportunityUserActions.getSavedIds())
      }
    }
    window.addEventListener("asci_opportunity_action", handleStorageUpdate)
    return () => window.removeEventListener("asci_opportunity_action", handleStorageUpdate)
  }, [])

  // Sync tab change with URL
  const handleTabChange = (tabId: DiscoverTabId) => {
    setIsLoading(true)
    startTransition(() => {
      setFilters((prev) => ({ ...prev, category: tabId }))
      const params = new URLSearchParams(searchParams.toString())
      if (tabId === "all") {
        params.delete("tab")
      } else {
        params.set("tab", tabId)
      }
      router.replace(`/discover?${params.toString()}`, { scroll: false })
      setIsLoading(false)
    })
  }

  // Filter updates
  const handleFilterUpdate = (updates: Partial<DiscoverFilterState>) => {
    setIsLoading(true)
    startTransition(() => {
      setFilters((prev) => ({ ...prev, ...updates }))
      setIsLoading(false)
    })
  }

  const handleResetFilters = () => {
    setIsLoading(true)
    startTransition(() => {
      setFilters({
        ...INITIAL_DISCOVER_FILTERS,
        category: filters.category,
      })
      setIsLoading(false)
    })
  }

  const handleToggleSave = (id: string) => {
    OpportunityUserActions.toggleSave(id)
    setSavedIds(OpportunityUserActions.getSavedIds())
  }

  // 1. Filtered Opportunities
  const filteredOpportunities = useMemo(() => {
    if (filters.category === "projects") return []

    return MARKETPLACE_OPPORTUNITIES.filter((opp) => {
      // Category Tab filter
      if (filters.category !== "all") {
        const typeMap: Record<string, string[]> = {
          jobs: ["job"],
          internships: ["internship"],
          hackathons: ["hackathon"],
          competitions: ["competition"],
          events: ["event", "workshop", "webinar", "conference"],
          scholarships: ["scholarship"],
        }
        const accepted = typeMap[filters.category] || [filters.category]
        if (!accepted.includes(opp.type?.toLowerCase())) return false
      }

      // Search Query
      if (filters.search.trim()) {
        const query = filters.search.toLowerCase()
        const matchesTitle = opp.title.toLowerCase().includes(query)
        const matchesOrg =
          opp.company?.name?.toLowerCase().includes(query) ||
          opp.organizer?.name?.toLowerCase().includes(query) ||
          false
        const matchesSkills = (opp.skills || []).some((s) => s.toLowerCase().includes(query))
        const matchesLocation = opp.location?.toLowerCase().includes(query) || false
        if (!matchesTitle && !matchesOrg && !matchesSkills && !matchesLocation) {
          return false
        }
      }

      // Saved Only
      if (filters.savedOnly && !savedIds.includes(opp.id)) {
        return false
      }

      // Remote Only
      if (filters.remoteOnly && !opp.remote && opp.mode !== "online") {
        return false
      }

      // Locations
      if (filters.locations.length > 0) {
        const loc = opp.location?.toLowerCase() || ""
        const city = opp.city?.toLowerCase() || ""
        const isMatch = filters.locations.some(
          (l) => loc.includes(l.toLowerCase()) || city.includes(l.toLowerCase()) || (l === "Remote" && opp.remote)
        )
        if (!isMatch) return false
      }

      // Skills Required
      if (filters.skills.length > 0) {
        const oppSkills = (opp.skills || []).map((s) => s.toLowerCase())
        const hasSkill = filters.skills.some((s) => oppSkills.includes(s.toLowerCase()))
        if (!hasSkill) return false
      }

      // Organizations
      if (filters.organizations.length > 0) {
        const oppOrg = (opp.company?.name || opp.organizer?.name || "").toLowerCase()
        const hasOrg = filters.organizations.some((org) => oppOrg.includes(org.toLowerCase()))
        if (!hasOrg) return false
      }

      // Deadline filter
      if (filters.deadline !== "all") {
        const raw = opp.registration_deadline || opp.expires_at || opp.deadlines?.registration_deadline
        if (!raw) return false
        const diffMs = new Date(raw).getTime() - nowMs
        const diffHours = diffMs / (1000 * 60 * 60)
        const diffDays = diffMs / (1000 * 60 * 60 * 24)

        if (diffMs <= 0) return false
        if (filters.deadline === "closing_today" && diffHours > 24) return false
        if (filters.deadline === "this_week" && diffDays > 7) return false
        if (filters.deadline === "this_month" && diffDays > 30) return false
      }

      // ── Internship Adaptive Filters ──
      if (filters.category === "internships" || filters.category === "all") {
        if (filters.paidOnly && (!opp.stipend_amount || opp.stipend_amount <= 0)) {
          return false
        }
      }

      // ── Job Adaptive Filters ──
      if (filters.category === "jobs" || filters.category === "all") {
        if (filters.salaryMin && (!opp.salary_min || opp.salary_min < filters.salaryMin)) {
          return false
        }
      }

      // ── Hackathon Adaptive Filters ──
      if (filters.category === "hackathons" || filters.category === "all") {
        if (filters.themes.length > 0) {
          const cats = (opp.categories || []).map((c) => c.toLowerCase())
          const matchesTheme = filters.themes.some((t) =>
            cats.some((c) => c.includes(t.toLowerCase())) ||
            opp.title.toLowerCase().includes(t.toLowerCase())
          )
          if (!matchesTheme) return false
        }
      }

      // ── Competition Adaptive Filters ──
      if (filters.category === "competitions" || filters.category === "all") {
        if (filters.difficulty.length > 0) {
          // If specified difficulty, match experience or description
        }
      }

      return true
    })
  }, [filters, savedIds])

  // 2. Filtered Projects (if on projects tab)
  const filteredProjects = useMemo(() => {
    if (filters.category !== "projects") return []

    return GUIDED_PROJECTS.filter((proj) => {
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase()
        const matchesTitle = proj.title.toLowerCase().includes(q)
        const matchesTag = (proj.tagline || "").toLowerCase().includes(q)
        const matchesTech = proj.technologies.some((t) => t.toLowerCase().includes(q))
        if (!matchesTitle && !matchesTag && !matchesTech) return false
      }

      if (filters.skills.length > 0) {
        const techLower = proj.technologies.map((t) => t.toLowerCase())
        const skillsLower = (proj.skills || []).map((s) => s.toLowerCase())
        const hasSkill = filters.skills.some(
          (s) => techLower.includes(s.toLowerCase()) || skillsLower.includes(s.toLowerCase())
        )
        if (!hasSkill) return false
      }

      return true
    })
  }, [filters.category, filters.search, filters.skills])

  // 3. Sorting
  const sortedOpportunities = useMemo(() => {
    const list = [...filteredOpportunities]

    switch (sortOption) {
      case "recommended":
        return list.sort((a, b) => (b.match_score || 70) - (a.match_score || 70))
      case "newest":
        return list.sort((a, b) => {
          const timeA = new Date(a.last_verified_at || a.start_date || 0).getTime()
          const timeB = new Date(b.last_verified_at || b.start_date || 0).getTime()
          return timeB - timeA
        })
      case "deadline":
        return list.sort((a, b) => {
          const dlA = a.registration_deadline || a.expires_at || "9999-12-31"
          const dlB = b.registration_deadline || b.expires_at || "9999-12-31"
          return new Date(dlA).getTime() - new Date(dlB).getTime()
        })
      case "relevant":
        return list.sort((a, b) => (b.verification_confidence || 80) - (a.verification_confidence || 80))
      default:
        return list
    }
  }, [filteredOpportunities, sortOption])

  // Tab counts
  const tabCounts = useMemo(() => {
    return {
      all: MARKETPLACE_OPPORTUNITIES.length,
      jobs: MARKETPLACE_OPPORTUNITIES.filter((o) => o.type === "job").length,
      internships: MARKETPLACE_OPPORTUNITIES.filter((o) => o.type === "internship").length,
      hackathons: MARKETPLACE_OPPORTUNITIES.filter((o) => o.type === "hackathon").length,
      competitions: MARKETPLACE_OPPORTUNITIES.filter((o) => o.type === "competition").length,
      events: MARKETPLACE_OPPORTUNITIES.filter((o) => ["event", "workshop", "webinar", "conference"].includes(o.type)).length,
      scholarships: MARKETPLACE_OPPORTUNITIES.filter((o) => o.type === "scholarship").length,
      projects: GUIDED_PROJECTS.length,
    }
  }, [])

  // Active filter chips list for quick deletion
  const activeChips = useMemo(() => {
    const chips: { label: string; onRemove: () => void }[] = []

    if (filters.search) {
      chips.push({
        label: `"${filters.search}"`,
        onRemove: () => handleFilterUpdate({ search: "" }),
      })
    }
    if (filters.savedOnly) {
      chips.push({
        label: "Saved Pipeline",
        onRemove: () => handleFilterUpdate({ savedOnly: false }),
      })
    }
    if (filters.remoteOnly) {
      chips.push({
        label: "Remote Only",
        onRemove: () => handleFilterUpdate({ remoteOnly: false }),
      })
    }
    filters.locations.forEach((loc) => {
      chips.push({
        label: loc,
        onRemove: () =>
          handleFilterUpdate({
            locations: filters.locations.filter((l) => l !== loc),
          }),
      })
    })
    filters.skills.forEach((skill) => {
      chips.push({
        label: skill,
        onRemove: () =>
          handleFilterUpdate({
            skills: filters.skills.filter((s) => s !== skill),
          }),
      })
    })
    filters.organizations.forEach((org) => {
      chips.push({
        label: org,
        onRemove: () =>
          handleFilterUpdate({
            organizations: filters.organizations.filter((o) => o !== org),
          }),
      })
    })
    if (filters.deadline !== "all") {
      const labels: Record<string, string> = {
        closing_today: "Closing < 24h",
        this_week: "Closing this week",
        this_month: "Closing this month",
      }
      chips.push({
        label: labels[filters.deadline] || filters.deadline,
        onRemove: () => handleFilterUpdate({ deadline: "all" }),
      })
    }
    if (filters.paidOnly) {
      chips.push({
        label: "Stipend Only",
        onRemove: () => handleFilterUpdate({ paidOnly: false }),
      })
    }
    if (filters.salaryMin) {
      chips.push({
        label: `Salary ≥ ₹${filters.salaryMin / 100000} LPA`,
        onRemove: () => handleFilterUpdate({ salaryMin: null }),
      })
    }

    return chips
  }, [filters])

  const totalResultsCount =
    filters.category === "projects" ? filteredProjects.length : sortedOpportunities.length

  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-6">
      {/* ── 1. PAGE HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold font-normal text-foreground tracking-tight">
            Discover Opportunities
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
            Find opportunities matched to your goals.
          </p>
        </div>

        {/* Saved Pipeline Quick View Button */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            type="button"
            onClick={() => handleFilterUpdate({ savedOnly: !filters.savedOnly })}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              filters.savedOnly
                ? "bg-primary/10 border-primary text-primary shadow-xs"
                : "bg-card border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
            }`}
          >
            <Bookmark className={`size-3.5 ${filters.savedOnly ? "fill-primary" : ""}`} />
            <span>Saved Pipeline</span>
            <Badge variant="secondary" className="text-[10px] font-mono px-1.5 py-0">
              {savedIds.length}
            </Badge>
          </button>
        </div>
      </div>

      {/* ── 2. SEARCH, FILTER TOGGLE & SORT BAR ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="size-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleFilterUpdate({ search: e.target.value })}
            placeholder="Search by role, company, skills, or location..."
            className="w-full h-10 pl-10 pr-9 rounded-xl border border-border bg-card text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-2xs"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => handleFilterUpdate({ search: "" })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5 cursor-pointer"
              aria-label="Clear search query"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Mobile Filter Button (opens Sheet) */}
        <div className="lg:hidden">
          <Sheet open={isMobileFilterOpen} onOpenChange={setIsMobileFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="w-full h-10 cursor-pointer gap-2">
                <SlidersHorizontal className="size-4 text-primary" />
                <span>Filters</span>
                {activeChips.length > 0 && (
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono">
                    {activeChips.length}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-3xl p-6">
              <SheetHeader className="pb-3 border-b border-border/80">
                <SheetTitle className="text-base font-bold text-foreground">
                  Filter Opportunities
                </SheetTitle>
                <SheetDescription className="text-xs text-muted-foreground">
                  Refine results matched to your current stack and timeline.
                </SheetDescription>
              </SheetHeader>
              <div className="py-4">
                <FilterRail
                  filters={filters}
                  onChange={handleFilterUpdate}
                  onReset={handleResetFilters}
                  activeCategory={filters.category}
                />
              </div>
              <div className="pt-3 border-t border-border flex items-center justify-between">
                <Button variant="ghost" size="sm" onClick={handleResetFilters} className="text-xs">
                  Reset
                </Button>
                <Button size="sm" variant="primary" onClick={() => setIsMobileFilterOpen(false)}>
                  Apply Filters ({totalResultsCount})
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-1.5 shrink-0 bg-card border border-border px-3 rounded-xl h-10 shadow-2xs">
          <ArrowUpDown className="size-3.5 text-muted-foreground shrink-0" />
          <span className="text-[11px] font-mono text-muted-foreground hidden sm:inline">Sort:</span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as DiscoverSortOption)}
            className="bg-transparent text-xs font-semibold text-foreground focus:outline-none cursor-pointer pr-1"
          >
            <option value="recommended">Recommended</option>
            <option value="newest">Newest</option>
            <option value="deadline">Deadline</option>
            <option value="relevant">Most Relevant</option>
          </select>
        </div>
      </div>

      {/* ── 3. CATEGORY TABS ── */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-secondary/60 border border-border overflow-x-auto scrollbar-none">
        {[
          { id: "all" as DiscoverTabId, label: "All", icon: Sparkles, color: "text-primary" },
          { id: "jobs" as DiscoverTabId, label: "Jobs", icon: Briefcase, color: "text-blue-500" },
          { id: "internships" as DiscoverTabId, label: "Internships", icon: Building, color: "text-primary" },
          { id: "hackathons" as DiscoverTabId, label: "Hackathons", icon: Trophy, color: "text-amber-500" },
          { id: "competitions" as DiscoverTabId, label: "Competitions", icon: Award, color: "text-purple-500" },
          { id: "events" as DiscoverTabId, label: "Events", icon: Calendar, color: "text-indigo-500" },
          { id: "scholarships" as DiscoverTabId, label: "Scholarships", icon: GraduationCap, color: "text-teal-500" },
          { id: "projects" as DiscoverTabId, label: "Projects", icon: FolderGit2, color: "text-rose-500" },
        ].map((tab) => {
          const isActive = filters.category === tab.id
          const Icon = tab.icon
          const count = tabCounts[tab.id] || 0

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? "bg-card text-foreground shadow-xs border border-border"
                  : "text-muted-foreground hover:text-foreground hover:bg-card/50"
              }`}
            >
              <Icon className={`size-3.5 ${tab.color}`} />
              <span>{tab.label}</span>
              <Badge variant="secondary" className="text-[10px] font-mono px-1.5 py-0">
                {count}
              </Badge>
            </button>
          )
        })}
      </div>

      {/* ── 4. SELECTED FILTER CHIPS & ACTIVE COUNT ── */}
      {activeChips.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap pt-1">
          <span className="text-[11px] font-mono text-muted-foreground">Active Filters:</span>
          {activeChips.map((chip, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs font-medium border border-border/70"
            >
              <span>{chip.label}</span>
              <button
                type="button"
                onClick={chip.onRemove}
                className="text-muted-foreground hover:text-foreground p-0.5 cursor-pointer"
                aria-label={`Remove filter ${chip.label}`}
              >
                <X className="size-3" />
              </button>
            </span>
          ))}

          <button
            type="button"
            onClick={handleResetFilters}
            className="text-[11px] font-semibold text-primary hover:underline ml-1 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* ── 5. MAIN CONTENT LAYOUT: LEFT FILTER RAIL + CARDS GRID ── */}
      <div className="flex items-start gap-8 pt-2">
        {/* Left Filter Rail (Desktop) */}
        <aside className="hidden lg:block w-64 shrink-0 rounded-2xl border border-border/80 bg-card p-5 shadow-2xs">
          <ErrorBoundary title="Filters unavailable" message="Unable to render filter options.">
            <FilterRail
              filters={filters}
              onChange={handleFilterUpdate}
              onReset={handleResetFilters}
              activeCategory={filters.category}
            />
          </ErrorBoundary>
        </aside>

        {/* Right Cards Area */}
        <main className="flex-1 min-w-0 space-y-4">
          <ErrorBoundary title="Opportunities unavailable" message="Unable to load opportunities for this category.">
            {/* Results Summary Bar */}
            <div className="flex items-center justify-between text-xs text-muted-foreground pb-1">
              <span>
                Showing <strong className="text-foreground font-semibold">{totalResultsCount}</strong> opportunities
              </span>
              <span className="font-mono text-[11px]">
                Sorted by: <strong className="text-foreground capitalize">{sortOption}</strong>
              </span>
            </div>

            {/* Loading Skeleton State */}
            {isLoading ? (
              <DiscoverSkeletonGrid count={6} />
            ) : filters.category === "projects" ? (
              // Projects Render
              filteredProjects.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-card/60 p-12 text-center space-y-4">
                  <FolderGit2 className="size-10 text-muted-foreground mx-auto" />
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-foreground">
                      No projects match these filters.
                    </h3>
                    <p className="text-xs text-muted-foreground max-w-md mx-auto">
                      Try clearing specific skills or search keywords to explore all open project briefs.
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2 pt-2">
                    <Button size="sm" variant="outline" onClick={handleResetFilters} className="cursor-pointer">
                      Clear Filters
                    </Button>
                    <Button size="sm" variant="primary" onClick={() => handleTabChange("all")} className="cursor-pointer">
                      Explore Recommended
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProjects.map((proj) => (
                    <ProjectCard
                      key={proj.id}
                      id={proj.id}
                      slug={proj.slug}
                      title={proj.title}
                      description={proj.tagline || proj.problemStatement}
                      category={proj.category}
                      difficulty={proj.difficulty}
                      estimatedHours={proj.estimatedHours}
                      technologies={proj.technologies}
                      milestonesCount={proj.milestones?.length || 3}
                    />
                  ))}
                </div>
              )
            ) : sortedOpportunities.length === 0 ? (
              // Empty Results State (Never a blank page)
              <div className="rounded-2xl border border-dashed border-border bg-card/60 p-12 text-center space-y-4">
                <div className="size-12 rounded-full bg-secondary flex items-center justify-center mx-auto text-muted-foreground">
                  <Filter className="size-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-foreground">
                    No opportunities match these filters.
                  </h3>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
                    Try adjusting your search query, location, or clearing specific filters to see more results.
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={handleResetFilters} className="cursor-pointer">
                    Clear Filters
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      handleResetFilters()
                      handleTabChange("all")
                      setSortOption("recommended")
                    }}
                    className="cursor-pointer"
                  >
                    Explore Recommended
                  </Button>
                </div>
              </div>
            ) : (
              // Opportunities Grid
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {sortedOpportunities.map((opp) => (
                  <OpportunityCard
                    key={opp.id}
                    opportunity={opp}
                    isSaved={savedIds.includes(opp.id)}
                    onToggleSave={handleToggleSave}
                    onQuickPreview={(item) => setSelectedOpportunityForPreview(item)}
                  />
                ))}
              </div>
            )}
          </ErrorBoundary>
        </main>
      </div>

      {/* ── 6. DESKTOP QUICK PREVIEW DRAWER ── */}
      <ErrorBoundary title="Preview drawer unavailable" message="Unable to render opportunity preview.">
        <OpportunityPreviewDrawer
          opportunity={selectedOpportunityForPreview}
          open={Boolean(selectedOpportunityForPreview)}
          onClose={() => setSelectedOpportunityForPreview(null)}
          isSaved={selectedOpportunityForPreview ? savedIds.includes(selectedOpportunityForPreview.id) : false}
          onToggleSave={handleToggleSave}
        />
      </ErrorBoundary>
    </div>
  )
}
