"use client"

import { useState, useMemo, useTransition } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Compass,
  Target,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  BookOpen,
  Award,
  Layers,
  Search,
  ExternalLink,
  ChevronRight,
  Briefcase,
  Terminal,
  Cpu,
  Database,
  Cloud,
  FileCheck,
  RefreshCw,
  Info,
  Flame,
  BookmarkCheck,
  FileText,
} from "lucide-react"
import { toast } from "sonner"
import type {
  GoalGapAnalysisResult,
  TargetRoleDefinition,
  SkillGapEvaluation,
  GoalPipelineStep,
} from "@/lib/career-goal-engine/types"
import { normalizeSkillToCanonical, getHierarchicalTaxonomy } from "@/lib/career-goal-engine/taxonomy"
import { analyzeGoalGap } from "@/lib/career-goal-engine/gap-analyzer"
import { setTargetRoleAction } from "@/app/actions/career-goal-engine"

interface CareerGoalEngineViewProps {
  initialAnalysis: GoalGapAnalysisResult
  targetRoles: TargetRoleDefinition[]
  isAuthenticated: boolean
  hasResume: boolean
}

// Preset demonstration candidate matching the user prompt's exact scenario
const PROMPT_DEMO_CANDIDATE = {
  skills: ["Python", "Git", "APIs", "Machine Learning", "PyTorch"],
  tools: ["Git", "Postman", "VS Code"],
  technologies: ["REST APIs", "Python 3"],
  projects: [
    {
      title: "Full-Stack API Gateway",
      description: "Engineered scalable REST APIs with Python and Git version control.",
      technologies: ["Python", "APIs", "Git"],
      impact: "Handled 10k requests/min with automated CI/CD.",
    },
  ],
  experience: [
    {
      company: "InnovateTech",
      role: "Backend Intern",
      responsibilities: ["Developed core Python microservices and Git workflows."],
      technologies: ["Python", "Git", "APIs"],
    },
  ],
  certifications: [
    {
      title: "Foundations of Python Programming",
      issuer: "ASCI Academy",
    },
  ],
}

export function CareerGoalEngineView({
  initialAnalysis,
  targetRoles,
  isAuthenticated,
  hasResume,
}: CareerGoalEngineViewProps) {
  const [selectedRoleSlug, setSelectedRoleSlug] = useState<string>(
    initialAnalysis.role.slug || targetRoles[0]?.slug || "ai-engineer"
  )
  const [activeAnalysis, setActiveAnalysis] = useState<GoalGapAnalysisResult>(initialAnalysis)
  const [isDemoActive, setIsDemoActive] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [activeTab, setActiveTab] = useState<"gap" | "pipeline" | "role_details" | "taxonomy">("gap")
  const [taxonomySearch, setTaxonomySearch] = useState("")

  // Current selected role definition
  const currentRole = useMemo(() => {
    return targetRoles.find((r) => r.slug === selectedRoleSlug) || targetRoles[0]
  }, [selectedRoleSlug, targetRoles])

  // Recalculate or switch role
  const handleSelectRole = (slug: string) => {
    setSelectedRoleSlug(slug)
    const target = targetRoles.find((r) => r.slug === slug) || targetRoles[0]
    if (isDemoActive) {
      setActiveAnalysis(analyzeGoalGap(target, PROMPT_DEMO_CANDIDATE))
    } else {
      // Re-run with user's baseline
      setActiveAnalysis(analyzeGoalGap(target, null))
    }
  }

  // Toggle prompt demo profile
  const handleToggleDemo = () => {
    if (!isDemoActive) {
      setIsDemoActive(true)
      const target = targetRoles.find((r) => r.slug === selectedRoleSlug) || targetRoles[0]
      const demoResult = analyzeGoalGap(target, PROMPT_DEMO_CANDIDATE)
      setActiveAnalysis(demoResult)
      toast.info("Loaded AI Engineer candidate profile", {
        description: "Showcasing Strong (Python, Git, APIs), Developing (ML, PyTorch), and Not Demonstrated tiers.",
      })
    } else {
      setIsDemoActive(false)
      const target = targetRoles.find((r) => r.slug === selectedRoleSlug) || targetRoles[0]
      setActiveAnalysis(analyzeGoalGap(target, null))
      toast.info("Reset to default profile state")
    }
  }

  // Save selected role to profile
  const handleSaveTargetRole = () => {
    startTransition(async () => {
      try {
        const res = await setTargetRoleAction(currentRole.slug)
        if (res.success) {
          toast.success(`Target role set to ${currentRole.role}`, {
            description: "Your ASCI recommendations and opportunities are now aligned.",
          })
        } else {
          toast.error(res.error || "Failed to update target role")
        }
      } catch (err: any) {
        toast.error(err.message || "An error occurred")
      }
    })
  }

  // Live taxonomy search & alias normalization tester
  const liveNormalization = useMemo(() => {
    if (!taxonomySearch.trim()) return null
    return normalizeSkillToCanonical(taxonomySearch.trim())
  }, [taxonomySearch])

  const fullTaxonomy = useMemo(() => getHierarchicalTaxonomy(), [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/5 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-primary/5 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              ASCI
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <Link href="/career" className="hover:text-foreground transition-colors">
              Career Ecosystem
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <span className="text-primary font-semibold">Skills &amp; Goal Engine</span>
          </nav>

          {/* Demo preset switch button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleDemo}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all cursor-pointer border ${
                isDemoActive
                  ? "bg-primary text-primary-foreground border-primary shadow-sm font-semibold"
                  : "bg-secondary text-muted-foreground border-border hover:bg-secondary/80 hover:text-foreground"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isDemoActive ? "Prompt Demo Active (AI Engineer)" : "Load Demonstration Profile"}</span>
            </button>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleSaveTargetRole}
                disabled={isPending}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-50"
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>{isPending ? "Saving..." : "Set as Target Goal"}</span>
              </button>
            ) : (
              <Link
                href="/login?next=/career/goal-engine"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold shadow-sm transition-all cursor-pointer"
              >
                <span>Sign in to Sync</span>
              </Link>
            )}
          </div>
        </div>

        {/* Hero Section */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase bg-primary/10 border border-primary/20 text-primary">
            <Compass className="w-3.5 h-3.5" />
            <span>Autonomous Career Intelligence</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-foreground leading-tight">
                ASCI Skills &amp; Career Goal Engine
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
                Align your aspirations with verified role blueprints. Compare candidate profiles against canonical
                taxonomies to identify readiness, uncover non-demonstrated capabilities, and bridge gaps with certified
                curriculum.
              </p>
            </div>

            {/* Status overview pill */}
            <div className="flex items-center gap-4 bg-card border border-border rounded-2xl p-4 shadow-sm shrink-0">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Target Role</span>
                <div className="text-base font-sans font-semibold text-foreground">{currentRole.role}</div>
                <div className="text-xs font-mono text-primary font-bold">{currentRole.salaryBenchmark}</div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div className="space-y-0.5 text-right">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Profile Readiness</span>
                <div className="text-2xl font-sans font-bold text-foreground">
                  {activeAnalysis.readinessScore}%
                </div>
                <div className="text-[10px] font-mono text-muted-foreground">
                  {activeAnalysis.summary.strongCount} Strong • {activeAnalysis.summary.notDemonstratedCount} Missing
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Target Role Selector Pills */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Select Your Target Career Goal:
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {targetRoles.map((r) => {
              const active = r.slug === selectedRoleSlug
              return (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => handleSelectRole(r.slug)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                    active
                      ? "bg-primary text-primary-foreground border-primary shadow-sm font-semibold"
                      : "bg-secondary border-border text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                  }`}
                >
                  <span className="font-semibold">{r.role}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Non-judgmental Framing Disclaimer */}
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs leading-relaxed text-foreground">
            <span className="font-semibold text-primary uppercase tracking-wider font-mono text-[10px] block">
              Ethical Profile Analysis Policy
            </span>
            <p>
              {activeAnalysis.disclaimer} Items labeled{" "}
              <strong className="underline decoration-primary font-medium">
                &ldquo;Not demonstrated in your current profile&rdquo;
              </strong>{" "}
              simply signify that ASCI did not detect explicit evidence in your uploaded resume or projects. This is not
              an evaluation of your intrinsic capability.
            </p>
          </div>
        </div>

        {/* View Tabs */}
        <div className="flex items-center gap-2 border-b border-border pb-3 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab("gap")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "gap"
                ? "bg-primary text-primary-foreground shadow-sm font-bold"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-border"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Goal Gap Evaluation</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("pipeline")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "pipeline"
                ? "bg-primary text-primary-foreground shadow-sm font-bold"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-border"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Goal → Gap → Learning Pipeline</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("role_details")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "role_details"
                ? "bg-primary text-primary-foreground shadow-sm font-bold"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-border"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Role Blueprint &amp; Archetypes</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("taxonomy")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "taxonomy"
                ? "bg-primary text-primary-foreground shadow-sm font-bold"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-border"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Skill Taxonomy &amp; Aliases</span>
          </button>
        </div>

        {/* ══════════════════════════════════════════════════════════════════════
            TAB 1: GOAL GAP EVALUATION (Strong, Developing, Not Demonstrated)
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "gap" && (
          <div className="space-y-8">
            {/* 3 Bento Cards for Tiers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* TIER 1: STRONG */}
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-sans font-bold text-lg font-semibold text-foreground">Strong</h3>
                      <p className="text-[11px] font-mono text-muted-foreground">Backed by Project or Work Proof</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20">
                    {activeAnalysis.tiers.strong.length}
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  {activeAnalysis.tiers.strong.length > 0 ? (
                    activeAnalysis.tiers.strong.map((item) => (
                      <div
                        key={item.skill}
                        className="rounded-2xl border border-border bg-secondary/30 p-3.5 space-y-1.5 transition-all hover:border-primary/40"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-foreground">{item.canonicalSkill}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                            {item.category}
                          </span>
                        </div>
                        {item.evidence && item.evidence.length > 0 && (
                          <div className="text-[11px] text-muted-foreground font-sans space-y-0.5 pt-1">
                            {item.evidence.slice(0, 2).map((ev, i) => (
                              <div key={i} className="flex items-center gap-1.5 text-muted-foreground font-mono text-[10px]">
                                <FileCheck className="w-3 h-3 text-primary shrink-0" />
                                <span className="truncate">{ev.detail}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-xs text-muted-foreground font-mono">
                      No strong skills detected yet. Upload a resume or add projects to prove capabilities.
                    </div>
                  )}
                </div>
              </div>

              {/* TIER 2: DEVELOPING */}
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <Flame className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-sans font-bold text-lg font-semibold text-foreground">Developing</h3>
                      <p className="text-[11px] font-mono text-muted-foreground">Listed, awaiting practical capstone proof</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20">
                    {activeAnalysis.tiers.developing.length}
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  {activeAnalysis.tiers.developing.length > 0 ? (
                    activeAnalysis.tiers.developing.map((item) => (
                      <div
                        key={item.skill}
                        className="rounded-2xl border border-border bg-secondary/30 p-3.5 space-y-2 transition-all hover:border-primary/40"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-foreground">{item.canonicalSkill}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed font-sans">
                          {item.proofRequirement}
                        </p>
                        {item.recommendedCourse && (
                          <Link
                            href={item.recommendedCourse.enrollUrl}
                            className="inline-flex items-center gap-1.5 text-[11px] text-primary hover:underline font-mono pt-1"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>Recommended: {item.recommendedCourse.title}</span>
                          </Link>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-xs text-muted-foreground font-mono">
                      No skills currently in the developing tier.
                    </div>
                  )}
                </div>
              </div>

              {/* TIER 3: NOT DEMONSTRATED IN CURRENT PROFILE */}
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-secondary text-muted-foreground border border-border">
                      <HelpCircle className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-sans font-bold text-lg font-semibold text-foreground">Not Demonstrated</h3>
                      <p className="text-[11px] font-mono text-muted-foreground">In your current profile</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-secondary text-muted-foreground border border-border">
                    {activeAnalysis.tiers.notDemonstrated.length}
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  {activeAnalysis.tiers.notDemonstrated.length > 0 ? (
                    activeAnalysis.tiers.notDemonstrated.map((item) => (
                      <div
                        key={item.skill}
                        className="rounded-2xl border border-border bg-secondary/30 p-3.5 space-y-2 transition-all hover:border-border"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-foreground">{item.canonicalSkill}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                            {item.category}
                          </span>
                        </div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                          {item.statusLabel}
                        </div>
                        {item.recommendedCourse && (
                          <div className="pt-1.5 border-t border-border">
                            <Link
                              href={item.recommendedCourse.enrollUrl}
                              className="group flex items-center justify-between text-xs text-muted-foreground hover:text-foreground"
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span className="truncate font-medium">{item.recommendedCourse.title}</span>
                              </div>
                              <ArrowRight className="w-3 h-3 text-primary group-hover:translate-x-0.5 transition-transform shrink-0" />
                            </Link>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-xs text-muted-foreground font-mono">
                      All required skills demonstrated for this role!
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Resume Upload CTA strip if user has no resume */}
            {!hasResume && (
              <div className="rounded-3xl border border-border bg-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-primary font-semibold uppercase">
                    <FileText className="w-4 h-4" />
                    <span>Deep Profile Intelligence Available</span>
                  </div>
                  <h3 className="font-sans font-bold text-xl text-foreground">
                    Upload your resume to automatically populate your proven skills
                  </h3>
                  <p className="text-xs text-muted-foreground max-w-xl">
                    Our AI parser extracts work experience, projects, and technologies into your canonical profile,
                    instantly advancing skills from &ldquo;Not demonstrated&rdquo; to &ldquo;Strong&rdquo;.
                  </p>
                </div>
                <Link
                  href="/career/resume-analyzer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold text-xs shadow-sm hover:bg-primary/90 transition-all shrink-0 cursor-pointer"
                >
                  <span>Launch Resume Analyzer</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TAB 2: GOAL -> GAP -> LEARNING -> PROOF -> OPPORTUNITY PIPELINE
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "pipeline" && (
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-sans font-bold text-2xl font-light text-foreground">
                Actionable 5-Stage Career Pipeline
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl font-sans leading-relaxed">
                ASCI bridges every skill gap through a complete chain of progression:{" "}
                <span className="font-semibold text-primary">Goal → Gap → Learning → Proof → Opportunity</span>.
              </p>
            </div>

            <div className="space-y-4">
              {activeAnalysis.learningPathways.length > 0 ? (
                activeAnalysis.learningPathways.map((step, idx) => (
                  <div
                    key={`${step.skillGap}-${idx}`}
                    className="rounded-3xl border border-border bg-card p-6 shadow-sm space-y-4 hover:border-primary/40 transition-all"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="font-sans font-bold text-base font-semibold text-foreground">
                          Bridging: {step.skillGap}
                        </span>
                      </div>
                      <Link
                        href={`/courses/${step.courseSlug}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all cursor-pointer"
                      >
                        <span>Enroll Course</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>

                    {/* 5-Step Visual Flow */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
                      {/* Step 1: Goal */}
                      <div className="rounded-2xl border border-border bg-secondary/30 p-3 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold block">
                          1. Career Goal
                        </span>
                        <div className="text-xs font-semibold text-foreground">{step.careerGoal}</div>
                        <p className="text-[10px] text-muted-foreground">Verified industry target</p>
                      </div>

                      {/* Step 2: Gap */}
                      <div className="rounded-2xl border border-border bg-secondary/30 p-3 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold block">
                          2. Skill Gap
                        </span>
                        <div className="text-xs font-semibold text-foreground">{step.skillGap}</div>
                        <p className="text-[10px] text-muted-foreground">Not yet demonstrated</p>
                      </div>

                      {/* Step 3: Learning */}
                      <div className="rounded-2xl border border-border bg-secondary/30 p-3 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold block">
                          3. ASCI Curriculum
                        </span>
                        <div className="text-xs font-semibold text-foreground line-clamp-2">
                          {step.asciRecommendation}
                        </div>
                        <p className="text-[10px] text-muted-foreground">Expert-led modules</p>
                      </div>

                      {/* Step 4: Proof */}
                      <div className="rounded-2xl border border-border bg-secondary/30 p-3 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold block">
                          4. Capstone Proof
                        </span>
                        <div className="text-[11px] text-muted-foreground font-sans line-clamp-3">
                          {step.proofProject}
                        </div>
                      </div>

                      {/* Step 5: Opportunity */}
                      <div className="rounded-2xl border border-border bg-secondary/30 p-3 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold block">
                          5. Opportunity
                        </span>
                        <div className="text-[11px] text-muted-foreground font-sans line-clamp-3">
                          {step.targetOpportunity}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 rounded-3xl border border-border bg-card p-6 space-y-3 shadow-sm">
                  <CheckCircle2 className="w-10 h-10 text-primary mx-auto" />
                  <h3 className="font-sans font-bold text-lg text-foreground">No active gaps for {currentRole.role}!</h3>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto">
                    Your profile satisfies the verified standards for this role. You are primed to apply to direct
                    pipeline openings in the Career Hub.
                  </p>
                  <Link
                    href="/career"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all"
                  >
                    <span>View Matching Jobs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TAB 3: ROLE BLUEPRINT & ARCHETYPES (Curriculum & Industry Grounded)
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "role_details" && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono uppercase text-primary tracking-wider font-semibold">
                      Verified Role Blueprint
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-secondary text-foreground border border-border">
                      {currentRole.marketDemand}
                    </span>
                  </div>
                  <h2 className="font-sans font-bold text-3xl font-normal text-foreground">{currentRole.role}</h2>
                  <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">{currentRole.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] font-mono uppercase text-muted-foreground">Compensation Benchmark</span>
                  <div className="font-sans font-bold text-lg font-bold text-primary">{currentRole.salaryBenchmark}</div>
                </div>
              </div>

              {/* Required Skills, Common Tools, Languages, Frameworks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-border bg-secondary/30 p-4 space-y-2">
                  <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold block">
                    Required Skills
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentRole.required_skills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-secondary text-foreground border border-border">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-secondary/30 p-4 space-y-2">
                  <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold block">
                    Common Tools
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentRole.common_tools.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-secondary text-foreground border border-border">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-secondary/30 p-4 space-y-2">
                  <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold block">
                    Common Languages
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentRole.common_languages.map((l) => (
                      <span key={l} className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-secondary text-foreground border border-border">
                        {l}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-secondary/30 p-4 space-y-2">
                  <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold block">
                    Common Frameworks
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentRole.common_frameworks.map((f) => (
                      <span key={f} className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-secondary text-foreground border border-border">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Typical Projects with Proof Artifact Requirements */}
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-primary" />
                  <h3 className="font-sans font-bold text-lg text-foreground">Typical Projects &amp; Proof Artifacts</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {currentRole.typical_projects.map((proj, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-border bg-secondary/30 p-4 space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">
                          Archetype #{i + 1}
                        </span>
                        <h4 className="font-semibold text-sm text-foreground">{proj.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed font-sans">{proj.description}</p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-border">
                        <div className="text-[10px] font-mono text-primary font-bold uppercase">Proof Artifact:</div>
                        <p className="text-[11px] text-foreground font-mono leading-relaxed bg-secondary p-2 rounded-lg border border-border">
                          {proj.proofArtifact}
                        </p>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {proj.technologies.map((t) => (
                            <span key={t} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-secondary text-muted-foreground border border-border">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience Expectations */}
              <div className="space-y-3 pt-4 border-t border-border">
                <div className="text-[11px] font-mono text-primary uppercase font-bold tracking-wider">
                  Experience Expectations
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1">
                    <span className="text-[11px] font-mono text-primary font-bold">Fresher (0 - 1 yrs)</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {currentRole.experience_expectations.fresher}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1">
                    <span className="text-[11px] font-mono text-primary font-bold">Intermediate (1 - 3 yrs)</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {currentRole.experience_expectations.intermediate}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1">
                    <span className="text-[11px] font-mono text-primary font-bold">Senior (3+ yrs)</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {currentRole.experience_expectations.senior}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TAB 4: SKILL TAXONOMY & ALIAS NORMALIZATION
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "taxonomy" && (
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-sans font-bold text-2xl font-light text-foreground">
                Canonical Skill Taxonomy &amp; Alias Normalizer
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl font-sans leading-relaxed">
                The ASCI taxonomy maps candidate resume wording into canonical skill definitions while preserving original
                phrasing as immutable proof.
              </p>
            </div>

            {/* Live Interactive Alias Normalizer Tester */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-primary uppercase font-bold">
                <Search className="w-4 h-4" />
                <span>Interactive Alias Normalization Tester</span>
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Type any skill or alias (e.g. JS, TS, ReactJS, Node, py, k8s, postgres)..."
                  value={taxonomySearch}
                  onChange={(e) => setTaxonomySearch(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-mono"
                />
              </div>

              {liveNormalization && (
                <div className="p-4 rounded-2xl border border-border bg-secondary/30 grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-muted-foreground block text-[10px] uppercase">Input Text (Preserved):</span>
                    <span className="text-foreground font-bold">&ldquo;{liveNormalization.raw}&rdquo;</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[10px] uppercase">Canonical Skill:</span>
                    <span className="text-primary font-bold text-sm">{liveNormalization.canonical}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[10px] uppercase">Taxonomy Category:</span>
                    <span className="text-foreground font-semibold">{liveNormalization.category}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[10px] uppercase">Mapped Via:</span>
                    <span className="text-muted-foreground">
                      {liveNormalization.matchedViaAlias ? `Alias (${liveNormalization.matchedViaAlias})` : "Direct Match"}
                    </span>
                  </div>
                </div>
              )}

              {/* Common Mappings showcase */}
              <div className="pt-2 text-xs font-mono text-muted-foreground space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-primary font-bold block">
                  Canonical Equivalents Examples:
                </span>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-lg bg-secondary border border-border text-foreground">
                    <strong>JS</strong> → JavaScript
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-secondary border border-border text-foreground">
                    <strong>TS</strong> → TypeScript
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-secondary border border-border text-foreground">
                    <strong>ReactJS</strong> → React
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-secondary border border-border text-foreground">
                    <strong>Node</strong> → Node.js
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-secondary border border-border text-foreground">
                    <strong>K8s</strong> → Kubernetes
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-secondary border border-border text-foreground">
                    <strong>ML</strong> → Machine Learning
                  </span>
                </div>
              </div>
            </div>

            {/* Complete Taxonomy Tree */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {Object.entries(fullTaxonomy).map(([category, skills]) => (
                <div
                  key={category}
                  className="rounded-3xl border border-border bg-card p-5 space-y-3 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-border pb-2">
                    <h3 className="font-sans font-bold text-base font-semibold text-foreground">{category}</h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                      {skills.length} skills
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-1 rounded-md text-[11px] font-mono bg-secondary/60 text-foreground border border-border"
                      >
                        {s}
                      </span>
                    ))}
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
