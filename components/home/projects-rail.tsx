"use client"

import React, { useMemo } from "react"
import Link from "next/link"
import { ArrowRight, Clock, Layers, Sparkles, Shield, CheckCircle2, Award } from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import { useAuth } from "@/context/auth-context"
import { useCareerIntelligence } from "@/lib/career-intelligence"

interface ProjectItem {
  id: string
  slug: string
  title: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  technologies: string[]
  techLabels: string
  duration: string
  description: string
  strengthens: string
  roleCategory: "ai" | "backend" | "frontend" | "general"
  href: string
}

const ALL_PROJECTS: ProjectItem[] = [
  // AI Engineering Projects
  {
    id: "proj-ai-agent",
    slug: "autonomous-ai-code-reviewer",
    title: "Autonomous AI Code Reviewer & Agent",
    category: "AI & Tools",
    difficulty: "Intermediate",
    technologies: ["python", "openai", "github"],
    techLabels: "Python · LLM · GitHub API",
    duration: "6–8 hours",
    description: "Automated PR triage bot analyzing AST complexity, test coverage, and security vulnerabilities.",
    strengthens: "Proof of LLM tool calling, AST parsing, and agent orchestration.",
    roleCategory: "ai",
    href: "/projects",
  },
  {
    id: "proj-rag-pipeline",
    slug: "production-rag-pipeline",
    title: "Production RAG Pipeline & Hybrid Search",
    category: "AI Engineering",
    difficulty: "Advanced",
    technologies: ["python", "docker", "postgresql"],
    techLabels: "Python · Qdrant · FastAPI · BM25",
    duration: "12–14 hours",
    description: "Dense and sparse vector embeddings, reranking pipeline, and sub-50ms hybrid retrieval service.",
    strengthens: "High-value portfolio capstone requested by AI and LLM platform hiring teams.",
    roleCategory: "ai",
    href: "/projects",
  },
  {
    id: "proj-multimodal-voice",
    slug: "realtime-multimodal-voice-agent",
    title: "Real-Time Multimodal Voice Agent",
    category: "AI Engineering",
    difficulty: "Advanced",
    technologies: ["python", "openai", "docker"],
    techLabels: "Python · WebSockets · Whisper",
    duration: "16–18 hours",
    description: "Low-latency streaming voice agent with bidirectional WebSockets and real-time tool execution.",
    strengthens: "Demonstrates frontier audio inference and asynchronous streaming pipelines.",
    roleCategory: "ai",
    href: "/projects",
  },

  // Backend / Systems Projects
  {
    id: "proj-raft-kv",
    slug: "distributed-key-value-store",
    title: "Distributed Key-Value Store with Raft",
    category: "Systems",
    difficulty: "Advanced",
    technologies: ["go", "docker"],
    techLabels: "Go · Docker · Raft",
    duration: "18–20 hours",
    description: "Linearizable distributed storage engine with consensus leader election and log replication.",
    strengthens: "Core proof of distributed consensus and fault-tolerant architecture.",
    roleCategory: "backend",
    href: "/projects/distributed-key-value-store",
  },
  {
    id: "proj-rate-limiter",
    slug: "high-throughput-rate-limiter",
    title: "High-Throughput Distributed Rate Limiter",
    category: "Backend",
    difficulty: "Intermediate",
    technologies: ["go", "docker"],
    techLabels: "Go · Redis · gRPC",
    duration: "8–10 hours",
    description: "Sliding window token-bucket rate limiting service benchmarking 50k+ operations per second.",
    strengthens: "Demonstrates deep understanding of concurrency and high-throughput network services.",
    roleCategory: "backend",
    href: "/projects",
  },
  {
    id: "proj-db-storage-engine",
    slug: "in-memory-storage-engine",
    title: "B-Tree Storage Engine & Buffer Pool",
    category: "Systems",
    difficulty: "Advanced",
    technologies: ["go", "docker"],
    techLabels: "Go · B-Tree · WAL",
    duration: "20–24 hours",
    description: "Write-Ahead Log, page buffer manager, and disk-backed B-Tree indexing from scratch.",
    strengthens: "Database internals proof that sets systems candidates apart from typical applicants.",
    roleCategory: "backend",
    href: "/projects",
  },

  // Frontend / Full-Stack Projects
  {
    id: "proj-job-portal",
    slug: "build-a-job-portal",
    title: "Job Portal Platform & ATS Engine",
    category: "Full-Stack",
    difficulty: "Intermediate",
    technologies: ["react", "nextjs", "postgresql"],
    techLabels: "React 19 · Next.js · PostgreSQL",
    duration: "4–6 hours",
    description: "Multi-tenant career engine with resume parsing, role filtering, and application pipelines.",
    strengthens: "End-to-end full-stack mastery with authentication, relational databases, and server components.",
    roleCategory: "frontend",
    href: "/projects/distributed-key-value-store",
  },
  {
    id: "proj-collaborative-canvas",
    slug: "realtime-code-canvas",
    title: "Real-Time Collaborative Code Canvas",
    category: "Frontend",
    difficulty: "Advanced",
    technologies: ["react", "typescript", "docker"],
    techLabels: "React · WebSockets · CRDTs",
    duration: "14–16 hours",
    description: "Conflict-free replicated data types and multi-cursor synchronization for live pair programming.",
    strengthens: "Exceptional UI architecture and real-time state synchronization.",
    roleCategory: "frontend",
    href: "/projects",
  },
  {
    id: "proj-design-system",
    slug: "enterprise-design-system",
    title: "Accessible Enterprise Component Library",
    category: "Frontend",
    difficulty: "Intermediate",
    technologies: ["react", "typescript"],
    techLabels: "React · TypeScript · Radix UI",
    duration: "10–12 hours",
    description: "WCAG AAA compliant component suite with headless primitives, dark mode tokens, and automated testing.",
    strengthens: "Demonstrates production frontend craft and design system engineering.",
    roleCategory: "frontend",
    href: "/projects",
  },
]

export function ProjectsRail() {
  const { user, isAuthenticated } = useAuth()
  const { preferences, isOnboarded, careerProfile } = useCareerIntelligence()

  const targetRole = useMemo(() => {
    return preferences.targetRoles?.[0] || careerProfile?.target_roles?.[0] || "AI Engineering"
  }, [preferences.targetRoles, careerProfile?.target_roles])

  const userRoleKey = useMemo(() => {
    const roleLower = targetRole.toLowerCase()
    if (roleLower.includes("ai") || roleLower.includes("ml") || roleLower.includes("data")) return "ai"
    if (roleLower.includes("back") || roleLower.includes("sys") || roleLower.includes("devops")) return "backend"
    if (roleLower.includes("front") || roleLower.includes("full") || roleLower.includes("web")) return "frontend"
    return "general"
  }, [targetRole])

  // Select recommended projects matching target role
  const recommendedProjects = useMemo(() => {
    if (!isOnboarded) {
      // Return 3 diverse standard projects
      return [ALL_PROJECTS[0], ALL_PROJECTS[3], ALL_PROJECTS[6]]
    }

    const matching = ALL_PROJECTS.filter((p) => p.roleCategory === userRoleKey)
    if (matching.length >= 3) return matching.slice(0, 3)

    // Fallback if fewer than 3
    const others = ALL_PROJECTS.filter((p) => p.roleCategory !== userRoleKey)
    return [...matching, ...others].slice(0, 3)
  }, [isOnboarded, userRoleKey])

  return (
    <section aria-labelledby="projects-heading" className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-border/70 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2
              id="projects-heading"
              className="font-sans text-2xl sm:text-[28px] font-bold tracking-tight text-foreground"
            >
              {isOnboarded ? `Projects that strengthen your ${targetRole} profile` : "Build something real."}
            </h2>
            {isOnboarded && (
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                Recommended For You
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            {isOnboarded
              ? `Turn what you learn into demonstrable proof that ${targetRole} hiring teams specifically look for.`
              : "Turn what you learn into demonstrable proof that employers and teams want to see."}
          </p>
        </div>
        <Link
          href="/projects"
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>All 12+ Capstones</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Empty Profile Callout */}
      {isAuthenticated && !isOnboarded && (
        <div className="p-4 sm:p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase">
                Profile-Driven Capstones
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-foreground">
              Personalize your ASCI experience
            </h3>
            <p className="text-xs text-muted-foreground max-w-xl">
              We do not show meaningless project recommendations. Tell us your target engineering role to recommend capstone projects that directly boost your interview readiness and resume score.
            </p>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs sm:text-sm font-semibold transition-all shadow-xs shrink-0 cursor-pointer"
          >
            <span>Build my career profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recommendedProjects.map((proj) => (
          <div
            key={proj.id}
            className="group flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/30 transition-all shadow-xs"
          >
            <div className="space-y-3.5">
              {/* Top Row: Tech Logos + Difficulty Pill */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center -space-x-1.5">
                  {proj.technologies.map((tech) => (
                    <div
                      key={tech}
                      className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center shadow-xs"
                    >
                      <BrandIcon name={tech} size={16} />
                    </div>
                  ))}
                </div>

                <span
                  className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    proj.difficulty === "Advanced"
                      ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
                      : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                  }`}
                >
                  {proj.difficulty}
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="font-semibold text-base font-sans text-foreground group-hover:text-primary transition-colors">
                  {proj.title}
                </h3>
                <div className="text-xs font-mono text-primary font-semibold mt-1">
                  {proj.techLabels}
                </div>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed line-clamp-2">
                  {proj.description}
                </p>
              </div>

              {/* Explainable Value Badge for Onboarded Users */}
              {isOnboarded && (
                <div className="p-2.5 rounded-xl bg-secondary/50 border border-border/70 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Strengthens your {targetRole} profile</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    {proj.strengthens}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Meta & CTA */}
            <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between">
              <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                {proj.duration}
              </span>

              <Link
                href={proj.href}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold transition-all shadow-xs active:scale-[0.98] cursor-pointer"
              >
                <span>Start Project</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Privacy Notice */}
      <div className="flex items-center gap-2 pt-1 text-[11px] text-muted-foreground">
        <Shield className="w-3 h-3 text-primary shrink-0" />
        <span>
          Project recommendations are personalized using your career profile data ({targetRole}).
        </span>
      </div>
    </section>
  )
}
