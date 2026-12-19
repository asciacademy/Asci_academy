"use client"

import React, { useState, useMemo, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import {
  Briefcase,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  Bookmark,
  Calendar,
  Search,
  Sparkles,
  MapPin,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  ShieldCheck,
  Building,
  Target,
  FileText,
  AlertCircle,
  LayoutGrid,
  Table as TableIcon,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { SearchInput } from "@/components/design-system"
import { ErrorBoundary } from "@/components/ui/error-boundary"

export type ApplicationStage =
  | "all"
  | "active"
  | "assessment"
  | "interview"
  | "selected"
  | "rejected"
  | "saved"

export interface TrackedApplication {
  id: string
  role: string
  company: string
  location: string
  mode: "Remote" | "Hybrid" | "In-Person"
  stage: "active" | "assessment" | "interview" | "selected" | "rejected" | "saved"
  appliedDate: string
  deadlineDate?: string
  deadlineDisplay?: string
  nextAction: string
  resumeVersion: string
  notes?: string
  salaryOrStipend?: string
}

const INITIAL_APPLICATIONS: TrackedApplication[] = [
  {
    id: "app-acme-01",
    company: "Acme Labs",
    role: "AI Systems Engineer",
    location: "Bengaluru",
    mode: "Hybrid",
    stage: "interview",
    appliedDate: "12 Sep 2026",
    deadlineDate: "2026-09-28",
    deadlineDisplay: "Tomorrow at 3:30 PM",
    nextAction: "Technical Architecture Round with Staff ML Engineer",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "Passed online coding screen. Reviewing Vector DB retrieval and caching.",
    salaryOrStipend: "₹24 LPA - ₹30 LPA",
  },
  {
    id: "app-anthropic-02",
    company: "Anthropic",
    role: "LLM Systems & Inference Intern",
    location: "Remote",
    mode: "Remote",
    stage: "assessment",
    appliedDate: "10 Sep 2026",
    deadlineDate: "2026-09-29",
    deadlineDisplay: "2 days left",
    nextAction: "KV Cache & Low-latency Attention Take-Home Assignment",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "48-hour deadline window active. Deliver via private GitHub repo.",
    salaryOrStipend: "$6,500 / month",
  },
  {
    id: "app-razorpay-03",
    company: "Razorpay",
    role: "Backend Platform Engineer",
    location: "Bengaluru",
    mode: "Hybrid",
    stage: "active",
    appliedDate: "08 Sep 2026",
    nextAction: "Application submitted. Recruiter initial review in progress.",
    resumeVersion: "alex_rivera_backend_2026.pdf",
    notes: "Applied with verified Go Distributed Systems Capstone proof.",
    salaryOrStipend: "₹18 LPA - ₹24 LPA",
  },
  {
    id: "app-stripe-04",
    company: "Stripe",
    role: "Platform Infrastructure Intern",
    location: "Remote",
    mode: "Remote",
    stage: "interview",
    appliedDate: "04 Sep 2026",
    deadlineDate: "2026-10-02",
    deadlineDisplay: "5 days left",
    nextAction: "Live Coding & API Design Round with Platform Lead",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "Review HTTP/2 streaming, idempotency keys, and rate-limiting algorithms.",
    salaryOrStipend: "$8,000 / month",
  },
  {
    id: "app-microsoft-05",
    company: "Microsoft",
    role: "Azure Cloud Systems Engineer",
    location: "Hyderabad",
    mode: "Hybrid",
    stage: "selected",
    appliedDate: "15 Aug 2026",
    nextAction: "Offer Letter Issued · Verification & Onboarding Packets Available",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "Selected after 4 technical rounds. Accepted joining date: July 2027.",
    salaryOrStipend: "₹22 LPA + Stocks",
  },
  {
    id: "app-uber-06",
    company: "Uber",
    role: "Distributed Systems Intern",
    location: "Bengaluru",
    mode: "Hybrid",
    stage: "rejected",
    appliedDate: "01 Aug 2026",
    nextAction: "Archived. Position filled internally.",
    resumeVersion: "alex_rivera_backend_2026.pdf",
    notes: "Feedback: Strong algorithm score; review real-time geo-sharding.",
  },
  {
    id: "app-cohere-07",
    company: "Cohere",
    role: "Retrieval & Embeddings Engineer",
    location: "Remote",
    mode: "Remote",
    stage: "saved",
    appliedDate: "Not Applied",
    deadlineDate: "2026-10-15",
    deadlineDisplay: "18 days left",
    nextAction: "Tailor resume using ATS Analyzer and submit before October 15",
    resumeVersion: "Not uploaded",
    notes: "Requires deep neural retrieval experience.",
    salaryOrStipend: "$140,000 / year",
  },
  {
    id: "app-anthropic-08",
    company: "Anthropic",
    role: "AI Safety & Alignment Fellow",
    location: "San Francisco / Remote",
    mode: "Remote",
    stage: "saved",
    appliedDate: "Not Applied",
    deadlineDate: "2026-10-18",
    deadlineDisplay: "12 days left",
    nextAction: "Review research papers on RLHF and Constitutional AI before submitting",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "Top preference role. Focus on verifiable interpretability capstone.",
    salaryOrStipend: "$7,500 / month",
  },
  {
    id: "app-stripe-09",
    company: "Stripe",
    role: "Core Infrastructure & Payments Intern",
    location: "Bengaluru / Remote",
    mode: "Hybrid",
    stage: "saved",
    appliedDate: "Not Applied",
    deadlineDate: "2026-10-22",
    deadlineDisplay: "16 days left",
    nextAction: "Draft cover letter highlighting high-throughput distributed ledger",
    resumeVersion: "alex_rivera_backend_2026.pdf",
    notes: "Review idempotency algorithms and distributed locks.",
    salaryOrStipend: "₹1,20,000 / month",
  },
]

const TRACKED_STORAGE_KEY = "asci_tracked_applications_v2"

function getStoredApplications(): TrackedApplication[] {
  if (typeof window === "undefined") return INITIAL_APPLICATIONS
  try {
    const raw = localStorage.getItem(TRACKED_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {}
  return INITIAL_APPLICATIONS
}

function saveStoredApplications(apps: TrackedApplication[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(TRACKED_STORAGE_KEY, JSON.stringify(apps))
  } catch {}
}

export function ApplicationsContent({ embedded = false, initialTab }: { embedded?: boolean; initialTab?: ApplicationStage }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const queryTab = (searchParams.get("tab") as ApplicationStage | null) || initialTab
  const [activeTab, setActiveTab] = useState<ApplicationStage>(
    (initialTab || (queryTab && ["all", "active", "assessment", "interview", "selected", "rejected", "saved"].includes(queryTab) ? queryTab : "all"))
  )

  const [applications, setApplications] = useState<TrackedApplication[]>(() => getStoredApplications())
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards")

  // Load from local storage upon client mount
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (active) setApplications(getStoredApplications())
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      if (initialTab) {
        setActiveTab(initialTab)
      } else if (queryTab && ["all", "active", "assessment", "interview", "selected", "rejected", "saved"].includes(queryTab)) {
        setActiveTab(queryTab)
      }
    })
    return () => { active = false }
  }, [initialTab, queryTab])

  const handleTabChange = (tab: ApplicationStage) => {
    setActiveTab(tab)
    if (!embedded) {
      const params = new URLSearchParams(searchParams.toString())
      params.set("tab", tab)
      router.replace(`/applications?${params.toString()}`, { scroll: false })
    }
  }

  // Update application stage in place and persist
  const updateStage = (id: string, newStage: TrackedApplication["stage"]) => {
    setApplications((prev) => {
      const updated = prev.map((app) => (app.id === id ? { ...app, stage: newStage } : app))
      saveStoredApplications(updated)
      return updated
    })
  }

  // One-click toggle bookmark / save
  const toggleBookmark = (id: string) => {
    setApplications((prev) => {
      const updated = prev.map((app) => {
        if (app.id === id) {
          const nextStage: TrackedApplication["stage"] = app.stage === "saved" ? "active" : "saved"
          return { ...app, stage: nextStage }
        }
        return app
      })
      saveStoredApplications(updated)
      return updated
    })
  }

  // Filtered applications
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesTab = activeTab === "all" || app.stage === activeTab
      const matchesSearch =
        app.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.location.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesTab && matchesSearch
    })
  }, [applications, activeTab, searchQuery])

  // Pipeline counts
  const counts = useMemo(() => {
    const map: Record<ApplicationStage, number> = {
      all: applications.length,
      active: applications.filter((a) => a.stage === "active").length,
      assessment: applications.filter((a) => a.stage === "assessment").length,
      interview: applications.filter((a) => a.stage === "interview").length,
      selected: applications.filter((a) => a.stage === "selected").length,
      rejected: applications.filter((a) => a.stage === "rejected").length,
      saved: applications.filter((a) => a.stage === "saved").length,
    }
    return map
  }, [applications])

  const getStageBadgeColor = (stage: TrackedApplication["stage"]) => {
    switch (stage) {
      case "active":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "assessment":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20"
      case "interview":
        return "bg-sky-500/10 text-sky-500 border-sky-500/20"
      case "selected":
        return "bg-primary/10 text-primary border-primary/20"
      case "rejected":
        return "bg-muted text-muted-foreground border-border"
      case "saved":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20"
      default:
        return "bg-secondary text-muted-foreground"
    }
  }

  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      {/* ── 1. BREADCRUMBS & CONTEXT (WHERE AM I?) ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono mb-1.5">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-semibold">Applications</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary font-bold capitalize">{activeTab}</span>
          </nav>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold text-foreground tracking-tight">
            Career Application Tracking System
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
            Manage your full recruitment pipeline from saved bookmark to signed offer. Never miss an assessment or interview schedule.
          </p>
        </div>

        <Link
          href="/discover?tab=jobs"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold shadow-xs transition-colors shrink-0"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Discover More Opportunities</span>
        </Link>
      </div>

      {/* ── 2. PIPELINE STAGE TABS (7 CANONICAL STAGES) ── */}
      <div className="flex items-center gap-2 p-1.5 rounded-full bg-card border border-border w-full overflow-x-auto scrollbar-none shadow-2xs">
        <button
          type="button"
          onClick={() => handleTabChange("all")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "all"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span>All Applications</span>
          <Badge variant={activeTab === "all" ? "default" : "secondary"} className="text-[10px] px-2 py-0 font-mono rounded-full">
            {counts.all}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("active")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "active"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${activeTab === "active" ? "bg-white" : "bg-blue-500"}`} />
          <span>Active</span>
          <Badge variant={activeTab === "active" ? "default" : "secondary"} className="text-[10px] px-2 py-0 font-mono rounded-full">
            {counts.active}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("assessment")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "assessment"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${activeTab === "assessment" ? "bg-white" : "bg-amber-500"}`} />
          <span>Assessment</span>
          <Badge variant={activeTab === "assessment" ? "default" : "secondary"} className="text-[10px] px-2 py-0 font-mono rounded-full">
            {counts.assessment}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("interview")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "interview"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${activeTab === "interview" ? "bg-white" : "bg-sky-500 animate-pulse"}`} />
          <span>Interview</span>
          <Badge variant={activeTab === "interview" ? "default" : "secondary"} className="text-[10px] px-2 py-0 font-mono rounded-full">
            {counts.interview}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("selected")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "selected"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${activeTab === "selected" ? "bg-white" : "bg-primary"}`} />
          <span>Selected</span>
          <Badge variant={activeTab === "selected" ? "default" : "secondary"} className="text-[10px] px-2 py-0 font-mono rounded-full">
            {counts.selected}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("rejected")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "rejected"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${activeTab === "rejected" ? "bg-white" : "bg-muted-foreground"}`} />
          <span>Rejected</span>
          <Badge variant={activeTab === "rejected" ? "default" : "secondary"} className="text-[10px] px-2 py-0 font-mono rounded-full">
            {counts.rejected}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("saved")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "saved"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${activeTab === "saved" ? "text-white" : "text-purple-500"}`} />
          <span>Saved</span>
          <Badge variant={activeTab === "saved" ? "default" : "secondary"} className="text-[10px] px-2 py-0 font-mono rounded-full">
            {counts.saved}
          </Badge>
        </button>
      </div>

      {/* ── 3. SEARCH & QUICK FILTER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery("")}
            placeholder="Filter applications by role, company, or location..."
            className="rounded-full"
          />
        </div>

        {/* View Mode Toggle: Cards vs Table */}
        <div className="flex items-center gap-1 p-1 rounded-full bg-card border border-border shrink-0 self-end sm:self-auto shadow-2xs" role="tablist" aria-label="Layout view modes">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "cards"}
            onClick={() => setViewMode("cards")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "cards"
                ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="Cards view"
          >
            <LayoutGrid className="size-3.5" />
            <span className="hidden sm:inline">Cards</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "table"}
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "table"
                ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="Table view"
          >
            <TableIcon className="size-3.5" />
            <span className="hidden sm:inline">Table</span>
          </button>
        </div>
      </div>

      {/* ── 4. APPLICATIONS LIST & EMPTY STATES ── */}
      <div className="space-y-4">
        {activeTab === "saved" && (
          <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-xl bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                <Bookmark className="size-4 fill-current" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Saved Opportunities & Bookmarks</p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  Review bookmarked roles, tailor ATS resumes, and submit before deadlines expire.
                </p>
              </div>
            </div>
            <Link
              href="/discover?tab=jobs"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-card border border-border hover:bg-secondary text-foreground text-xs font-semibold shrink-0 transition-colors shadow-2xs"
            >
              <Sparkles className="size-3.5 text-purple-500" />
              <span>Explore More Roles</span>
            </Link>
          </div>
        )}

        {filteredApplications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center space-y-4 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-secondary text-muted-foreground flex items-center justify-center mx-auto">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="text-base font-bold font-sans text-foreground capitalize">
                No {activeTab === "all" ? "" : activeTab} applications found
              </h3>
              <p className="text-xs text-muted-foreground">
                {activeTab === "saved"
                  ? "You haven't bookmarked any opportunities yet. Browse Discover to save roles you like."
                  : activeTab === "interview"
                  ? "No upcoming interviews scheduled right now. Keep applying and sharpening your skills."
                  : "Start discovering internships, jobs, and hackathons to build your pipeline."}
              </p>
            </div>
            <Link
              href="/discover"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary-hover transition-all"
            >
              <Search className="h-4 w-4" />
              <span>Explore Discover Marketplace</span>
            </Link>
          </div>
        ) : viewMode === "table" ? (
          <div
            role="region"
            aria-label="Applications table"
            tabIndex={0}
            className="overflow-x-auto rounded-2xl border border-border bg-card shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <table className="w-full text-left text-xs border-collapse">
              <caption className="sr-only">
                Tracked Applications list displaying company, role, stage, deadline, next action, and compensation
              </caption>
              <thead>
                <tr className="border-b border-border/80 bg-secondary/30 text-muted-foreground font-mono text-[11px] uppercase tracking-wider">
                  <th scope="col" className="p-4 font-semibold text-foreground">Company & Role</th>
                  <th scope="col" className="p-4 font-semibold text-foreground">Stage</th>
                  <th scope="col" className="p-4 font-semibold text-foreground">Next Action</th>
                  <th scope="col" className="p-4 font-semibold text-foreground">Deadline</th>
                  <th scope="col" className="p-4 font-semibold text-foreground">Compensation</th>
                  <th scope="col" className="p-4 font-semibold text-foreground text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="hover:bg-secondary/20 transition-colors group"
                  >
                    <th scope="row" className="p-4 font-normal text-left align-top">
                      <div className="font-bold text-foreground text-sm group-hover:text-primary transition-colors">
                        {app.role}
                      </div>
                      <div className="text-muted-foreground flex items-center gap-1.5 mt-0.5">
                        <span>{app.company}</span>
                        <span>•</span>
                        <span>{app.location} ({app.mode})</span>
                      </div>
                    </th>
                    <td className="p-4 align-top">
                      <span className={`inline-block text-[10px] font-mono uppercase font-bold px-2.5 py-0.5 rounded-full border ${getStageBadgeColor(app.stage)}`}>
                        {app.stage}
                      </span>
                    </td>
                    <td className="p-4 align-top max-w-xs">
                      <p className="text-foreground font-medium line-clamp-2">{app.nextAction}</p>
                      {app.notes && (
                        <p className="text-muted-foreground text-[11px] line-clamp-1 mt-1 font-mono">{app.notes}</p>
                      )}
                    </td>
                    <td className="p-4 align-top whitespace-nowrap">
                      {app.deadlineDisplay ? (
                        <span className="font-mono text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1">
                          <Clock className="size-3" />
                          <span>{app.deadlineDisplay}</span>
                        </span>
                      ) : (
                        <span className="text-muted-foreground font-mono">Rolling</span>
                      )}
                    </td>
                    <td className="p-4 align-top whitespace-nowrap font-mono font-semibold text-foreground">
                      {app.salaryOrStipend || "—"}
                    </td>
                    <td className="p-4 align-top text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleBookmark(app.id)}
                          className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                            app.stage === "saved"
                              ? "bg-purple-500/15 border-purple-500/30 text-purple-600 dark:text-purple-400"
                              : "border-border/80 hover:bg-secondary text-muted-foreground hover:text-foreground"
                          }`}
                          title={app.stage === "saved" ? "Remove from saved items" : "Save opportunity"}
                          aria-label={app.stage === "saved" ? "Remove from saved items" : "Save opportunity"}
                        >
                          <Bookmark className={`size-3.5 ${app.stage === "saved" ? "fill-current" : ""}`} />
                        </button>
                        <Link
                          href="/career"
                          className="px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover transition-colors text-xs font-semibold inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-xs"
                          aria-label={`Prepare for ${app.role} at ${app.company}`}
                        >
                          <span>Prep</span>
                          <ArrowRight className="size-3" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((app) => (
              <div
                key={app.id}
                className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs hover:border-primary/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Left: Role, Company, Location, and Status */}
                <div className="space-y-3 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`text-[11px] font-mono uppercase font-bold px-3 py-0.5 rounded-full border ${getStageBadgeColor(
                        app.stage
                      )}`}
                    >
                      {app.stage}
                    </span>

                    <span className="text-xs text-muted-foreground font-mono">
                      Applied: {app.appliedDate}
                    </span>

                    {app.salaryOrStipend && (
                      <span className="text-xs text-foreground font-mono font-semibold px-2.5 py-0.5 rounded-full bg-secondary">
                        {app.salaryOrStipend}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold font-sans text-foreground">{app.role}</h3>
                    <p className="text-xs font-medium text-muted-foreground flex items-center gap-2 mt-0.5">
                      <span className="font-semibold text-foreground">{app.company}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {app.location} ({app.mode})
                      </span>
                    </p>
                  </div>

                  {/* Next Action banner */}
                  <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed">
                      <span className="font-semibold text-foreground">Next Action: </span>
                      <span className="text-muted-foreground">{app.nextAction}</span>
                      {app.deadlineDisplay && (
                        <span className="ml-1 text-primary font-bold font-mono">
                          ({app.deadlineDisplay})
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Stage Control & Action CTAs */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
                  {/* Stage Switcher */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(app.id)}
                      className={`p-2 rounded-xl border transition-all cursor-pointer ${
                        app.stage === "saved"
                          ? "bg-purple-500/15 border-purple-500/30 text-purple-600 dark:text-purple-400"
                          : "border-border/80 hover:bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                      title={app.stage === "saved" ? "Remove from saved items" : "Bookmark opportunity"}
                      aria-label={app.stage === "saved" ? "Remove from saved items" : "Bookmark opportunity"}
                    >
                      <Bookmark className={`size-3.5 ${app.stage === "saved" ? "fill-current" : ""}`} />
                    </button>

                    <span className="text-xs font-mono text-muted-foreground">Stage:</span>
                    <select
                      value={app.stage}
                      onChange={(e) => updateStage(app.id, e.target.value as any)}
                      className="text-xs font-semibold bg-secondary border border-border rounded-full px-3.5 py-1.5 text-foreground focus:outline-hidden focus:border-primary cursor-pointer"
                    >
                      <option value="active">Active (Under Review)</option>
                      <option value="assessment">Assessment Round</option>
                      <option value="interview">Interview Round</option>
                      <option value="selected">Selected (Offer)</option>
                      <option value="rejected">Rejected (Archived)</option>
                      <option value="saved">Saved (Bookmark)</option>
                    </select>
                  </div>

                  {/* Contextual Action Button */}
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {app.stage === "interview" ? (
                      <Link
                        href="/career?tab=mock-interviews"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold shadow-xs transition-colors"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Simulate Interview</span>
                      </Link>
                    ) : app.stage === "assessment" ? (
                      <Link
                        href="/learn?tab=skills"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-amber-500 text-white hover:bg-amber-600 text-xs font-semibold shadow-xs transition-colors"
                      >
                        <Target className="h-3.5 w-3.5" />
                        <span>Practice Assessment</span>
                      </Link>
                    ) : app.stage === "saved" ? (
                      <Link
                        href="/discover"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold shadow-xs transition-colors"
                      >
                        <span>Apply on Portal</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <Link
                        href="/career?tab=resume"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-colors"
                      >
                        <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                        <span>ATS Alignment</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function ApplicationsPageClient() {
  return (
    <div className="flex min-h-screen flex-col bg-white lg:bg-[#DEEDFC] dark:bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-[1240px] mx-auto px-4 py-12 animate-pulse space-y-4">
              <div className="h-10 bg-secondary rounded-full w-1/3" />
              <div className="h-64 bg-card rounded-2xl border border-border" />
            </div>
          }
        >
          <ErrorBoundary title="Applications tracker unavailable" message="Unable to load applications pipeline.">
            <ApplicationsContent />
          </ErrorBoundary>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
