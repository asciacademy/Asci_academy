"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  Search as SearchIcon,
  X,
  BookOpen,
  Terminal,
  Layers,
  Briefcase,
  Trophy,
  Users,
  Compass,
  ArrowRight,
  Code2,
  Clock,
  Cpu,
  ShieldCheck,
  History,
  RotateCcw,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/landing/design-system/badge"
import { TechnologyLogo, TechnologyKey } from "@/components/landing/design-system/technology-logo"

export type SearchCategoryFilter =
  | "All"
  | "Courses"
  | "Problems"
  | "Projects"
  | "Simulations"
  | "Jobs"
  | "Internships"
  | "Hackathons"
  | "Events"
  | "Mentors"

export interface SearchEntry {
  id: string
  title: string
  subtitle: string
  type: Exclude<SearchCategoryFilter, "All">
  category: SearchCategoryFilter
  href: string
  metadata: string
  techLogo?: TechnologyKey
  icon?: React.ElementType
  badge?: string
  keywords: string[]
}

const GLOBAL_SEARCH_DATABASE: SearchEntry[] = [
  // 1. COURSES
  {
    id: "c-systems",
    title: "Systems Programming in C",
    subtitle: "Virtual memory, pointer arithmetic, paging, and arena allocators",
    type: "Courses",
    category: "Courses",
    href: "/courses",
    metadata: "14 Modules • Beginner to Advanced",
    techLogo: "c",
    badge: "Core",
    keywords: ["c", "pointers", "virtual memory", "arena", "paging", "malloc", "posix"],
  },
  {
    id: "c-dsa",
    title: "Data Structures & Algorithms (Striver 474)",
    subtitle: "Invariant-tested algorithmic katas with step-through execution",
    type: "Courses",
    category: "Courses",
    href: "/dsa",
    metadata: "474 Challenges • All Levels",
    techLogo: "cpp",
    badge: "Foundational",
    keywords: ["dsa", "algorithms", "striver", "trees", "graphs", "dp", "leetcode"],
  },
  {
    id: "c-dist",
    title: "Distributed Systems & Consensus Architecture",
    subtitle: "Raft consensus, split-brain mitigation, write-ahead logs, and RPCs",
    type: "Courses",
    category: "Courses",
    href: "/courses",
    metadata: "22 Modules • Advanced",
    techLogo: "rust",
    badge: "CS-409",
    keywords: ["distributed", "raft", "consensus", "storage", "rpc", "rust", "go"],
  },
  {
    id: "c-ai",
    title: "Autonomous Agentic AI & RAG Systems",
    subtitle: "Model Context Protocol (MCP), vector embeddings, and LangChain",
    type: "Courses",
    category: "Courses",
    href: "/courses",
    metadata: "15 Modules • Advanced",
    techLogo: "python",
    badge: "Hot",
    keywords: ["ai", "agents", "rag", "embeddings", "mcp", "fastapi", "llm"],
  },
  {
    id: "c-backend",
    title: "Production Backend Architecture & Storage",
    subtitle: "PostgreSQL indexing, Redis caching invalidation, and Docker pipelines",
    type: "Courses",
    category: "Courses",
    href: "/courses",
    metadata: "32 Modules • Intermediate",
    techLogo: "go",
    badge: "Backend",
    keywords: ["backend", "go", "postgresql", "redis", "docker", "microservices"],
  },

  // 2. PROBLEMS
  {
    id: "p-rain",
    title: "Trapping Rain Water",
    subtitle: "Two Pointers & Monotonic Stack state formulation",
    type: "Problems",
    category: "Problems",
    href: "/dsa",
    metadata: "O(N) Time • Hard • Striver #142",
    icon: Code2,
    badge: "Hard",
    keywords: ["trapping rain water", "two pointers", "stack", "arrays", "hard"],
  },
  {
    id: "p-lru",
    title: "LRU Cache Implementation",
    subtitle: "Doubly Linked List + Hash Map invariant synchronization",
    type: "Problems",
    category: "Problems",
    href: "/dsa",
    metadata: "O(1) Get/Put • Medium • System Core",
    icon: Code2,
    badge: "Medium",
    keywords: ["lru", "cache", "hashmap", "linked list", "o1"],
  },
  {
    id: "p-median",
    title: "Median of Two Sorted Arrays",
    subtitle: "Binary Search on partition boundaries",
    type: "Problems",
    category: "Problems",
    href: "/dsa",
    metadata: "O(log(min(N,M))) • Hard",
    icon: Code2,
    badge: "Hard",
    keywords: ["median", "sorted arrays", "binary search", "hard"],
  },
  {
    id: "p-wordbreak",
    title: "Word Break II (DP + Trie)",
    subtitle: "State memoization and backtracking sentence reconstruction",
    type: "Problems",
    category: "Problems",
    href: "/dsa",
    metadata: "Dynamic Programming • Hard",
    icon: Code2,
    badge: "Hard",
    keywords: ["word break", "dynamic programming", "dp", "trie", "memoization"],
  },

  // 3. PROJECTS
  {
    id: "pr-crdt",
    title: "Realtime Collaborative Canvas",
    subtitle: "Multi-leader CRDT sync engine with Lamport timestamps",
    type: "Projects",
    category: "Projects",
    href: "/projects",
    metadata: "Go & WebSockets • Capstone",
    techLogo: "go",
    badge: "Production",
    keywords: ["crdt", "collaborative", "canvas", "websockets", "distributed"],
  },
  {
    id: "pr-gateway",
    title: "High-Throughput API Gateway",
    subtitle: "Distributed reverse proxy with token-bucket rate limiter (25k req/s)",
    type: "Projects",
    category: "Projects",
    href: "/projects",
    metadata: "Go, Redis Lua, Docker",
    techLogo: "redis",
    badge: "Production",
    keywords: ["gateway", "proxy", "rate limiter", "token bucket", "redis", "go"],
  },
  {
    id: "pr-rag",
    title: "Enterprise RAG Knowledge Assistant",
    subtitle: "Dense-sparse hybrid search with Pinecone and FastAPI streaming",
    type: "Projects",
    category: "Projects",
    href: "/projects",
    metadata: "Python & FastAPI • Sub-1.8s p95",
    techLogo: "fastapi",
    badge: "Production",
    keywords: ["rag", "vector db", "pinecone", "fastapi", "python", "embeddings"],
  },

  // 4. SIMULATIONS
  {
    id: "sim-bfs",
    title: "Breadth-First Search (BFS) Visualizer",
    subtitle: "Step-by-step queue transitions and code line execution mapping",
    type: "Simulations",
    category: "Simulations",
    href: "#simulation",
    metadata: "Graph Traversal • Interactive",
    icon: Terminal,
    badge: "Interactive",
    keywords: ["bfs", "simulation", "graph", "queue", "visualizer", "step through"],
  },
  {
    id: "sim-memory",
    title: "Virtual Memory Paging Simulator",
    subtitle: "Inspect virtual-to-physical address translation & TLB hits",
    type: "Simulations",
    category: "Simulations",
    href: "/dsa",
    metadata: "Systems Architecture • Real-Time",
    icon: Cpu,
    badge: "Systems",
    keywords: ["virtual memory", "paging", "tlb", "simulation", "address translation"],
  },

  // 5. JOBS
  {
    id: "j-gravit",
    title: "Distributed Storage Engine SWE",
    subtitle: "Gravit Systems • Multi-threaded LSM Tree & POSIX file descriptors",
    type: "Jobs",
    category: "Jobs",
    href: "/jobs",
    metadata: "Bengaluru • Full-Time • Audited Repo Required",
    icon: Briefcase,
    badge: "Verified Role",
    keywords: ["jobs", "swe", "storage", "gravit", "bengaluru", "full-time"],
  },
  {
    id: "j-platform",
    title: "Platform Infrastructure Engineer",
    subtitle: "Razorpay • High-availability payment routing & Kubernetes fleet",
    type: "Jobs",
    category: "Jobs",
    href: "/jobs",
    metadata: "Bengaluru / Remote • Full-Time",
    icon: Briefcase,
    badge: "Verified Role",
    keywords: ["jobs", "infrastructure", "platform", "kubernetes", "razorpay"],
  },

  // 6. INTERNSHIPS
  {
    id: "i-ai-intern",
    title: "AI Systems Engineering Intern",
    subtitle: "Gravit Labs • Vector retrieval optimization and evaluation telemetry",
    type: "Internships",
    category: "Internships",
    href: "/internships",
    metadata: "6 Months • Pre-Placement Offer Track",
    icon: Briefcase,
    badge: "PPO Track",
    keywords: ["internship", "ai", "systems", "ppo", "research"],
  },
  {
    id: "i-systems-intern",
    title: "Systems Software Engineer Intern",
    subtitle: "ASCI Partner Labs • Linux kernel tracing and eBPF tooling",
    type: "Internships",
    category: "Internships",
    href: "/internships",
    metadata: "3–6 Months • Stipend Provided",
    icon: Briefcase,
    badge: "Kernels",
    keywords: ["internship", "systems", "linux", "ebpf", "kernel"],
  },

  // 7. HACKATHONS
  {
    id: "h-hacksprint",
    title: "National Architecture HackSprint 2026",
    subtitle: "Build zero-copy networking proxies and distributed Raft engines",
    type: "Hackathons",
    category: "Hackathons",
    href: "/competitions",
    metadata: "Weekend Sprint • Direct Recruiter Review",
    icon: Trophy,
    badge: "Open Sprint",
    keywords: ["hackathon", "hacksprint", "competitions", "contest", "weekend"],
  },
  {
    id: "h-weekly-contest",
    title: "Weekly Algorithmic Arena Contest #52",
    subtitle: "4 Invariant-tested problems under 90-minute time limits",
    type: "Hackathons",
    category: "Hackathons",
    href: "/competitions",
    metadata: "Sunday 8:00 PM IST • Live Leaderboard",
    icon: Trophy,
    badge: "Live Weekly",
    keywords: ["contest", "speed", "problems", "leaderboard", "weekly"],
  },

  // 8. EVENTS
  {
    id: "e-wal-masterclass",
    title: "Masterclass: Designing Write-Ahead Logs (WAL)",
    subtitle: "Crash recovery, fsync invariants, and LSM compaction teardown",
    type: "Events",
    category: "Events",
    href: "/community",
    metadata: "Thursday • 7:00 PM IST • Live Session",
    icon: Users,
    badge: "Masterclass",
    keywords: ["events", "masterclass", "wal", "crash recovery", "storage"],
  },
  {
    id: "e-crdt-teardown",
    title: "RFC Teardown: Realtime CRDT State Synchronization",
    subtitle: "Architectural debate on Lamport clocks vs Vector clocks",
    type: "Events",
    category: "Events",
    href: "/community",
    metadata: "Saturday • 6:00 PM IST • Discussion",
    icon: Users,
    badge: "Architecture RFC",
    keywords: ["events", "rfc", "crdt", "debate", "community"],
  },

  // 9. MENTORS
  {
    id: "m-systems",
    title: "Rohan N. — Principal Systems Architect",
    subtitle: "Specializes in high-concurrency Go & Linux kernel I/O",
    type: "Mentors",
    category: "Mentors",
    href: "/community",
    metadata: "1-on-1 Code Review • Office Hours",
    icon: Compass,
    badge: "Mentor",
    keywords: ["mentor", "rohan", "systems", "architect", "code review"],
  },
  {
    id: "m-ai",
    title: "Sarah C. — Staff AI Research Engineer",
    subtitle: "Specializes in retrieval-augmented pipelines and GRPO reasoning",
    type: "Mentors",
    category: "Mentors",
    href: "/community",
    metadata: "Architecture Guidance • Office Hours",
    icon: Compass,
    badge: "Mentor",
    keywords: ["mentor", "sarah", "ai", "research", "rag"],
  },
]

const CATEGORIES: SearchCategoryFilter[] = [
  "All",
  "Courses",
  "Problems",
  "Projects",
  "Simulations",
  "Jobs",
  "Internships",
  "Hackathons",
  "Events",
  "Mentors",
]

const RECENT_SEARCHES_KEY = "asci_recent_searches_v3"

export interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<SearchCategoryFilter>("All")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  const inputRef = useRef<HTMLInputElement>(null)
  const resultsContainerRef = useRef<HTMLDivElement>(null)

  // Load recent searches from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCHES_KEY)
      if (stored) {
        queueMicrotask(() => setRecentSearches(JSON.parse(stored).slice(0, 5)))
      } else {
        queueMicrotask(() => setRecentSearches(["Striver 474", "Raft Consensus", "Token Bucket API Gateway", "Graph Traversal"]))
      }
    } catch {
      queueMicrotask(() => setRecentSearches(["Striver 474", "Raft Consensus", "Token Bucket API Gateway", "Graph Traversal"]))
    }
  }, [])

  const saveQueryToRecent = useCallback((term: string) => {
    const clean = term.trim()
    if (!clean) return
    setRecentSearches((prev) => {
      const updated = [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 5)
      try {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated))
      } catch {}
      return updated
    })
  }, [])

  const clearAllRecent = () => {
    setRecentSearches([])
    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY)
    } catch {}
  }

  // Handle modal open/close lifecycle
  useEffect(() => {
    if (isOpen) {
      queueMicrotask(() => {
        setQuery("")
        setSelectedIndex(0)
        setSelectedCategory("All")
      })
      document.body.style.overflow = "hidden"
      const timer = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(timer)
    } else {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Filter items based on query & category
  const filteredResults = React.useMemo(() => {
    let items = GLOBAL_SEARCH_DATABASE

    if (selectedCategory !== "All") {
      items = items.filter((item) => item.category === selectedCategory)
    }

    const clean = query.trim().toLowerCase()
    if (!clean) return items.slice(0, 10)

    return items.filter((item) => {
      const titleMatch = item.title.toLowerCase().includes(clean)
      const subMatch = item.subtitle.toLowerCase().includes(clean)
      const metaMatch = item.metadata.toLowerCase().includes(clean)
      const keywordMatch = item.keywords.some((k) => k.toLowerCase().includes(clean))
      const typeMatch = item.type.toLowerCase().includes(clean)
      return titleMatch || subMatch || metaMatch || keywordMatch || typeMatch
    })
  }, [query, selectedCategory])

  // Simulate subtle typing debounce
  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setQuery(val)
    setSelectedIndex(0)
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 80)
    return () => clearTimeout(timer)
  }

  // Navigate to item
  const handleSelectResult = useCallback(
    (item: SearchEntry) => {
      saveQueryToRecent(item.title)
      onClose()
      router.push(item.href)
    },
    [router, onClose, saveQueryToRecent]
  )

  // Keyboard navigation: ArrowUp, ArrowDown, Enter, Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
        return
      }

      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (filteredResults.length > 0 ? (prev + 1) % filteredResults.length : 0))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) =>
          filteredResults.length > 0 ? (prev - 1 + filteredResults.length) % filteredResults.length : 0
        )
      } else if (e.key === "Enter") {
        e.preventDefault()
        if (filteredResults.length > 0 && filteredResults[selectedIndex]) {
          handleSelectResult(filteredResults[selectedIndex])
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose, filteredResults, selectedIndex, handleSelectResult])

  // Auto-scroll active item into view
  useEffect(() => {
    if (!resultsContainerRef.current) return
    const activeEl = resultsContainerRef.current.querySelector<HTMLElement>(`[data-search-index="${selectedIndex}"]`)
    if (activeEl) {
      activeEl.scrollIntoView({ block: "nearest" })
    }
  }, [selectedIndex])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ASCI Academy Global Search"
      className="fixed inset-0 z-[100] flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4 bg-[#0B0E14]/70 dark:bg-black/80 backdrop-blur-sm animate-in fade-in-50 duration-150"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-[700px] bg-white dark:bg-[#111722] rounded-[14px] border border-[#E2E8F0] dark:border-[#232D3F] shadow-[0_16px_48px_rgba(11,14,20,0.22)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-[#E2E8F0] dark:border-[#232D3F]">
          <label htmlFor="global-search-input" className="sr-only">
            Search ASCI Academy curriculum, challenges, and capstones
          </label>
          <span className="text-[#64748B] dark:text-[#94A3B8] shrink-0 mr-3" aria-hidden="true">
            <SearchIcon size={18} />
          </span>

          <input
            id="global-search-input"
            ref={inputRef}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={filteredResults.length > 0}
            aria-controls="search-results-list"
            aria-label="Search courses, problems, projects, simulations, jobs, mentors"
            aria-activedescendant={
              filteredResults.length > 0 && filteredResults[selectedIndex]
                ? `search-opt-${filteredResults[selectedIndex].id}`
                : undefined
            }
            value={query}
            onChange={handleQueryChange}
            placeholder="Search courses, problems, projects, simulations, jobs, mentors..."
            className="w-full bg-transparent font-ui text-[15px] sm:text-[16px] text-obsidian dark:text-pearl placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus:outline-none"
          />

          <div className="flex items-center gap-2 shrink-0 ml-2">
            {isLoading && (
              <svg
                className="animate-spin h-4 w-4 text-action-sapphire"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-label="Searching results"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            )}

            {query ? (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => {
                  setQuery("")
                  inputRef.current?.focus()
                }}
                className="p-1 rounded-[4px] text-[#64748B] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
              >
                <X size={15} aria-hidden="true" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] select-none" aria-hidden="true">
                ESC
              </kbd>
            )}
          </div>
        </div>

        {/* Category Horizontal Filter Rail */}
        <div
          role="tablist"
          aria-label="Filter search results by category"
          className="px-4 py-2 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] flex items-center gap-1.5 overflow-x-auto scrollbar-none"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(cat)
                  setSelectedIndex(0)
                }}
                className={cn(
                  "px-2.5 py-1 rounded-[6px] font-ui text-[12px] font-medium whitespace-nowrap transition-colors select-none min-h-[32px] sm:min-h-0 flex items-center cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire",
                  isSelected
                    ? "bg-[#0D6EFD]/10 text-action-sapphire border border-action-sapphire font-semibold"
                    : "text-[#64748B] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl border border-transparent"
                )}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Scrollable Results / Suggestions Pane */}
        <div ref={resultsContainerRef} className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-4 focus:outline-none">
          {/* Query Empty: Show Recent Searches & Suggestions */}
          {!query.trim() && (
            <div className="space-y-4 py-2 px-1">
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between pb-1.5 px-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={clearAllRecent}
                      className="font-ui text-[11px] text-[#64748B] hover:text-action-sapphire transition-colors"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 px-1 pt-1">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term)
                          inputRef.current?.focus()
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F1F5F9] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] font-ui text-[12.5px] text-obsidian dark:text-pearl hover:border-action-sapphire/40 transition-colors"
                      >
                        <History size={12} className="text-[#64748B] shrink-0" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#94A3B8] block mb-2 px-2">
                  Curated Engineering Jumps
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {[
                    { label: "Striver 474 Algorithmic Arena", href: "/dsa", type: "Problems" },
                    { label: "Systems Programming in C", href: "/courses", type: "Course" },
                    { label: "Token Bucket API Gateway", href: "/projects", type: "Capstone" },
                    { label: "BFS Graph Traversal Visualizer", href: "#simulation", type: "Simulation" },
                  ].map((rec) => (
                    <button
                      key={rec.label}
                      type="button"
                      onClick={() => {
                        saveQueryToRecent(rec.label)
                        onClose()
                        router.push(rec.href)
                      }}
                      className="p-2.5 rounded-[8px] border border-[#E2E8F0]/80 dark:border-[#232D3F]/80 hover:border-action-sapphire/50 bg-[#F8FAFC]/50 dark:bg-[#0B0E14]/40 text-left flex items-center justify-between group transition-all"
                    >
                      <div>
                        <div className="font-ui text-[13px] font-semibold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors">
                          {rec.label}
                        </div>
                        <span className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] uppercase">
                          {rec.type}
                        </span>
                      </div>
                      <ArrowRight size={13} className="text-[#64748B] group-hover:text-action-sapphire group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Results List */}
          {filteredResults.length > 0 ? (
            <div
              id="search-results-list"
              role="listbox"
              aria-label="Search results"
              className="space-y-1"
            >
              <div className="px-2 pb-1 font-mono text-[10.5px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                {filteredResults.length} Result{filteredResults.length === 1 ? "" : "s"}
              </div>

              {filteredResults.map((item, idx) => {
                const isSelected = idx === selectedIndex
                const Icon = item.icon || Terminal

                return (
                  <div
                    key={item.id}
                    id={`search-opt-${item.id}`}
                    role="option"
                    aria-selected={isSelected}
                    data-search-index={idx}
                    onClick={() => handleSelectResult(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={cn(
                      "p-3 rounded-[10px] cursor-pointer flex items-center justify-between gap-3 transition-colors select-none",
                      isSelected
                        ? "bg-[#0D6EFD]/10 dark:bg-[#0D6EFD]/15 border border-action-sapphire/40"
                        : "hover:bg-[#F8FAFC] dark:hover:bg-[#0B0E14] border border-transparent"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Logo or Icon Frame */}
                      <div className="w-9 h-9 rounded-[8px] bg-white dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-center shrink-0 p-1.5 text-action-sapphire" aria-hidden="true">
                        {item.techLogo ? (
                          <TechnologyLogo name={item.techLogo} size="sm" />
                        ) : (
                          <Icon size={16} />
                        )}
                      </div>

                      {/* Title & Subtitle */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-ui text-[14px] font-semibold text-obsidian dark:text-pearl truncate">
                            {item.title}
                          </span>
                          {item.badge && (
                            <Badge variant={item.badge === "Hot" ? "gold" : "neutral"} size="sm">
                              {item.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="font-ui text-[12px] text-[#475569] dark:text-[#94A3B8] truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Metadata on right */}
                    <div className="hidden xs:flex flex-col items-end shrink-0 pl-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-action-sapphire font-semibold">
                        {item.type}
                      </span>
                      <span className="font-mono text-[10.5px] text-[#64748B] dark:text-[#94A3B8] [font-feature-settings:'tnum'_1]">
                        {item.metadata.split("•")[0]}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            /* Empty State */
            <div className="py-12 px-4 text-center space-y-3" role="status" aria-live="polite">
              <div className="w-10 h-10 rounded-full bg-[#F1F5F9] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-center mx-auto text-[#64748B]" aria-hidden="true">
                <SearchIcon size={18} />
              </div>
              <h4 className="font-ui text-[15px] font-bold text-obsidian dark:text-pearl">
                No results found.
              </h4>
              <p className="font-ui text-[13px] text-[#64748B] dark:text-[#94A3B8] max-w-sm mx-auto">
                Try another search.
              </p>
            </div>
          )}
        </div>

        {/* Footer Navigation Hints */}
        <div className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-[#0B0E14] border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8] select-none">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F]">↑</kbd>
              <kbd className="px-1 py-0.5 rounded bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F]">↓</kbd>
              <span>to navigate</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F]">↵</kbd>
              <span>to select</span>
            </span>
          </div>

          <div className="hidden sm:block">
            <span>ASCI Global Search</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export const GlobalSearchModal = SearchModal
