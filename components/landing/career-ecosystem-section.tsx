"use client"

import React, { useState, useRef } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Briefcase, Trophy, Calendar, MapPin, ArrowRight, Sparkles, Building2, Zap, Bookmark, UserCheck } from "lucide-react"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { AppleGlassIcon, AppleGradientVariant } from "./primitives/apple-glass-icon"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, useGsap3DTilt, gsap } from "@/lib/gsap-motion"
import { cn } from "@/lib/utils"

export interface OpportunityItem {
  id: string
  title: string
  company: string
  type: "Job" | "Internship" | "Hackathon" | "Mock Interview"
  location: string
  stipend: string
  experience: string
  deadline: string
  urgent?: boolean
  matchScore: number
  skills: string[]
  applyHref: string
  featured?: boolean
}

function getOpportunityAppleIcon(type: string): { icon: any; variant: AppleGradientVariant } {
  switch (type) {
    case "Job":
      return { icon: Briefcase, variant: "swift-orange" }
    case "Internship":
      return { icon: Building2, variant: "testflight-cyan" }
    case "Hackathon":
      return { icon: Trophy, variant: "notes-amber" }
    case "Mock Interview":
      return { icon: UserCheck, variant: "metal-purple" }
    default:
      return { icon: Briefcase, variant: "xcode-blue" }
  }
}

function OpportunityCard({
  item,
  isSaved,
  onToggleBookmark,
}: {
  item: OpportunityItem
  isSaved?: boolean
  onToggleBookmark: (id: string, e: React.MouseEvent) => void
}) {
  const cardRef = useGsap3DTilt<HTMLDivElement>(3, 900)
  const { icon: OppIcon, variant: appleVariant } = getOpportunityAppleIcon(item.type)

  return (
    <div
      ref={cardRef}
      className="opportunity-card bg-white dark:bg-[#111722] rounded-2xl border border-[#E2E8F0] dark:border-[#232D3F] hover:border-[#0D6EFD]/50 p-6 flex flex-col justify-between shadow-xs hover:shadow-[0_12px_28px_rgba(240,90,0,0.08)] transition-all duration-200 group"
    >
      <div>
        {/* Top Bar: Company & Type Badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3">
            <AppleGlassIcon icon={OppIcon} variant={appleVariant} size="sm" className="mt-0.5 shrink-0" />
            <div>
              <span className="text-xs font-mono font-bold text-[#0D6EFD] uppercase tracking-wider">
                {item.company}
              </span>
              <h3 className="font-ui font-bold text-base text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0D6EFD] transition-colors mt-0.5">
                {item.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F4F4F0] dark:bg-[#0B0E14] text-[#667085] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#232D3F]">
              {item.type}
            </span>
            <button
              type="button"
              onClick={(e) => onToggleBookmark(item.id, e)}
              aria-label={isSaved ? "Saved" : "Save opportunity"}
              className="p-1 rounded-full text-[#667085] hover:text-[#0D6EFD] transition-colors cursor-pointer"
            >
              <Bookmark className={cn("w-3.5 h-3.5", isSaved && "fill-[#0D6EFD] text-[#0D6EFD]")} />
            </button>
          </div>
        </div>

        {/* Metadata Chips: Location, Experience & Compensation */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#667085] dark:text-[#94A3B8] mb-4">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{item.location}</span>
          </div>
          <div className="flex items-center gap-1 text-[#0F172A] dark:text-white font-bold">
            <span>{item.stipend}</span>
          </div>
          <span className="text-[#98A2B3]">·</span>
          <span>{item.experience}</span>
          <div className="ml-auto flex items-center gap-1 text-[10px] font-bold text-[#0D6EFD] bg-[#0D6EFD]/10 px-2 py-0.5 rounded-full">
            <Zap className="w-2.5 h-2.5" />
            <span>{item.matchScore}% Match</span>
          </div>
        </div>

        {/* Required Skills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="font-mono text-[10.5px] px-2 py-0.5 rounded-md bg-[#F4F4F0] dark:bg-[#0B0E14] text-[#667085] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#232D3F]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer: Deadline & Action */}
      <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <Calendar className="w-3.5 h-3.5 text-[#667085]" />
          <span className={item.urgent ? "text-[#0D6EFD] font-bold flex items-center gap-1" : "text-[#667085] dark:text-[#94A3B8]"}>
            {item.urgent && <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD] animate-pulse" />}
            {item.deadline}
          </span>
        </div>

        <Link
          href={item.applyHref}
          className="inline-flex items-center gap-1 text-xs font-ui font-bold text-[#0D6EFD] group-hover:text-[#0D6EFD] transition-colors"
        >
          <span>Apply</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  )
}

export function CareerEcosystemSection() {
  const [activeTab, setActiveTab] = useState<string>("All")
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({})
  const containerRef = useRef<HTMLDivElement>(null)

  const opportunities: OpportunityItem[] = [
    {
      id: "ai-intern-1",
      title: "Junior AI Systems Engineer",
      company: "Synthesia AI Labs",
      type: "Job",
      location: "Bengaluru / Remote",
      stipend: "₹18 - 24 LPA",
      experience: "0 - 1 Yrs",
      deadline: "Ends in 4 days",
      urgent: true,
      matchScore: 98,
      skills: ["Python", "PyTorch", "LangChain", "Vector DB"],
      applyHref: "/career",
      featured: true,
    },
    {
      id: "fullstack-intern-2",
      title: "Full Stack Engineer Intern",
      company: "Razorpay",
      type: "Internship",
      location: "Remote / Hybrid",
      stipend: "₹45,000 / month",
      experience: "Freshers / 2026 Batch",
      deadline: "Ends in 6 days",
      urgent: true,
      matchScore: 94,
      skills: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
      applyHref: "/career",
      featured: true,
    },
    {
      id: "hackathon-1",
      title: "ASCI National Agentic Hackathon 2026",
      company: "ASCI × Google Cloud",
      type: "Hackathon",
      location: "Virtual",
      stipend: "₹5,00,000 Prize Pool",
      experience: "All Engineering Students",
      deadline: "Registration open",
      matchScore: 99,
      skills: ["AI Agents", "MCP", "Gemini 2.5", "FastAPI"],
      applyHref: "/opportunities",
      featured: true,
    },
    {
      id: "backend-role-3",
      title: "Distributed Systems Backend Engineer",
      company: "Postman",
      type: "Job",
      location: "Bengaluru",
      stipend: "₹22 - 30 LPA",
      experience: "1 - 2 Yrs",
      deadline: "Rolling applications",
      matchScore: 91,
      skills: ["Go", "Kafka", "Redis", "Distributed DB"],
      applyHref: "/career",
    },
    {
      id: "mock-interview-1",
      title: "Staff System Design Mock Interview",
      company: "Senior Mentors Guild",
      type: "Mock Interview",
      location: "1-on-1 Studio",
      stipend: "Free with Verified Track",
      experience: "Practice Sandbox",
      deadline: "Daily booking slots",
      matchScore: 97,
      skills: ["Sharding", "CAP Theorem", "Consensus", "Distributed Caching"],
      applyHref: "/career",
    },
    {
      id: "frontend-intern-4",
      title: "Software Engineering Intern (Summer '26)",
      company: "Atlassian",
      type: "Internship",
      location: "Bengaluru / Remote",
      stipend: "₹80,000 / month",
      experience: "Pre-Final / Final Year",
      deadline: "Ends in 9 days",
      matchScore: 95,
      skills: ["React", "TypeScript", "Java", "DSA"],
      applyHref: "/career",
    },
  ]

  const tabs = [
    { id: "All", label: "All Opportunities" },
    { id: "Job", label: "Jobs" },
    { id: "Internship", label: "Internships" },
    { id: "Hackathon", label: "Hackathons" },
    { id: "Mock Interview", label: "Mock Interviews" },
  ]

  const filtered =
    activeTab === "All"
      ? opportunities
      : opportunities.filter((o) => o.type === activeTab)

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  useGsapEffect(() => {
    if (!containerRef.current) return
    const cards = containerRef.current.querySelectorAll(".opportunity-card")
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 30, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [activeTab])

  return (
    <section
      id="career-ecosystem"
      ref={containerRef}
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors overflow-hidden"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.25]" coordinateLabel="SYS:BOARD-01 // OPPORTUNITY MATRIX" showCoordinates />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-[740px]">
            <SectionHeaderTag
              number="06"
              label="CAREER ECOSYSTEM"
              code="ASCI-OPS-001 // VERIFIED OPPORTUNITIES"
              accent="orange"
            />

            <h2 className="font-ui text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.08]">
              <span>Skills are step one. </span>
              <span className="text-[#0D6EFD]">Opportunities are next.</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#667085] dark:text-[#94A3B8] font-sans leading-relaxed">
              Companies don&apos;t hire generic certificates; they hire verifiable project builders. Access live internships, roles, bounties, and mock interview studios.
            </p>
          </div>

          <Link
            href="/career"
            className="group inline-flex items-center gap-2 text-sm font-sans font-bold text-[#0F172A] dark:text-white hover:text-[#0D6EFD] dark:hover:text-[#0D6EFD] transition-colors shrink-0"
          >
            <span>Explore All Opportunities</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4 Core Destination Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <button
            onClick={() => setActiveTab("Job")}
            className="p-3.5 rounded-2xl bg-[#F5F9FF] dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-left hover:border-[#0D6EFD]/40 transition-colors"
          >
            <div className="text-[10px] font-mono font-bold text-[#0D6EFD] uppercase">DESTINATION 01</div>
            <div className="font-ui font-extrabold text-sm sm:text-base text-[#0F172A] dark:text-white">JOBS</div>
            <div className="text-[11px] font-mono text-[#667085] dark:text-[#94A3B8]">Direct Placement</div>
          </button>

          <button
            onClick={() => setActiveTab("Internship")}
            className="p-3.5 rounded-2xl bg-[#F5F9FF] dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-left hover:border-[#0D6EFD]/40 transition-colors"
          >
            <div className="text-[10px] font-mono font-bold text-[#0D6EFD] uppercase">DESTINATION 02</div>
            <div className="font-ui font-extrabold text-sm sm:text-base text-[#0F172A] dark:text-white">INTERNSHIPS</div>
            <div className="text-[11px] font-mono text-[#667085] dark:text-[#94A3B8]">Paid Stipends</div>
          </button>

          <button
            onClick={() => setActiveTab("Hackathon")}
            className="p-3.5 rounded-2xl bg-[#F5F9FF] dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-left hover:border-[#0D6EFD]/40 transition-colors"
          >
            <div className="text-[10px] font-mono font-bold text-[#F59E0B] uppercase">DESTINATION 03</div>
            <div className="font-ui font-extrabold text-sm sm:text-base text-[#0F172A] dark:text-white">HACKATHONS</div>
            <div className="text-[11px] font-mono text-[#667085] dark:text-[#94A3B8]">Prize Pools</div>
          </button>

          <button
            onClick={() => setActiveTab("Mock Interview")}
            className="p-3.5 rounded-2xl bg-[#F5F9FF] dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-left hover:border-[#0D6EFD]/40 transition-colors"
          >
            <div className="text-[10px] font-mono font-bold text-purple-600 uppercase">DESTINATION 04</div>
            <div className="font-ui font-extrabold text-sm sm:text-base text-[#0F172A] dark:text-white">MOCK INTERVIEWS</div>
            <div className="text-[11px] font-mono text-[#667085] dark:text-[#94A3B8]">1-on-1 Practice</div>
          </button>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer",
                activeTab === tab.id
                  ? "bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A] shadow-xs"
                  : "bg-[#F5F9FF] dark:bg-[#111722] text-[#667085] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#232D3F] hover:text-[#0F172A]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Opportunity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <OpportunityCard
              key={item.id}
              item={item}
              isSaved={bookmarked[item.id]}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
