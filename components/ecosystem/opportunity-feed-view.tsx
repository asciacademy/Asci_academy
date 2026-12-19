"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Filter, RotateCcw, Sparkles, Trophy, Briefcase, Calendar, Award } from "lucide-react"
import { DenseOpportunityCard, type DenseOpportunity } from "./dense-opportunity-card"

export const ECOSYSTEM_OPPORTUNITIES: DenseOpportunity[] = [
  {
    id: "opp-msft-ai-challenge",
    company: "MICROSOFT",
    companyLogo: "/company-logos/microsoft.svg",
    title: "AI Challenge 2026",
    tagline: "Build intelligent agentic applications using Azure OpenAI and Model Context Protocol.",
    type: "hackathon",
    tags: ["AI", "Python", "Cloud"],
    reward: "₹10,00,000 Prize Pool",
    deadlineDays: 12,
    location: "Global / Remote",
    slug: "microsoft-ai-challenge-2026",
    isFeatured: true,
  },
  {
    id: "opp-acme-ai-intern",
    company: "ACME LABS",
    companyLogo: "/company-logos/google.svg",
    title: "AI Engineer Intern",
    tagline: "Join Acme Labs to engineer production RAG pipelines, FastAPI microservices, and hybrid search.",
    type: "internship",
    tags: ["Python", "ML", "FastAPI"],
    reward: "₹45,000/mo Stipend",
    deadlineDays: 6,
    location: "Bengaluru / Remote",
    slug: "acme-labs-ai-engineer-intern",
    isFeatured: true,
  },
  {
    id: "opp-stripe-swe-job",
    company: "STRIPE",
    companyLogo: "/company-logos/stripe.svg",
    title: "Backend Infrastructure Engineer",
    tagline: "Design fault-tolerant payment ledgers, high-throughput Kafka topics, and distributed idempotent systems.",
    type: "job",
    tags: ["Go", "Distributed", "PostgreSQL"],
    reward: "₹24 - 32 LPA",
    deadlineDays: 18,
    location: "Remote",
    slug: "stripe-backend-infrastructure",
    isFeatured: true,
  },
  {
    id: "opp-asci-dsa-cup",
    company: "ASCI ACADEMY",
    companyLogo: "/logo.svg",
    title: "National Algorithmic Cup Season 04",
    tagline: "Bi-weekly timed speed programming tournament covering graphs, dynamic programming, and binary trees.",
    type: "competition",
    tags: ["DSA", "C++", "Algorithms"],
    reward: "₹1,50,000 Cash + Certificates",
    deadlineDays: 3,
    location: "Online Arena",
    slug: "national-algorithmic-cup-s04",
    isFeatured: true,
  },
  {
    id: "opp-deepmind-fellowship",
    company: "AI RESEARCH LAB",
    companyLogo: "/company-logos/meta.svg",
    title: "Generative AI Scholar Grant",
    tagline: "Full compute subsidy ($5,000 cloud credits) + research mentorship for top multimodal papers.",
    type: "scholarship",
    tags: ["Research", "PyTorch", "LLMs"],
    reward: "$5,000 Grant",
    deadlineDays: 24,
    location: "Global",
    slug: "generative-ai-scholar-grant",
  },
  {
    id: "opp-agentic-workshop",
    company: "ANTHROPIC COMMUNITY",
    companyLogo: "/company-logos/amazon.svg",
    title: "Production Agent Swarms Masterclass",
    tagline: "Live 3-hour code-along building asynchronous multi-agent coordination loops with MCP.",
    type: "workshop",
    tags: ["MCP", "Agents", "TypeScript"],
    reward: "Free • ASCI Verified",
    deadlineDays: 5,
    location: "Live Stream",
    slug: "production-agent-swarms-workshop",
  },
]

type FeedTab = "all" | "hackathon" | "internship" | "job" | "competition" | "scholarship" | "workshop"

export function OpportunityFeedView() {
  const [activeTab, setActiveTab] = useState<FeedTab>("all")
  const [selectedDomain, setSelectedDomain] = useState<string>("All Domains")
  const [selectedRemote, setSelectedRemote] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredOpportunities = useMemo(() => {
    return ECOSYSTEM_OPPORTUNITIES.filter((opp) => {
      // Tab filter
      if (activeTab !== "all" && opp.type !== activeTab) return false

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase()
        const matchesTitle = opp.title.toLowerCase().includes(query)
        const matchesCompany = opp.company.toLowerCase().includes(query)
        const matchesTags = opp.tags.some((t) => t.toLowerCase().includes(query))
        if (!matchesTitle && !matchesCompany && !matchesTags) return false
      }

      // Domain filter
      if (selectedDomain !== "All Domains") {
        if (!opp.tags.includes(selectedDomain)) return false
      }

      // Remote filter
      if (selectedRemote === "remote" && !opp.location?.toLowerCase().includes("remote")) {
        return false
      }

      return true
    })
  }, [activeTab, selectedDomain, selectedRemote, searchQuery])

  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-white dark:bg-[#0B0E14] border-t border-gray-200 dark:border-gray-800" data-purpose="opportunity-feed-section">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#1C49C2]/10 dark:bg-[#0D6EFD]/10 text-[#1C49C2] dark:text-[#0D6EFD] mb-2 border border-[#1C49C2]/20 dark:border-[#0D6EFD]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>UNIFIED CAREER OPPORTUNITY FEED</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Where Learning Directly Meets Opportunities
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 max-w-xl">
              Don’t hop across 10 job portals. Explore verified engineering hackathons, paid internships, and tier-1 jobs connected to your verified skills.
            </p>
          </div>

          <Link
            href="/opportunities"
            className="text-xs font-bold text-[#1C49C2] dark:text-[#0D6EFD] hover:underline shrink-0"
          >
            Open Dedicated Marketplace →
          </Link>
        </div>

        {/* 8 Opportunity Tabs matching Section 4 */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 border-b border-gray-100 dark:border-gray-800">
          {(
            [
              { id: "all", label: "ALL OPPORTUNITIES" },
              { id: "hackathon", label: "Hackathons" },
              { id: "internship", label: "Internships" },
              { id: "job", label: "Jobs" },
              { id: "competition", label: "Competitions" },
              { id: "scholarship", label: "Scholarships" },
              { id: "workshop", label: "Workshops" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#1C49C2] text-white shadow-sm dark:bg-[#0D6EFD]"
                  : "bg-gray-100 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filter Controls Bar matching Section 4 */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-gray-50 dark:bg-[#121620] border border-gray-200 dark:border-gray-800 mb-8">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[260px]">
            {/* Search Input */}
            <div className="relative min-w-[180px] flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by role, company, or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs bg-white dark:bg-[#161C26] border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#1C49C2]"
              />
            </div>

            {/* Domain Filter */}
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg text-xs bg-white dark:bg-[#161C26] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none"
            >
              <option>All Domains</option>
              <option>AI</option>
              <option>Python</option>
              <option>DSA</option>
              <option>Cloud</option>
              <option>Go</option>
            </select>

            {/* Remote Filter */}
            <select
              value={selectedRemote}
              onChange={(e) => setSelectedRemote(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg text-xs bg-white dark:bg-[#161C26] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none"
            >
              <option value="all">Any Location</option>
              <option value="remote">Remote Only</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-gray-500">
              {filteredOpportunities.length} OPPORTUNITIES
            </span>
            {(searchQuery || selectedDomain !== "All Domains" || selectedRemote !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedDomain("All Domains")
                  setSelectedRemote("all")
                  setActiveTab("all")
                }}
                className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500"
                title="Reset filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Dense Opportunity Cards Grid matching Section 5 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOpportunities.map((opp) => (
            <DenseOpportunityCard key={opp.id} opp={opp} />
          ))}
        </div>
      </div>
    </section>
  )
}
