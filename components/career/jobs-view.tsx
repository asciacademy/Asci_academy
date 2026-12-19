"use client"

import React, { useState, useEffect, useTransition, useMemo } from "react"
import Link from "next/link"
import {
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
  RotateCcw,
  Loader2,
  ArrowUpDown,
  CheckCircle2,
} from "lucide-react"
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
import { OpportunityCard } from "@/components/opportunities/opportunity-card"
import { queryJobsAction } from "@/app/actions/career"
import type { Opportunity, OpportunityMode } from "@/types/opportunities"
import type { DeadlineFilter, SortOption } from "@/lib/intelligence/types"

export const JOB_DEPARTMENTS = [
  "All Departments",
  "Engineering",
  "Backend & Systems",
  "Frontend & UI",
  "Full-Stack",
  "AI & Machine Learning",
  "Cloud & DevOps",
  "Mobile Engineering",
  "Security & Infrastructure",
  "Data Engineering",
]

export const JOB_SKILLS = [
  "Python",
  "React",
  "Go",
  "Java",
  "AI",
  "Cloud",
  "TypeScript",
  "Next.js",
  "SQL",
  "Docker",
  "Rust",
]

export const JOB_EXPERIENCE_LEVELS = [
  { label: "All Experience Levels", value: "all" },
  { label: "Entry Level (0-1 yrs)", value: "0-1" },
  { label: "Mid Level (1-3 yrs)", value: "1-3" },
  { label: "Senior Level (3+ yrs)", value: "3+" },
]

export const JOB_SORT_OPTIONS: Array<{ label: string; value: SortOption }> = [
  { label: "Recommended", value: "recommended" },
  { label: "Newest First", value: "newest" },
  { label: "Closing Soon", value: "closing_soon" },
  { label: "Most Popular", value: "popular" },
]

interface JobsViewProps {
  initialJobs?: Opportunity[]
  initialTotalCount?: number
}

export function JobsView({
  initialJobs = [],
  initialTotalCount = 0,
}: JobsViewProps) {
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [department, setDepartment] = useState("All Departments")
  const [activeMode, setActiveMode] = useState<string>("all")
  const [experienceLevel, setExperienceLevel] = useState<string>("all")
  const [employmentType, setEmploymentType] = useState<string>("all")
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [country, setCountry] = useState<string>("")
  const [city, setCity] = useState<string>("")
  const [organization, setOrganization] = useState<string>("")
  const [deadlineFilter, setDeadlineFilter] = useState<DeadlineFilter | "all">("all")
  const [sortBy, setSortBy] = useState<SortOption>("recommended")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)

  // Pagination
  const [page, setPage] = useState(1)
  const pageSize = 18

  // Data & Transition state
  const [isPending, startTransition] = useTransition()
  const [jobs, setJobs] = useState<Opportunity[]>(initialJobs)
  const [totalCount, setTotalCount] = useState<number>(initialTotalCount || initialJobs.length)

  // Debounce search input (250ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 250)
    return () => clearTimeout(timer)
  }, [search])

  // Count active filters
  const activeFiltersCount = useMemo(() => {
    let count = 0
    if (department !== "All Departments") count++
    if (activeMode !== "all") count++
    if (experienceLevel !== "all") count++
    if (employmentType !== "all") count++
    if (selectedSkills.length > 0) count += selectedSkills.length
    if (country) count++
    if (city) count++
    if (organization) count++
    if (deadlineFilter !== "all") count++
    return count
  }, [
    department,
    activeMode,
    experienceLevel,
    employmentType,
    selectedSkills,
    country,
    city,
    organization,
    deadlineFilter,
  ])

  // Execute query whenever filters change
  useEffect(() => {
    startTransition(async () => {
      try {
        const result = await queryJobsAction({
          department: department !== "All Departments" ? department : undefined,
          mode: activeMode !== "all" ? (activeMode as OpportunityMode) : undefined,
          experienceLevel: experienceLevel !== "all" ? experienceLevel : undefined,
          employmentType: employmentType !== "all" ? employmentType : undefined,
          skills: selectedSkills.length > 0 ? selectedSkills : undefined,
          country: country || undefined,
          city: city || undefined,
          organization: organization || undefined,
          deadlineFilter: deadlineFilter !== "all" ? deadlineFilter : undefined,
          search: debouncedSearch || undefined,
          sort: sortBy,
          limit: pageSize,
          offset: (page - 1) * pageSize,
        })

        setJobs(result.opportunities || [])
        setTotalCount(result.totalCount || 0)
      } catch (err) {
        console.error("Error querying jobs:", err)
      }
    })
  }, [
    debouncedSearch,
    department,
    activeMode,
    experienceLevel,
    employmentType,
    selectedSkills,
    country,
    city,
    organization,
    deadlineFilter,
    sortBy,
    page,
  ])

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    )
    setPage(1)
  }

  const resetFilters = () => {
    setSearch("")
    setDebouncedSearch("")
    setDepartment("All Departments")
    setActiveMode("all")
    setExperienceLevel("all")
    setEmploymentType("all")
    setSelectedSkills([])
    setCountry("")
    setCity("")
    setOrganization("")
    setDeadlineFilter("all")
    setSortBy("recommended")
    setPage(1)
  }

  const totalPages = Math.ceil(totalCount / pageSize)

  return (
    <div className="space-y-6">
      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 1. EDITORIAL HEADER BANNER */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div className="relative rounded-3xl border border-border bg-gradient-to-br from-card via-card to-secondary/40 p-6 sm:p-10 overflow-hidden shadow-2xs">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Opportunity Intelligence Engine · Jobs</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
            Verified Engineering Jobs
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Full-time developer positions, core infrastructure roles, and startup openings.
            Every job is continuously verified against official company career APIs and monitored for availability.
          </p>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 2. SEARCH & QUICK FILTER BAR */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Search across role, company, department, or tech stack..."
              className="pl-10 pr-9 h-11 bg-secondary/80 border-border text-foreground placeholder:text-muted-foreground rounded-2xl text-sm focus-visible:ring-primary/40"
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

          {/* Department Dropdown */}
          <Select
            value={department}
            onValueChange={(val) => {
              setDepartment(val)
              setPage(1)
            }}
          >
            <SelectTrigger className="w-full md:w-[170px] h-11 bg-secondary/80 border-border text-foreground text-xs rounded-2xl">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border text-foreground text-xs shadow-lg">
              {JOB_DEPARTMENTS.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Work Mode Dropdown */}
          <Select
            value={activeMode}
            onValueChange={(val) => {
              setActiveMode(val)
              setPage(1)
            }}
          >
            <SelectTrigger className="w-full md:w-[130px] h-11 bg-secondary/80 border-border text-foreground text-xs rounded-2xl">
              <SelectValue placeholder="Mode" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border text-foreground text-xs shadow-lg">
              <SelectItem value="all">All Modes</SelectItem>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="in-person">In-Person</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>

          {/* Sort Dropdown */}
          <Select
            value={sortBy}
            onValueChange={(val: SortOption) => {
              setSortBy(val)
              setPage(1)
            }}
          >
            <SelectTrigger className="w-full md:w-[150px] h-11 bg-secondary/80 border-border text-foreground text-xs rounded-2xl">
              <div className="flex items-center gap-1.5 truncate">
                <ArrowUpDown className="w-3.5 h-3.5 text-primary shrink-0" />
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-card border-border text-foreground text-xs shadow-lg">
              {JOB_SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Deep Filters Sheet Trigger */}
          <Sheet open={filterDrawerOpen} onOpenChange={setFilterDrawerOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="h-11 border-border bg-secondary/80 hover:bg-secondary text-foreground text-xs rounded-2xl px-4 flex items-center gap-2"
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
            <SheetContent
              side="right"
              className="w-[320px] sm:w-[420px] bg-card border-border text-foreground p-6 overflow-y-auto"
            >
              <SheetHeader className="text-left pb-4 border-b border-border">
                <SheetTitle className="text-foreground text-base flex items-center gap-2">
                  <Filter className="w-4 h-4 text-primary" />
                  <span>Job Filters</span>
                </SheetTitle>
                <SheetDescription className="text-xs text-muted-foreground">
                  Refine opportunities by location, experience, and organization.
                </SheetDescription>
              </SheetHeader>

              <div className="py-6 space-y-6 text-xs">
                {/* Experience Level */}
                <div>
                  <label className="font-semibold text-foreground block mb-2">
                    Experience Level
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {JOB_EXPERIENCE_LEVELS.map((exp) => (
                      <button
                        key={exp.value}
                        onClick={() => {
                          setExperienceLevel(exp.value)
                          setPage(1)
                        }}
                        className={`p-2 rounded-xl text-left border transition-all ${
                          experienceLevel === exp.value
                            ? "bg-primary/10 border-primary text-primary font-medium"
                            : "bg-secondary/60 border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {exp.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="font-semibold text-foreground block mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> Location
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Country (e.g. India)"
                      className="bg-secondary/80 border-border text-foreground placeholder:text-muted-foreground h-9 text-xs rounded-xl"
                    />
                    <Input
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City (e.g. Bengaluru)"
                      className="bg-secondary/80 border-border text-foreground placeholder:text-muted-foreground h-9 text-xs rounded-xl"
                    />
                  </div>
                </div>

                {/* Company / Organization */}
                <div>
                  <label className="font-semibold text-foreground block mb-2 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-primary" /> Company Name
                  </label>
                  <Input
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Search by company (e.g. Google, Zerodha)"
                    className="bg-secondary/80 border-border text-foreground placeholder:text-muted-foreground h-9 text-xs rounded-xl"
                  />
                </div>
              </div>

              <SheetFooter className="pt-4 border-t border-border flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                  Reset Filters
                </Button>
                <Button
                  size="sm"
                  onClick={() => setFilterDrawerOpen(false)}
                  className="bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold rounded-xl"
                >
                  Apply Filters
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          {/* View Mode Toggle */}
          <div className="flex items-center p-1 rounded-xl bg-secondary/80 border border-border">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === "grid" ? "bg-card text-foreground shadow-2xs" : "text-muted-foreground hover:text-foreground"
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === "list" ? "bg-card text-foreground shadow-2xs" : "text-muted-foreground hover:text-foreground"
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Skills Quick Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-muted-foreground text-[11px] font-mono shrink-0 mr-1">Skills:</span>
          {JOB_SKILLS.map((skill) => {
            const isSelected = selectedSkills.includes(skill)
            return (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1 rounded-full font-medium whitespace-nowrap transition-all border ${
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-secondary/60 text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
                }`}
              >
                {skill}
              </button>
            )
          })}
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 3. ACTIVE FILTERS SUMMARY CHIPS */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      {activeFiltersCount > 0 && (
        <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
          <span className="text-muted-foreground text-[11px]">Active Filters:</span>
          {department !== "All Departments" && (
            <Badge className="bg-primary/10 text-primary border-primary/25 flex items-center gap-1 rounded-lg">
              <span>Dept: {department}</span>
              <X className="w-3 h-3 cursor-pointer" onClick={() => setDepartment("All Departments")} />
            </Badge>
          )}
          {activeMode !== "all" && (
            <Badge className="bg-primary/10 text-primary border-primary/25 flex items-center gap-1 rounded-lg">
              <span>Mode: {activeMode}</span>
              <X className="w-3 h-3 cursor-pointer" onClick={() => setActiveMode("all")} />
            </Badge>
          )}
          {selectedSkills.map((s) => (
            <Badge
              key={s}
              className="bg-primary/10 text-primary border-primary/25 flex items-center gap-1 rounded-lg"
            >
              <span>{s}</span>
              <X className="w-3 h-3 cursor-pointer" onClick={() => toggleSkill(s)} />
            </Badge>
          ))}
          <button
            onClick={resetFilters}
            className="text-[11px] text-primary hover:underline font-mono ml-2 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 4. RESULTS DISPLAY (Grid vs List) */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div>
        {isPending ? (
          <div className="py-24 flex flex-col items-center justify-center text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
            <span className="text-xs font-mono">Querying verified engineering jobs...</span>
          </div>
        ) : jobs.length === 0 ? (
          <div className="py-20 text-center rounded-3xl border border-border bg-card p-8 max-w-xl mx-auto shadow-2xs">
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4 text-muted-foreground">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">No matching jobs found</h3>
            <p className="text-xs text-muted-foreground mb-6">
              We couldn&apos;t find any verified positions matching your current filter combinations. Try broadening your criteria or reset the filters.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={resetFilters}
              className="border-border text-foreground hover:bg-secondary text-xs rounded-xl"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Reset All Filters
            </Button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, idx) => (
              <OpportunityCard
                key={job.id}
                opportunity={job}
                variant="card"
                priority={idx < 6}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job, idx) => (
              <OpportunityCard
                key={job.id}
                opportunity={job}
                variant="list"
                priority={idx < 6}
              />
            ))}
          </div>
        )}
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* 5. PAGINATION */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      {totalPages > 1 && (
        <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
          <span>
            Page <span className="font-bold text-white">{page}</span> of {totalPages} ({totalCount} verified roles)
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1 || isPending}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1))
                window.scrollTo({ top: 200, behavior: "smooth" })
              }}
              className="h-8 text-xs border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages || isPending}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1))
                window.scrollTo({ top: 200, behavior: "smooth" })
              }}
              className="h-8 text-xs border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
