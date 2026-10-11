"use client"

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Search,
  Clock,
  Sparkles,
  BookOpen,
  Briefcase,
  GraduationCap,
  Trophy,
  Building,
  Code2,
  X,
  ArrowRight,
  ChevronRight,
  Filter,
  Flame,
  FolderGit2,
  Users,
  Award,
  Zap,
} from "lucide-react"
import {
  ALL_SEARCH_ITEMS,
  SEARCH_COURSES,
  SEARCH_JOBS,
  SEARCH_INTERNSHIPS,
  SEARCH_COMPETITIONS,
  SEARCH_ORGANIZATIONS,
  SEARCH_CHALLENGES,
  SEARCH_PROJECTS,
  getStoredRecentSearches,
  saveRecentSearch,
  clearRecentSearches,
  TRENDING_SEARCHES,
  type SearchResultItem,
  type EntityType,
} from "@/lib/search-dataset"
import { HighlightMatch } from "./highlight-match"

export interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export type OverlayCategoryFilter =
  | "all"
  | "courses"
  | "dsa"
  | "jobs"
  | "internships"
  | "hackathons"
  | "competitions"
  | "projects"
  | "community"

// Canonical display order for grouped search results according to specification
const GROUP_ORDER: EntityType[] = [
  "Course",
  "Challenge",
  "Job",
  "Internship",
  "Hackathon",
  "Competition",
  "Project",
  "User",
  "Organization",
]

const ENTITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Course: BookOpen,
  Challenge: Code2,
  Practice: Zap,
  Job: Briefcase,
  Internship: GraduationCap,
  Hackathon: Trophy,
  Competition: Award,
  Project: FolderGit2,
  User: Users,
  Organization: Building,
  Skill: Code2,
}

const CATEGORY_TABS: { id: OverlayCategoryFilter; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "dsa", label: "DSA", icon: Code2 },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "internships", label: "Internships", icon: GraduationCap },
  { id: "hackathons", label: "Hackathons", icon: Trophy },
  { id: "competitions", label: "Competitions", icon: Award },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "community", label: "Community", icon: Users },
]

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<OverlayCategoryFilter>("all")
  const [recentSearches, setRecentSearches] = useState<string[]>(() => getStoredRecentSearches())
  const [selectedIndex, setSelectedIndex] = useState(0)

  // Load recent searches upon open
  useEffect(() => {
    if (isOpen) {
      setRecentSearches(getStoredRecentSearches())
      // Focus input after render
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      setQuery("")
      setActiveCategory("all")
      setSelectedIndex(0)
    }
  }, [isOpen])

  // Global Ctrl/Cmd + K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (isOpen) {
          onClose()
        }
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault()
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  // Filter items in real-time as user types with category filter
  const matchingResults = useMemo(() => {
    const cleanQ = query.trim().toLowerCase()
    let items = ALL_SEARCH_ITEMS

    // Filter by active category
    if (activeCategory !== "all") {
      if (activeCategory === "courses") {
        items = items.filter((i) => i.type === "Course" || i.category === "courses" || i.category === "lessons")
      } else if (activeCategory === "dsa") {
        items = items.filter(
          (i) => i.type === "Challenge" || i.type === "Practice" || i.category === "challenges" || i.category === "practice" || i.keywords.some((k) => k.includes("dsa") || k.includes("algorithm"))
        )
      } else if (activeCategory === "jobs") {
        items = items.filter((i) => i.type === "Job" || i.category === "jobs")
      } else if (activeCategory === "internships") {
        items = items.filter((i) => i.type === "Internship" || i.category === "internships")
      } else if (activeCategory === "hackathons") {
        items = items.filter((i) => i.type === "Hackathon" || i.category === "hackathons")
      } else if (activeCategory === "competitions") {
        items = items.filter((i) => i.type === "Competition" || i.category === "competitions")
      } else if (activeCategory === "projects") {
        items = items.filter((i) => i.type === "Project" || i.category === "projects")
      } else if (activeCategory === "community") {
        items = items.filter((i) => i.type === "User" || i.category === "users" || i.keywords.includes("mentor") || i.keywords.includes("community"))
      }
    }

    if (!cleanQ) return items

    return items.filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(cleanQ)
      const matchSub = item.subtitle.toLowerCase().includes(cleanQ)
      const matchType = item.type.toLowerCase().includes(cleanQ)
      const matchKeywords = item.keywords.some((k) => k.toLowerCase().includes(cleanQ))
      return matchTitle || matchSub || matchType || matchKeywords
    })
  }, [query, activeCategory])

  // Group matching results by type
  const groupedResults = useMemo(() => {
    if (!query.trim() && activeCategory === "all") return []

    const groups: { type: EntityType; pluralLabel: string; items: SearchResultItem[] }[] = []

    // 1. Group in prompt order
    GROUP_ORDER.forEach((type) => {
      const items = matchingResults.filter((item) => item.type === type)
      if (items.length > 0) {
        const plural =
          type === "Course"
            ? "Courses"
            : type === "Challenge" || type === "Practice"
            ? "DSA & Algorithms"
            : type === "Job"
            ? "Jobs"
            : type === "Internship"
            ? "Internships"
            : type === "Hackathon"
            ? "Hackathons"
            : type === "Competition"
            ? "Competitions"
            : type === "Project"
            ? "Guided Projects"
            : type === "User"
            ? "Community & Mentors"
            : "Organizations"
        groups.push({ type, pluralLabel: plural, items })
      }
    })

    // 2. Add other types as fallback
    const otherItems = matchingResults.filter(
      (item) => !GROUP_ORDER.includes(item.type)
    )
    if (otherItems.length > 0) {
      groups.push({
        type: otherItems[0].type,
        pluralLabel: "Other Results",
        items: otherItems,
      })
    }

    return groups
  }, [matchingResults, query, activeCategory])

  // Flattened items for keyboard arrow navigation
  const flatResults = useMemo(() => {
    return groupedResults.flatMap((g) => g.items)
  }, [groupedResults])

  // Handle keyboard selection
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((prev) => (flatResults.length > 0 ? (prev + 1) % flatResults.length : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((prev) => (flatResults.length > 0 ? (prev - 1 + flatResults.length) % flatResults.length : 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      if (flatResults[selectedIndex]) {
        handleSelectItem(flatResults[selectedIndex])
      } else if (query.trim()) {
        saveRecentSearch(query.trim())
        onClose()
        const catParam = activeCategory !== "all" ? `&category=${activeCategory}` : ""
        router.push(`/search?q=${encodeURIComponent(query.trim())}${catParam}`)
      }
    }
  }

  const handleSelectItem = useCallback((item: SearchResultItem) => {
    if (query.trim()) {
      saveRecentSearch(query.trim())
    }
    onClose()
    router.push(item.href)
  }, [query, onClose, router])

  const handleClearHistory = () => {
    clearRecentSearches()
    setRecentSearches([])
  }

  const handleSuggestionClick = (term: string) => {
    setQuery(term)
    inputRef.current?.focus()
  }

  const handleRemoveFilters = () => {
    setActiveCategory("all")
    setQuery("")
    inputRef.current?.focus()
  }

  if (!isOpen) return null

  // Pre-filtered top items for sections when query is empty
  const topCourses = SEARCH_COURSES.slice(0, 2)
  const topJobs = SEARCH_JOBS.slice(0, 2)
  const topInternships = SEARCH_INTERNSHIPS.slice(0, 2)
  const topHackathons = SEARCH_COMPETITIONS.filter((c) => c.type === "Hackathon").slice(0, 2)
  const topCompetitions = SEARCH_COMPETITIONS.filter((c) => c.type === "Competition").slice(0, 2)
  const topOrganizations = SEARCH_ORGANIZATIONS.slice(0, 2)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
      data-testid="search-overlay"
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4 bg-background/80 backdrop-blur-xl animate-in fade-in duration-200"
    >
      {/* Backdrop click dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Dialog Window */}
      <div className="relative w-full max-w-3xl bg-card border border-border/90 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]">
        {/* ── 1. TOP SEARCH INPUT BAR ── */}
        <div className="flex items-center px-4 sm:px-5 py-3.5 border-b border-border/70 bg-card shrink-0">
          <Search className="w-5 h-5 text-primary mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            data-testid="search-overlay-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search courses, DSA, jobs, internships, hackathons, projects, community..."
            className="flex-1 bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground outline-none font-medium"
          />

          <div className="flex items-center gap-2 shrink-0">
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear input"
                className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <kbd className="hidden sm:inline-block px-2.5 py-0.5 rounded-full border border-border bg-secondary text-[10px] font-mono text-muted-foreground">
              ESC
            </kbd>
          </div>
        </div>

        {/* ── 1.5 CATEGORY QUICK FILTER CHIPS ── */}
        <div className="flex items-center gap-1.5 px-4 sm:px-5 py-2 border-b border-border/50 bg-secondary/20 overflow-x-auto scrollbar-none shrink-0">
          <span className="text-[11px] font-mono text-muted-foreground uppercase flex items-center gap-1 mr-1 shrink-0">
            <Filter className="w-3 h-3 text-primary" />
            <span>Filter:</span>
          </span>
          {CATEGORY_TABS.map((tab) => {
            const isTabActive = activeCategory === tab.id
            const TabIcon = tab.icon
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isTabActive
                    ? "bg-[var(--primary)] text-white shadow-2xs"
                    : "bg-card text-muted-foreground hover:text-foreground border border-border hover:bg-secondary"
                }`}
              >
                <TabIcon className="w-3 h-3" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* ── 2. SCROLLABLE RESULTS / OVERLAY CONTENT ── */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {/* EMPTY QUERY STATE & ALL CATEGORY: SHOW SECTIONS (Recent, Suggested, Courses, Jobs, Internships, Hackathons, Competitions, Organizations) */}
          {!query.trim() && activeCategory === "all" ? (
            <div className="space-y-6 py-1">
              {/* SECTION 1: RECENT */}
              {recentSearches.length > 0 && (
                <div data-testid="search-overlay-recent" className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span>Recent</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleClearHistory}
                      className="text-[11px] font-mono text-muted-foreground hover:text-foreground hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSuggestionClick(term)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary/50 hover:bg-secondary text-xs text-foreground font-medium transition-colors cursor-pointer shadow-2xs"
                      >
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 2: SUGGESTED */}
              <div data-testid="search-overlay-suggested" className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span>Suggested</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {TRENDING_SEARCHES.slice(0, 6).map((term, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSuggestionClick(term)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 hover:bg-primary/10 text-xs text-foreground font-medium transition-colors cursor-pointer shadow-2xs"
                    >
                      <Sparkles className="w-3 h-3 text-primary" />
                      <span>{term}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* SECTION 3: COURSES */}
              <div data-testid="search-overlay-courses" className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    <BookOpen className="w-3.5 h-3.5 text-primary" />
                    <span>Courses</span>
                  </div>
                  <Link
                    href="/learn?tab=courses"
                    onClick={onClose}
                    className="text-[11px] font-mono text-primary hover:underline flex items-center gap-0.5"
                  >
                    <span>Browse All</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topCourses.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => handleSelectItem(c)}
                      className="p-3 rounded-xl border border-border bg-card hover:bg-secondary/40 hover:border-primary/40 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-2xs"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{c.title}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{c.subtitle}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 4: JOBS */}
              <div data-testid="search-overlay-jobs" className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    <Briefcase className="w-3.5 h-3.5 text-primary" />
                    <span>Jobs</span>
                  </div>
                  <Link
                    href="/discover?category=jobs"
                    onClick={onClose}
                    className="text-[11px] font-mono text-primary hover:underline flex items-center gap-0.5"
                  >
                    <span>Browse All</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topJobs.map((j) => (
                    <div
                      key={j.id}
                      onClick={() => handleSelectItem(j)}
                      className="p-3 rounded-xl border border-border bg-card hover:bg-secondary/40 hover:border-primary/40 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-2xs"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{j.title}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{j.subtitle}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 5: INTERNSHIPS */}
              <div data-testid="search-overlay-internships" className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    <GraduationCap className="w-3.5 h-3.5 text-primary" />
                    <span>Internships</span>
                  </div>
                  <Link
                    href="/discover?category=internships"
                    onClick={onClose}
                    className="text-[11px] font-mono text-primary hover:underline flex items-center gap-0.5"
                  >
                    <span>Browse All</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topInternships.map((i) => (
                    <div
                      key={i.id}
                      onClick={() => handleSelectItem(i)}
                      className="p-3 rounded-xl border border-border bg-card hover:bg-secondary/40 hover:border-primary/40 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-2xs"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{i.title}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{i.subtitle}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 6: HACKATHONS */}
              <div data-testid="search-overlay-hackathons" className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    <Trophy className="w-3.5 h-3.5 text-primary" />
                    <span>Hackathons</span>
                  </div>
                  <Link
                    href="/discover?category=hackathons"
                    onClick={onClose}
                    className="text-[11px] font-mono text-primary hover:underline flex items-center gap-0.5"
                  >
                    <span>Browse All</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topHackathons.map((h) => (
                    <div
                      key={h.id}
                      onClick={() => handleSelectItem(h)}
                      className="p-3 rounded-xl border border-border bg-card hover:bg-secondary/40 hover:border-primary/40 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-2xs"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{h.title}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{h.subtitle}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 7: COMPETITIONS */}
              <div data-testid="search-overlay-competitions" className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    <Trophy className="w-3.5 h-3.5 text-primary" />
                    <span>Competitions</span>
                  </div>
                  <Link
                    href="/discover?category=competitions"
                    onClick={onClose}
                    className="text-[11px] font-mono text-primary hover:underline flex items-center gap-0.5"
                  >
                    <span>Browse All</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topCompetitions.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => handleSelectItem(c)}
                      className="p-3 rounded-xl border border-border bg-card hover:bg-secondary/40 hover:border-primary/40 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-2xs"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{c.title}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{c.subtitle}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 8: ORGANIZATIONS */}
              <div data-testid="search-overlay-organizations" className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    <Building className="w-3.5 h-3.5 text-primary" />
                    <span>Organizations</span>
                  </div>
                  <Link
                    href="/discover?tab=organizations"
                    onClick={onClose}
                    className="text-[11px] font-mono text-primary hover:underline flex items-center gap-0.5"
                  >
                    <span>Browse All</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topOrganizations.map((o) => (
                    <div
                      key={o.id}
                      onClick={() => handleSelectItem(o)}
                      className="p-3 rounded-xl border border-border bg-card hover:bg-secondary/40 hover:border-primary/40 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-2xs"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{o.title}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{o.subtitle}</div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : matchingResults.length === 0 ? (
            /* ── SEARCH EMPTY: EXACT SPECIFICATION REQUIREMENTS ── */
            <div data-testid="search-empty-state" className="py-10 text-center space-y-5 max-w-md mx-auto">
              <div className="w-14 h-14 rounded-3xl bg-secondary border border-border flex items-center justify-center text-muted-foreground mx-auto shadow-2xs">
                <Search className="w-7 h-7" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-foreground">No results</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We could not find anything matching &ldquo;{query}&rdquo;
                  {activeCategory !== "all" && ` in ${activeCategory}`}.
                </p>
              </div>

              {/* Suggestions: Try another keyword, Remove filters, Explore recommendations */}
              <div className="p-4 rounded-2xl bg-secondary/40 border border-border text-left space-y-3 shadow-2xs">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span>Suggestions:</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {/* 1. Try another keyword */}
                  <div className="space-y-1.5">
                    <span className="font-semibold text-foreground">Try another keyword:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {["Python", "React", "AI", "Full Stack", "Intern"].map((kw) => (
                        <button
                          key={kw}
                          type="button"
                          onClick={() => handleSuggestionClick(kw)}
                          className="px-2.5 py-1 rounded-lg bg-card hover:bg-primary/10 hover:border-primary/40 border border-border text-xs text-foreground font-medium transition-colors cursor-pointer"
                        >
                          {kw}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Remove filters */}
                  <div className="pt-1 flex items-center justify-between">
                    <span className="font-semibold text-foreground">Active filters restrictive?</span>
                    <button
                      type="button"
                      onClick={handleRemoveFilters}
                      className="px-3 py-1 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Remove filters
                    </button>
                  </div>

                  {/* 3. Explore recommendations */}
                  <div className="pt-1 flex items-center justify-between">
                    <span className="font-semibold text-foreground">Looking for direction?</span>
                    <Link
                      href="/discover"
                      onClick={onClose}
                      className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                    >
                      <span>Explore recommendations</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ── SEARCH RESULTS GROUPED BY TYPE (AUTOCOMPLETE & HIGHLIGHT) ── */
            <div data-testid="search-overlay-results" className="space-y-6">
              {groupedResults.map((group) => {
                const GroupIcon = ENTITY_ICONS[group.type] || BookOpen

                return (
                  <div key={group.type} className="space-y-2.5">
                    {/* Group Header: Example "Courses \n 3 results", "Jobs \n 5 results" */}
                    <div className="flex items-center justify-between px-2 pb-1 border-b border-border/40">
                      <div className="flex items-center gap-2">
                        <GroupIcon className="w-4 h-4 text-primary" />
                        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                          {group.pluralLabel}
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {group.items.length} {group.items.length === 1 ? "result" : "results"}
                      </span>
                    </div>

                    {/* Group Items */}
                    <div className="space-y-1.5">
                      {group.items.map((item) => {
                        const globalIndex = flatResults.findIndex((r) => r.id === item.id)
                        const isSelected = globalIndex === selectedIndex

                        return (
                          <div
                            key={item.id}
                            onClick={() => handleSelectItem(item)}
                            className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                              isSelected
                                ? "bg-primary/10 border-primary/40 shadow-xs"
                                : "bg-card border-border/70 hover:bg-secondary/40 hover:border-border"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                                  isSelected
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary text-primary"
                                }`}
                              >
                                <GroupIcon className="w-4 h-4" />
                              </div>

                              <div className="min-w-0">
                                <div className="text-xs sm:text-sm font-bold text-foreground truncate">
                                  <HighlightMatch text={item.title} query={query} />
                                </div>
                                <div className="text-[11px] text-muted-foreground truncate">
                                  <HighlightMatch text={item.subtitle} query={query} />
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {item.metaBadge && (
                                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-secondary text-foreground hidden sm:inline-block">
                                  {item.metaBadge}
                                </span>
                              )}
                              <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* ── 3. FOOTER BAR ── */}
        <div className="px-5 py-3 border-t border-border/70 bg-secondary/30 flex items-center justify-between text-[11px] font-mono text-muted-foreground shrink-0">
          <div className="flex items-center gap-2">
            <span>Press</span>
            <kbd className="px-2 py-0.5 rounded-full bg-card border border-border text-foreground font-bold">
              Enter
            </kbd>
            <span>to open full results</span>
          </div>

          <Link
            href={`/search?q=${encodeURIComponent(query.trim())}${
              activeCategory !== "all" ? `&category=${activeCategory}` : ""
            }`}
            onClick={onClose}
            className="text-primary hover:underline font-bold flex items-center gap-1"
          >
            <span>View Full Search Page</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  )
}
