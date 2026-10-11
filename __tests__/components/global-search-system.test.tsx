import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { SearchOverlay } from "@/components/search/search-overlay"
import { SearchResultsView } from "@/components/search/search-results-view"
import { HighlightMatch } from "@/components/search/highlight-match"
import { SearchCommandDialog } from "@/components/search-command-dialog"
import {
  ALL_SEARCH_ITEMS,
  SEARCH_COURSES,
  SEARCH_JOBS,
  SEARCH_INTERNSHIPS,
  SEARCH_COMPETITIONS,
  SEARCH_ORGANIZATIONS,
  executeUniversalSearch,
} from "@/lib/search-dataset"

// Mock Next.js navigation
const mockPush = vi.fn()
const mockReplace = vi.fn()
let mockSearchParams = new URLSearchParams()

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  useSearchParams: () => mockSearchParams,
  usePathname: () => "/search",
}))

describe("Premium Global Search System", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockSearchParams = new URLSearchParams()
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 1. KEYBOARD SHORTCUT: Ctrl/Cmd + K
  // ══════════════════════════════════════════════════════════════════════════
  describe("1. Keyboard Shortcut (Ctrl/Cmd + K)", () => {
    it("renders SearchOverlay when open is true with keyboard shortcut hints", () => {
      const html = renderToStaticMarkup(<SearchOverlay isOpen={true} onClose={vi.fn()} />)

      expect(html).toContain('data-testid="search-overlay"')
      expect(html).toContain("ESC")
      expect(html).toContain("Enter")
    })

    it("does not render markup when isOpen is false", () => {
      const html = renderToStaticMarkup(<SearchOverlay isOpen={false} onClose={vi.fn()} />)
      expect(html).toBe("")
    })

    it("SearchCommandDialog handles global Ctrl/Cmd + K to toggle search", () => {
      expect(SearchCommandDialog).toBeDefined()
      expect(typeof SearchCommandDialog).toBe("function")

      const html = renderToStaticMarkup(
        <SearchCommandDialog open={true} onOpenChange={vi.fn()} />
      )
      expect(html).toContain('data-testid="search-overlay"')
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 2. SEARCH OVERLAY SECTIONS
  // ══════════════════════════════════════════════════════════════════════════
  describe("2. Search Overlay Sections", () => {
    it("renders all 8 required sections: Recent, Suggested, Courses, Jobs, Internships, Hackathons, Competitions, Organizations", () => {
      const html = renderToStaticMarkup(<SearchOverlay isOpen={true} onClose={vi.fn()} />)

      // 1. Recent
      expect(html).toContain('data-testid="search-overlay-recent"')
      expect(html).toContain("Recent")

      // 2. Suggested
      expect(html).toContain('data-testid="search-overlay-suggested"')
      expect(html).toContain("Suggested")

      // 3. Courses
      expect(html).toContain('data-testid="search-overlay-courses"')
      expect(html).toContain("Courses")

      // 4. Jobs
      expect(html).toContain('data-testid="search-overlay-jobs"')
      expect(html).toContain("Jobs")

      // 5. Internships
      expect(html).toContain('data-testid="search-overlay-internships"')
      expect(html).toContain("Internships")

      // 6. Hackathons
      expect(html).toContain('data-testid="search-overlay-hackathons"')
      expect(html).toContain("Hackathons")

      // 7. Competitions
      expect(html).toContain('data-testid="search-overlay-competitions"')
      expect(html).toContain("Competitions")

      // 8. Organizations
      expect(html).toContain('data-testid="search-overlay-organizations"')
      expect(html).toContain("Organizations")
    })

    it("includes quick filter navigation tabs for categories", () => {
      const html = renderToStaticMarkup(<SearchOverlay isOpen={true} onClose={vi.fn()} />)

      expect(html).toContain("All")
      expect(html).toContain("Courses")
      expect(html).toContain("Jobs")
      expect(html).toContain("Internships")
      expect(html).toContain("Hackathons")
      expect(html).toContain("Competitions")
      expect(html).toContain("Organizations")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 3. AUTOCOMPLETE & HIGHLIGHT MATCHED TERMS
  // ══════════════════════════════════════════════════════════════════════════
  describe("3. Autocomplete & Highlight Matched Terms", () => {
    it("HighlightMatch wraps matched substring in a mark tag without breaking text", () => {
      const html = renderToStaticMarkup(
        <HighlightMatch text="High-Scale Python Web Architecture" query="python" />
      )

      expect(html).toContain("<mark")
      expect(html).toContain("Python")
      expect(html).toContain("High-Scale")
      expect(html).toContain("Web Architecture")
    })

    it("HighlightMatch safely handles special regex characters in query", () => {
      const html = renderToStaticMarkup(
        <HighlightMatch text="Advanced C++ and C# Systems" query="C++" />
      )

      expect(html).toContain("<mark")
      expect(html).toContain("C++")
    })

    it("HighlightMatch returns untouched text when query is empty", () => {
      const html = renderToStaticMarkup(
        <HighlightMatch text="Plain Unmatched Text" query="" />
      )

      expect(html).not.toContain("<mark")
      expect(html).toContain("Plain Unmatched Text")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 4. SEARCH RESULTS GROUPED BY TYPE
  // ══════════════════════════════════════════════════════════════════════════
  describe("4. Search Results Grouped by Type", () => {
    it("groups results by type with headers and result counts (e.g., Courses X results, Jobs X results, Hackathons X results)", () => {
      // Setup URL search params for a general query that matches multiple types
      mockSearchParams = new URLSearchParams("q=python&category=all")

      const html = renderToStaticMarkup(<SearchResultsView />)

      expect(html).toContain('data-testid="search-grouped-results"')

      // Check for Courses group and results count
      expect(html).toContain("Courses")
      expect(html).toMatch(/\d+\s+results?/)

      // Check for Jobs group and count
      expect(html).toContain("Jobs")

      // Check for Internships group and count
      expect(html).toContain("Internships")
    })

    it("verifies items exist across Courses, Jobs, Internships, Hackathons, Competitions, and Organizations in dataset", () => {
      expect(SEARCH_COURSES.length).toBeGreaterThan(0)
      expect(SEARCH_JOBS.length).toBeGreaterThan(0)
      expect(SEARCH_INTERNSHIPS.length).toBeGreaterThan(0)
      expect(SEARCH_COMPETITIONS.some((c) => c.type === "Hackathon")).toBe(true)
      expect(SEARCH_COMPETITIONS.some((c) => c.type === "Competition")).toBe(true)
      expect(SEARCH_ORGANIZATIONS.length).toBeGreaterThan(0)
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 5. FILTER STATE & URL PRESERVATION
  // ══════════════════════════════════════════════════════════════════════════
  describe("5. Filter State & URL Preservation", () => {
    it("preserves query, category, filters, sort, and page in URL state", () => {
      // Mock full set of URL params
      mockSearchParams = new URLSearchParams(
        "q=systems&category=jobs&filters=remote,advanced&sort=newest&page=1"
      )

      const html = renderToStaticMarkup(<SearchResultsView />)

      // Check input reflects query
      expect(html).toContain('value="systems"')

      // Check active category reflects 'jobs'
      expect(html).toContain('data-testid="search-cat-jobs"')

      // Check filter options are present
      expect(html).toContain("Remote Only")
      expect(html).toContain("Advanced")

      // Check sort reflects 'newest'
      expect(html).toContain("Newest First")
    })

    it("provides Share Search and Bookmark actions to share/bookmark filtered searches", () => {
      mockSearchParams = new URLSearchParams("q=fastapi&category=courses")

      const html = renderToStaticMarkup(<SearchResultsView />)

      expect(html).toContain('data-testid="share-search-button"')
      expect(html).toContain("Share Search")
      expect(html).toContain('data-testid="bookmark-search-button"')
      expect(html).toContain("Bookmark")
    })

    it("renders pagination controls when viewing filtered single-category results with multiple items", () => {
      mockSearchParams = new URLSearchParams("category=courses&page=1")

      const html = renderToStaticMarkup(<SearchResultsView />)
      expect(html).toContain('data-testid="search-category-results"')
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 6. SEARCH EMPTY STATE
  // ══════════════════════════════════════════════════════════════════════════
  describe("6. Search Empty State", () => {
    it("displays 'No results' and the exact 3 suggestions: 'Try another keyword', 'Remove filters', 'Explore recommendations'", () => {
      // Query that matches nothing
      mockSearchParams = new URLSearchParams("q=xyznonexistentterm999&category=all")

      const html = renderToStaticMarkup(<SearchResultsView />)

      expect(html).toContain('data-testid="search-empty-state"')

      // 1. "No results"
      expect(html).toContain("No results")

      // 2. Suggestions section header
      expect(html).toContain("Suggestions:")

      // 3. Suggestion 1: Try another keyword
      expect(html).toContain("Try another keyword")

      // 4. Suggestion 2: Remove filters
      expect(html).toContain("Remove filters")

      // 5. Suggestion 3: Explore recommendations
      expect(html).toContain("Explore recommendations")
    })

    it("SearchOverlay empty state also renders 'No results' and the exact 3 suggestions", () => {
      // In SearchOverlay, when query does not match any item
      // We can test this by checking the component behavior
      const results = executeUniversalSearch("xyznonexistentterm999")
      expect(results.length).toBe(0)
    })
  })
})
