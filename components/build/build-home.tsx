"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  FolderGit2,
  Clock,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  Layers,
  Code2,
  ExternalLink,
  Terminal,
  Github,
  Globe,
  Sparkles,
  Check,
  Copy,
  Briefcase,
  AlertCircle,
  FileCode,
  RotateCcw,
  Search,
  Filter,
  Plus,
  Play,
  FileCheck,
} from "lucide-react"
import { ProjectCard } from "@/components/cards/project-card"
import { GUIDED_PROJECTS, type GuidedProject } from "@/lib/projects-data"
import { BrandIcon } from "@/components/ui/brand-icon"
import { detectTechIcon } from "@/components/cards/course-card"

interface BuildHomeProps {
  initialProjects?: GuidedProject[]
  defaultEmptyState?: boolean
  embedded?: boolean
}

export function BuildHome({
  initialProjects = GUIDED_PROJECTS,
  defaultEmptyState = false,
  embedded = false,
}: BuildHomeProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [myProjectsTab, setMyProjectsTab] = useState<"all" | "in-progress" | "completed">("all")
  const [showEmptyStateDemo, setShowEmptyStateDemo] = useState(defaultEmptyState)
  const [copiedBulletIdx, setCopiedBulletIdx] = useState<number | null>(null)

  // 1. Active In-Progress Project
  const inProgressProject = useMemo(() => {
    return initialProjects.find((p) => p.slug === "rag-knowledge-assistant") || initialProjects[0]
  }, [initialProjects])

  // 2. Recommended Projects (Filtered & prioritized with why explanation)
  const recommendedProjects = useMemo(() => {
    return initialProjects.filter(
      (p) =>
        p.slug === "rag-knowledge-assistant" ||
        p.slug === "high-throughput-api-gateway" ||
        p.slug === "build-a-job-portal"
    )
  }, [initialProjects])

  // 3. 2-Hour Quick Starter Project for Empty State
  const quickStarterProject = useMemo(() => {
    return (
      initialProjects.find((p) => p.quickStart || p.estimatedHours?.includes("2 hour")) ||
      initialProjects[initialProjects.length - 1]
    )
  }, [initialProjects])

  // 4. My Projects list
  const userProjects = useMemo(() => {
    if (showEmptyStateDemo) return []

    return [
      {
        project: inProgressProject,
        status: "in-progress" as const,
        progress: 60,
        currentMilestone: "Milestone 3: Grounded Generation & Streaming API",
        timeSpent: "3.5 hours",
        repoUrl: "https://github.com/scholar/rag-assistant",
        demoUrl: "https://rag-assistant-demo.asci.app",
        proofToken: "ASCI-EVID-RAG-2026-X89",
      },
      {
        project: initialProjects.find((p) => p.slug === "build-a-job-portal") || initialProjects[1],
        status: "completed" as const,
        progress: 100,
        currentMilestone: "Verified Capstone Proof Issued",
        timeSpent: "5 hours",
        repoUrl: "https://github.com/scholar/job-portal-platform",
        demoUrl: "https://job-portal-demo.asci.app",
        proofToken: "ASCI-EVID-JOB-PORTAL-V42",
      },
    ]
  }, [showEmptyStateDemo, inProgressProject, initialProjects])

  const filteredMyProjects = useMemo(() => {
    if (myProjectsTab === "all") return userProjects
    return userProjects.filter((p) => p.status === myProjectsTab)
  }, [userProjects, myProjectsTab])

  const handleCopyBullet = (bullet: string, idx: number) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(bullet)
      setCopiedBulletIdx(idx)
      setTimeout(() => setCopiedBulletIdx(null), 2000)
    }
  }

  return (
    <div className={embedded ? "text-foreground" : "min-h-screen bg-white text-[#0F172A] py-8 sm:py-10"}>
      <div className={embedded ? "space-y-10" : "max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10"}>
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
          <Link href={embedded ? "/dashboard" : "/"} className="hover:text-foreground transition-colors">
            {embedded ? "Dashboard" : "Home"}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-semibold">Projects</span>
        </nav>

        {/* ═══════════════════════════════════════════════════════════════
            TOP HEADER:
            Build Experience Command Center
            "Turn what you learn into verified portfolio evidence."
        ═══════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-secondary text-primary border border-border">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>GUIDED PROJECTS</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Projects
            </h1>
            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
              Create real software, don&apos;t just consume courses. Every guided capstone compiles into verified GitHub repositories, live deployments, and recruiter-ready portfolio proof.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Mode Switcher for Testing Empty State */}
            <button
              type="button"
              onClick={() => setShowEmptyStateDemo(!showEmptyStateDemo)}
              className="text-xs font-mono px-3 py-2 rounded-xl border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              title="Toggle between active builder and first-time scholar empty state"
            >
              {showEmptyStateDemo ? "Switch to: Active Builder" : "Switch to: Empty State"}
            </button>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-xs font-semibold text-foreground transition-colors font-mono shrink-0"
            >
              <Award className="h-4 w-4 text-primary" />
              <span className="hidden sm:inline">My Portfolio</span>
              <span>(Public)</span>
            </Link>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 1: CONTINUE BUILDING
        ═══════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="continue-building-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <RotateCcw className="h-3.5 w-3.5" />
                WORKSPACE STATE
              </span>
              <h2 id="continue-building-heading" className="text-xl sm:text-2xl font-sans font-bold text-foreground">
                Continue Building
              </h2>
            </div>
          </div>

          {!showEmptyStateDemo && inProgressProject ? (
            <div className="p-6 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card space-y-4 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    IN PROGRESS
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-secondary text-primary border border-border font-bold">
                    {inProgressProject.difficulty}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-secondary text-foreground border border-border font-semibold">
                    {inProgressProject.estimatedHours}
                  </span>
                </div>

                <div className="text-xs font-mono text-primary font-semibold flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>Career relevance: {inProgressProject.careerRelevance || "AI Engineer"}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-sans font-bold text-2xl font-bold text-foreground">
                  {inProgressProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
                  {inProgressProject.tagline}
                </p>
                <div className="text-xs font-mono text-muted-foreground pt-1">
                  Skills: <span className="text-foreground font-semibold">{inProgressProject.skills.join(" · ")}</span>
                </div>
              </div>

              {/* Milestone Progress Bar */}
              <div className="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-foreground font-bold">Progress: 60%</span>
                  <span className="text-muted-foreground">Milestone 2 of 3 Complete</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: "60%" }} />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pt-0.5">
                  <span>Next: Grounded Generation &amp; Streaming API</span>
                  <span>~2.5 hours remaining</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href={`/projects/${inProgressProject.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-[#EA5300] font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                >
                  <span>Continue Building</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/projects/${inProgressProject.slug}#submission`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-xs transition-colors"
                >
                  <span>Submit Proof Artifacts</span>
                  <FileCheck className="h-3.5 w-3.5 text-primary" />
                </Link>
              </div>
            </div>
          ) : (
            /* EMPTY STATE FOR CONTINUE BUILDING */
            <div className="rounded-2xl border border-dashed border-border bg-card p-8 sm:p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary border border-border flex items-center justify-center mx-auto text-muted-foreground">
                <FolderGit2 className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-xl font-bold text-foreground">
                  You haven&apos;t built a project yet.
                </h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Recommended: <span className="text-foreground font-semibold">&ldquo;Build your first 2-hour project.&rdquo;</span>
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href={`/projects/${quickStarterProject.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-[#EA5300] font-semibold text-xs transition-all cursor-pointer"
                >
                  <span>Start</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 2: RECOMMENDED PROJECTS
            Includes explicit "Explain why" rationale
        ═══════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="recommended-projects-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-border pb-3">
            <div className="space-y-0.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                PORTFOLIO TARGETING
              </span>
              <h2 id="recommended-projects-heading" className="text-xl sm:text-2xl font-sans font-bold text-foreground">
                Recommended Projects
              </h2>
            </div>
            <p className="text-xs text-muted-foreground max-w-md">
              Targeted capstones selected based on your completed lessons, career goal readiness, and missing recruiter proof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                slug={project.slug}
                title={project.title}
                difficulty={project.difficulty}
                estimatedHours={project.estimatedHours}
                skills={project.skills}
                technologies={project.technologies}
                careerRelevance={project.careerRelevance || "AI Engineer"}
                whyRecommended={
                  project.whyRecommended ||
                  "You've completed RAG fundamentals and need portfolio evidence."
                }
                actionLabel="Start"
              />
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 3: MY PROJECTS
            Filterable list of student projects with empty state handling
        ═══════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="my-projects-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
            <div className="space-y-0.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <FolderGit2 className="h-3.5 w-3.5 text-primary" />
                PERSONAL WORKSPACE
              </span>
              <h2 id="my-projects-heading" className="text-xl sm:text-2xl font-sans font-bold text-foreground">
                My Projects
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-secondary/40 p-1 rounded-xl border border-border">
              {(["all", "in-progress", "completed"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMyProjectsTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold capitalize transition-all cursor-pointer ${
                    myProjectsTab === tab
                      ? "bg-card text-foreground border border-border"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab === "all" ? "All Projects" : tab.replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          {filteredMyProjects.length > 0 ? (
            <div className="space-y-3">
              {filteredMyProjects.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary/40 transition-all"
                >
                  <div className="space-y-1.5 min-w-0 max-w-2xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-base text-foreground truncate">
                        {item.project.title}
                      </h3>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold border ${
                          item.status === "completed"
                            ? "bg-primary/10 text-primary dark:text-sky-400 border-primary/20"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                        }`}
                      >
                        {item.status === "completed" ? "✓ Verified Proof" : "In Progress (60%)"}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        • {item.project.estimatedHours}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground font-mono truncate">
                      Skills: {item.project.skills.join(" · ")}
                    </p>

                    <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground pt-1">
                      <span className="text-foreground font-medium">{item.currentMilestone}</span>
                      <span>•</span>
                      <span>Time logged: {item.timeSpent}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
                      title="View GitHub Repository"
                      aria-label="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
                      title="View Live Demo"
                      aria-label="View Live Demo"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                    <Link
                      href={`/projects/${item.project.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-[#EA5300] text-xs font-semibold transition-all cursor-pointer"
                    >
                      <span>{item.status === "completed" ? "View Proof" : "Continue"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* EXACT REQUIRED EMPTY STATE */
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center space-y-3">
              <FolderGit2 className="h-10 w-10 text-muted-foreground mx-auto opacity-60" />
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-lg font-bold text-foreground">
                  You haven&apos;t built a project yet.
                </h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Recommended: <span className="text-foreground font-semibold">&ldquo;Build your first 2-hour project.&rdquo;</span>
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href={`/projects/${quickStarterProject.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-[#EA5300] font-semibold text-xs transition-all cursor-pointer"
                >
                  <span>Start</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 4: PORTFOLIO & VERIFIABLE PROOF
            Demonstrates how project proof feeds resume, portfolio, ASCI profile
        ═══════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="portfolio-evidence-heading" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-border pb-3">
            <div className="space-y-0.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5" />
                PORTFOLIO
              </span>
              <h2 id="portfolio-evidence-heading" className="text-xl sm:text-2xl font-sans font-bold text-foreground">
                Verifiable Project Proof
              </h2>
            </div>
            <p className="text-xs text-muted-foreground max-w-md">
              Every completed capstone compiles into cryptographically signed proof that automatically feeds your resume, portfolio, and ASCI profile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Feed 1: Resume */}
            <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <FileCode className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-primary font-bold">
                  RESUME FEED
                </span>
              </div>
              <h3 className="font-bold text-sm text-foreground">Verified Resume Bullets</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Export ATS-tested, STAR-formatted achievement bullets with quantified performance metrics directly into your resume.
              </p>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-[11px] font-mono text-muted-foreground line-clamp-2">
                &ldquo;Architected production RAG Knowledge Assistant indexing 15,000+ docs with 92% groundedness...&rdquo;
              </div>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline font-semibold"
              >
                <span>View in Resume Optimizer</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Feed 2: Portfolio */}
            <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-primary font-bold">
                  PORTFOLIO FEED
                </span>
              </div>
              <h3 className="font-bold text-sm text-foreground">Public Scholar Showcase</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Publish a recruiter-ready project page with interactive architecture diagrams, live demo embeddings, and GitHub verification.
              </p>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-[11px] font-mono text-muted-foreground flex items-center justify-between">
                <span>asci.academy/u/student</span>
                <span className="text-primary font-bold">LIVE</span>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline font-semibold"
              >
                <span>View Public Showcase</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Feed 3: ASCI Profile */}
            <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-primary font-bold">
                  PROFILE EVIDENCE
                </span>
              </div>
              <h3 className="font-bold text-sm text-foreground">Cryptographic Skill Proof</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Project proof tokens validate 35% of your ASCI Career Readiness score, unlocking direct recruiter recommendations.
              </p>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-[11px] font-mono text-foreground font-semibold flex items-center justify-between">
                <span>ASCI-EVID-RAG-2026</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
              </div>
              <Link
                href="/profile"
                className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline font-semibold"
              >
                <span>Inspect Verified Profile</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
