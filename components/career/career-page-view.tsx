"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import {
  Compass,
  FileText,
  Target,
  Zap,
  FolderGit2,
  Globe,
  Sparkles,
  Users,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Award,
} from "lucide-react"
import { CareerCommandCenter } from "@/components/career/career-command-center"
import { DashboardResumeAts } from "@/components/dashboard/dashboard-resume-ats"
import { CareerGoalEngineView } from "@/components/career/career-goal-engine-view"
import { GUIDED_PROJECTS } from "@/lib/projects-data"
import { ProjectCard } from "@/components/cards/project-card"
import { Badge } from "@/components/ui/badge"
import type { GoalGapAnalysisResult, TargetRoleDefinition } from "@/lib/career-goal-engine/types"

export type CareerTabId =
  | "overview"
  | "resume"
  | "goal"
  | "skill-gap"
  | "projects"
  | "portfolio"
  | "mock-interviews"
  | "mentorship"

interface CareerPageViewProps {
  initialTab?: CareerTabId
  goalAnalysis?: GoalGapAnalysisResult
  targetRoles?: TargetRoleDefinition[]
  isAuthenticated?: boolean
  hasResume?: boolean
}

export function CareerPageView({
  initialTab = "overview",
  goalAnalysis,
  targetRoles,
  isAuthenticated,
  hasResume,
}: CareerPageViewProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const queryTab = searchParams.get("tab") as CareerTabId | null
  const [activeTab, setActiveTab] = useState<CareerTabId>(
    queryTab &&
      [
        "overview",
        "resume",
        "goal",
        "skill-gap",
        "projects",
        "portfolio",
        "mock-interviews",
        "mentorship",
      ].includes(queryTab)
      ? queryTab
      : initialTab
  )

  useEffect(() => {
    if (
      queryTab &&
      [
        "overview",
        "resume",
        "goal",
        "skill-gap",
        "projects",
        "portfolio",
        "mock-interviews",
        "mentorship",
      ].includes(queryTab)
    ) {
      let active = true
      queueMicrotask(() => { if (active) setActiveTab(queryTab) })
      return () => { active = false }
    }
  }, [queryTab])

  const handleTabChange = (tabId: CareerTabId) => {
    setActiveTab(tabId)
    const params = new URLSearchParams(searchParams.toString())
    params.set("tab", tabId)
    router.replace(`/career?${params.toString()}`, { scroll: false })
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
            <span className="text-foreground font-semibold">Career</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary font-bold capitalize">{activeTab.replace("-", " ")}</span>
          </nav>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold font-normal text-foreground tracking-tight">
            Career Operating System
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
            Evidence-calibrated tracking of your skills, project proofs, ATS resume alignment, mock interviews, and mentorship.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/applications"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold shadow-2xs transition-colors"
          >
            <span>Applications Tracker</span>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
          </Link>
        </div>
      </div>

      {/* ── 2. SUB-NAVIGATION TABS (CANONICAL CAREER SUB-AREAS) ── */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-secondary/60 border border-border w-full overflow-x-auto scrollbar-none">
        <button
          type="button"
          onClick={() => handleTabChange("overview")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "overview"
              ? "bg-card text-foreground shadow-xs border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Compass className="h-4 w-4 text-primary" />
          <span>Readiness Overview</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("resume")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "resume"
              ? "bg-card text-foreground shadow-xs border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileText className="h-4 w-4 text-sky-500" />
          <span>Resume &amp; ATS</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("goal")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "goal"
              ? "bg-card text-foreground shadow-xs border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Target className="h-4 w-4 text-rose-500" />
          <span>Career Goal</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("skill-gap")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "skill-gap"
              ? "bg-card text-foreground shadow-xs border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Zap className="h-4 w-4 text-amber-500" />
          <span>Skill Gap</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("projects")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "projects"
              ? "bg-card text-foreground shadow-xs border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FolderGit2 className="h-4 w-4 text-purple-500" />
          <span>Projects</span>
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono">
            {GUIDED_PROJECTS.length}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("portfolio")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "portfolio"
              ? "bg-card text-foreground shadow-xs border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Globe className="h-4 w-4 text-primary" />
          <span>Portfolio</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("mock-interviews")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "mock-interviews"
              ? "bg-card text-foreground shadow-xs border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Sparkles className="h-4 w-4 text-indigo-500" />
          <span>Mock Interviews</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("mentorship")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "mentorship"
              ? "bg-card text-foreground shadow-xs border border-border"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Users className="h-4 w-4 text-teal-500" />
          <span>Mentorship</span>
        </button>
      </div>

      {/* ── 3. SUB-VIEW PANELS ── */}
      <div>
        {activeTab === "overview" && <CareerCommandCenter />}

        {activeTab === "resume" && (
          <div className="space-y-6">
            <DashboardResumeAts />
          </div>
        )}

        {activeTab === "goal" && (
          <div className="space-y-6">
            {goalAnalysis && targetRoles && targetRoles.length > 0 ? (
              <CareerGoalEngineView
                initialAnalysis={goalAnalysis}
                targetRoles={targetRoles}
                isAuthenticated={isAuthenticated ?? true}
                hasResume={hasResume ?? true}
              />
            ) : (
              <div className="p-8 rounded-3xl border border-border bg-card text-center space-y-4">
                <Target className="h-10 w-10 text-primary mx-auto" />
                <h3 className="text-xl font-bold font-sans font-bold text-foreground">ASCI Goal Engine</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Evaluate your profile readiness against verified industry benchmarks and build your career pipeline.
                </p>
                <Link
                  href="/career/goal-engine"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <span>Launch Dedicated Goal Engine</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        )}

        {activeTab === "skill-gap" && (
          <div className="space-y-8">
            <div className="p-6 rounded-3xl border border-border bg-card space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
                <div>
                  <h2 className="text-xl font-bold font-sans font-bold text-foreground flex items-center gap-2">
                    <Zap className="h-5 w-5 text-amber-500" />
                    <span>Target Role Skill Gap Analysis</span>
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Evaluated against industry benchmarks for: <span className="text-primary font-bold">AI Systems Engineer</span>
                  </p>
                </div>
                <div className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary dark:text-sky-400 font-bold border border-primary/20">
                  Readiness: 78% (Tier-1 Qualified)
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-secondary/50 border border-border/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">Verified Competencies (8)</span>
                    <span className="text-xs text-primary font-bold font-mono">100% Proven</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {["Python", "FastAPI", "Docker", "PyTorch", "Transformers", "SQL", "Git", "REST APIs"].map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-md bg-card border border-border text-[11px] font-mono text-foreground">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">Missing Target Skills (2)</span>
                    <span className="text-xs text-amber-600 dark:text-amber-400 font-bold font-mono">Action Needed</span>
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-foreground">vLLM Inference Optimization</div>
                        <div className="text-[11px] text-muted-foreground">Required for 94% of AI Systems roles</div>
                      </div>
                      <Link
                        href="/learn?tab=courses"
                        className="text-xs text-primary font-semibold hover:underline"
                      >
                        Enroll Track →
                      </Link>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1 border-t border-border/40">
                      <div>
                        <div className="font-semibold text-foreground">Distributed Caching with Redis</div>
                        <div className="text-[11px] text-muted-foreground">Reduces vector retrieval latency</div>
                      </div>
                      <Link
                        href="/learn?tab=courses"
                        className="text-xs text-primary font-semibold hover:underline"
                      >
                        Enroll Track →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
              <div>
                <h2 className="text-xl font-bold font-sans font-bold text-foreground">
                  Guided Production Capstones
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Build production software to eliminate resume rejection and verify real engineering capability.
                </p>
              </div>
              <Badge variant="outline" className="w-fit font-mono text-xs">
                {GUIDED_PROJECTS.length} Capstones Available
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {GUIDED_PROJECTS.map((proj) => (
                <ProjectCard
                  key={proj.id}
                  id={proj.id}
                  slug={proj.slug}
                  title={proj.title}
                  description={proj.tagline || proj.problemStatement}
                  category={proj.category}
                  difficulty={proj.difficulty}
                  estimatedHours={proj.estimatedHours}
                  technologies={proj.technologies}
                  milestonesCount={proj.milestones?.length || 3}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === "portfolio" && (
          <div className="space-y-6">
            <div className="p-8 rounded-3xl border border-border bg-card text-center space-y-4 max-w-xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <Globe className="h-7 w-7" />
              </div>
              <h2 className="text-xl font-bold font-sans font-bold text-foreground">
                Your Public Engineering Portfolio
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Showcase your cryptographic certificates, deployed guided projects, and verified coding streaks to recruiters with a single clean URL.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <Link
                  href="/profile"
                  className="px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold shadow-xs"
                >
                  Edit Portfolio Profile
                </Link>
                <Link
                  href="/portfolio"
                  className="px-4 py-2 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold"
                >
                  View Public Preview
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === "mock-interviews" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-border bg-card space-y-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">AI Technical Interview Simulation</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Interactive real-time interview simulator covering data structures, algorithm optimization, and systems architecture.
                </p>
                <Link
                  href="/dsa"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[9px] bg-[#0D6EFD] text-white hover:bg-[#0B5ED7] text-xs font-semibold shadow-xs"
                >
                  <span>Launch Technical Simulator</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card space-y-4">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-500 flex items-center justify-center">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">FAANG Staff Engineer Mock Interview</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  1-on-1 private video interview with senior engineers from Google, Amazon, and Microsoft with comprehensive written rubric scorecards.
                </p>
                <button
                  type="button"
                  onClick={() => handleTabChange("mentorship")}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold cursor-pointer"
                >
                  <span>Browse Senior Mentors</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "mentorship" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  name: "Siddharth Rao",
                  title: "Staff Systems Engineer at Uber",
                  expertise: ["Distributed Systems", "Go", "High-Throughput APIs"],
                  experience: "11 yrs experience",
                  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop",
                },
                {
                  name: "Dr. Rachel Zhang",
                  title: "Principal ML Research Engineer",
                  expertise: ["LLM Inference", "PyTorch", "Model Evaluation"],
                  experience: "8 yrs experience",
                  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop",
                },
                {
                  name: "Karan Singhal",
                  title: "Engineering Manager at Razorpay",
                  expertise: ["Fintech Architecture", "PostgreSQL", "Kafka"],
                  experience: "9 yrs experience",
                  avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
                },
              ].map((m) => (
                <div
                  key={m.name}
                  className="p-5 rounded-2xl border border-border bg-card shadow-2xs hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-12 h-12 rounded-full object-cover border border-border"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-foreground">{m.name}</h4>
                        <p className="text-xs text-muted-foreground">{m.title}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {m.expertise.map((exp) => (
                        <span key={exp} className="px-2 py-0.5 rounded-md bg-secondary text-foreground text-[10px] font-mono">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground font-mono">{m.experience}</span>
                    <button
                      type="button"
                      className="px-3 py-1.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold shadow-2xs cursor-pointer"
                    >
                      Book Session
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
