"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { Briefcase, MapPin, Clock, ArrowRight, Search, RotateCcw, ShieldCheck, Sparkles } from "lucide-react"
import {
  HandDrawnArrow,
  SquiggleUnderline,
  SparkStar,
  EditorialStamp,
} from "./doodle-library"

interface JobItem {
  id: string
  company: string
  role: string
  location: string
  salary: string
  type: "job" | "internship" | "scholarship" | "hackathon"
  skills: string[]
  matchPercent: number
  deadline: string
  slug: string
}

const JOBS_DATA: JobItem[] = [
  {
    id: "job-01",
    company: "ACME LABS",
    role: "AI Engineer Intern",
    location: "Bengaluru / Remote",
    salary: "₹45,000/mo",
    type: "internship",
    skills: ["Python", "ML", "FastAPI"],
    matchPercent: 89,
    deadline: "6 Days Left",
    slug: "acme-labs-ai-engineer-intern",
  },
  {
    id: "job-02",
    company: "STRIPE",
    role: "Backend Infrastructure Engineer",
    location: "Remote (Global)",
    salary: "₹24 - 32 LPA",
    type: "job",
    skills: ["Go", "Distributed", "PostgreSQL"],
    matchPercent: 78,
    deadline: "18 Days Left",
    slug: "stripe-backend-infrastructure",
  },
  {
    id: "job-03",
    company: "MICROSOFT",
    role: "Azure AI Applied Fellow",
    location: "Hyderabad / Hybrid",
    salary: "₹18 - 24 LPA",
    type: "job",
    skills: ["Python", "Azure OpenAI", "RAG"],
    matchPercent: 94,
    deadline: "12 Days Left",
    slug: "microsoft-azure-ai-fellow",
  },
  {
    id: "job-04",
    company: "RAZORPAY",
    role: "Platform Software Engineer",
    location: "Bengaluru",
    salary: "₹20 - 26 LPA",
    type: "job",
    skills: ["Go", "Kafka", "Redis"],
    matchPercent: 82,
    deadline: "15 Days Left",
    slug: "razorpay-platform-swe",
  },
]

export function EditorialCareerSection() {
  const [activeTab, setActiveTab] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = useMemo(() => {
    return JOBS_DATA.filter((j) => {
      if (activeTab !== "all" && j.type !== activeTab) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesRole = j.role.toLowerCase().includes(q)
        const matchesCompany = j.company.toLowerCase().includes(q)
        const matchesSkills = j.skills.some((s) => s.toLowerCase().includes(q))
        if (!matchesRole && !matchesCompany && !matchesSkills) return false
      }
      return true
    })
  }, [activeTab, searchQuery])

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#161C26] border-b border-[#E2E8F0] dark:border-white/10" data-purpose="editorial-career-section">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header matching Section 17 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EditorialStamp>04 / CAREER</EditorialStamp>
              <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
                {"//"} MARKETPLACE &amp; PLACEMENT
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black text-[#111827] dark:text-white tracking-tight uppercase leading-[0.95]">
              TURN SKILLS INTO <br />
              <span className="text-[#1C49C2] dark:text-[#0D6EFD]">OPPORTUNITIES.</span>
            </h2>

            <div className="flex items-center gap-2 mt-3">
              <p className="font-mono text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300">
                Direct recruiter pipelines. Verified skill match replaces resume guesswork.
              </p>
              <SparkStar className="w-4 h-4 text-[#FACC15]" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/career"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold bg-[#111827] dark:bg-white text-white dark:text-gray-950 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 uppercase tracking-wider"
            >
              <span>OPEN CAREER DESK</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Opportunity Filter Bar matching Section 18 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#F5F9FF] dark:bg-[#111827] border-2 border-gray-900/15 dark:border-white/15 mb-8 font-mono text-xs">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: "all", label: "ALL" },
              { id: "job", label: "JOBS" },
              { id: "internship", label: "INTERNSHIPS" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg font-bold uppercase transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#1C49C2] text-white"
                    : "bg-white dark:bg-[#161C26] text-gray-700 dark:text-gray-300 border border-gray-900/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-1 max-w-sm">
            <div className="relative w-full">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search roles, companies or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white dark:bg-[#161C26] border border-gray-900/15 dark:border-white/15 text-xs text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none"
              />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Opportunity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group p-6 rounded-3xl bg-[#F5F9FF] dark:bg-[#111827] border-2 border-gray-900/15 dark:border-white/15 hover:border-[#1C49C2] dark:hover:border-[#0D6EFD] transition-all transform hover:-translate-x-0.5 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-gray-900/10 dark:border-white/10 font-mono text-xs">
                  <span className="font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                    {item.company}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {item.matchPercent}% SKILL MATCH
                  </span>
                </div>

                <h3 className="text-xl font-black text-[#111827] dark:text-white mt-3 uppercase tracking-tight group-hover:text-[#1C49C2] dark:group-hover:text-[#0D6EFD] transition-colors">
                  {item.role}
                </h3>

                <div className="flex items-center gap-3 text-xs text-gray-500 font-mono mt-1.5">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-gray-400" />
                    <span>{item.location}</span>
                  </span>
                  <span>•</span>
                  <span className="font-bold text-[#F97316]">{item.salary}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-white dark:bg-[#161C26] border border-gray-900/10 text-gray-700 dark:text-gray-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t-2 border-gray-900/10 dark:border-white/10 flex items-center justify-between font-mono text-xs">
                <span className="text-gray-500 text-[11px] flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-500" />
                  <span>{item.deadline}</span>
                </span>

                <Link
                  href={`/opportunities/${item.slug}`}
                  className="inline-flex items-center gap-1.5 font-bold text-[#1C49C2] dark:text-[#0D6EFD] hover:underline uppercase"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
