"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Code2, ArrowRight, Search, Filter, Terminal, Sparkles, Star } from "lucide-react"

type RatingTier = "all" | "beginner" | "intermediate" | "advanced" | "master"
type TopicDomain = "all" | "arrays" | "sliding-window" | "trees" | "dp" | "graphs"

interface ProblemItem {
  id: string
  title: string
  number: number
  tier: "beginner" | "intermediate" | "advanced" | "master"
  rating: number
  difficulty: "Easy" | "Medium" | "Hard"
  domain: TopicDomain
  tags: string[]
  accuracy: string
  solvedCount: string
  href: string
}

const PROBLEMS_DATA: ProblemItem[] = [
  {
    id: "two-sum",
    number: 1,
    title: "Two Sum",
    tier: "beginner",
    rating: 850,
    difficulty: "Easy",
    domain: "arrays",
    tags: ["Arrays", "Hash Table"],
    accuracy: "49.6%",
    solvedCount: "42.1k",
    href: "/dsa",
  },
  {
    id: "valid-parentheses",
    number: 20,
    title: "Valid Parentheses",
    tier: "beginner",
    rating: 920,
    difficulty: "Easy",
    domain: "arrays",
    tags: ["Stack", "Strings"],
    accuracy: "41.8%",
    solvedCount: "38.5k",
    href: "/dsa",
  },
  {
    id: "max-subarray",
    number: 53,
    title: "Maximum Subarray (Kadane's Algorithm)",
    tier: "intermediate",
    rating: 1180,
    difficulty: "Medium",
    domain: "arrays",
    tags: ["Dynamic Programming", "Divide & Conquer"],
    accuracy: "51.2%",
    solvedCount: "29.4k",
    href: "/dsa",
  },
  {
    id: "three-sum",
    number: 15,
    title: "3Sum (Two Pointers Triplet Search)",
    tier: "intermediate",
    rating: 1380,
    difficulty: "Medium",
    domain: "sliding-window",
    tags: ["Two Pointers", "Sorting"],
    accuracy: "34.1%",
    solvedCount: "24.8k",
    href: "/dsa",
  },
  {
    id: "longest-substring",
    number: 3,
    title: "Longest Substring Without Repeating Characters",
    tier: "intermediate",
    rating: 1420,
    difficulty: "Medium",
    domain: "sliding-window",
    tags: ["Sliding Window", "Hash Set"],
    accuracy: "34.8%",
    solvedCount: "31.2k",
    href: "/dsa",
  },
  {
    id: "lru-cache",
    number: 146,
    title: "LRU Cache Design",
    tier: "advanced",
    rating: 1650,
    difficulty: "Medium",
    domain: "arrays",
    tags: ["Linked List", "Hash Map", "System Design"],
    accuracy: "42.5%",
    solvedCount: "19.3k",
    href: "/dsa",
  },
  {
    id: "trapping-rain-water",
    number: 42,
    title: "Trapping Rain Water",
    tier: "advanced",
    rating: 1780,
    difficulty: "Hard",
    domain: "sliding-window",
    tags: ["Two Pointers", "Monotonic Stack"],
    accuracy: "60.4%",
    solvedCount: "18.7k",
    href: "/dsa",
  },
  {
    id: "lowest-common-ancestor",
    number: 236,
    title: "Lowest Common Ancestor of a Binary Tree",
    tier: "intermediate",
    rating: 1350,
    difficulty: "Medium",
    domain: "trees",
    tags: ["Binary Tree", "DFS"],
    accuracy: "61.3%",
    solvedCount: "22.1k",
    href: "/dsa",
  },
  {
    id: "coin-change",
    number: 322,
    title: "Coin Change (Unbounded Knapsack)",
    tier: "advanced",
    rating: 1550,
    difficulty: "Medium",
    domain: "dp",
    tags: ["Dynamic Programming", "BFS"],
    accuracy: "43.9%",
    solvedCount: "21.6k",
    href: "/dsa",
  },
  {
    id: "num-islands",
    number: 200,
    title: "Number of Islands (Connected Components)",
    tier: "intermediate",
    rating: 1290,
    difficulty: "Medium",
    domain: "graphs",
    tags: ["Graph", "BFS / DFS", "Union Find"],
    accuracy: "58.7%",
    solvedCount: "27.3k",
    href: "/dsa",
  },
  {
    id: "word-ladder",
    number: 127,
    title: "Word Ladder (Shortest Transformation Sequence)",
    tier: "master",
    rating: 1920,
    difficulty: "Hard",
    domain: "graphs",
    tags: ["Bidirectional BFS", "Hash Set"],
    accuracy: "38.2%",
    solvedCount: "11.4k",
    href: "/dsa",
  },
  {
    id: "edit-distance",
    number: 72,
    title: "Edit Distance (Levenshtein Matrix DP)",
    tier: "master",
    rating: 2050,
    difficulty: "Hard",
    domain: "dp",
    tags: ["2D DP", "Strings"],
    accuracy: "56.1%",
    solvedCount: "9.8k",
    href: "/dsa",
  },
]

export function InteractivePracticeArena() {
  const [selectedTier, setSelectedTier] = useState<RatingTier>("all")
  const [selectedDomain, setSelectedDomain] = useState<TopicDomain>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProblems = PROBLEMS_DATA.filter((p) => {
    const matchesTier = selectedTier === "all" || p.tier === selectedTier
    const matchesDomain = selectedDomain === "all" || p.domain === selectedDomain
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesTier && matchesDomain && matchesSearch
  })

  return (
    <section aria-labelledby="practice-arena-heading" className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0D6EFD] uppercase tracking-wider mb-1">
            <Code2 className="w-3.5 h-3.5" />
            <span>PRACTICE BY RATING &amp; DIFFICULTY</span>
          </div>
          <h2
            id="practice-arena-heading"
            className="text-2xl sm:text-[32px] font-bold font-sans text-[#112C4D] dark:text-white tracking-tight"
          >
            Solve real problems. Sorted by contest rating.
          </h2>
        </div>
        <Link
          href="/dsa"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0D6EFD] hover:underline"
        >
          <span>View All 474 Striver Problems</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Filter Bar: Rating Tiers + Search Box */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Rating Tiers (Unstop Style Active Blue Tabs) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {[
            { id: "all", label: "All Tiers", count: "474" },
            { id: "beginner", label: "< 1000 · 1★", count: "98" },
            { id: "intermediate", label: "1000–1400 · 2★", count: "164" },
            { id: "advanced", label: "1400–1800 · 3–4★", count: "142" },
            { id: "master", label: "1800+ · Master", count: "70" },
          ].map((tier) => (
            <button
              key={tier.id}
              onClick={() => setSelectedTier(tier.id as RatingTier)}
              className={`px-3 py-1.5 rounded-[8px] text-xs font-mono font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedTier === tier.id
                  ? "bg-[#0D6EFD] text-white shadow-xs"
                  : "bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] dark:text-[#94A3B8] hover:text-[#0D6EFD] dark:hover:text-white"
              }`}
            >
              <span>{tier.label}</span>
              <span className="ml-1.5 text-[10px] opacity-75">({tier.count})</span>
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by topic, tag, or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-[8px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#1E293B] text-xs text-[#1C1C1C] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#0D6EFD] font-sans shadow-xs"
          />
        </div>
      </div>

      {/* Topic Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-mono">
        {[
          { id: "all", label: "All Topics" },
          { id: "arrays", label: "Arrays & Stack" },
          { id: "sliding-window", label: "Two Pointers & Sliding Window" },
          { id: "trees", label: "Trees & Binary Search" },
          { id: "dp", label: "Dynamic Programming" },
          { id: "graphs", label: "Graphs & Disjoint Set" },
        ].map((topic) => (
          <button
            key={topic.id}
            onClick={() => setSelectedDomain(topic.id as TopicDomain)}
            className={`px-3 py-1 rounded-[6px] transition-colors cursor-pointer ${
              selectedDomain === topic.id
                ? "bg-[#F2F8FE] dark:bg-[#0D6EFD]/15 border border-[#DEEDFC] dark:border-[#0D6EFD]/30 text-[#0D6EFD] font-bold"
                : "text-[#64748B] dark:text-[#94A3B8] hover:text-[#0D6EFD] dark:hover:text-white"
            }`}
          >
            {topic.label}
          </button>
        ))}
      </div>

      {/* Problem Cards Grid with Unstop Shadows */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {filteredProblems.slice(0, 9).map((prob) => {
          const diffColor =
            prob.difficulty === "Easy"
              ? "bg-[#F3FBF6] text-[#05C165] border-[#DEF7EB]"
              : prob.difficulty === "Medium"
              ? "bg-[#FFFBEF] text-[#D97706] border-[#FDE68A]"
              : "bg-[#FEF9F9] text-[#D63500] border-[#FDEBE5]"

          return (
            <div
              key={prob.id}
              className="p-4 rounded-[12px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] hover:border-[#0D6EFD]/50 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                {/* Top Row: Difficulty + Rating + Solved */}
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className={`px-2 py-0.5 rounded-full border font-semibold ${diffColor}`}>
                      {prob.difficulty}
                    </span>
                    <span className="text-[#64748B] dark:text-[#94A3B8]">
                      Rating: <strong className="text-[#1C1C1C] dark:text-white">{prob.rating}</strong>
                    </span>
                  </div>
                  <span className="text-[#94A3B8]">{prob.solvedCount} solved</span>
                </div>

                {/* Problem Title */}
                <div>
                  <h3 className="font-semibold text-sm text-[#1C1C1C] dark:text-white group-hover:text-[#0D6EFD] transition-colors line-clamp-1 font-sans">
                    {prob.number}. {prob.title}
                  </h3>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {prob.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-[4px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[10px] font-mono text-[#64748B] dark:text-[#94A3B8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Row: Accuracy + Solve Button */}
              <div className="pt-3 mt-3 border-t border-[#E2E8F0]/80 dark:border-[#1E293B] flex items-center justify-between text-xs">
                <span className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                  Accuracy: <strong className="text-[#1C1C1C] dark:text-white">{prob.accuracy}</strong>
                </span>

                <Link
                  href={prob.href}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-[7px] bg-[#F2F8FE] dark:bg-[#0D6EFD]/10 border border-[#DEEDFC] dark:border-[#0D6EFD]/25 text-[#0D6EFD] dark:text-[#60A5FA] font-mono font-semibold text-[11px] hover:bg-[#0D6EFD] hover:text-white hover:border-[#0D6EFD] transition-colors shadow-xs"
                >
                  <span>Solve</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {filteredProblems.length === 0 && (
        <div className="p-8 text-center rounded-[12px] border border-dashed border-[#E2E8F0] dark:border-[#1E293B] text-[#94A3B8] text-xs font-mono">
          No problems match your current filter. Try selecting &ldquo;All Tiers&rdquo; or clearing your search term.
        </div>
      )}
    </section>
  )
}
