"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"

interface JobRole {
  id: string
  company: string
  companyLogoText: string
  companyLogoBg?: string
  title: string
  badgeText: string
  badgeType: "featured" | "verified" | "top"
  location: string
  experience: string
  compensation: string
  compSubtext: string
  tags: string[]
  closingInDays: number
  applicantCount: number
  directHire?: boolean
}

const FEATURED_ROLES: JobRole[] = [
  {
    id: "role-gravit-1",
    company: "Gravit AI Labs",
    companyLogoText: "G",
    companyLogoBg: "bg-primary text-white",
    title: "AI Systems Engineer (Agentic RAG)",
    badgeText: "Featured Tech Role",
    badgeType: "featured",
    location: "Bangalore / Remote Option",
    experience: "Batch: 2025 / 2026",
    compensation: "₹22 - 30 LPA",
    compSubtext: "Full-time + Stock Grants",
    tags: ["LangGraph / AutoGen", "Vector DBs (Qdrant)", "Python / FastEmbed", "TensorRT-LLM", "ASCI Fast-Track Screening"],
    closingInDays: 4,
    applicantCount: 184,
    directHire: true,
  },
  {
    id: "role-google-2",
    company: "Google India",
    companyLogoText: "G",
    companyLogoBg: "bg-[#EA4335] text-white",
    title: "Software Engineering Intern (Summer 2026)",
    badgeText: "Unstop Verified",
    badgeType: "verified",
    location: "Bangalore, Karnataka",
    experience: "Pre-Final & Final Year",
    compensation: "₹1,25,000 / mo",
    compSubtext: "Stipend + Housing & Meals",
    tags: ["C++ / Python", "Data Structures", "Distributed Systems", "10-12 Weeks Internship"],
    closingInDays: 2,
    applicantCount: 2420,
    directHire: false,
  },
  {
    id: "role-razorpay-3",
    company: "Razorpay",
    companyLogoText: "R",
    companyLogoBg: "bg-[#0C2340] text-[#0066FF]",
    title: "Backend Systems Engineer (High-Throughput Go)",
    badgeText: "Direct Fast-Track",
    badgeType: "featured",
    location: "Bangalore, IN",
    experience: "0 - 1 Year / Fresher",
    compensation: "₹18 - 26 LPA",
    compSubtext: "CTC + Joining Bonus",
    tags: ["Golang", "Apache Kafka", "PostgreSQL", "Distributed Locks", "ASCI Cleared Top 5%"],
    closingInDays: 6,
    applicantCount: 410,
    directHire: true,
  },
  {
    id: "role-cred-4",
    company: "CRED",
    companyLogoText: "C",
    companyLogoBg: "bg-black text-white",
    title: "Frontend Engineer (Dynamic UI & WebGL)",
    badgeText: "Top Tier",
    badgeType: "top",
    location: "Bangalore (Hybrid)",
    experience: "Batch 2025 / 2026",
    compensation: "₹20 - 28 LPA",
    compSubtext: "Full-Time + ESOPs",
    tags: ["React 19", "TypeScript", "Three.js / WebGL", "Tailwind CSS", "Micro-Interactions"],
    closingInDays: 5,
    applicantCount: 320,
    directHire: true,
  },
  {
    id: "role-msft-5",
    company: "Microsoft IDC",
    companyLogoText: "M",
    companyLogoBg: "bg-[#0078D4] text-white",
    title: "Cloud Native Platform Associate",
    badgeText: "Azure Core",
    badgeType: "verified",
    location: "Hyderabad / Bangalore",
    experience: "Batch 2026 Graduate",
    compensation: "₹24 - 32 LPA",
    compSubtext: "Total Reward Package",
    tags: ["Kubernetes (AKS)", "Terraform", "Docker", "Go / C#", "Security SRE"],
    closingInDays: 7,
    applicantCount: 890,
    directHire: false,
  },
]

export function StitchCareerIntelligence() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("all")
  const [selectedWorkMode, setSelectedWorkMode] = useState<"all" | "remote" | "hybrid">("all")
  const [minComp, setMinComp] = useState(40000)
  const [savedJobs, setSavedJobs] = useState<string[]>([])
  const [appliedJobs, setAppliedJobs] = useState<string[]>([])
  const [resumeUploaded, setResumeUploaded] = useState(false)
  const [atsScanning, setAtsScanning] = useState(false)
  const [atsScore, setAtsScore] = useState<number | null>(null)

  const toggleSaveJob = (id: string) => {
    setSavedJobs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleApply = (id: string) => {
    if (!appliedJobs.includes(id)) {
      setAppliedJobs((prev) => [...prev, id])
    }
  }

  const handleScanResume = () => {
    setAtsScanning(true)
    setTimeout(() => {
      setAtsScanning(false)
      setAtsScore(94)
      setResumeUploaded(true)
    }, 1800)
  }

  const filteredRoles = useMemo(() => {
    return FEATURED_ROLES.filter((role) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        const matchTitle = role.title.toLowerCase().includes(q)
        const matchCompany = role.company.toLowerCase().includes(q)
        const matchTags = role.tags.some((t) => t.toLowerCase().includes(q))
        if (!matchTitle && !matchCompany && !matchTags) return false
      }
      if (selectedLocation !== "all") {
        if (!role.location.toLowerCase().includes(selectedLocation.toLowerCase())) return false
      }
      if (selectedWorkMode === "remote" && !role.location.toLowerCase().includes("remote")) return false
      if (selectedWorkMode === "hybrid" && !role.location.toLowerCase().includes("hybrid")) return false
      return true
    })
  }, [searchQuery, selectedLocation, selectedWorkMode])

  return (
    <div className="flex flex-col w-full pb-16 space-y-6">
      {/* Top Stat Ticker Strip */}
      <div className="w-full bg-surface-container-lowest dark:bg-card rounded-2xl shadow-xs border border-outline-variant/30 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-bold">
            <span className="material-symbols-outlined text-[16px] text-secondary">bolt</span>
            4,800+ Verified Tech Roles
          </span>
          <span className="hidden md:inline-block text-outline-variant text-xs">•</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            <span className="text-xs text-on-surface-variant font-medium">
              Live Pipeline Active • Updated 6 mins ago
            </span>
          </div>
        </div>

        {/* Micro Highlights */}
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-xl text-primary font-extrabold">14,280+</span>
            <span className="text-[11px] text-on-surface-variant leading-tight">
              Students<br />Placed
            </span>
          </div>
          <div className="h-7 w-px bg-surface-container-high dark:bg-muted hidden sm:block"></div>
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-xl text-on-surface font-extrabold">₹14.8 LPA</span>
            <span className="text-[11px] text-on-surface-variant leading-tight">
              Average<br />CTC
            </span>
          </div>
          <div className="h-7 w-px bg-surface-container-high dark:bg-muted hidden sm:block"></div>
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-xl text-tertiary font-extrabold">₹45.0 LPA</span>
            <span className="text-[11px] text-on-surface-variant leading-tight">
              Highest<br />Grant
            </span>
          </div>
        </div>
      </div>

      {/* Hero Header & Filter Search Container */}
      <div className="relative bg-surface-container-lowest dark:bg-card rounded-2xl shadow-xs border border-outline-variant/30 p-6 sm:p-8 overflow-hidden">
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-primary-fixed/20 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-primary-fixed text-primary text-xs font-semibold mb-2">
                <span className="material-symbols-outlined text-[14px]">school</span>
                <span>ASCI Career Acceleration Engine</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight">
                Launch Your Engineering Career
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl leading-relaxed">
                High-trust direct hiring pipelines powered by automated code diagnostic clearance and verified portfolio proof.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => alert(`You have ${savedJobs.length} saved jobs.`)}
                className="px-4 py-2 rounded-full bg-surface-container-low dark:bg-muted hover:bg-surface-container text-on-surface text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs border border-outline-variant/20 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">bookmark</span>
                <span>Saved Jobs ({savedJobs.length})</span>
              </button>
              <button
                type="button"
                onClick={() => alert("Daily role alerts enabled for your target engineering stacks.")}
                className="px-4 py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">notifications_active</span>
                <span>Set Role Alerts</span>
              </button>
            </div>
          </div>

          {/* Search & Multi-filter Controls Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-2">
            <div className="lg:col-span-5 relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Title, Tech Stack (e.g. Distributed Systems, Next.js, LLMs)..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-container-low dark:bg-muted text-on-surface placeholder:text-on-surface-variant text-xs focus:outline-none focus:ring-2 focus:ring-primary-container border border-outline-variant/30"
              />
            </div>

            <div className="lg:col-span-3 relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px]">
                location_on
              </span>
              <select
                aria-label="Filter by Location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-11 pr-8 py-2.5 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs focus:outline-none appearance-none cursor-pointer border border-outline-variant/30"
              >
                <option value="all">Any Work Hub (Bangalore, Hyd, Remote)</option>
                <option value="bangalore">Bangalore, IN</option>
                <option value="hyderabad">Hyderabad, IN</option>
                <option value="remote">Fully Remote (Global / India)</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 text-on-surface-variant pointer-events-none text-[18px]">
                expand_more
              </span>
            </div>

            <div className="lg:col-span-2 relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px]">
                badge
              </span>
              <select
                aria-label="Filter by Experience"
                className="w-full pl-11 pr-8 py-2.5 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs focus:outline-none appearance-none cursor-pointer border border-outline-variant/30"
              >
                <option value="">Exp: All Levels</option>
                <option value="fresher">College Fresher (2026 Batch)</option>
                <option value="0-1">0 - 1 Year</option>
                <option value="1-3">1 - 3 Years</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 text-on-surface-variant pointer-events-none text-[18px]">
                expand_more
              </span>
            </div>

            <div className="lg:col-span-2 flex items-center">
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="w-full py-2.5 px-4 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">tune</span>
                <span>Reset Filters</span>
              </button>
            </div>
          </div>

          {/* Quick Pill Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-nowrap pt-1">
            <span className="text-xs font-semibold text-on-surface-variant">Popular Stacks:</span>
            {[
              "Python / Agentic RAG",
              "Distributed Systems (Go)",
              "React 19 / Modern Web",
              "Kubernetes & Cloud Infra",
              "Summer 2026 Internships",
            ].map((stack) => (
              <button
                key={stack}
                type="button"
                onClick={() => setSearchQuery(stack)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  searchQuery === stack
                    ? "bg-primary-fixed text-primary"
                    : "bg-surface-container-low dark:bg-muted hover:bg-surface-container text-on-surface border border-outline-variant/20"
                }`}
              >
                {stack}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dual Split Main Grid: 4 Cols Left / 8 Cols Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Column: Fast-Track Diagnostic, Filters, ATS Tool (4 cols) */}
        <div className="xl:col-span-4 flex flex-col gap-6">
          {/* ASCI Top 5% Diagnostic Banner Card */}
          <div className="relative bg-gradient-to-br from-primary-fixed via-surface-container-lowest to-surface-container-lowest dark:from-primary/20 dark:via-card dark:to-card p-6 rounded-2xl shadow-xs border border-outline-variant/30 overflow-hidden">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-xs">
                <span className="material-symbols-outlined text-[20px]">verified</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold">
                Fast-Track Pass
              </span>
            </div>

            <div className="mt-4">
              <h2 className="text-base sm:text-lg font-bold text-on-surface">
                ASCI Verified Talent Badge
              </h2>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                Complete the 30-min DSA &amp; Systems Diagnostic to earn the Verified Top 5% Talent Badge and completely skip HR resume screening.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-on-surface-variant text-xs font-medium">
              <span className="material-symbols-outlined text-tertiary text-[16px]">check_circle</span>
              <span>Guaranteed recruiter callback within 72 hrs</span>
            </div>

            <Link
              href="/dsa"
              className="mt-4 w-full py-2.5 px-4 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2"
            >
              <span>Take Diagnostic Test</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          {/* Interactive Filter Panel */}
          <div className="bg-surface-container-lowest dark:bg-card p-6 rounded-2xl shadow-xs border border-outline-variant/30 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">tune</span>
                <h2 className="text-sm font-bold text-on-surface">Filters</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedLocation("all")
                  setSelectedWorkMode("all")
                  setMinComp(40000)
                }}
                className="text-xs text-primary hover:underline font-semibold"
              >
                Clear All
              </button>
            </div>

            {/* Experience Level */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-on-surface">Experience Level</span>
              <div className="space-y-1.5">
                {[
                  { label: "College Fresher / 2026 Batch", count: "2,410", checked: true },
                  { label: "0 - 1 Year", count: "1,208", checked: true },
                  { label: "1 - 2 Years", count: "840", checked: false },
                  { label: "2+ Years / Lateral", count: "342", checked: false },
                ].map((item) => (
                  <label
                    key={item.label}
                    className="flex items-center justify-between text-xs text-on-surface-variant hover:text-on-surface cursor-pointer py-0.5"
                  >
                    <span className="flex items-center gap-2">
                      <input
                        defaultChecked={item.checked}
                        type="checkbox"
                        className="w-4 h-4 rounded text-primary accent-primary cursor-pointer"
                      />
                      <span>{item.label}</span>
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-container dark:bg-muted text-on-surface-variant font-medium">
                      {item.count}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="h-px bg-outline-variant/20"></div>

            {/* Compensation Slider Simulation */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-on-surface">Min Base / Monthly Stipend</span>
                <span className="text-primary font-bold">
                  ₹{(minComp / 1000).toFixed(0)}k/mo • ₹{(minComp * 12 / 100000).toFixed(1)} LPA+
                </span>
              </div>
              <input
                type="range"
                min="20000"
                max="150000"
                step="5000"
                value={minComp}
                onChange={(e) => setMinComp(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-on-surface-variant">
                <span>₹20k/mo</span>
                <span>₹80k/mo</span>
                <span>₹1.5L+/mo</span>
              </div>
            </div>

            <div className="h-px bg-outline-variant/20"></div>

            {/* Work Mode Selection */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-on-surface">Work Mode</span>
              <div className="grid grid-cols-3 gap-2">
                {(["all", "remote", "hybrid"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSelectedWorkMode(mode)}
                    className={`py-1.5 px-2 rounded-full text-xs font-semibold capitalize transition-colors ${
                      selectedWorkMode === mode
                        ? "bg-primary text-white shadow-xs"
                        : "bg-surface-container-low dark:bg-muted text-on-surface hover:bg-surface-container"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ATS Resume Scanner Card */}
          <div className="bg-surface-container-lowest dark:bg-card p-6 rounded-2xl shadow-xs border border-outline-variant/30 relative overflow-hidden">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-[20px]">document_scanner</span>
              </div>
              <div>
                <h2 className="text-sm font-bold text-on-surface">ATS Resume Scanner</h2>
                <p className="text-[11px] text-on-surface-variant font-medium">Instant FAANG Keyword Parser</p>
              </div>
            </div>

            <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">
              Score your resume against FAANG job descriptions in 1 click. Detect missing tech keywords and broken formatting before recruiters see it.
            </p>

            <div
              onClick={handleScanResume}
              className="mt-4 p-4 rounded-xl bg-surface-container-low dark:bg-muted flex flex-col items-center justify-center border-dashed border-2 border-outline-variant/60 cursor-pointer hover:bg-surface-container transition-colors"
            >
              <span className={`material-symbols-outlined text-primary text-[28px] ${atsScanning ? "animate-bounce" : ""}`}>
                cloud_upload
              </span>
              <span className="text-xs font-bold text-on-surface mt-1">
                {atsScanning ? "Parsing Resume Semantics..." : "Drop Resume (PDF/DOCX)"}
              </span>
              <span className="text-[10px] text-on-surface-variant">Up to 5MB</span>
            </div>

            {atsScore !== null && (
              <div className="mt-3 p-3 rounded-lg bg-tertiary-fixed/30 border border-tertiary/20 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-tertiary text-[18px]">verified</span>
                  <span className="font-bold text-on-surface">ATS Score: {atsScore}%</span>
                </div>
                <span className="text-tertiary font-bold">FAANG Ready</span>
              </div>
            )}

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                <span className="material-symbols-outlined text-tertiary text-[16px]">verified_user</span>
                <span>ATS Parser v4.2</span>
              </div>
              <button
                type="button"
                onClick={handleScanResume}
                disabled={atsScanning}
                className="py-1.5 px-4 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                {atsScanning ? "Scanning..." : "Scan Free"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Curated Opportunities Grid (8 cols) */}
        <div className="xl:col-span-8 flex flex-col gap-4">
          {/* Header Bar */}
          <div className="flex items-center justify-between px-1 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-on-surface">
                Showing {filteredRoles.length} Featured Engineering Roles
              </span>
              <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
                Direct Hires
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-on-surface-variant hidden sm:inline">Sort:</span>
              <select
                aria-label="Sort Opportunities"
                className="px-3 py-1.5 rounded-full bg-surface-container-lowest dark:bg-card text-on-surface text-xs focus:outline-none shadow-xs border border-outline-variant/30 cursor-pointer"
              >
                <option>Highest Stipend / CTC</option>
                <option>Recently Posted</option>
                <option>Application Closing Soon</option>
                <option>Lowest Applicant Ratio</option>
              </select>
            </div>
          </div>

          {/* Job Cards */}
          <div className="space-y-4">
            {filteredRoles.map((role) => {
              const isSaved = savedJobs.includes(role.id)
              const isApplied = appliedJobs.includes(role.id)

              return (
                <article
                  key={role.id}
                  className="bg-surface-container-lowest dark:bg-card p-5 sm:p-6 rounded-2xl shadow-xs border border-outline-variant/30 hover:shadow-md transition-all flex flex-col gap-4 relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 h-1 w-full bg-primary"></div>

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* Company Logo Icon */}
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg shadow-xs shrink-0 ${
                          role.companyLogoBg || "bg-surface-container-low text-primary"
                        }`}
                      >
                        {role.companyLogoText}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                            {role.title}
                          </h2>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1 ${
                              role.badgeType === "featured"
                                ? "bg-primary-fixed text-primary"
                                : role.badgeType === "verified"
                                ? "bg-secondary-container/40 text-on-secondary-container"
                                : "bg-tertiary-fixed text-on-tertiary-fixed"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[13px]">
                              {role.badgeType === "featured" ? "auto_awesome" : "verified"}
                            </span>
                            <span>{role.badgeText}</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-on-surface-variant text-xs mt-1 flex-wrap">
                          <span className="text-on-surface font-semibold">{role.company}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[15px]">location_on</span>
                            <span>{role.location}</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[15px]">school</span>
                            <span>{role.experience}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end">
                      <span className="text-base sm:text-lg text-tertiary font-black">
                        {role.compensation}
                      </span>
                      <span className="text-[11px] text-on-surface-variant font-medium">
                        {role.compSubtext}
                      </span>
                    </div>
                  </div>

                  {/* Tech Tags & Highlights */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {role.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-[11px] font-medium border border-outline-variant/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer: Timers, Applicant count & Action CTAs */}
                  <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20 flex-wrap gap-3">
                    <div className="flex items-center gap-3 text-on-surface-variant text-xs font-medium">
                      <span className="flex items-center gap-1 text-tertiary font-semibold">
                        <span className="material-symbols-outlined text-[15px]">hourglass_top</span>
                        <span>Closes in {role.closingInDays} days</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">group</span>
                        <span>{role.applicantCount + (isApplied ? 1 : 0)} Applied</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSaveJob(role.id)}
                        aria-label="Save Job"
                        className="w-8 h-8 rounded-full bg-surface-container-low dark:bg-muted hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {isSaved ? "bookmark" : "bookmark_border"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleApply(role.id)}
                        disabled={isApplied}
                        className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer ${
                          isApplied
                            ? "bg-tertiary-fixed text-on-tertiary-fixed cursor-default"
                            : "bg-primary-container hover:bg-primary text-white"
                        }`}
                      >
                        <span>{isApplied ? "Application Submitted" : "Fast Track Apply"}</span>
                        <span className="material-symbols-outlined text-[16px]">
                          {isApplied ? "done" : "send"}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
