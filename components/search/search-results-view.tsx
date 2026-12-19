"use client"

import React, { useState, useEffect, useMemo, useCallback } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import {
  Search,
  BookOpen,
  Briefcase,
  GraduationCap,
  Trophy,
  Building,
  Code2,
  Sparkles,
  Clock,
  TrendingUp,
  X,
  Share2,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Filter,
  ArrowUpDown,
  ArrowRight,
  SlidersHorizontal,
  ExternalLink,
} from "lucide-react"
import {
  ALL_SEARCH_ITEMS,
  SEARCH_COURSES,
  SEARCH_JOBS,
  SEARCH_INTERNSHIPS,
  SEARCH_COMPETITIONS,
  SEARCH_ORGANIZATIONS,
  executeUniversalSearch,
  getStoredRecentSearches,
  saveRecentSearch,
  clearRecentSearches,
  TRENDING_SEARCHES,
  type SearchCategory,
  type SearchSortOption,
  type SearchResultItem,
  type EntityType,
} from "@/lib/search-dataset"
import { HighlightMatch } from "./highlight-match"

// Canonical categories for Discovery & Search
export const PRIMARY_SEARCH_CATEGORIES: {
  id: SearchCategory
  label: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: "all", label: "All Types", icon: Sparkles },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "internships", label: "Internships", icon: GraduationCap },
  { id: "hackathons", label: "Hackathons", icon: Trophy },
  { id: "competitions", label: "Competitions", icon: Trophy },
  { id: "organizations", label: "Organizations", icon: Building },
]

// Available facet filters to be stored in the 'filters' URL param
export const FILTER_OPTIONS = [
  { id: "remote", label: "Remote Only" },
  { id: "hybrid", label: "Hybrid" },
  { id: "onsite", label: "Onsite" },
  { id: "beginner", label: "Beginner" },
  { id: "advanced", label: "Advanced" },
  { id: "verified", label: "Verified Partner" },
]

const GROUP_ORDER: EntityType[] = [
  "Course",
  "Job",
  "Internship",
  "Hackathon",
  "Competition",
  "Organization",
]

const ENTITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Course: BookOpen,
  Job: Briefcase,
  Internship: GraduationCap,
  Hackathon: Trophy,
  Competition: Trophy,
  Organization: Building,
  Skill: Code2,
}

const ITEMS_PER_PAGE = 6

export function SearchResultsView() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // 1. Read preserved state from URL
  const queryParam = searchParams.get("q") || searchParams.get("query") || ""
  const categoryParam = (searchParams.get("category") as SearchCategory) || "all"
  const filtersParam = searchParams.get("filters") || ""
  const sortParam = (searchParams.get("sort") as SearchSortOption) || "relevance"
  const pageParam = parseInt(searchParams.get("page") || "1", 10) || 1

  // 2. Component state
  const [query, setQuery] = useState(queryParam)
  const [category, setCategory] = useState<SearchCategory>(categoryParam)
  const [activeFilters, setActiveFilters] = useState<string[]>(
    filtersParam ? filtersParam.split(",").filter(Boolean) : []
  )
  const [sort, setSort] = useState<SearchSortOption>(sortParam)
  const [currentPage, setCurrentPage] = useState(pageParam)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [isCopied, setIsCopied] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  // Sync state if URL changes externally (e.g. Back/Forward button)
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setQuery(queryParam)
      setCategory(categoryParam)
      setActiveFilters(filtersParam ? filtersParam.split(",").filter(Boolean) : [])
      setSort(sortParam)
      setCurrentPage(pageParam)
    })
    return () => { active = false }
  }, [queryParam, categoryParam, filtersParam, sortParam, pageParam])

  // Load recent searches and bookmarks from local storage
  useEffect(() => {
    queueMicrotask(() => setRecentSearches(getStoredRecentSearches()))
    try {
      const savedBookmarks = localStorage.getItem("asci_bookmarked_searches")
      if (savedBookmarks) {
        const list: string[] = JSON.parse(savedBookmarks)
        queueMicrotask(() => setIsBookmarked(list.includes(window.location.search)))
      }
    } catch {
      // ignore
    }
  }, [])

  // 3. Update URL while preserving: query, category, filters, sort, page
  const updateUrl = useCallback(
    (
      newQuery: string,
      newCategory: SearchCategory,
      newFilters: string[],
      newSort: SearchSortOption,
      newPage: number
    ) => {
      const params = new URLSearchParams()

      if (newQuery.trim()) {
        params.set("q", newQuery.trim())
      }
      if (newCategory !== "all") {
        params.set("category", newCategory)
      }
      if (newFilters.length > 0) {
        params.set("filters", newFilters.join(","))
      }
      if (newSort !== "relevance") {
        params.set("sort", newSort)
      }
      if (newPage > 1) {
        params.set("page", newPage.toString())
      }

      const queryString = params.toString()
      const newUrl = queryString ? `/search?${queryString}` : "/search"
      router.replace(newUrl, { scroll: false })
    },
    [router]
  )

  // Handler for query input change (instant autocomplete)
  const handleQueryChange = (val: string) => {
    setQuery(val)
    setCurrentPage(1)
    updateUrl(val, category, activeFilters, sort, 1)
  }

  // Handler for category change
  const handleCategoryChange = (cat: SearchCategory) => {
    setCategory(cat)
    setCurrentPage(1)
    updateUrl(query, cat, activeFilters, sort, 1)
  }

  // Handler for filter toggle
  const handleFilterToggle = (filterId: string) => {
    const updated = activeFilters.includes(filterId)
      ? activeFilters.filter((f) => f !== filterId)
      : [...activeFilters, filterId]
    setActiveFilters(updated)
    setCurrentPage(1)
    updateUrl(query, category, updated, sort, 1)
  }

  // Handler for sort change
  const handleSortChange = (newSort: SearchSortOption) => {
    setSort(newSort)
    setCurrentPage(1)
    updateUrl(query, category, activeFilters, newSort, 1)
  }

  // Handler for page change
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage)
    updateUrl(query, category, activeFilters, sort, newPage)
    window.scrollTo({ top: 120, behavior: "smooth" })
  }

  // Handler for commit to recent searches
  const handleCommitSearch = (term: string) => {
    if (term.trim()) {
      saveRecentSearch(term.trim())
      setRecentSearches(getStoredRecentSearches())
    }
  }

  // Handler for "Share Search" / "Copy Search Link"
  const handleShareSearch = async () => {
    try {
      if (typeof window !== "undefined") {
        await navigator.clipboard.writeText(window.location.href)
        setIsCopied(true)
        setTimeout(() => setIsCopied(false), 2500)
      }
    } catch {
      // fallback
    }
  }

  // Handler for "Bookmark Search"
  const handleToggleBookmark = () => {
    if (typeof window === "undefined") return
    try {
      const key = "asci_bookmarked_searches"
      const raw = localStorage.getItem(key)
      let list: string[] = raw ? JSON.parse(raw) : []
      const currentSearch = window.location.search || "?q="

      if (list.includes(currentSearch)) {
        list = list.filter((s) => s !== currentSearch)
        setIsBookmarked(false)
      } else {
        list.push(currentSearch)
        setIsBookmarked(true)
      }
      localStorage.setItem(key, JSON.stringify(list))
    } catch {
      // ignore
    }
  }

  // Handler for "Remove filters" in empty state
  const handleRemoveFilters = () => {
    setActiveFilters([])
    setCategory("all")
    setCurrentPage(1)
    updateUrl(query, "all", [], sort, 1)
  }

  // Filter & sort logic across ALL_SEARCH_ITEMS with facet filters
  const rawResults = useMemo(() => {
    let items = executeUniversalSearch(query, category, sort)

    // Apply facet filters
    if (activeFilters.length > 0) {
      items = items.filter((item) => {
        const text = `${item.title} ${item.subtitle} ${item.keywords.join(" ")}`.toLowerCase()

        return activeFilters.every((f) => {
          if (f === "remote") return text.includes("remote")
          if (f === "hybrid") return text.includes("hybrid")
          if (f === "onsite") return text.includes("onsite") || text.includes("bengaluru") || text.includes("hyderabad")
          if (f === "beginner") return text.includes("beginner") || text.includes("easy")
          if (f === "advanced") return text.includes("advanced") || text.includes("hard") || text.includes("staff")
          if (f === "verified") return item.metaBadge?.toLowerCase().includes("verified") || item.metaBadge?.toLowerCase().includes("partner")
          return true
        })
      })
    }

    return items
  }, [query, category, sort, activeFilters])

  // Grouped results for "all" category
  const groupedResults = useMemo(() => {
    const groups: { type: EntityType; pluralLabel: string; items: SearchResultItem[] }[] = []

    GROUP_ORDER.forEach((type) => {
      const items = rawResults.filter((item) => item.type === type)
      if (items.length > 0) {
        const plural =
          type === "Course"
            ? "Courses"
            : type === "Job"
            ? "Jobs"
            : type === "Internship"
            ? "Internships"
            : type === "Hackathon"
            ? "Hackathons"
            : type === "Competition"
            ? "Competitions"
            : "Organizations"
        groups.push({ type, pluralLabel: plural, items })
      }
    })

    // Other types
    const otherItems = rawResults.filter((item) => !GROUP_ORDER.includes(item.type))
    if (otherItems.length > 0) {
      groups.push({
        type: otherItems[0].type,
        pluralLabel: "Other Results",
        items: otherItems,
      })
    }

    return groups
  }, [rawResults])

  // Count by category for tab badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_SEARCH_ITEMS.length }
    PRIMARY_SEARCH_CATEGORIES.forEach((cat) => {
      if (cat.id === "all") return
      counts[cat.id] = executeUniversalSearch(query, cat.id, sort).length
    })
    return counts
  }, [query, sort])

  // Pagination calculation when a specific category is selected
  const totalPages = Math.ceil(rawResults.length / ITEMS_PER_PAGE) || 1
  const paginatedItems = useMemo(() => {
    if (category === "all") return rawResults
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return rawResults.slice(start, start + ITEMS_PER_PAGE)
  }, [rawResults, category, currentPage])

  return (
    <div className="space-y-8 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* ─────────────────────────────────────────────────────────────
          1. HEADER & SEARCH BAR WITH SHARING / BOOKMARKING
      ───────────────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Universal Search
              </span>
              <span className="text-xs text-muted-foreground">• URL Preserved Filters</span>
            </div>
            <h1 className="font-sans font-bold text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Search ASCI Academy
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Find courses, jobs, internships, hackathons, competitions, and partner organizations.
            </p>
          </div>

          {/* Share & Bookmark Actions */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              data-testid="share-search-button"
              onClick={handleShareSearch}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-foreground transition-colors cursor-pointer shadow-2xs"
              title="Share or bookmark this exact filtered search"
            >
              {isCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-primary" />
                  <span className="text-primary font-bold">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>Share Search</span>
                </>
              )}
            </button>

            <button
              type="button"
              data-testid="bookmark-search-button"
              onClick={handleToggleBookmark}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer shadow-2xs ${
                isBookmarked
                  ? "bg-primary/10 border-primary/40 text-primary"
                  : "bg-card border-border hover:bg-secondary text-muted-foreground hover:text-foreground"
              }`}
              title="Bookmark this search"
            >
              {isBookmarked ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5 text-primary" />
                  <span>Bookmarked</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Bookmark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Big Search Input with Autocomplete */}
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            data-testid="search-page-input"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) {
                handleCommitSearch(query.trim())
              }
            }}
            placeholder="Search courses, jobs, internships, hackathons, competitions, organizations..."
            className="w-full h-14 pl-12 pr-12 rounded-2xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-2xs transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. FILTER STATE & CONTROLS: CATEGORIES, CHIPS & SORT
      ───────────────────────────────────────────────────────────── */}
      <div className="space-y-3 pb-3 border-b border-border/80">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {PRIMARY_SEARCH_CATEGORIES.map((cat) => {
            const isSelected = category === cat.id
            const count = categoryCounts[cat.id] ?? 0
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                type="button"
                data-testid={`search-cat-${cat.id}`}
                onClick={() => handleCategoryChange(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/40"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.label}</span>
                {cat.id !== "all" && (
                  <span className="font-mono text-[10px] opacity-80">({count})</span>
                )}
              </button>
            )
          })}
        </div>

        {/* Facet Filters & Sort Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-muted-foreground uppercase flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3 h-3 text-primary" />
              <span>Filters:</span>
            </span>

            {FILTER_OPTIONS.map((f) => {
              const active = activeFilters.includes(f.id)
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFilterToggle(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                    active
                      ? "bg-primary/10 border-primary text-primary font-bold shadow-2xs"
                      : "bg-card border-border/80 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              )
            })}

            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={handleRemoveFilters}
                className="text-[11px] font-mono text-primary hover:underline ml-1 cursor-pointer"
              >
                Reset ({activeFilters.length})
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground uppercase flex items-center gap-1">
              <ArrowUpDown className="w-3 h-3" />
              <span>Sort:</span>
            </span>
            <select
              value={sort}
              onChange={(e) => handleSortChange(e.target.value as SearchSortOption)}
              className="bg-card text-xs font-mono font-medium rounded-xl border border-border px-3 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer shadow-2xs"
            >
              <option value="relevance">Relevance</option>
              <option value="newest">Newest First</option>
              <option value="popularity">Most Popular</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. MAIN CONTENT: RESULTS OR SEARCH EMPTY STATE
      ───────────────────────────────────────────────────────────── */}
      {rawResults.length === 0 ? (
        /* ── SEARCH EMPTY: EXACT SPECIFICATION REQUIREMENTS ── */
        <div
          data-testid="search-empty-state"
          className="p-8 sm:p-12 text-center rounded-3xl border border-border bg-card space-y-6 shadow-2xs max-w-xl mx-auto"
        >
          <div className="w-16 h-16 rounded-3xl bg-secondary border border-border flex items-center justify-center text-muted-foreground mx-auto shadow-2xs">
            <Search className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2 className="font-sans font-bold text-2xl font-bold text-foreground">No results</h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              We could not find anything matching &ldquo;{query}&rdquo;
              {category !== "all" && ` in ${category}`}.
            </p>
          </div>

          {/* Suggestions Box */}
          <div className="p-5 rounded-2xl bg-secondary/30 border border-border text-left space-y-4 text-xs">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Suggestions:</span>
            </div>

            <div className="space-y-3">
              {/* 1. Try another keyword */}
              <div className="space-y-1.5">
                <span className="font-semibold text-foreground">Try another keyword:</span>
                <div className="flex flex-wrap gap-1.5">
                  {["Python", "Full Stack", "AI", "React", "Machine Learning", "Zerodha"].map(
                    (kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => handleQueryChange(kw)}
                        className="px-2.5 py-1 rounded-lg bg-card hover:bg-primary/10 hover:border-primary/40 border border-border text-xs text-foreground font-medium transition-colors cursor-pointer"
                      >
                        {kw}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* 2. Remove filters */}
              <div className="pt-1 flex items-center justify-between border-t border-border/50">
                <span className="font-semibold text-foreground">Active filters restrictive?</span>
                <button
                  type="button"
                  onClick={handleRemoveFilters}
                  className="px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Remove filters
                </button>
              </div>

              {/* 3. Explore recommendations */}
              <div className="pt-1 flex items-center justify-between border-t border-border/50">
                <span className="font-semibold text-foreground">Explore curated opportunities:</span>
                <Link
                  href="/discover"
                  className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                >
                  <span>Explore recommendations</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : category === "all" ? (
        /* ── SEARCH RESULTS GROUPED BY TYPE ── */
        <div data-testid="search-grouped-results" className="space-y-10">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground px-1">
            <span>
              Found <strong className="text-foreground">{rawResults.length}</strong> matching item
              {rawResults.length === 1 ? "" : "s"} across {groupedResults.length} categories
            </span>
            <span>Grouped by type · Sorted by {sort}</span>
          </div>

          {groupedResults.map((group) => {
            const GroupIcon = ENTITY_ICONS[group.type] || BookOpen

            return (
              <section key={group.type} className="space-y-4" data-testid={`search-group-${group.type.toLowerCase()}`}>
                {/* Group Header: Example "Courses \n 3 results", "Jobs \n 5 results", "Hackathons \n 2 results" */}
                <div className="flex items-end justify-between border-b border-border/80 pb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-secondary flex items-center justify-center text-primary">
                      <GroupIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="font-sans font-bold text-lg font-bold text-foreground">
                        {group.pluralLabel}
                      </h2>
                      <div className="text-xs font-mono text-muted-foreground">
                        {group.items.length} {group.items.length === 1 ? "result" : "results"}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const matchedCat = PRIMARY_SEARCH_CATEGORIES.find(
                        (c) => c.label.toLowerCase() === group.pluralLabel.toLowerCase()
                      )
                      if (matchedCat) handleCategoryChange(matchedCat.id)
                    }}
                    className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
                  >
                    <span>View all {group.pluralLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Group Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {group.items.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => handleCommitSearch(query)}
                      className="group p-4 rounded-2xl border border-border bg-card hover:bg-secondary/40 hover:border-primary/40 transition-all flex items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary group-hover:scale-105 transition-transform shrink-0 font-bold font-mono text-xs">
                          {item.type === "Organization" ? (
                            <Building className="w-5 h-5" />
                          ) : (
                            <GroupIcon className="w-5 h-5" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate">
                            <HighlightMatch text={item.title} query={query} />
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            <HighlightMatch text={item.subtitle} query={query} />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {item.metaBadge && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary text-foreground hidden sm:inline-block">
                            {item.metaBadge}
                          </span>
                        )}
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        /* ── SINGLE CATEGORY VIEW WITH PAGINATION ── */
        <div data-testid="search-category-results" className="space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground px-1">
            <span>
              Showing <strong className="text-foreground">{paginatedItems.length}</strong> of{" "}
              <strong className="text-foreground">{rawResults.length}</strong> results in{" "}
              <span className="capitalize">{category}</span>
            </span>
            <span>Sorted by {sort}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {paginatedItems.map((item) => {
              const GroupIcon = ENTITY_ICONS[item.type] || BookOpen

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => handleCommitSearch(query)}
                  className="group p-4 rounded-2xl border border-border bg-card hover:bg-secondary/40 hover:border-primary/40 transition-all flex items-center justify-between gap-3 shadow-2xs"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary group-hover:scale-105 transition-transform shrink-0 font-bold font-mono text-xs">
                      <GroupIcon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate">
                        <HighlightMatch text={item.title} query={query} />
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        <HighlightMatch text={item.subtitle} query={query} />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.metaBadge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary text-foreground hidden sm:inline-block">
                        {item.metaBadge}
                      </span>
                    )}
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Pagination Controls preserving URL params */}
          {totalPages > 1 && (
            <div
              data-testid="search-pagination"
              className="flex items-center justify-between pt-6 border-t border-border"
            >
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-foreground transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handlePageChange(p)}
                    className={`w-8 h-8 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer ${
                      p === currentPage
                        ? "bg-primary text-primary-foreground shadow-2xs"
                        : "bg-card border border-border hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-foreground transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
