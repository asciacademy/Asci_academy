"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import {
  Briefcase,
  Target,
  Sparkles,
  Clock,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  FileText,
  FolderGit2,
  Award,
  Globe,
  Calendar,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Lock,
  BookOpen,
  Zap,
  Check,
  Layers,
  ChevronDown,
  Layers3,
  Bot,
  Terminal,
  Cpu,
  Bookmark,
  Share2,
  X,
  Compass,
} from "lucide-react"
import { OpportunityPrepModal, type OpportunityPrepTab } from "./opportunity-prep-modal"
import type { Opportunity, AsciOpportunityModel } from "@/types/opportunities"
import { MARKETPLACE_OPPORTUNITIES } from "@/lib/opportunities/marketplace-data"

export type PipelineStage = "Saved" | "Preparing" | "Applied" | "Assessment" | "Interview" | "Offer"

export const PIPELINE_STAGES: PipelineStage[] = [
  "Saved",
  "Preparing",
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
]

export interface CareerApplication {
  id: string
  opportunityId: string
  company: string
  role: string
  type: string
  location: string
  stage: PipelineStage
  deadlineDate: string // YYYY-MM-DD
  deadlineDisplay: string // e.g. "Tomorrow at 3:30 PM", "In 2 days"
  isActive: boolean // Active applications (Assessment, Interview, Applied, Preparing) are prioritized
  priorityLevel: "urgent" | "high" | "medium" | "low"
  nextAction: string
  resumeVersion: string
  notes?: string
  skills: string[]
  matchReason?: string
}

export const SEED_CAREER_APPLICATIONS: CareerApplication[] = [
  {
    id: "app-acme-01",
    opportunityId: "opp-job-1",
    company: "Acme Labs",
    role: "AI Engineer",
    type: "Job · Full-time",
    location: "Bengaluru / Hybrid",
    stage: "Interview",
    deadlineDate: "2026-09-27",
    deadlineDisplay: "Tomorrow at 3:30 PM",
    isActive: true,
    priorityLevel: "urgent",
    nextAction: "Systems & ML Architecture Round 2 with Staff ML Engineer",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "Passed coding screen. Panel will focus on real-time vector retrieval and caching.",
    skills: ["Python", "FastAPI", "Vector DBs", "Docker"],
    matchReason: "Direct match for your deployed RAG Capstone",
  },
  {
    id: "app-anthropic-02",
    opportunityId: "opp-intern-1",
    company: "Anthropic",
    role: "LLM Systems & Inference Intern",
    type: "Internship · Remote",
    location: "Remote (Global)",
    stage: "Assessment",
    deadlineDate: "2026-09-28",
    deadlineDisplay: "2 days left",
    isActive: true,
    priorityLevel: "urgent",
    nextAction: "Complete LLM Memory & KV Cache Take-Home Assignment",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "Take-home link received. 48-hour deadline window active.",
    skills: ["PyTorch", "Python", "Transformers", "CUDA"],
    matchReason: "Requires deep neural architecture and PyTorch mastery",
  },
  {
    id: "app-stripe-03",
    opportunityId: "opp-job-2",
    company: "Stripe",
    role: "Platform ML Engineer",
    type: "Job · Full-time",
    location: "Remote",
    stage: "Preparing",
    deadlineDate: "2026-10-01",
    deadlineDisplay: "5 days left",
    isActive: true,
    priorityLevel: "high",
    nextAction: "Finalize tailored capstone proof & benchmark numbers",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "Targeting referral submission through alumni mentor.",
    skills: ["Python", "FastAPI", "Distributed Systems", "SQL"],
    matchReason: "Needs high-throughput backend API experience",
  },
  {
    id: "app-google-04",
    opportunityId: "opp-job-3",
    company: "Google DeepMind",
    role: "AI Inference & Systems Engineer",
    type: "Job · Full-time",
    location: "Bengaluru, India",
    stage: "Applied",
    deadlineDate: "2026-10-02",
    deadlineDisplay: "6 days left",
    isActive: true,
    priorityLevel: "high",
    nextAction: "Recruiter profile review in progress (Greenhouse Harvest)",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    notes: "Application submitted with verified GitHub project attachments.",
    skills: ["Python", "Inference", "vLLM", "Docker"],
    matchReason: "Applied with RAG and Multi-agent verified proof",
  },
  {
    id: "app-scale-05",
    opportunityId: "opp-job-4",
    company: "Scale AI",
    role: "Generative Data Systems Engineer",
    type: "Job · Full-time",
    location: "San Francisco / Remote",
    stage: "Saved",
    deadlineDate: "2026-10-15",
    deadlineDisplay: "19 days left",
    isActive: false,
    priorityLevel: "medium",
    nextAction: "Review application requirements and build alignment",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    skills: ["Python", "LLM Evaluation", "Data Pipelines"],
    matchReason: "Matches your evals and benchmarking coursework",
  },
  {
    id: "app-cohere-06",
    opportunityId: "opp-job-5",
    company: "Cohere",
    role: "Retrieval & Embeddings Engineer",
    type: "Job · Full-time",
    location: "London / Remote",
    stage: "Saved",
    deadlineDate: "2026-10-20",
    deadlineDisplay: "24 days left",
    isActive: false,
    priorityLevel: "low",
    nextAction: "Bookmark saved for next application batch",
    resumeVersion: "alex_rivera_ai_engineer_2026.pdf",
    skills: ["Vector Search", "Python", "Dense Retrieval"],
    matchReason: "Saved opportunity",
  },
]

export interface CareerCommandCenterProps {
  targetRole?: string
  studentName?: string
  className?: string
}

export function CareerCommandCenter({
  targetRole = "AI Engineer",
  studentName = "Alex Rivera",
  className = "",
}: CareerCommandCenterProps) {
  // State for Applications
  const [applications, setApplications] = useState<CareerApplication[]>(SEED_CAREER_APPLICATIONS)
  const [selectedStageFilter, setSelectedStageFilter] = useState<PipelineStage | "All">("All")
  
  // State for Opportunity Connection Modal
  const [selectedOppForPrep, setSelectedOppForPrep] = useState<Opportunity | AsciOpportunityModel | null>(null)
  const [isPrepModalOpen, setIsPrepModalOpen] = useState(false)
  const [prepModalInitialTab, setPrepModalInitialTab] = useState<OpportunityPrepTab>("resume alignment")

  // State for Recommendation Drawer/Modal
  const [activeRecommendationModal, setActiveRecommendationModal] = useState<string | null>(null)

  // Filtered applications
  const filteredApplications = useMemo(() => {
    if (selectedStageFilter === "All") return applications
    return applications.filter((app) => app.stage === selectedStageFilter)
  }, [applications, selectedStageFilter])

  // Deadlines: PRIORITIZE ACTIVE APPLICATIONS
  // Active applications: stage is Assessment, Interview, Applied, or Preparing (isActive === true)
  const prioritizedDeadlines = useMemo(() => {
    return [...applications]
      .sort((a, b) => {
        // First sort: active before inactive
        if (a.isActive && !b.isActive) return -1
        if (!a.isActive && b.isActive) return 1
        // Second sort: urgency/date
        return a.deadlineDate.localeCompare(b.deadlineDate)
      })
  }, [applications])

  // Count per stage
  const stageCounts = useMemo(() => {
    const counts: Record<PipelineStage, number> = {
      Saved: 0,
      Preparing: 0,
      Applied: 0,
      Assessment: 0,
      Interview: 0,
      Offer: 0,
    }
    applications.forEach((app) => {
      counts[app.stage] = (counts[app.stage] || 0) + 1
    })
    return counts
  }, [applications])

  // Handler to open opportunity preparation modal
  const handleOpenPrep = (opp: Opportunity | AsciOpportunityModel, tab: OpportunityPrepTab = "resume alignment") => {
    setSelectedOppForPrep(opp)
    setPrepModalInitialTab(tab)
    setIsPrepModalOpen(true)
  }

  // Find sample target opportunity from marketplace for preparation demos
  const primaryTargetOpportunity = useMemo<Opportunity>(() => {
    const found = MARKETPLACE_OPPORTUNITIES.find((o) => o.title.toLowerCase().includes("ai"))
    return found || MARKETPLACE_OPPORTUNITIES[0]
  }, [])

  return (
    <div
      data-testid="career-command-center"
      className={`max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-8 sm:py-12 ${className}`}
    >
      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 1. HEADER: CAREER · TARGET ROLE · READINESS QUOTE                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <header className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-xs relative overflow-hidden">
        {/* Soft background aura */}
        <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Career</span>
              </span>
              <span className="text-muted-foreground/40">•</span>
              <div
                data-testid="target-role-badge"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-bold"
              >
                <Target className="w-3.5 h-3.5" />
                <span>{targetRole}</span>
              </div>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold tracking-tight text-foreground">
                Your current career readiness
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl leading-relaxed">
                Evidence-calibrated command center tracking your skills, project proofs, ATS resume alignment, and application pipeline.
              </p>
            </div>
          </div>

          {/* Quick Header Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/opportunities"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-secondary/50 hover:bg-secondary text-foreground text-xs font-semibold tracking-wide transition-all"
            >
              <span>Explore Opportunities</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
            </Link>
            <button
              onClick={() => handleOpenPrep(primaryTargetOpportunity, "interview preparation")}
              data-testid="header-mock-interview-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold shadow-xs tracking-wide transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulate Interview</span>
            </button>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 2. READINESS: 4 AREAS (NO FAKE PRECISION DECIMALS)                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section data-testid="readiness-section" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold font-sans font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span>Career Readiness</span>
            </h2>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">
              Evaluated across 4 core areas using verified proof, not speculative percentage scores.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-border bg-secondary/30 text-[11px] font-mono text-muted-foreground">
            <Lock className="w-3 h-3 text-primary" />
            <span>Strict Evidence Calibration (Zero Fake Precision)</span>
          </div>
        </div>

        {/* Bento Grid: 4 Areas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* AREA 1: SKILLS */}
          <div
            data-testid="readiness-skills-card"
            className="p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-4 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                Skills
              </span>
              <span className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-sky-400 text-[11px] font-mono font-bold">
                High Readiness
              </span>
            </div>

            <div>
              <div className="text-2xl font-bold font-sans font-bold text-foreground">8 / 10 Verified</div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Core competencies demonstrated in code and assessments.
              </p>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-border/50 text-xs font-mono">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Verified:</span>
                <span className="text-foreground font-semibold">Python, PyTorch, FastAPI, Vector DBs</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Emerging gap:</span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold">Triton Inference, K8s</span>
              </div>
            </div>

            <Link
              href="/dsa"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-1"
            >
              <span>Bridge Emerging Skills</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* AREA 2: PROJECTS */}
          <div
            data-testid="readiness-projects-card"
            className="p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-4 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                Projects
              </span>
              <span className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-sky-400 text-[11px] font-mono font-bold">
                Demonstrated Evidence
              </span>
            </div>

            <div>
              <div className="text-2xl font-bold font-sans font-bold text-foreground">2 of 3 Deployed</div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Production-grade capstones with live URLs and GitHub repos.
              </p>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-border/50 text-xs font-mono">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Live Capstone:</span>
                <span className="text-foreground font-semibold">RAG Knowledge Assistant</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Recommended:</span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold">+1 Backend Deploy</span>
              </div>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-1"
            >
              <span>Build Studio Capstones</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* AREA 3: RESUME */}
          <div
            data-testid="readiness-resume-card"
            className="p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-4 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                Resume
              </span>
              <span className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-sky-400 text-[11px] font-mono font-bold">
                ATS Aligned
              </span>
            </div>

            <div>
              <div className="text-2xl font-bold font-sans font-bold text-foreground">Verified Match</div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Zero fabricated claims. Fact-checked against verified project commits.
              </p>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-border/50 text-xs font-mono">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Current file:</span>
                <span className="text-foreground font-semibold truncate max-w-[130px]">alex_rivera_2026.pdf</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Role alignment:</span>
                <span className="text-primary dark:text-sky-400 font-semibold">AI Engineer</span>
              </div>
            </div>

            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-1"
            >
              <span>Inspect ATS Evidence</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* AREA 4: INTERVIEW */}
          <div
            data-testid="readiness-interview-card"
            className="p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-4 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                Interview
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[11px] font-mono font-bold">
                Practice Recommended
              </span>
            </div>

            <div>
              <div className="text-2xl font-bold font-sans font-bold text-foreground">1 Screen Active</div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Acme Labs Round 2 tomorrow. 2 weak areas identified for mock drill.
              </p>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-border/50 text-xs font-mono">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Upcoming:</span>
                <span className="text-foreground font-semibold">Acme Labs Systems</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Target Drill:</span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold">Vector Indexing</span>
              </div>
            </div>

            <button
              onClick={() => handleOpenPrep(primaryTargetOpportunity, "interview preparation")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-1 cursor-pointer"
            >
              <span>Launch Interview Prep</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 3. DEADLINES: PRIORITIZE ACTIVE APPLICATIONS                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section data-testid="deadlines-section" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold font-sans font-bold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <span>Deadlines &amp; Next Actions</span>
            </h2>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">
              Prioritizing active applications (Interviews, Assessments, and Active Submissions) over saved bookmarks.
            </p>
          </div>

          <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
            Active Priority Queue
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {prioritizedDeadlines.slice(0, 4).map((app) => {
            const isUrgent = app.priorityLevel === "urgent"
            return (
              <div
                key={app.id}
                data-testid={`deadline-item-${app.id}`}
                className={`p-5 rounded-2xl border transition-all ${
                  isUrgent
                    ? "border-amber-500/40 bg-amber-500/5 shadow-xs"
                    : "border-border bg-card shadow-2xs"
                } space-y-3 flex flex-col justify-between`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-bold ${
                        isUrgent
                          ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {app.deadlineDisplay}
                    </span>

                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary">
                      {app.stage}
                    </span>
                  </div>

                  <div>
                    <div className="font-bold text-sm text-foreground">{app.company}</div>
                    <div className="text-xs text-muted-foreground">{app.role}</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-background/60 border border-border/50 text-xs text-foreground/90 font-mono leading-relaxed">
                    <span className="text-muted-foreground text-[10px] block uppercase font-bold">Next Action:</span>
                    {app.nextAction}
                  </div>
                </div>

                <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      const matchedOpp = MARKETPLACE_OPPORTUNITIES.find((o) => o.id === app.opportunityId) || primaryTargetOpportunity
                      handleOpenPrep(matchedOpp, app.stage === "Interview" ? "interview preparation" : "resume alignment")
                    }}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>Prepare for this role</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <span className="text-[11px] font-mono text-muted-foreground">{app.deadlineDate}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 4. APPLICATIONS PIPELINE: 6 CANONICAL STAGES                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section data-testid="applications-pipeline-section" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold font-sans font-bold text-foreground flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              <span>Applications Pipeline</span>
            </h2>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">
              Track opportunities across all six canonical career stages.
            </p>
          </div>

          {/* Stage Filter Buttons */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl border border-border bg-secondary/30 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setSelectedStageFilter("All")}
              data-testid="filter-stage-all"
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                selectedStageFilter === "All"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All ({applications.length})
            </button>
            {PIPELINE_STAGES.map((stg) => (
              <button
                key={stg}
                onClick={() => setSelectedStageFilter(stg)}
                data-testid={`filter-stage-${stg.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  selectedStageFilter === stg
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {stg} ({stageCounts[stg] || 0})
              </button>
            ))}
          </div>
        </div>

        {/* 6 Stage Column Overview / Pipeline Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PIPELINE_STAGES.map((stg, sidx) => {
            const count = stageCounts[stg] || 0
            const isSelected = selectedStageFilter === stg
            return (
              <button
                key={stg}
                onClick={() => setSelectedStageFilter(stg)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-2xs"
                    : "border-border bg-card hover:border-primary/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-muted-foreground font-semibold">
                    0{sidx + 1}
                  </span>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded-full font-bold ${
                      count > 0 ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground/50"
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <div className="font-bold text-sm text-foreground mt-2">{stg}</div>
              </button>
            )
          })}
        </div>

        {/* Applications List */}
        <div className="space-y-3">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((app) => (
              <div
                key={app.id}
                data-testid={`application-row-${app.id}`}
                className="p-5 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold">
                      {app.stage}
                    </span>
                    <span className="text-xs text-muted-foreground">{app.type}</span>
                    <span className="text-muted-foreground/40">•</span>
                    <span className="text-xs text-muted-foreground">{app.location}</span>
                    {app.isActive && (
                      <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary dark:text-sky-400 text-[10px] font-mono font-bold">
                        Active Application
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-base text-foreground flex items-center gap-2">
                      <span>{app.role}</span>
                      <span className="text-muted-foreground font-normal">at {app.company}</span>
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Next action: <strong className="text-foreground">{app.nextAction}</strong> (Deadline: {app.deadlineDisplay})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {app.skills.map((s, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-muted-foreground">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-border/50">
                  <button
                    onClick={() => {
                      const matchedOpp = MARKETPLACE_OPPORTUNITIES.find((o) => o.id === app.opportunityId) || primaryTargetOpportunity
                      handleOpenPrep(matchedOpp, "skill gap")
                    }}
                    data-testid={`prepare-btn-${app.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary text-xs font-semibold transition-all cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Prepare for this role</span>
                  </button>

                  <select
                    value={app.stage}
                    onChange={(e) => {
                      const newStage = e.target.value as PipelineStage
                      setApplications((prev) =>
                        prev.map((item) => (item.id === app.id ? { ...item, stage: newStage } : item))
                      )
                    }}
                    className="px-3 py-2 rounded-xl border border-border bg-secondary/40 text-xs font-mono font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                    aria-label={`Update stage for ${app.role}`}
                  >
                    {PIPELINE_STAGES.map((s) => (
                      <option key={s} value={s}>
                        Move to: {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 rounded-2xl border border-dashed border-border text-center space-y-2">
              <p className="text-sm text-muted-foreground">No applications currently in the &ldquo;{selectedStageFilter}&rdquo; stage.</p>
              <button
                onClick={() => setSelectedStageFilter("All")}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                View all applications ({applications.length})
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 5. RESUME & 6. INTERVIEW (TWO COLUMN BENTO)                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RESUME CARD */}
        <section
          data-testid="resume-command-card"
          className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-xs space-y-6 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold font-sans font-bold text-foreground">Resume Intelligence</h2>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-sky-400 font-bold">
                ATS Verified Match
              </span>
            </div>

            {/* Current Resume */}
            <div className="p-4 rounded-2xl border border-border bg-secondary/30 space-y-1">
              <div className="text-[10px] font-mono uppercase text-muted-foreground font-bold">Current Resume</div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground font-mono">
                  alex_rivera_ai_engineer_2026.pdf
                </span>
                <span className="text-xs text-muted-foreground">Uploaded 2d ago</span>
              </div>
            </div>

            {/* Target Role & Alignment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 space-y-1">
                <span className="text-[10px] text-muted-foreground uppercase font-bold">Target Role</span>
                <div className="text-sm font-bold text-primary">{targetRole}</div>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 space-y-1">
                <span className="text-[10px] text-muted-foreground uppercase font-bold">Alignment</span>
                <div className="text-xs font-bold text-primary dark:text-sky-400">
                  Strong Alignment — Verified ATS Match
                </div>
              </div>
            </div>

            {/* Missing Evidence */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Missing Evidence:</span>
              </span>
              <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside leading-relaxed">
                <li>Missing production containerization &amp; Kubernetes deployment proof.</li>
                <li>No documented latency SLA under concurrent loads (&lt;120ms p95 latency benchmark).</li>
              </ul>
            </div>

            {/* Recommended Improvement */}
            <div className="p-4 rounded-2xl border border-primary/20 bg-primary/5 space-y-1.5">
              <span className="text-[10px] font-mono uppercase text-primary font-bold">
                Recommended Improvement:
              </span>
              <p className="text-xs text-foreground leading-relaxed">
                &ldquo;Add one deployed backend project with quantified retrieval throughput (e.g. &apos;&lt;120ms p95 latency on 50k chunks&apos;) to strengthen your AI Engineer profile.&rdquo;
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
            <Link
              href="/resume"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>View Full ATS Breakdown</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => setActiveRecommendationModal("deployed-backend-project")}
              className="px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-2xs hover:bg-primary/90 transition-all cursor-pointer"
            >
              Apply Improvement
            </button>
          </div>
        </section>

        {/* INTERVIEW CARD */}
        <section
          data-testid="interview-command-card"
          className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-xs space-y-6 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold font-sans font-bold text-foreground">Interview Preparation</h2>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-bold">
                Upcoming Screen
              </span>
            </div>

            {/* Upcoming Interview */}
            <div className="p-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 space-y-1">
              <div className="text-[10px] font-mono uppercase text-amber-600 dark:text-amber-400 font-bold">
                Upcoming Interview
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-foreground">
                  Acme Labs · Systems &amp; ML Architecture Round 2
                </span>
                <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold">
                  Tomorrow 3:30 PM
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Technical screen with Staff ML Engineer focusing on real-time vector indexing and streaming.
              </p>
            </div>

            {/* Practice Recommendation */}
            <div className="p-4 rounded-2xl border border-border bg-secondary/30 space-y-1">
              <span className="text-[10px] font-mono uppercase text-muted-foreground font-bold">
                Practice Recommendation
              </span>
              <p className="text-xs text-foreground leading-relaxed">
                &ldquo;Complete targeted system design simulation on Vector Indexing, Cache Eviction, and Streaming FastAPI responses.&rdquo;
              </p>
            </div>

            {/* Weak Areas */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                <span>Identified Weak Areas:</span>
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-lg border border-amber-500/20 bg-amber-500/10 text-xs text-amber-700 dark:text-amber-300 font-mono">
                  Distributed Vector Indexing
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-amber-500/20 bg-amber-500/10 text-xs text-amber-700 dark:text-amber-300 font-mono">
                  Memory profiling for vLLM &amp; PagedAttention
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-amber-500/20 bg-amber-500/10 text-xs text-amber-700 dark:text-amber-300 font-mono">
                  Asynchronous Event Queues &amp; Celery
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground font-mono">Rubric &amp; Questions Ready</span>

            <button
              onClick={() => handleOpenPrep(primaryTargetOpportunity, "interview preparation")}
              data-testid="interview-practice-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary/90 transition-all cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Start Interview Practice</span>
            </button>
          </div>
        </section>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 7. PROFILE STRENGTH: 6 ITEMS                                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section data-testid="profile-strength-section" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold font-sans font-bold text-foreground flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              <span>Profile Strength</span>
            </h2>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">
              Verified proof across the six essential pillars of technical candidacy.
            </p>
          </div>

          <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20 font-semibold">
            5 / 6 Pillars Fully Verified
          </span>
        </div>

        {/* 6 Profile Strength Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 1. Skills */}
          <div data-testid="profile-strength-skills" className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-muted-foreground">Skills</span>
              <span className="text-primary dark:text-sky-400 font-mono text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified</span>
              </span>
            </div>
            <div className="font-bold text-base text-foreground">8 / 10 Core Verified</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Demonstrated in assessments: Python, PyTorch, FastAPI, Vector Search.
            </p>
          </div>

          {/* 2. Projects */}
          <div data-testid="profile-strength-projects" className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-muted-foreground">Projects</span>
              <span className="text-primary dark:text-sky-400 font-mono text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Demonstrated</span>
              </span>
            </div>
            <div className="font-bold text-base text-foreground">3 Capstones Shipped</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              2 live deployments and 1 active in-progress capstone.
            </p>
          </div>

          {/* 3. GitHub */}
          <div data-testid="profile-strength-github" className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-muted-foreground">GitHub</span>
              <span className="text-primary dark:text-sky-400 font-mono text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Synced</span>
              </span>
            </div>
            <div className="font-bold text-base text-foreground">Connected &amp; Active</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              47 commits in last 30 days. Clean commit hygiene and public repositories.
            </p>
          </div>

          {/* 4. Resume */}
          <div data-testid="profile-strength-resume" className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-muted-foreground">Resume</span>
              <span className="text-primary dark:text-sky-400 font-mono text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>ATS Aligned</span>
              </span>
            </div>
            <div className="font-bold text-base text-foreground">AI Engineer V2.4</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Tailored bullet points derived strictly from verified curriculum proof.
            </p>
          </div>

          {/* 5. Certificates */}
          <div data-testid="profile-strength-certificates" className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-muted-foreground">Certificates</span>
              <span className="text-primary dark:text-sky-400 font-mono text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified</span>
              </span>
            </div>
            <div className="font-bold text-base text-foreground">2 Credentials Verified</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Neural Architecture &amp; Scalable Retrieval Systems credentials on record.
            </p>
          </div>

          {/* 6. Portfolio */}
          <div data-testid="profile-strength-portfolio" className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-muted-foreground">Portfolio</span>
              <span className="text-amber-600 dark:text-amber-400 font-mono text-xs font-bold flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Update Due</span>
              </span>
            </div>
            <div className="font-bold text-base text-foreground">Live &amp; Deployed</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              alexrivera.ai/portfolio · Needs addition of recent RAG benchmark latency data.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 8. CAREER RECOMMENDATIONS (INCLUDES EXACT PROMPT EXAMPLE)           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section data-testid="career-recommendations-section" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold font-sans font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>Career Recommendations</span>
            </h2>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">
              High-impact, actionable steps prioritized by target role hiring rubrics.
            </p>
          </div>

          <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
            Targeted for {targetRole}
          </span>
        </div>

        {/* Primary Recommendation Banner (Exact Prompt Example) */}
        <div
          data-testid="primary-career-recommendation"
          className="p-6 sm:p-8 rounded-3xl border border-primary/30 bg-primary/5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-mono font-bold uppercase">
              <Zap className="w-3 h-3" />
              <span>Priority Recommendation</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              &ldquo;Add one deployed backend project to strengthen your AI Engineer profile.&rdquo;
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Top AI Engineering teams require demonstrated proof of deploying concurrency-safe API services with containerization and retrieval pipelines.
            </p>
          </div>

          <button
            onClick={() => setActiveRecommendationModal("deployed-backend-project")}
            data-testid="view-recommendation-btn"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold tracking-wide shadow-md transition-all cursor-pointer shrink-0"
          >
            <span>View recommendation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Secondary Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase text-muted-foreground font-bold">Interview Drill</div>
              <h4 className="font-bold text-sm text-foreground">
                &ldquo;Simulate Acme Labs Round 2 on Distributed Vector Indexing.&rdquo;
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Rehearse chunk partitioning, HNSW graph construction, and cache invalidation before tomorrow&apos;s screen.
              </p>
            </div>
            <button
              onClick={() => handleOpenPrep(primaryTargetOpportunity, "interview preparation")}
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer self-start"
            >
              <span>View recommendation</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase text-muted-foreground font-bold">Resume Proof</div>
              <h4 className="font-bold text-sm text-foreground">
                &ldquo;Document p95 query latency on 50,000 chunks for RAG Knowledge Assistant.&rdquo;
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Quantified latency metrics dramatically boost ATS score and candidate credibility with hiring managers.
              </p>
            </div>
            <Link
              href="/projects/proj-rag-knowledge-assistant"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 pt-1 self-start"
            >
              <span>View recommendation</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 9. OPPORTUNITY CONNECTION DEMO / PREPARE FOR THIS ROLE              */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section data-testid="opportunity-connection-section" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold font-sans font-bold text-foreground flex items-center gap-2">
              <Compass className="w-5 h-5 text-primary" />
              <span>Target Opportunities Connection</span>
            </h2>
            <p className="text-xs font-mono text-muted-foreground mt-0.5">
              Connect directly to openings. ASCI prepares your skills, resume, project proof, and interview questions without auto-applying.
            </p>
          </div>

          <Link
            href="/opportunities"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>Browse All Marketplace Opportunities</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Opportunity Card Demo */}
        <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase text-primary">Featured Opening</span>
                <span className="text-muted-foreground/40">•</span>
                <span className="text-xs text-muted-foreground font-mono">Verified Employer</span>
              </div>
              <h3 className="text-xl font-bold text-foreground">
                AI Engineer · Acme Labs
              </h3>
              <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">
                Engineer high-performance retrieval and reasoning microservices using Python, FastAPI, and vector databases. Deployed systems handle concurrent inference requests with strict latency constraints.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Python", "FastAPI", "Vector DBs", "Docker", "PyTorch"].map((s) => (
                  <span key={s} className="px-2.5 py-0.5 rounded-lg bg-secondary text-xs font-mono text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Action: Prepare for this role */}
            <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
              <button
                onClick={() => handleOpenPrep(primaryTargetOpportunity, "skill gap")}
                data-testid="prepare-for-this-role-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold shadow-md transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Prepare for this role</span>
              </button>
              <span className="text-[11px] font-mono text-muted-foreground">
                Opens skill gap, resume alignment, project evidence &amp; interview prep
              </span>
            </div>
          </div>

          {/* Strict Non-Auto-Apply Guarantee */}
          <div className="pt-4 border-t border-border flex items-center gap-3 text-xs text-muted-foreground">
            <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <p className="leading-relaxed">
              <strong className="text-foreground">Do not automatically apply:</strong> ASCI never submits applications automatically. We assemble tailored proof and coaching so you can review every detail and apply intentionally on the official platform.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* RECOMMENDATION DETAIL MODAL                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {activeRecommendationModal && (
        <div
          data-testid="recommendation-detail-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in"
        >
          <div className="w-full max-w-2xl rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-primary/10 text-primary">
                  <Zap className="w-4 h-4" />
                </span>
                <h3 className="font-bold text-lg text-foreground">Career Action Blueprint</h3>
              </div>
              <button
                onClick={() => setActiveRecommendationModal(null)}
                className="p-2 rounded-xl border border-border hover:bg-secondary text-muted-foreground text-xs font-mono cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-foreground">
                  &ldquo;Add one deployed backend project to strengthen your AI Engineer profile.&rdquo;
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  Hiring managers for AI Engineering evaluate your ability to take a model from a notebook and deploy it into a production-grade, concurrent service.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-primary/20 bg-primary/5 space-y-2">
                <div className="text-xs font-mono font-bold uppercase text-primary">Recommended Capstone Template</div>
                <div className="font-bold text-sm text-foreground">
                  High-Throughput Vector Ingestion Engine (FastAPI + pgvector + Docker)
                </div>
                <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Asynchronous API endpoints with FastAPI handling batch embeddings.</li>
                  <li>pgvector indexed database with cosine similarity search.</li>
                  <li>Multi-stage Dockerfile deployed with live demonstration endpoint.</li>
                  <li>Locust / k6 benchmark verifying &lt;120ms p95 latency under 100 concurrent requests.</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl border border-border bg-secondary/30 space-y-1 text-xs">
                <div className="font-semibold text-foreground">Impact on Career Readiness:</div>
                <p className="text-muted-foreground leading-relaxed">
                  Closes the #1 missing evidence requirement on your resume and establishes verified proof for systems-focused interview screens like Acme Labs.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
              <button
                onClick={() => setActiveRecommendationModal(null)}
                className="px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-muted-foreground cursor-pointer"
              >
                Close
              </button>
              <Link
                href="/projects"
                className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold shadow-xs"
              >
                Start Capstone in Build Studio →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 4-AREA PREPARATION MODAL (WHEN STUDENT PREPARES FOR AN OPPORTUNITY) */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {isPrepModalOpen && selectedOppForPrep && (
        <OpportunityPrepModal
          opportunity={selectedOppForPrep}
          isOpen={isPrepModalOpen}
          onClose={() => setIsPrepModalOpen(false)}
          initialTab={prepModalInitialTab}
        />
      )}
    </div>
  )
}
