"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Clock,
  Users,
  Layers,
  ChevronRight,
  CheckCircle2,
} from "lucide-react"
import {
  P1Container,
  P1Section,
  P1SectionHeader,
  P1Card,
  P1Badge,
  P1Progress,
  P1Button,
} from "./shared"
import { TechBadge } from "./tech-logos"
import { ValidBadgeType } from "./design-tokens"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY — CAREER LEARNING PATHS (Phase 0)
 * ============================================================================
 *
 * Rules Enforced:
 *   - Rule 02: Master Container alignment.
 *   - Rule 03: 12-column grid (3 cards/row = 4 cols each, 24px gutters).
 *   - Rule 07: Unified card language (16px radius, neutral 1px border, subtle elevation).
 *   - Rule 08 & 09: Consistent visual height and internal spacing.
 *   - Rule 11 & 12: Real tech logos in 24-28px surfaces.
 *   - Rule 14: Standardized badges (BEGINNER, ADVANCED, FEATURED).
 */

interface LearningPathItem {
  id: number
  role: string
  title: string
  description: string
  courses: number
  duration: string
  students: number
  difficulty: ValidBadgeType
  salaryRange: string
  techStack: string[]
  roadmap: string[]
  completionRate: number
}

const learningPaths: LearningPathItem[] = [
  {
    id: 1,
    role: "Full-Stack Software Engineer",
    title: "Full-Stack Systems & Web Architecture Path",
    description: "Progress from core JavaScript & TypeScript algorithms to full-scale microservices, distributed caching, and cloud-native React 19 deployments.",
    courses: 12,
    duration: "6 months",
    students: 28400,
    difficulty: "INTERMEDIATE",
    salaryRange: "₹10–28 LPA",
    techStack: ["TypeScript", "React", "Next.js", "Docker", "SQL"],
    roadmap: ["Foundations", "Core TypeScript", "React Architecture", "Distributed Backend", "Cloud Capstone"],
    completionRate: 78,
  },
  {
    id: 2,
    role: "AI & Machine Learning Engineer",
    title: "Applied Machine Learning & LLM Systems Path",
    description: "Master mathematical foundations, classical machine learning models, PyTorch deep learning, RAG pipelines, and scalable production inferencing.",
    courses: 10,
    duration: "5 months",
    students: 18700,
    difficulty: "ADVANCED",
    salaryRange: "₹14–35 LPA",
    techStack: ["Python", "PyTorch", "TensorFlow", "SQL", "Docker"],
    roadmap: ["Math & Python", "Classical ML", "Deep Learning", "LLMs & RAG", "Production MLOps"],
    completionRate: 64,
  },
  {
    id: 3,
    role: "Cloud & DevOps Infrastructure Engineer",
    title: "Cloud Infrastructure & Site Reliability Path",
    description: "Engineer resilient multi-cloud architectures with Docker, Kubernetes cluster orchestration, GitOps automation, and zero-downtime CI/CD.",
    courses: 8,
    duration: "4 months",
    students: 15200,
    difficulty: "INTERMEDIATE",
    salaryRange: "₹12–30 LPA",
    techStack: ["Docker", "AWS", "Git", "SQL"],
    roadmap: ["Linux & Shell", "Containers & Docker", "Kubernetes", "AWS Infrastructure", "SRE & GitOps"],
    completionRate: 72,
  },
]

function LearningPathCard({ path }: { path: LearningPathItem }) {
  return (
    <P1Card className="flex flex-col h-full group p-6 hover:-translate-y-1 hover:border-[#3E3E4C] transition-all duration-200 shadow-xs hover:shadow-lg">
      {/* 01: Top Identity & Role Badge */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <P1Badge variant="accent" size="sm">
              CAREER TRACK
            </P1Badge>
            <P1Badge variant="outline" size="sm">
              {path.difficulty}
            </P1Badge>
          </div>
          <span className="text-xs font-semibold text-[#7C3AED] uppercase tracking-wider block">
            {path.role}
          </span>
          <h3 className="mt-1 text-lg font-semibold text-white tracking-tight leading-snug line-clamp-2 min-h-[50px] group-hover:text-[#C084FC] transition-colors">
            {path.title}
          </h3>
        </div>

        <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center shrink-0 text-[#C084FC]">
          <Layers className="w-5 h-5 text-[#7C3AED]" />
        </div>
      </div>

      {/* 02: Description (Rule 06: Controlled length) */}
      <p className="text-xs text-[#9CA3AF] leading-relaxed line-clamp-3 min-h-[54px] mb-5">
        {path.description}
      </p>

      {/* 03: Miniature Roadmap Pipeline (Foundations -> Career Ready) */}
      <div className="mb-5 p-3.5 rounded-xl bg-[#08080A] border border-[#262630]">
        <div className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Roadmap Progression</span>
          <span className="text-[#10B981] font-mono">5 Milestones</span>
        </div>
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-1">
          {path.roadmap.map((step, i) => (
            <React.Fragment key={step}>
              <span className="shrink-0 text-[10px] font-medium font-mono text-[#D1D5DB] px-2 py-1 rounded bg-[#16161D] border border-white/5 whitespace-nowrap">
                {step}
              </span>
              {i < path.roadmap.length - 1 && (
                <ChevronRight className="w-3 h-3 text-[#374151] shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 04: Tech Stack Row (Rule 11 & 12: Real tech logos) */}
      <div className="mb-5">
        <div className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-2">
          Technologies Mastered
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {path.techStack.map((tech) => (
            <TechBadge key={tech} name={tech} size="sm" />
          ))}
        </div>
      </div>

      {/* 05: Progress & Metrics */}
      <div className="mt-auto pt-4 border-t border-[#262630]">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-[#6B7280]">Cohort Completion</span>
          <span className="font-semibold text-white font-mono">{path.completionRate}%</span>
        </div>
        <P1Progress value={path.completionRate} />

        <div className="mt-4 pt-3 flex items-center justify-between text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-[#6B7280]" />
              {path.courses} Courses
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
              {path.duration}
            </span>
          </div>

          <span className="font-semibold text-[#10B981] font-mono text-xs">
            {path.salaryRange}
          </span>
        </div>

        {/* CTA Button */}
        <div className="mt-4">
          <Link
            href={`/paths/${path.id}`}
            className="w-full flex items-center justify-center gap-2 h-10 rounded-xl bg-white/[0.04] text-white text-xs font-semibold border border-[#262630] group-hover:bg-[#7C3AED] group-hover:border-[#7C3AED] transition-all duration-200"
          >
            <span>View Complete Roadmap</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </P1Card>
  )
}

export function P1LearningPaths() {
  return (
    <P1Section padding="md" className="bg-[#08080A] border-b border-[#262630]/60">
      <P1Container>
        <P1SectionHeader
          badge="Structured Roadmaps"
          title="Choose Your Career Path"
          description="Follow an end-to-end curriculum roadmap instead of guessing what to learn next. From foundational syntax to production-grade architectural capstones."
          action={{ label: "Explore All Career Tracks", href: "/paths" }}
        />

        {/* 12-Column Grid: 3 cards per row on desktop (4 cols each), 24px gutters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {learningPaths.map((path) => (
            <LearningPathCard key={path.id} path={path} />
          ))}
        </div>
      </P1Container>
    </P1Section>
  )
}
