"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import {
  Target,
  Code2,
  FileText,
  FolderGit2,
  Globe,
  Send,
  ChevronRight,
  Compass,
  Sparkles,
} from "lucide-react"
import { CareerRoadmap } from "./career-roadmap"
import { CareerGoalSection } from "./career-goal-section"
import { SkillGapSection } from "./skill-gap-section"
import { ResumeDashboard } from "./resume-dashboard"
import { ProjectsSection } from "./projects-section"
import { PortfolioSection } from "./portfolio-section"
import { ApplicationsSection } from "./applications-section"

export type CareerWorkspaceTab =
  | "goal"
  | "skills"
  | "resume"
  | "projects"
  | "portfolio"
  | "applications"

export interface CareerWorkspaceProps {
  initialTab?: CareerWorkspaceTab
}

export function CareerWorkspace({ initialTab = "goal" }: CareerWorkspaceProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const queryTab = searchParams.get("tab") as CareerWorkspaceTab | null
  const [activeTab, setActiveTab] = useState<CareerWorkspaceTab>(() => {
    if (queryTab && ["goal", "skills", "resume", "projects", "portfolio", "applications"].includes(queryTab)) {
      return queryTab
    }
    // Also handle legacy aliases
    if (queryTab === ("skill-gap" as any)) return "skills"
    return initialTab
  })

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      if (queryTab && ["goal", "skills", "resume", "projects", "portfolio", "applications"].includes(queryTab)) {
        setActiveTab(queryTab)
      } else if (queryTab === ("skill-gap" as any)) {
        setActiveTab("skills")
      }
    })
    return () => { active = false }
  }, [queryTab])

  const handleTabChange = (tabId: CareerWorkspaceTab) => {
    setActiveTab(tabId)
    const params = new URLSearchParams(searchParams.toString())
    params.set("tab", tabId)
    router.replace(`/career?${params.toString()}`, { scroll: false })
  }

  // Handle roadmap step click
  const handleRoadmapStepClick = (stepId: string) => {
    if (stepId === "goal") handleTabChange("goal")
    else if (stepId === "skills") handleTabChange("skills")
    else if (stepId === "projects") handleTabChange("projects")
    else if (stepId === "applications") handleTabChange("applications")
    else if (stepId === "courses") router.push("/learn")
    else if (stepId === "opportunities") router.push("/discover")
    else if (stepId === "career") handleTabChange("goal")
  }

  return (
    <div
      data-testid="career-workspace-root"
      className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8"
    >
      {/* ── 1. BREADCRUMBS & WORKSPACE TITLE ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono mb-1.5">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-semibold">Career Workspace</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary font-bold capitalize">{activeTab}</span>
          </nav>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold text-foreground tracking-tight">
            ASCI Career Operating Workspace
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
            Unified mission control for your target role, skill gaps, ATS resume proofs, capstone repositories, and applications pipeline.
          </p>
        </div>

        {/* Quick Target Role Chip */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="px-4 py-2 rounded-full bg-card border border-border flex items-center gap-3 shadow-xs">
            <div className="p-1.5 rounded-full bg-primary/10 text-primary">
              <Target className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground font-mono uppercase">Target</div>
              <div className="text-xs font-bold text-foreground font-mono">AI Engineer (68% Ready)</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. VISUAL CAREER ROADMAP (GOAL -> SKILLS -> COURSES -> PROJECTS -> OPPORTUNITIES -> APPLICATIONS -> CAREER) ── */}
      <section>
        <CareerRoadmap
          activeStepId={activeTab === "skills" ? "skills" : activeTab === "projects" ? "projects" : activeTab === "applications" ? "applications" : "goal"}
          onStepClick={handleRoadmapStepClick}
        />
      </section>

      {/* ── 3. WORKSPACE SUB-NAVIGATION TABS ── */}
      <div className="flex items-center gap-2 p-1.5 rounded-full bg-card border border-border w-full sm:w-fit overflow-x-auto scrollbar-none shadow-2xs">
        <button
          type="button"
          onClick={() => handleTabChange("goal")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "goal"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Target className={`h-4 w-4 ${activeTab === "goal" ? "text-white" : "text-rose-500"}`} />
          <span>Career Goal</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("skills")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "skills"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Code2 className={`h-4 w-4 ${activeTab === "skills" ? "text-white" : "text-amber-500"}`} />
          <span>Skills</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("resume")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "resume"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileText className={`h-4 w-4 ${activeTab === "resume" ? "text-white" : "text-sky-500"}`} />
          <span>Resume</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("projects")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "projects"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FolderGit2 className={`h-4 w-4 ${activeTab === "projects" ? "text-white" : "text-purple-500"}`} />
          <span>Projects</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("portfolio")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "portfolio"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Globe className={`h-4 w-4 ${activeTab === "portfolio" ? "text-white" : "text-primary"}`} />
          <span>Portfolio</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("applications")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "applications"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Send className={`h-4 w-4 ${activeTab === "applications" ? "text-white" : "text-primary"}`} />
          <span>Applications</span>
        </button>
      </div>

      {/* ── 4. WORKSPACE CONTENT PANELS ── */}
      <div className="pt-2">
        {activeTab === "goal" && <CareerGoalSection />}
        {activeTab === "skills" && <SkillGapSection />}
        {activeTab === "resume" && <ResumeDashboard />}
        {activeTab === "projects" && <ProjectsSection />}
        {activeTab === "portfolio" && <PortfolioSection />}
        {activeTab === "applications" && <ApplicationsSection />}
      </div>
    </div>
  )
}
