"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  FolderGit2,
  Github,
  ExternalLink,
  Code2,
  Sparkles,
  Plus,
  CheckCircle2,
  ArrowRight,
  Layers,
} from "lucide-react"

export interface CareerProject {
  id: string
  title: string
  skills: string[]
  githubUrl: string
  demoUrl: string
  description: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  status?: "completed" | "in-progress"
}

const DEFAULT_PROJECTS: CareerProject[] = [
  {
    id: "proj-rag-pipeline",
    title: "Production RAG Pipeline with Hybrid Retrieval",
    skills: ["Python", "FastAPI", "PostgreSQL", "Docker", "PyTorch"],
    githubUrl: "https://github.com/asci-org/production-rag-agent",
    demoUrl: "https://rag-demo.asci.academy",
    description: "Vector database indexing with BM25 keyword fusion, semantic re-ranking, and token streaming under 200ms p95 latency.",
    category: "AI & ML",
    difficulty: "Advanced",
    status: "completed",
  },
  {
    id: "proj-agent-orchestrator",
    title: "Autonomous Multi-Agent Orchestrator",
    skills: ["Python", "LangGraph", "vLLM", "Redis", "Docker"],
    githubUrl: "https://github.com/asci-org/agent-orchestrator",
    demoUrl: "https://agent-demo.asci.academy",
    description: "ReAct reasoning loop with dynamic tool discovery, persistent conversation state, and automated verification harness.",
    category: "Autonomous Systems",
    difficulty: "Advanced",
    status: "completed",
  },
  {
    id: "proj-distributed-cache",
    title: "High-Throughput Distributed Cache Engine",
    skills: ["C++", "Systems Architecture", "Linux", "POSIX Threads"],
    githubUrl: "https://github.com/asci-org/distributed-cache-cpp",
    demoUrl: "https://cache-demo.asci.academy",
    description: "Zero-copy memory mapped ring buffer caching engine achieving 1.2M queries per second with sub-millisecond p99 latency.",
    category: "Systems",
    difficulty: "Advanced",
    status: "completed",
  },
  {
    id: "proj-matching-engine",
    title: "Real-Time Algorithmic Trading Order Book",
    skills: ["Go", "WebSockets", "Kafka", "PostgreSQL"],
    githubUrl: "https://github.com/asci-org/orderbook-matching-engine",
    demoUrl: "https://orderbook.asci.academy",
    description: "Ultra-low latency limit order book matching engine with atomic state persistence, price-time priority, and live WebSocket feeds.",
    category: "Fintech & Backend",
    difficulty: "Intermediate",
    status: "in-progress",
  },
]

export interface ProjectsSectionProps {
  className?: string
}

export function ProjectsSection({ className = "" }: ProjectsSectionProps) {
  const [projects] = useState<CareerProject[]>(DEFAULT_PROJECTS)

  return (
    <div
      data-testid="career-projects-section"
      className={`space-y-6 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-purple-500" />
            <h2 className="text-xl sm:text-2xl font-bold font-sans font-bold text-foreground">
              Production Capstone Proofs
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Verified repositories and live deployments that prove real-world engineering competence.
          </p>
        </div>

        <Link
          href="/programs/guided-projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shadow-xs transition-colors cursor-pointer w-fit"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Browse All Guided Projects</span>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => (
          <div
            key={proj.id}
            data-testid={`career-project-${proj.id}`}
            className="rounded-3xl border border-border/80 bg-card p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-primary/40 transition-colors shadow-2xs group"
          >
            <div className="space-y-3.5">
              {/* Top Meta: Category + Difficulty + Status */}
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-md bg-secondary text-foreground text-[10px] font-mono font-bold uppercase">
                  {proj.category}
                </span>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                      proj.difficulty === "Advanced"
                        ? "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                        : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                    }`}
                  >
                    {proj.difficulty}
                  </span>

                  {proj.status === "completed" && (
                    <span className="flex items-center gap-1 text-[10px] font-mono text-primary font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                {proj.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {proj.description}
              </p>

              {/* Skills */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  Skills:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {proj.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md bg-secondary/80 border border-border/60 text-foreground text-[11px] font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links: GitHub + Live Demo */}
            <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-3">
              <a
                href={proj.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-colors cursor-pointer"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={proj.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 text-xs font-bold transition-colors cursor-pointer border border-primary/20"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
