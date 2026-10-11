"use client"

import React from "react"
import Link from "next/link"
import {
  Clock,
  Star,
  Users,
  ArrowRight,
  Terminal,
  FolderGit2,
} from "lucide-react"
import {
  P1Container,
  P1Section,
  P1SectionHeader,
  P1Card,
  P1Badge,
} from "./shared"
import { TechLogoStack } from "./tech-logos"
import { ValidBadgeType } from "./design-tokens"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY — REAL-WORLD PRODUCTION PROJECTS (Phase 0 & 9 Alignment)
 * ============================================================================
 *
 * Rules Enforced:
 *   - Rule 02: Master Container alignment.
 *   - Rule 03: 12-column grid (4 cards on desktop = 3 cols each, 24px gutters).
 *   - Rule 07: Unified card language (16px radius, neutral 1px border, subtle elevation).
 *   - Rule 08 & 09: Consistent visual height and internal anatomy across all cards.
 *   - Rule 10: 16:9 fixed image ratio.
 *   - Rule 11 & 12: Real tech logos in 20-24px surfaces via TechLogoStack.
 *   - Rule 14: Standardized badges (BEGINNER, INTERMEDIATE, ADVANCED, FEATURED).
 */

interface ProjectItem {
  id: number
  title: string
  description: string
  difficulty: ValidBadgeType
  badge?: ValidBadgeType
  duration: string
  techStack: string[]
  category: string
  stars: number
  completions: number
}

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "E-Commerce Checkout & Payment Engine",
    description: "Build an idempotent checkout pipeline with webhook handling, database transaction locks, and inventory reservations.",
    difficulty: "INTERMEDIATE",
    badge: "FEATURED",
    duration: "3–4 weeks",
    techStack: ["React", "Node.js", "SQL", "Docker"],
    category: "Full-Stack",
    stars: 342,
    completions: 1280,
  },
  {
    id: 2,
    title: "Real-Time Collaborative Code Playground",
    description: "Architect WebSockets state sync with CRDT algorithms, containerized sandboxes, and low-latency broadcast channels.",
    difficulty: "ADVANCED",
    badge: "NEW",
    duration: "4–5 weeks",
    techStack: ["Next.js", "Docker", "TypeScript", "SQL"],
    category: "Distributed",
    stars: 256,
    completions: 890,
  },
  {
    id: 3,
    title: "AI Semantic Search & Vector RAG Pipeline",
    description: "Extract unstructured text, generate embeddings, and query vector databases with contextual reranking and evaluation metrics.",
    difficulty: "ADVANCED",
    badge: "FEATURED",
    duration: "3–4 weeks",
    techStack: ["Python", "PyTorch", "SQL", "Docker"],
    category: "AI & ML",
    stars: 198,
    completions: 540,
  },
  {
    id: 4,
    title: "Distributed Task Scheduler & Worker Queue",
    description: "Engineer resilient background workers with exponential backoff retries, dead-letter queues, and telemetry tracing.",
    difficulty: "INTERMEDIATE",
    duration: "2–3 weeks",
    techStack: ["Docker", "AWS", "Git", "Go"],
    category: "Systems",
    stars: 167,
    completions: 320,
  },
]

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article
      className={cn(
        "group flex flex-col h-full rounded-2xl bg-[#121217] border border-[#262630] overflow-hidden select-none",
        "transition-all duration-200 hover:-translate-y-1 hover:border-[#3E3E4C] shadow-xs hover:shadow-lg"
      )}
    >
      {/* 01: 16:9 Visual Preview Ratio (Rule 10) with subtle code illustration */}
      <div className="relative w-full aspect-[16/9] bg-[#16161D] border-b border-[#262630] overflow-hidden flex flex-col justify-between p-3.5 shrink-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/12 via-[#16161D] to-[#121217] pointer-events-none" />

        {/* Subtle decorative terminal header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#EF4444]/60" />
            <div className="w-2 h-2 rounded-full bg-[#F59E0B]/60" />
            <div className="w-2 h-2 rounded-full bg-[#10B981]/60" />
            <span className="ml-1 text-[10px] font-mono text-[#6B7280]">
              capstone-spec.ts
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#9CA3AF] bg-[#08080A]/80 px-2 py-0.5 rounded border border-white/5">
            {project.duration}
          </span>
        </div>

        {/* Center terminal preview text */}
        <div className="relative z-10 font-mono text-[11px] text-[#C084FC]/80 flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-[#7C3AED]" />
          <span className="text-white/80 font-medium truncate">{project.title}</span>
        </div>
      </div>

      {/* 02: Card Body (Strict equal height vertical rhythm) */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Badge Row */}
          <div className="flex items-center justify-between gap-2 h-6">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium tracking-wide uppercase bg-white/[0.05] text-[#9CA3AF] border border-[#262630]">
              {project.category}
            </span>

            {project.badge && (
              <P1Badge
                variant={project.badge === "FEATURED" ? "accent" : "secondary"}
                size="sm"
              >
                {project.badge}
              </P1Badge>
            )}
          </div>

          {/* Technology Logo Row (TechLogoStack: 20-24px icons with hover tooltips) */}
          <div className="mt-3 h-7 flex items-center">
            <TechLogoStack
              technologies={project.techStack}
              maxVisible={4}
              iconSize={20}
            />
          </div>

          {/* Title (2 lines max, semibold, strong contrast) */}
          <h3 className="mt-3 text-base font-semibold text-white tracking-tight leading-snug line-clamp-2 min-h-[44px] h-[44px] group-hover:text-[#C084FC] transition-colors">
            {project.title}
          </h3>

          {/* Description (2 lines max, clear summary) */}
          <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed line-clamp-2 min-h-[36px] h-[36px]">
            {project.description}
          </p>

          {/* Difficulty & Completion Stats */}
          <div className="mt-4 pt-3 border-t border-[#262630]/60 flex items-center justify-between text-xs text-[#9CA3AF] h-5">
            <span className="text-[11px] font-mono text-[#D1D5DB]">
              {project.difficulty}
            </span>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                {project.stars}
              </span>
              <span className="text-[#4B5563]">·</span>
              <span className="flex items-center gap-1 text-[#6B7280]">
                <Users className="w-3 h-3" />
                {project.completions} built
              </span>
            </div>
          </div>
        </div>

        {/* 03: Pinned Bottom Row & CTA */}
        <div className="mt-4 pt-3.5 border-t border-[#262630] flex items-center justify-between gap-3">
          <span className="text-[11px] font-mono text-[#10B981] font-semibold">
            Verified Capstone
          </span>

          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.05] text-[#D1D5DB] border border-[#2E2E38] group-hover:bg-[#7C3AED] group-hover:text-white group-hover:border-[#7C3AED] group-hover:shadow-sm transition-all duration-200 select-none"
          >
            <span>Build Project</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export function P1Projects() {
  return (
    <P1Section padding="md" className="bg-[#08080A] border-b border-[#262630]/60">
      <P1Container>
        <P1SectionHeader
          badge="Proof of Work"
          title="Production-Grade Capstones"
          description="Build portfolio-worthy software systems. Every project includes architectural specifications, starter templates, automated testing suites, and deployment guidelines."
          action={{ label: "View All 85+ Projects", href: "/projects" }}
        />

        {/* 12-Column Grid: 4 cards on desktop (3 cols each), 24px gutters, items-stretch */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </P1Container>
    </P1Section>
  )
}
