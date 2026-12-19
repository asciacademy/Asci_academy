"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Github } from "lucide-react"
import { LandingContainer, EmptyState } from "./shared"
import { GUIDED_PROJECTS, GuidedProject } from "@/lib/projects-data"

interface ProjectShowcaseProps {
  projects?: GuidedProject[]
}

export interface RealWorldProjectItem {
  id: string
  title: string
  slug: string
  description: string
  skills: string[]
  duration: string
  difficulty: "Capstone" | "Advanced" | "Intermediate" | "Beginner"
  action: string
  href: string
}

export const REAL_WORLD_PROJECTS: RealWorldProjectItem[] = [
  {
    id: "proj-raft",
    title: "Distributed Key-Value Store with Raft Consensus",
    slug: "distributed-kv-raft",
    description: "Leader election, state machine replication, snapshotting, and fault-tolerant partitions in Go.",
    skills: ["Consensus Protocols", "Go", "Distributed Systems"],
    duration: "24 Hours",
    difficulty: "Capstone",
    action: "Inspect Architecture",
    href: "/projects",
  },
  {
    id: "proj-agent",
    title: "AI Multi-Agent Task Orchestration Engine",
    slug: "ai-multi-agent-orchestrator",
    description: "Hierarchical agent workflows, tool-use execution sandboxes, and autonomous self-correction.",
    skills: ["Self-Correction", "Python", "LLMs"],
    duration: "28 Hours",
    difficulty: "Advanced",
    action: "Inspect Architecture",
    href: "/projects",
  },
  {
    id: "proj-saas",
    title: "Full Stack Multi-Tenant Enterprise Platform",
    slug: "full-stack-multi-tenant",
    description: "Row-level security, isolated workspaces, granular permissions, and Stripe billing pipelines.",
    skills: ["Next.js", "PostgreSQL", "RLS"],
    duration: "22 Hours",
    difficulty: "Intermediate",
    action: "Inspect Architecture",
    href: "/projects",
  },
  {
    id: "proj-canvas",
    title: "Real-Time Collaborative Canvas Engine",
    slug: "real-time-collaborative-canvas",
    description: "CRDTs, WebSocket multiplexing, vector drawing pipelines, and conflict-free spatial trees.",
    skills: ["WebSockets", "CRDTs", "TypeScript"],
    duration: "26 Hours",
    difficulty: "Intermediate",
    action: "Inspect Architecture",
    href: "/projects",
  },
  {
    id: "proj-vector",
    title: "Hybrid Vector Search Engine from Scratch",
    slug: "hybrid-vector-search",
    description: "HNSW approximate nearest neighbor graphs, inverted BM25 index, and reciprocal rank fusion.",
    skills: ["HNSW", "Vector Indexing", "Rust"],
    duration: "30 Hours",
    difficulty: "Advanced",
    action: "Inspect Architecture",
    href: "/projects",
  },
  {
    id: "proj-telemetry",
    title: "Cloud-Native Telemetry & Observability Suite",
    slug: "cloud-native-telemetry",
    description: "Distributed trace collectors, OpenTelemetry agents, Prometheus scraping, and Grafana dashboards.",
    skills: ["OpenTelemetry", "Docker", "Prometheus"],
    duration: "20 Hours",
    difficulty: "Intermediate",
    action: "Inspect Architecture",
    href: "/projects",
  },
]

export function RealWorldProjects({ projects = REAL_WORLD_PROJECTS }: { projects?: RealWorldProjectItem[] }) {
  return (
    <section id="capstones" className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Build Real Engineering Systems
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Build and deploy production-grade software that proves your engineering craftsmanship.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D6EFD] hover:text-[#d95100] transition-colors shrink-0 group"
          >
            <span>Explore All Capstones</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 hover:border-[#0D6EFD]/60 transition-all duration-200 shadow-2xs hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold uppercase bg-neutral-100 dark:bg-white/5 text-neutral-800 dark:text-neutral-200 border border-slate-200 dark:border-white/10">
                    {project.difficulty}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {project.duration}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#0D6EFD] transition-colors">
                  <Link href={project.href}>
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-neutral-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 text-slate-700 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between text-xs">
                <span className="text-xs font-mono text-slate-400">Verified System</span>
                <Link
                  href={project.href}
                  className="inline-flex items-center gap-1 font-semibold text-[#0D6EFD] hover:underline"
                >
                  <span>{project.action}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </LandingContainer>
    </section>
  )
}

/**
 * 10 — PROJECTS SHOWCASE (Section 26)
 * Real guided engineering capstones with actual milestones and technology stacks.
 */
export function ProjectShowcase({ projects = GUIDED_PROJECTS }: ProjectShowcaseProps) {
  const displayProjects = projects.slice(0, 4)

  return (
    <section id="projects" className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Build Real Software Systems
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Production-grade projects designed to demonstrate architecture, data modeling, and systems craft to hiring teams.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D6EFD] hover:text-[#d95100] transition-colors shrink-0 group"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Projects Grid */}
        {displayProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayProjects.map((project) => {
              const starterKit = project.resources?.find(
                (r) => r.type === "starter-kit" && r.url?.startsWith("http")
              )

              return (
                <div
                  key={project.id}
                  className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-slate-50 dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 hover:border-[#0D6EFD]/60 transition-all duration-200 shadow-2xs hover:shadow-xs"
                >
                  <div>
                    {/* Meta Row */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold uppercase bg-white dark:bg-white/5 text-neutral-800 dark:text-neutral-200 border border-slate-200 dark:border-white/10">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {project.difficulty} · {project.estimatedHours}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#0D6EFD] transition-colors">
                      <Link href={`/projects/${project.slug || project.id}`}>
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                      {project.tagline || project.problemStatement}
                    </p>

                    {/* Technologies */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions & Links */}
                  <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      {starterKit && (
                        <a
                          href={starterKit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                          title="Starter Repository"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span className="font-mono text-[11px]">Repository</span>
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.slug || project.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#0D6EFD] group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>View Specification</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <EmptyState
            title="Projects are coming soon."
            description="Our engineering team is finalizing production capstone rubrics."
            action={{
              label: "Explore Courses",
              href: "/courses",
            }}
          />
        )}
      </LandingContainer>
    </section>
  )
}
