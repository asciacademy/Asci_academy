"use client"

import React, { useState, useEffect, useTransition, useMemo } from "react"
import Link from "next/link"
import { useSearchParams, useRouter, usePathname } from "next/navigation"
import {
  Compass,
  BookOpen,
  Code2,
  Trophy,
  Briefcase,
  Search,
  Filter,
  SlidersHorizontal,
  X,
  Sparkles,
  LayoutGrid,
  List,
  Clock,
  MapPin,
  Building,
  GraduationCap,
  Calendar,
  ChevronDown,
  Check,
  RotateCcw,
  Loader2,
  ArrowUpDown,
  Tag,
  Coins,
  Flame,
  CheckCircle2,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet"
import { OpportunityCard } from "./opportunity-card"
import { queryOpportunitiesAction } from "@/app/actions/discovery"
import { MARKETPLACE_OPPORTUNITIES } from "@/lib/opportunities/marketplace-data"
import type {
  Opportunity,
  OpportunityType,
  OpportunityMode,
} from "@/types/opportunities"
import type {
  DeadlineFilter,
  SortOption,
  OpportunityQueryOptions,
} from "@/lib/intelligence/types"

// -----------------------------------------------------------------------------
// CATEGORY NAVIGATION: All 9 Canonical Unstop-style Categories
// -----------------------------------------------------------------------------
export const MARKETPLACE_CATEGORIES: Array<{
  id: string
  label: string
  type?: OpportunityType
}> = [
  { id: "all", label: "All Opportunities" },
  { id: "jobs", label: "Jobs", type: "job" },
  { id: "internships", label: "Internships", type: "internship" },
  { id: "hackathons", label: "Hackathons", type: "hackathon" },
  { id: "competitions", label: "Competitions", type: "competition" },
  { id: "scholarships", label: "Scholarships", type: "scholarship" },
  { id: "fellowships", label: "Fellowships", type: "fellowship" },
  { id: "research", label: "Research", type: "research" },
  { id: "open_source", label: "Open Source", type: "open_source" },
  { id: "mentorship", label: "Mentorship", type: "mentorship" },
]

export type NavPillar = "explore" | "learn" | "practice" | "compete" | "career"

export const NAV_PILLARS = [
  { id: "explore", label: "Explore" },
  { id: "learn", label: "Learn" },
  { id: "practice", label: "Practice" },
  { id: "compete", label: "Compete" },
  { id: "career", label: "Career" },
]

// -----------------------------------------------------------------------------
// FILTER OPTIONS CONFIGURATION
// -----------------------------------------------------------------------------
export const POPULAR_SKILLS = [
  "Python",
  "AI",
  "ML",
  "FastAPI",
  "Docker",
  "React",
  "Next.js",
  "TypeScript",
  "Cloud",
  "Java",
  "Rust",
  "Go",
  "SQL",
]

export const DEADLINE_OPTIONS: Array<{ label: string; value: DeadlineFilter }> = [
  { label: "Closing today (< 24h)", value: "closing_today" },
  { label: "This week (< 7 days)", value: "this_week" },
  { label: "This month (< 30 days)", value: "this_month" },
  { label: "Later (> 30 days)", value: "later" },
]

export const ELIGIBILITY_OPTIONS = [
  { label: "Students (College & University)", value: "student" },
  { label: "Pre-final & Final Year", value: "final year" },
  { label: "Graduates / Freshers", value: "graduate" },
  { label: "Working Professionals", value: "professional" },
]

export const EXPERIENCE_OPTIONS = [
  { label: "Entry Level (0-1 yrs)", value: "0-1" },
  { label: "Mid Level (1-3 yrs)", value: "1-3" },
  { label: "Senior Level (3+ yrs)", value: "3+" },
]

export const COMPENSATION_OPTIONS = [
  { label: "All Compensation", value: "all" },
  { label: "Paid Only (Stipend / Salary / Prize)", value: "paid" },
  { label: "Unpaid / Volunteer", value: "unpaid" },
]

export const DIFFICULTY_OPTIONS = [
  { label: "All Difficulties", value: "all" },
  { label: "Beginner Friendly", value: "beginner" },
  { label: "Intermediate", value: "intermediate" },
  { label: "Advanced", value: "advanced" },
]

export const SORT_OPTIONS: Array<{ label: string; value: SortOption }> = [
  { label: "Recommended", value: "recommended" },
  { label: "Deadline soon", value: "deadline_soon" },
  { label: "Newest", value: "newest" },
  { label: "Best skill match", value: "best_match" },
]

export const POPULAR_CITIES = [
  "Bengaluru",
  "Hyderabad",
  "Delhi NCR",
  "Mumbai",
  "Pune",
  "Chennai",
  "San Francisco",
  "Remote",
]

export const POPULAR_COUNTRIES = [
  "India",
  "United States",
  "Singapore",
  "United Kingdom",
  "Germany",
  "Global",
]

interface UnifiedDiscoveryHubProps {
  initialOpportunities?: Opportunity[]
  initialTotalCount?: number
  initialPillar?: string
}

export function UnifiedDiscoveryHub({
  initialOpportunities,
  initialTotalCount = 0,
  initialPillar = "explore",
}: UnifiedDiscoveryHubProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // 1. Core State
  const [activePillar, setActivePillar] = useState(initialPillar || "explore")
  const [nowMs] = useState(() => Date.now())
  const [search, setSearch] = useState(searchParams.get("q") || "")
  const [debouncedSearch, setDebouncedSearch] = useState(search)
  const [activeType, setActiveType] = useState<string>(searchParams.get("type") || "all")
  const [activeMode, setActiveMode] = useState<string>(searchParams.get("mode") || "all")
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    searchParams.get("skills") ? searchParams.get("skills")!.split(",") : []
  )
  const [country, setCountry] = useState<string>(searchParams.get("country") || "")
  const [city, setCity] = useState<string>(searchParams.get("city") || "")
  const [eligibility, setEligibility] = useState<string>(searchParams.get("eligibility") || "all")
  const [experienceLevel, setExperienceLevel] = useState<string>(searchParams.get("exp") || "all")
  const [compensationFilter, setCompensationFilter] = useState<string>("all")
  const [deadlineFilter, setDeadlineFilter] = useState<DeadlineFilter | "all">(
    (searchParams.get("deadline") as DeadlineFilter) || "all"
  )
  const [organization, setOrganization] = useState<string>(searchParams.get("org") || "")
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) || "recommended"
  )
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [page, setPage] = useState(1)
  const pageSize = 12

  // Data & Transition state
  const [isPending, startTransition] = useTransition()
  const fallbackOpportunities = useMemo(() => {
    return initialOpportunities !== undefined
      ? initialOpportunities
      : MARKETPLACE_OPPORTUNITIES
  }, [initialOpportunities])

  const [rawDbOpportunities, setRawDbOpportunities] = useState<Opportunity[]>(fallbackOpportunities)
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)

  // 2. Guaranteed non-expired recommended opportunities (3 to 6 items)
  const recommendedOpportunities = useMemo(() => {
    const pool = (initialOpportunities !== undefined ? initialOpportunities : MARKETPLACE_OPPORTUNITIES).filter(
      (opp) =>
        !opp.is_expired &&
        opp.status !== "expired" &&
        new Date(opp.registration_deadline || opp.expires_at || 0).getTime() > nowMs
    ).sort((a, b) => (b.match_score || 0) - (a.match_score || 0))
    return pool.slice(0, 4) // 4 high-match opportunities (3–6 specified by prompt)
  }, [initialOpportunities, nowMs])

  // 3. Debounce Search Input (200ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 200)
    return () => clearTimeout(timer)
  }, [search])

  // 4. Client Search & Filtering Pipeline
  // Supports natural keyword, role, skill, organization, technology, mode, eligibility, experience, paid/unpaid, deadline, difficulty
  const filteredOpportunities = useMemo(() => {
    const baseSource = rawDbOpportunities

    let list = baseSource.filter(
      (opp) =>
        !opp.is_expired &&
        opp.status !== "expired" &&
        new Date(opp.registration_deadline || opp.expires_at || 0).getTime() > nowMs
    )

    // Natural Keyword / Role / Skill / Organization / Technology
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase().trim()
      list = list.filter((opp) => {
        const titleMatch = (opp.title || "").toLowerCase().includes(q)
        const orgMatch = (opp.company?.name || opp.organizer?.name || "")
          .toLowerCase()
          .includes(q)
        const skillsMatch = (opp.skills || []).some((s) => s.toLowerCase().includes(q))
        const techsMatch = (opp.technologies || []).some((t) => t.toLowerCase().includes(q))
        const descMatch = (opp.description || opp.short_description || "")
          .toLowerCase()
          .includes(q)
        const eligibilityMatch = (opp.eligibility || "").toLowerCase().includes(q)
        const typeMatch = (opp.type || "").toLowerCase().includes(q)
        return (
          titleMatch ||
          orgMatch ||
          skillsMatch ||
          techsMatch ||
          descMatch ||
          eligibilityMatch ||
          typeMatch
        )
      })
    }

    // Type / Category
    if (activeType && activeType !== "all") {
      list = list.filter((opp) => opp.type === activeType)
    }

    // Remote / Mode
    if (activeMode && activeMode !== "all") {
      if (activeMode === "online") {
        list = list.filter((opp) => opp.mode === "online" || opp.remote)
      } else {
        list = list.filter((opp) => opp.mode === activeMode)
      }
    }

    // Skills
    if (selectedSkills.length > 0) {
      list = list.filter((opp) => {
        const oppSkills = (opp.skills || []).map((s) => s.toLowerCase())
        return selectedSkills.some((s) => oppSkills.includes(s.toLowerCase()))
      })
    }

    // Location: Country & City
    if (country.trim()) {
      const c = country.toLowerCase().trim()
      list = list.filter((opp) => (opp.country || "").toLowerCase().includes(c))
    }
    if (city.trim()) {
      const ct = city.toLowerCase().trim()
      list = list.filter((opp) => (opp.city || "").toLowerCase().includes(ct))
    }

    // Eligibility
    if (eligibility && eligibility !== "all") {
      const el = eligibility.toLowerCase()
      list = list.filter((opp) => (opp.eligibility || "").toLowerCase().includes(el))
    }

    // Experience
    if (experienceLevel && experienceLevel !== "all") {
      list = list.filter((opp) =>
        (opp.experience_requirements || "")
          .toLowerCase()
          .includes(experienceLevel.toLowerCase())
      )
    }

    // Paid / Unpaid
    if (compensationFilter !== "all") {
      if (compensationFilter === "paid") {
        list = list.filter(
          (opp) =>
            (opp.stipend_amount && opp.stipend_amount > 0) ||
            (opp.salary_max && opp.salary_max > 0) ||
            (opp.prize_pool && opp.prize_pool > 0)
        )
      } else if (compensationFilter === "unpaid") {
        list = list.filter(
          (opp) =>
            (!opp.stipend_amount || opp.stipend_amount === 0) &&
            (!opp.salary_max || opp.salary_max === 0) &&
            (!opp.prize_pool || opp.prize_pool === 0)
        )
      }
    }

    // Deadline Filter
    if (deadlineFilter && deadlineFilter !== "all") {
      const now = nowMs
      list = list.filter((opp) => {
        const d = new Date(opp.registration_deadline || opp.expires_at || 0).getTime()
        if (d <= now) return false
        const diffHours = (d - now) / (1000 * 60 * 60)
        if (deadlineFilter === "closing_today") return diffHours <= 24
        if (deadlineFilter === "this_week") return diffHours <= 24 * 7
        if (deadlineFilter === "this_month") return diffHours <= 24 * 30
        if (deadlineFilter === "later") return diffHours > 24 * 30
        return true
      })
    }

    // Organization Filter
    if (organization.trim()) {
      const org = organization.toLowerCase().trim()
      list = list.filter((opp) =>
        (opp.company?.name || opp.organizer?.name || "").toLowerCase().includes(org)
      )
    }

    // Difficulty Filter
    if (difficultyFilter !== "all") {
      list = list.filter((opp) =>
        (opp.experience_requirements || opp.description || "")
          .toLowerCase()
          .includes(difficultyFilter.toLowerCase())
      )
    }

    // Sorting
    if (sortBy === "recommended") {
      list.sort(
        (a, b) =>
          (b.match_score || 0) - (a.match_score || 0) ||
          (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
      )
    } else if (sortBy === "deadline_soon" || sortBy === "closing_soon") {
      list.sort((a, b) => {
        const da = new Date(a.registration_deadline || a.expires_at || 0).getTime()
        const db = new Date(b.registration_deadline || b.expires_at || 0).getTime()
        return da - db
      })
    } else if (sortBy === "newest") {
      list.sort((a, b) => {
        const da = new Date(a.published_at || a.created_at || 0).getTime()
        const db = new Date(b.published_at || b.created_at || 0).getTime()
        return db - da
      })
    } else if (sortBy === "best_match") {
      list.sort((a, b) => (b.match_score || 0) - (a.match_score || 0))
    }

    return list
  }, [
    rawDbOpportunities,
    debouncedSearch,
    activeType,
    activeMode,
    selectedSkills,
    country,
    city,
    eligibility,
    experienceLevel,
    compensationFilter,
    deadlineFilter,
    organization,
    difficultyFilter,
    sortBy,
  ])

  // 5. Toggle skill in filter
  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    )
    setPage(1)
  }

  // 6. Reset all filters
  const resetFilters = () => {
    setActiveType("all")
    setActiveMode("all")
    setSelectedSkills([])
    setCountry("")
    setCity("")
    setEligibility("all")
    setExperienceLevel("all")
    setCompensationFilter("all")
    setDeadlineFilter("all")
    setOrganization("")
    setDifficultyFilter("all")
    setSearch("")
    setSortBy("recommended")
    setPage(1)
  }

  // Calculate active filter count
  const activeFiltersCount = useMemo(() => {
    let count = 0
    if (activeType !== "all") count++
    if (activeMode !== "all") count++
    if (selectedSkills.length > 0) count += selectedSkills.length
    if (country.trim()) count++
    if (city.trim()) count++
    if (eligibility !== "all") count++
    if (experienceLevel !== "all") count++
    if (compensationFilter !== "all") count++
    if (deadlineFilter !== "all") count++
    if (organization.trim()) count++
    if (difficultyFilter !== "all") count++
    return count
  }, [
    activeType,
    activeMode,
    selectedSkills,
    country,
    city,
    eligibility,
    experienceLevel,
    compensationFilter,
    deadlineFilter,
    organization,
    difficultyFilter,
  ])

  // Pagination calculation
  const totalCount = filteredOpportunities.length
  const totalPages = Math.ceil(totalCount / pageSize)
  const paginatedOpportunities = useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredOpportunities.slice(start, start + pageSize)
  }, [filteredOpportunities, page, pageSize])

  return (
    <div className="space-y-8">
      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 1. HEADER: Opportunities & Tagline */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div className="space-y-1.5 border-b border-border/60 pb-5">
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-foreground">
          Opportunities
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base font-ui">
          &ldquo;Find opportunities that move you toward your goal.&rdquo;
        </p>
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 1.5 NAVIGATION PILLARS (Explore, Learn, Practice, Compete, Career) */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 border-b border-border/60 pb-3 overflow-x-auto max-w-full">
        {NAV_PILLARS.map((p) => {
          const isActive = activePillar === p.id
          return (
            <button
              key={p.id}
              onClick={() => setActivePillar(p.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                isActive
                  ? "bg-primary text-primary-foreground font-bold shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              {p.label}
              {isActive && (
                <span className="ml-2 px-1.5 py-0.5 rounded-full text-[10px] bg-primary-foreground/20 text-primary-foreground font-mono">
                  {initialTotalCount || filteredOpportunities.length} opportunities
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 2. CATEGORY NAVIGATION: All 9 Canonical Unstop-style Categories */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-secondary/80 border border-border overflow-x-auto max-w-full">
        {MARKETPLACE_CATEGORIES.map((cat) => {
          const isCatActive =
            (cat.id === "all" && activeType === "all") ||
            (cat.type && activeType === cat.type)

          return (
            <button
              key={cat.id}
              onClick={() => {
                if (cat.id === "all" || !cat.type) {
                  setActiveType("all")
                } else {
                  setActiveType(cat.type)
                }
                setPage(1)
              }}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isCatActive
                  ? "bg-card text-primary font-bold shadow-xs border border-border"
                  : "text-muted-foreground hover:text-foreground hover:bg-card/50"
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 3. PERSONALIZED SECTION (FIRST): Recommended for you */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      {recommendedOpportunities.length > 0 && (
        <section className="space-y-4 rounded-3xl p-6 bg-gradient-to-br from-card via-card/80 to-primary/[0.04] border border-border shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-display font-bold text-foreground">
                  Recommended for you
                </h2>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 font-ui">
                Curated high-match opportunities aligned with your verified skill signals and target career goal.
              </p>
            </div>
            <Badge
              variant="outline"
              className="w-fit border-primary/30 text-primary bg-primary/10 text-xs font-mono"
            >
              {recommendedOpportunities.length} personalized
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-1">
            {recommendedOpportunities.map((opp, idx) => (
              <OpportunityCard
                key={`recommended-${opp.id}`}
                opportunity={opp}
                variant="card"
                priority={idx < 3}
              />
            ))}
          </div>
        </section>
      )}

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 4. SEARCH BAR & FILTER CONTROLS */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
          {/* Natural Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Search opportunities"
              aria-label="Search across title, organizer, company, skills, or category..."
              title="Search across title, organizer, company, skills, or category..."
              className="pl-10 pr-9 h-11 bg-card border-border text-foreground placeholder:text-muted-foreground rounded-2xl text-sm focus-visible:ring-primary/40"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Filter: Mode */}
          <Select
            value={activeMode}
            onValueChange={(val) => {
              setActiveMode(val)
              setPage(1)
            }}
          >
            <SelectTrigger className="w-full md:w-[140px] h-11 bg-card border-border text-foreground text-xs rounded-2xl">
              <SelectValue placeholder="Mode" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border text-foreground text-xs">
              <SelectItem value="all">All Modes</SelectItem>
              <SelectItem value="online">Online / Remote</SelectItem>
              <SelectItem value="in-person">In-Person</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>

          {/* Sort Dropdown: Recommended, Deadline soon, Newest, Best skill match */}
          <Select
            value={sortBy}
            onValueChange={(val: SortOption) => {
              setSortBy(val)
              setPage(1)
            }}
          >
            <SelectTrigger className="w-full md:w-[170px] h-11 bg-card border-border text-foreground text-xs rounded-2xl">
              <div className="flex items-center gap-1.5 truncate">
                <ArrowUpDown className="w-3.5 h-3.5 text-primary shrink-0" />
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-card border-border text-foreground text-xs">
              {SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Bottom Sheet Filter Trigger (Mobile & Desktop) */}
          <Sheet open={filterDrawerOpen} onOpenChange={setFilterDrawerOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="h-11 border-border bg-card hover:bg-secondary text-foreground text-xs rounded-2xl px-4 flex items-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <Badge className="ml-1 px-1.5 py-0 text-[10px] bg-primary text-primary-foreground font-bold">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>

            {/* Bottom Sheet Drawer for Filters */}
            <SheetContent
              side="bottom"
              className="bg-card border-border text-foreground w-full max-h-[85vh] rounded-t-3xl p-6 flex flex-col justify-between overflow-y-auto sm:max-w-md sm:rounded-none sm:max-h-screen sm:border-l"
            >
              <div>
                <SheetHeader className="border-b border-border pb-4">
                  <SheetTitle className="text-xl font-bold font-display text-foreground flex items-center gap-2">
                    <Filter className="w-5 h-5 text-primary" /> Filter Opportunities
                  </SheetTitle>
                  <SheetDescription className="text-xs text-muted-foreground">
                    Refine results across type, skill, location, eligibility, compensation, and deadline.
                  </SheetDescription>
                </SheetHeader>

                <div className="space-y-6 pt-6 text-xs">
                  {/* Filter: Type */}
                  <div>
                    <label className="font-semibold text-foreground block mb-2">
                      Opportunity Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {MARKETPLACE_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setActiveType(cat.id === "all" || !cat.type ? "all" : cat.type)
                            setPage(1)
                          }}
                          className={`p-2.5 rounded-xl border text-xs text-left transition-all ${
                            (cat.id === "all" && activeType === "all") ||
                            (cat.type && activeType === cat.type)
                              ? "bg-primary/10 border-primary text-primary font-medium"
                              : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter: Deadline */}
                  <div>
                    <label className="font-semibold text-foreground block mb-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-primary" /> Deadline
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setDeadlineFilter("all")}
                        className={`p-2.5 rounded-xl border text-xs text-left transition-all ${
                          deadlineFilter === "all"
                            ? "bg-primary/10 border-primary text-primary font-medium"
                            : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                        }`}
                      >
                        Any Deadline
                      </button>
                      {DEADLINE_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setDeadlineFilter(opt.value)}
                          className={`p-2.5 rounded-xl border text-xs text-left transition-all ${
                            deadlineFilter === opt.value
                              ? "bg-primary/10 border-primary text-primary font-medium"
                              : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter: Location (Country & City) */}
                  <div className="space-y-3">
                    <label className="font-semibold text-foreground block flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary" /> Location (Country &amp; City)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Country (e.g. India)"
                        className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground h-9 text-xs rounded-xl"
                      />
                      <Input
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City (e.g. Bengaluru)"
                        className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground h-9 text-xs rounded-xl"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {POPULAR_CITIES.map((c) => (
                        <button
                          key={c}
                          onClick={() => setCity(city === c ? "" : c)}
                          className={`px-2 py-1 rounded-lg text-[11px] font-mono border transition-all ${
                            city === c
                              ? "bg-primary/20 border-primary text-primary"
                              : "bg-secondary/40 border-border text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter: Paid / Unpaid */}
                  <div>
                    <label className="font-semibold text-foreground block mb-2 flex items-center gap-1.5">
                      <Coins className="w-3.5 h-3.5 text-primary" /> Compensation (Paid / Unpaid)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {COMPENSATION_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setCompensationFilter(opt.value)}
                          className={`p-2 rounded-xl border text-xs text-center transition-all ${
                            compensationFilter === opt.value
                              ? "bg-primary/10 border-primary text-primary font-medium"
                              : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                          }`}
                        >
                          {opt.label.split(" (")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter: Eligibility */}
                  <div>
                    <label className="font-semibold text-foreground block mb-2 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-primary" /> Eligibility
                    </label>
                    <div className="space-y-1.5">
                      <button
                        onClick={() => setEligibility("all")}
                        className={`w-full p-2.5 rounded-xl border text-xs text-left transition-all ${
                          eligibility === "all"
                            ? "bg-primary/10 border-primary text-primary font-medium"
                            : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                        }`}
                      >
                        All Candidates
                      </button>
                      {ELIGIBILITY_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setEligibility(opt.value)}
                          className={`w-full p-2.5 rounded-xl border text-xs text-left transition-all ${
                            eligibility === opt.value
                              ? "bg-primary/10 border-primary text-primary font-medium"
                              : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter: Experience Level */}
                  <div>
                    <label className="font-semibold text-foreground block mb-2">
                      Experience
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setExperienceLevel("all")}
                        className={`p-2.5 rounded-xl border text-xs text-left transition-all ${
                          experienceLevel === "all"
                            ? "bg-primary/10 border-primary text-primary font-medium"
                            : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                        }`}
                      >
                        All Levels
                      </button>
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setExperienceLevel(opt.value)}
                          className={`p-2.5 rounded-xl border text-xs text-left transition-all ${
                            experienceLevel === opt.value
                              ? "bg-primary/10 border-primary text-primary font-medium"
                              : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter: Organization */}
                  <div>
                    <label className="font-semibold text-foreground block mb-1.5 flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-primary" /> Organization
                    </label>
                    <Input
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Acme Labs, Microsoft, Google..."
                      className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground h-9 text-xs rounded-xl"
                    />
                  </div>

                  {/* Filter: Difficulty */}
                  <div>
                    <label className="font-semibold text-foreground block mb-2">
                      Difficulty (where applicable)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {DIFFICULTY_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setDifficultyFilter(opt.value)}
                          className={`p-2 rounded-xl border text-xs text-left transition-all ${
                            difficultyFilter === opt.value
                              ? "bg-primary/10 border-primary text-primary font-medium"
                              : "bg-secondary/40 border-border text-muted-foreground hover:border-border/80"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sheet Footer */}
              <div className="border-t border-border pt-4 mt-6 flex items-center justify-between gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="w-3.5 h-3.5 mr-1" /> Clear filters
                </Button>
                <Button
                  size="sm"
                  onClick={() => setFilterDrawerOpen(false)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-5 text-xs rounded-xl"
                >
                  Apply Filters
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Quick Skill Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full text-xs">
          <span className="text-muted-foreground text-[11px] font-semibold uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Tag className="w-3 h-3 text-primary" /> Skills:
          </span>
          {POPULAR_SKILLS.map((skill) => {
            const isSelected = selectedSkills.includes(skill)
            return (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all shrink-0 border cursor-pointer ${
                  isSelected
                    ? "bg-primary/15 text-primary border-primary/40 shadow-xs"
                    : "bg-secondary/60 text-muted-foreground border-border hover:text-foreground hover:bg-secondary"
                }`}
              >
                {skill}
                {isSelected && <span className="ml-1 text-primary">✓</span>}
              </button>
            )
          })}
        </div>

        {/* Active Filter Tags Bar */}
        {activeFiltersCount > 0 && (
          <div className="flex items-center gap-2 flex-wrap pt-1 text-xs">
            <span className="text-muted-foreground text-[11px]">Active filters:</span>
            {activeType !== "all" && (
              <Badge variant="outline" className="bg-secondary/60 border-border text-foreground gap-1 capitalize">
                Type: {activeType}
                <button onClick={() => setActiveType("all")} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {activeMode !== "all" && (
              <Badge variant="outline" className="bg-secondary/60 border-border text-foreground gap-1 capitalize">
                Mode: {activeMode}
                <button onClick={() => setActiveMode("all")} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {selectedSkills.map((s) => (
              <Badge key={s} variant="outline" className="bg-primary/10 border-primary/30 text-primary gap-1">
                {s}
                <button onClick={() => toggleSkill(s)} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
            {country && (
              <Badge variant="outline" className="bg-secondary/60 border-border text-foreground gap-1">
                Country: {country}
                <button onClick={() => setCountry("")} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {city && (
              <Badge variant="outline" className="bg-secondary/60 border-border text-foreground gap-1">
                City: {city}
                <button onClick={() => setCity("")} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {compensationFilter !== "all" && (
              <Badge variant="outline" className="bg-secondary/60 border-border text-foreground gap-1 capitalize">
                Compensation: {compensationFilter}
                <button onClick={() => setCompensationFilter("all")} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {deadlineFilter !== "all" && (
              <Badge variant="outline" className="bg-secondary/60 border-border text-foreground gap-1">
                Deadline: {deadlineFilter.replace(/_/g, " ")}
                <button onClick={() => setDeadlineFilter("all")} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {organization && (
              <Badge variant="outline" className="bg-secondary/60 border-border text-foreground gap-1">
                Org: {organization}
                <button onClick={() => setOrganization("")} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {difficultyFilter !== "all" && (
              <Badge variant="outline" className="bg-secondary/60 border-border text-foreground gap-1 capitalize">
                Difficulty: {difficultyFilter}
                <button onClick={() => setDifficultyFilter("all")} className="hover:text-foreground">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}

            <button
              onClick={resetFilters}
              className="text-xs text-primary hover:underline font-medium ml-2 cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 5. OPPORTUNITIES FEED / RESULTS */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between pb-3 text-xs text-muted-foreground">
          <div className="font-mono">
            Showing <strong className="text-foreground">{filteredOpportunities.length}</strong> verified opportunities
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-secondary/60 border border-border">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "grid" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "list" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {filteredOpportunities.length === 0 ? (
          <div className="py-20 text-center rounded-3xl border border-border bg-card p-8 max-w-xl mx-auto shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4 text-muted-foreground">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              No matching opportunities found
            </h3>
            <p className="text-xs text-muted-foreground mb-6">
              No opportunities match your current filters. We couldn&apos;t find any opportunities matching your specific combination of filters. Try adjusting your search query or reset your filters to discover open opportunities.
            </p>
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="border-primary/30 text-primary hover:bg-primary/10 text-xs rounded-xl cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                Clear filters
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="border-border text-foreground hover:bg-secondary text-xs rounded-xl cursor-pointer"
              >
                Reset All Filters
              </Button>
            </div>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedOpportunities.map((opp, idx) => (
              <OpportunityCard
                key={opp.id}
                opportunity={opp}
                variant="card"
                priority={idx < 6}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {paginatedOpportunities.map((opp, idx) => (
              <OpportunityCard
                key={opp.id}
                opportunity={opp}
                variant="list"
                priority={idx < 6}
              />
            ))}
          </div>
        )}
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 6. PAGINATION */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      {totalPages > 1 && (
        <div className="pt-6 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Page <strong className="text-foreground">{page}</strong> of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1))
                window.scrollTo({ top: 300, behavior: "smooth" })
              }}
              className="h-8 text-xs border-border bg-card hover:bg-secondary text-foreground rounded-xl"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1))
                window.scrollTo({ top: 300, behavior: "smooth" })
              }}
              className="h-8 text-xs border-border bg-card hover:bg-secondary text-foreground rounded-xl"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
