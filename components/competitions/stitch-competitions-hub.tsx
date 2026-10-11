"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"

interface ContestItem {
  id: string
  hostName: string
  hostLogoText: string
  hostLogoBg?: string
  isVerifiedHost?: boolean
  closingDays: number
  title: string
  description: string
  category: "hackathons" | "potd" | "case" | "festivals"
  tags: string[]
  prizePool: string
  prizeAmount: number
  registeredCount: number
  mode: "Online" | "Hybrid" | "In-Person"
  teamSize: string
  xpReward?: number
  divisionRating?: string
}

const CONTESTS_DATA: ContestItem[] = [
  {
    id: "contest-1",
    hostName: "Gravit Cloud Labs",
    hostLogoText: "GR",
    hostLogoBg: "bg-primary/10 text-primary",
    isVerifiedHost: true,
    closingDays: 4,
    title: "Gravit AI Agent Hackathon: Multi-Modal RAG Systems",
    description: "Design latency-optimized autonomous agents capable of querying multimodal vectors. Stage: Prototype Submission round.",
    category: "hackathons",
    tags: ["Online", "PPO Interviews", "Teams of 2-4"],
    prizePool: "₹5,00,000",
    prizeAmount: 500000,
    registeredCount: 14200,
    mode: "Online",
    teamSize: "2-4",
    divisionRating: "Rated for Div 1 & 2",
  },
  {
    id: "contest-2",
    hostName: "ASCI Algorithms Guild",
    hostLogoText: "AO",
    hostLogoBg: "bg-secondary-fixed/40 text-secondary",
    isVerifiedHost: true,
    closingDays: 12,
    title: "Algorithm Olympiad: Big-O Speed Race (Spring '26)",
    description: "90 minutes, 5 ultra-dense algorithmic puzzles. Dynamic programming, segment trees, and sublinear graph flows.",
    category: "potd",
    tags: ["+1,200 XP Titan", "Solo Coder", "Proctored Arena"],
    prizePool: "₹2,50,000",
    prizeAmount: 250000,
    registeredCount: 8900,
    mode: "Online",
    teamSize: "Solo (1)",
    xpReward: 1200,
    divisionRating: "Rated for Div 2, 3 & 4",
  },
  {
    id: "contest-3",
    hostName: "Vertex Robotics",
    hostLogoText: "VR",
    hostLogoBg: "bg-tertiary-fixed/30 text-tertiary",
    isVerifiedHost: true,
    closingDays: 9,
    title: "Autonomous Robotics & Edge AI Challenge",
    description: "Deploy embedded ROS2 motion planning and SLAM algorithms on real quadcopter simulations with zero latency drop.",
    category: "hackathons",
    tags: ["Hybrid / On-Campus", "Hardware Kits Provided", "Teams of 3-4"],
    prizePool: "₹3,50,000",
    prizeAmount: 350000,
    registeredCount: 6100,
    mode: "Hybrid",
    teamSize: "3-4",
    divisionRating: "All Divisions (Open)",
  },
  {
    id: "contest-4",
    hostName: "Nexus Cloud",
    hostLogoText: "NC",
    hostLogoBg: "bg-primary-fixed text-primary",
    isVerifiedHost: true,
    closingDays: 15,
    title: "Distributed Key-Value Store Sprint (Raft / Paxos)",
    description: "Implement high-throughput consensus with split-brain recovery and snapshotting in Go or Rust.",
    category: "hackathons",
    tags: ["Go / Rust", "Consensus Protocol", "Open Source Grants"],
    prizePool: "₹4,00,000",
    prizeAmount: 400000,
    registeredCount: 5400,
    mode: "Online",
    teamSize: "1-3",
    divisionRating: "Rated for Div 1 & 2",
  },
  {
    id: "contest-5",
    hostName: "OpenAI Community",
    hostLogoText: "OA",
    hostLogoBg: "bg-black text-white",
    isVerifiedHost: true,
    closingDays: 7,
    title: "Generative Video & Audio AI Hackathon",
    description: "Build cutting-edge agentic workflows utilizing latest open foundation video and real-time speech APIs.",
    category: "hackathons",
    tags: ["Multimodal", "GPU Compute Credits", "Global Entry"],
    prizePool: "₹7,50,000",
    prizeAmount: 750000,
    registeredCount: 18300,
    mode: "Online",
    teamSize: "1-4",
    divisionRating: "All Divisions (Open)",
  },
  {
    id: "contest-6",
    hostName: "BITS Pilani & ASCI",
    hostLogoText: "BP",
    hostLogoBg: "bg-secondary-container text-on-secondary-container",
    isVerifiedHost: true,
    closingDays: 20,
    title: "National Collegiate Cryptography Challenge",
    description: "Break toy lattices, build Zero-Knowledge SNARK verifiers, and optimize elliptic curve scalar multiplication.",
    category: "festivals",
    tags: ["Zero-Knowledge Proofs", "Rust", "Post-Quantum"],
    prizePool: "₹3,00,000",
    prizeAmount: 300000,
    registeredCount: 4800,
    mode: "Hybrid",
    teamSize: "Solo or Pair",
    divisionRating: "Rated for Div 2 & 3",
  },
]

export function StitchCompetitionsHub() {
  const [activeCategory, setActiveCategory] = useState<"all" | "hackathons" | "potd" | "case" | "festivals">("all")
  const [selectedSort, setSelectedSort] = useState("urgency")
  const [verifiedOnly, setVerifiedOnly] = useState(true)
  const [bookmarks, setBookmarks] = useState<string[]>([])
  const [registeredContests, setRegisteredContests] = useState<string[]>([])
  const [teammateModal, setTeammateModal] = useState(false)

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ days: 6, hours: 14, mins: 32, secs: 45 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 }
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 }
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 }
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 }
        return prev
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleRegister = (id: string) => {
    if (!registeredContests.includes(id)) {
      setRegisteredContests((prev) => [...prev, id])
    }
  }

  const filteredContests = useMemo(() => {
    return CONTESTS_DATA.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false
      if (verifiedOnly && !item.isVerifiedHost) return false
      return true
    }).sort((a, b) => {
      if (selectedSort === "prize") return b.prizeAmount - a.prizeAmount
      if (selectedSort === "urgency") return a.closingDays - b.closingDays
      if (selectedSort === "popular") return b.registeredCount - a.registeredCount
      return 0
    })
  }, [activeCategory, verifiedOnly, selectedSort])

  return (
    <div className="flex flex-col w-full pb-16 space-y-6">
      {/* Top Stat / Teammate Flash Banner */}
      <section className="w-full">
        <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-4 sm:p-5 border border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
              <span className="material-symbols-outlined text-[22px]">group_add</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-bold text-on-surface">Looking for Teammates?</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-tertiary/10 text-tertiary font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span> Active Matchmaking
                </span>
              </div>
              <p className="text-xs text-on-surface-variant truncate mt-0.5">
                Connect with 3,400+ competitive coders &amp; system designers from IITs, NITs, BITS &amp; Global institutes.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setTeammateModal(true)}
              className="w-full md:w-auto px-4 py-2 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">person_search</span>
              <span>Find Teammates</span>
            </button>
            <button
              type="button"
              onClick={() => alert("Post your team pitch: specify required tech stack (e.g. Go backend, Next.js frontend).")}
              className="px-4 py-2 rounded-full bg-surface-container-low dark:bg-muted hover:bg-surface-container text-on-surface text-xs font-semibold transition-colors flex items-center gap-1.5 border border-outline-variant/20 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">post_add</span>
              <span className="hidden sm:inline">Post Team Pitch</span>
            </button>
          </div>
        </div>
      </section>

      {/* Premier Spotlight Challenge Hero Banner */}
      <section className="w-full">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary-container to-surface-tint text-white p-6 lg:p-8">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
          <div className="absolute top-0 right-1/3 w-64 h-64 rounded-full bg-secondary-fixed/20 blur-2xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Main Challenge Pitch (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-extrabold tracking-wide flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">electric_bolt</span> Flagship Spotlight
                </span>
                <span className="px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold">
                  Team of 1 - 4 Members
                </span>
                <span className="px-3 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold">
                  Free Registration
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                ASCI National Engineering HackSprint 2026
              </h1>

              <p className="text-xs sm:text-sm text-primary-fixed max-w-2xl leading-relaxed">
                Build production-ready distributed microservices and autonomous agent pipelines. Win national prestige, fast-track engineering roles, and incubator capital.
              </p>

              {/* Prize & Registrations */}
              <div className="flex items-center gap-6 py-2 flex-wrap">
                <div className="flex items-center gap-2 text-secondary-fixed">
                  <span className="material-symbols-outlined text-[24px]">monetization_on</span>
                  <span className="text-xl sm:text-2xl font-black text-white">₹15,00,000</span>
                  <span className="text-xs text-primary-fixed font-medium">Total Grant Pool + Direct PPOs</span>
                </div>
                <div className="h-4 w-px bg-white/30 hidden sm:block"></div>
                <div className="flex items-center gap-2 text-primary-fixed">
                  <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
                  <span className="text-xs sm:text-sm font-bold text-white">28,450+ Registered</span>
                </div>
              </div>

              {/* Partner Trust Ribbon */}
              <div className="flex items-center gap-3 pt-1 flex-wrap">
                <span className="text-xs text-primary-fixed/80 font-medium">Co-Presented by:</span>
                <div className="flex items-center gap-3 bg-black/25 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs">
                  <span className="font-extrabold tracking-wider text-white">GRAVIT</span>
                  <span className="text-white/40">•</span>
                  <span className="text-primary-fixed font-semibold">NEXUS CLOUD</span>
                  <span className="text-white/40">•</span>
                  <span className="text-primary-fixed font-semibold">VERTEX LABS</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => handleRegister("hack-flagship-2026")}
                  className="px-6 py-2.5 rounded-full bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container text-xs font-bold transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {registeredContests.includes("hack-flagship-2026") ? "check_circle" : "assignment_turned_in"}
                  </span>
                  <span>{registeredContests.includes("hack-flagship-2026") ? "Team Registered!" : "Register Team Free"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleBookmark("hack-flagship-2026")}
                  className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {bookmarks.includes("hack-flagship-2026") ? "bookmark" : "bookmark_border"}
                  </span>
                  <span>{bookmarks.includes("hack-flagship-2026") ? "Watchlisted" : "Add to Watchlist"}</span>
                </button>

                <a
                  href="#problem-brief"
                  onClick={(e) => {
                    e.preventDefault()
                    alert("Problem Statement Brief: Track 1 (Distributed Fault-Tolerant Consensus), Track 2 (Autonomous Real-time Agentic Orchestration).")
                  }}
                  className="px-4 py-2.5 rounded-full text-white text-xs font-semibold hover:underline flex items-center gap-1"
                >
                  <span>View Problem Statement Brief</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Live Countdown & Progress Matrix Box (4 cols) */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="bg-surface-container-lowest dark:bg-card text-on-surface rounded-2xl p-5 flex flex-col gap-3 border border-outline-variant/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">
                    Registration Closes In
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-error animate-ping"></span>
                </div>

                {/* Countdown Digital Matrix */}
                <div className="grid grid-cols-3 gap-2 text-center py-1">
                  <div className="bg-surface-container-low dark:bg-muted rounded-xl p-2">
                    <span className="text-xl sm:text-2xl font-black text-primary font-mono block">
                      {String(timeLeft.days).padStart(2, "0")}
                    </span>
                    <span className="block text-[10px] text-on-surface-variant font-medium">Days</span>
                  </div>
                  <div className="bg-surface-container-low dark:bg-muted rounded-xl p-2">
                    <span className="text-xl sm:text-2xl font-black text-primary font-mono block">
                      {String(timeLeft.hours).padStart(2, "0")}
                    </span>
                    <span className="block text-[10px] text-on-surface-variant font-medium">Hours</span>
                  </div>
                  <div className="bg-surface-container-low dark:bg-muted rounded-xl p-2">
                    <span className="text-xl sm:text-2xl font-black text-primary font-mono block">
                      {String(timeLeft.mins).padStart(2, "0")}
                    </span>
                    <span className="block text-[10px] text-on-surface-variant font-medium">Minutes</span>
                  </div>
                </div>

                {/* Progress Meter */}
                <div className="flex flex-col gap-1 pt-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant">Capacity Fill</span>
                    <span className="font-bold text-primary">82% (Slots Limited)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container dark:bg-muted overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full w-[82%]"></div>
                  </div>
                </div>

                {/* Perks Summary */}
                <div className="bg-surface-container-low dark:bg-muted/60 rounded-xl p-2.5 text-on-surface-variant text-[11px] flex flex-col gap-1.5 border border-outline-variant/20">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
                    <span>Fast-track hiring interview for top 50 teams</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
                    <span>Dual Verified NFT + Credential Badge</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Tab Navigation Rail */}
      <section className="w-full flex flex-col gap-4">
        {/* Category Tabs */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            {[
              { id: "all", label: "All Competitions (184)" },
              { id: "hackathons", label: "Hackathons & Coding (64)" },
              { id: "potd", label: "Algorithmic POTD Challenges (32)" },
              { id: "case", label: "Case Competitions (28)" },
              { id: "festivals", label: "College Tech Festivals (60)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? "bg-primary text-white"
                    : "bg-surface-container-lowest dark:bg-card hover:bg-surface-container text-on-surface-variant hover:text-on-surface border border-outline-variant/20"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-on-surface-variant">Sort by:</span>
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="px-3 py-1.5 rounded-full bg-surface-container-lowest dark:bg-card text-on-surface text-xs outline-none border border-outline-variant/30 cursor-pointer"
            >
              <option value="urgency">Popularity &amp; Urgency</option>
              <option value="prize">Prize Pool (High to Low)</option>
              <option value="popular">Most Registered</option>
            </select>
          </div>
        </div>

        {/* Dropdown Filters Bar */}
        <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-3 border border-outline-variant/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1.5 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs font-medium border border-outline-variant/20">
              Eligibility: Open to All
            </span>
            <span className="px-3 py-1.5 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs font-medium border border-outline-variant/20">
              Mode: Online &amp; Hybrid
            </span>
            <span className="px-3 py-1.5 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs font-medium border border-outline-variant/20">
              Prize: ₹1L - ₹20L+
            </span>
            <span className="px-3 py-1.5 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs font-medium border border-outline-variant/20">
              Team Size: 1-4 Coders
            </span>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all")
                setVerifiedOnly(true)
                setSelectedSort("urgency")
              }}
              className="px-2 py-1 text-primary hover:underline text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">restart_alt</span>
              <span>Reset</span>
            </button>
          </div>

          {/* Quick Toggle: Verified Only */}
          <label className="flex items-center gap-2 cursor-pointer select-none text-xs">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer"
            />
            <span className="text-on-surface-variant font-medium">Verified ASCI Partners Only</span>
          </label>
        </div>
      </section>

      {/* Competition Grid: 6 Detailed Unstop-Style Cards */}
      <section className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContests.map((contest) => {
            const isBookmarked = bookmarks.includes(contest.id)
            const isRegistered = registeredContests.includes(contest.id)

            return (
              <article
                key={contest.id}
                className="bg-surface-container-lowest dark:bg-card rounded-2xl p-6 border border-outline-variant/30 transition-all flex flex-col justify-between group hover:-translate-y-0.5"
              >
                <div>
                  {/* Header Meta with Logo, Urgency and Bookmark */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-base shrink-0 ${
                          contest.hostLogoBg || "bg-primary/10 text-primary"
                        }`}
                      >
                        {contest.hostLogoText}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs text-on-surface-variant block font-medium truncate">
                          {contest.hostName}
                        </span>
                        <span className="text-[11px] text-tertiary font-semibold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[13px]">verified</span> Verified Host
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="px-2 py-0.5 rounded-full bg-error/10 text-error text-[11px] font-bold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">timer</span> {contest.closingDays} Days Left
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(contest.id)}
                        aria-label="Bookmark competition"
                        className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {isBookmarked ? "bookmark" : "bookmark_border"}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h2 className="text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2 mb-1.5">
                    {contest.title}
                  </h2>
                  <p className="text-xs text-on-surface-variant line-clamp-2 mb-4 leading-relaxed">
                    {contest.description}
                  </p>

                  {/* Badges Pill Row */}
                  {/* Badges Pill Row with Division Rating */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {contest.divisionRating && (
                      <span className="px-2 py-0.5 rounded-full bg-[#F05A00]/10 text-[#F05A00] border border-[#F05A00]/25 text-[10px] font-mono font-bold">
                        {contest.divisionRating}
                      </span>
                    )}
                    {contest.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-[11px] font-medium border border-outline-variant/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Info & CTA */}
                <div className="pt-4 border-t border-outline-variant/20 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[11px] text-on-surface-variant block">Total Prize Pool</span>
                      <span className="text-sm font-extrabold text-on-surface">{contest.prizePool}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-on-surface-variant block">Registered</span>
                      <span className="text-xs font-bold text-primary">
                        {(contest.registeredCount + (isRegistered ? 1 : 0)).toLocaleString()} Coders
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleRegister(contest.id)}
                      disabled={isRegistered}
                      className={`flex-1 py-2 rounded-full text-xs font-bold text-center transition-all cursor-pointer ${
                        isRegistered
                          ? "bg-tertiary-fixed text-on-tertiary-fixed cursor-default"
                          : "bg-primary-container hover:bg-primary text-white"
                      }`}
                    >
                      {isRegistered ? "Registered" : "Register Now"}
                    </button>
                    <button
                      type="button"
                      onClick={() => alert(`Contest link copied: ${window.location.origin}/competitions/${contest.id}`)}
                      aria-label="Share"
                      className="w-8 h-8 rounded-full bg-surface-container-low dark:bg-muted hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">share</span>
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Teammate Matchmaking Modal */}
      {teammateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setTeammateModal(false)} />
          <div className="relative bg-surface-container-lowest dark:bg-card rounded-2xl p-6 max-w-lg w-full border border-outline-variant/30 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[24px]">group_add</span>
                <h3 className="text-base font-bold text-on-surface">Find Hackathon Teammates</h3>
              </div>
              <button
                type="button"
                onClick={() => setTeammateModal(false)}
                className="w-8 h-8 rounded-full hover:bg-surface-container-low flex items-center justify-center text-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant">
              Match with peers looking for complimentary skills (Distributed Systems, Frontend UI, AI/ML, Cloud Infra).
            </p>
            <div className="space-y-2">
              {[
                { name: "Priya Sharma", role: "AI/ML & Agent Systems", college: "IIT Madras", rating: "Titan (2,890 XP)" },
                { name: "Rahul Verma", role: "High-Throughput Go Systems", college: "BITS Pilani", rating: "Architect (2,640 XP)" },
                { name: "Neha Iyer", role: "Frontend & WebGL Canvas", college: "NIT Surathkal", rating: "Specialist (2,380 XP)" },
              ].map((peer) => (
                <div key={peer.name} className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low dark:bg-muted border border-outline-variant/20">
                  <div>
                    <p className="text-xs font-bold text-on-surface">{peer.name}</p>
                    <p className="text-[11px] text-primary font-medium">{peer.role} • {peer.college}</p>
                    <p className="text-[10px] text-tertiary font-semibold">{peer.rating}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      alert(`Invite request dispatched to ${peer.name}!`)
                      setTeammateModal(false)
                    }}
                    className="px-3 py-1 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold"
                  >
                    Invite
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
