"use client"

import Link from "next/link"
import { ArrowRight, Clock, Briefcase, Sparkles, CheckCircle2 } from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import { detectTechIcon } from "@/components/cards/course-card"

export interface ProjectCardProps {
  id: string
  slug: string
  title: string
  description?: string
  category?: string
  difficulty?: "Beginner" | "Intermediate" | "Advanced" | string
  estimatedHours?: string
  technologies?: string[]
  skills?: string[]
  careerRelevance?: string
  progress?: number // 0 - 100
  whyRecommended?: string
  milestonesCount?: number
  enrolledStudents?: number
  variant?: "card" | "row"
  actionLabel?: string
  status?: "not-started" | "in-progress" | "completed"
}

export function ProjectCard({
  id,
  slug,
  title,
  category = "Frontend",
  difficulty = "Intermediate",
  estimatedHours = "6 hours",
  technologies = ["React", "Node.js", "PostgreSQL"],
  skills,
  careerRelevance = "Software Engineer",
  progress,
  whyRecommended,
  variant = "card",
  actionLabel = "Start",
  status = "not-started",
}: ProjectCardProps) {
  const href = `/projects/${slug || id}`
  const displaySkills = skills && skills.length > 0 ? skills : technologies

  const difficultyColor =
    difficulty === "Beginner"
      ? "text-primary bg-primary/10 border-primary/20"
      : difficulty === "Advanced"
      ? "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20"
      : "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20"

  const finalActionLabel = actionLabel || (progress && progress > 0 ? "Continue" : "Start")

  if (variant === "row") {
    return (
      <div className="group flex items-center justify-between gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/20 transition-all">
        <div className="flex items-center gap-3.5 min-w-0">
          {/* Tech Logos */}
          <div className="flex items-center -space-x-1.5 shrink-0">
            {displaySkills.slice(0, 2).map((tech, idx) => (
              <div
                key={idx}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/90 border border-border/80"
                title={tech}
              >
                <BrandIcon name={detectTechIcon(tech)} size={22} />
              </div>
            ))}
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <Link
                href={href}
                className="font-semibold text-sm sm:text-base text-foreground hover:text-primary transition-colors truncate block"
              >
                {title}
              </Link>
              <span className={`px-2 py-0.2 rounded-full border font-semibold text-[10px] font-mono ${difficultyColor}`}>
                {difficulty}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap font-mono">
              <span className="text-foreground">{displaySkills.join(" · ")}</span>
              <span>•</span>
              <span>{estimatedHours}</span>
              {careerRelevance && (
                <>
                  <span>•</span>
                  <span className="text-primary font-semibold">Career: {careerRelevance}</span>
                </>
              )}
            </div>

            {whyRecommended && (
              <p className="text-[11px] text-muted-foreground/90 italic line-clamp-1">
                &ldquo;{whyRecommended}&rdquo;
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          {progress !== undefined && progress > 0 && (
            <div className="hidden sm:flex flex-col items-end text-[10px] font-mono text-muted-foreground w-24">
              <span>{progress}% complete</span>
              <div className="w-full h-1 bg-secondary rounded-full overflow-hidden mt-1">
                <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold transition-all cursor-pointer"
          >
            <span>{finalActionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/50">
      <div className="space-y-3.5">
        {/* Top: Tech Logos + Difficulty badge */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center -space-x-1.5">
            {displaySkills.slice(0, 2).map((tech, idx) => (
              <div
                key={idx}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/90 border border-border/80 group-hover:scale-105 transition-transform"
                title={tech}
              >
                <BrandIcon name={detectTechIcon(tech)} size={24} />
              </div>
            ))}
          </div>

          <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border font-semibold ${difficultyColor}`}>
            {difficulty}
          </span>
        </div>

        {/* Project Name (Title) */}
        <div className="space-y-1">
          <Link href={href} className="block group-hover:text-primary transition-colors">
            <h3 className="font-bold text-foreground text-base tracking-tight leading-snug line-clamp-1">
              {title}
            </h3>
          </Link>
          {/* Skills list: Python · RAG · FastAPI · Vector DB */}
          <p className="text-xs text-muted-foreground font-mono truncate">
            {displaySkills.join(" · ")}
          </p>
        </div>

        {/* Career Relevance & Estimated Time */}
        <div className="space-y-2 pt-2 border-t border-border/60 text-xs font-mono text-muted-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-primary">
              <Briefcase className="h-3 w-3 shrink-0" />
              <span className="font-semibold text-foreground">Career relevance:</span>
            </div>
            <span className="text-foreground font-bold">{careerRelevance}</span>
          </div>

          <div className="flex items-center justify-between text-[11px]">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3 text-muted-foreground shrink-0" />
              {estimatedHours}
            </span>
            {progress !== undefined ? (
              <span className="text-primary font-semibold">
                {progress === 100 ? "Completed" : progress > 0 ? `${progress}% in progress` : "Not started"}
              </span>
            ) : (
              <span className="text-muted-foreground">Capstone ready</span>
            )}
          </div>

          {progress !== undefined && progress > 0 && (
            <div className="w-full h-1 bg-secondary rounded-full overflow-hidden mt-1">
              <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>

        {/* Why Recommended Explanation (if present) */}
        {whyRecommended && (
          <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/15 text-[11px] text-muted-foreground flex items-start gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <span className="font-semibold text-foreground">Why: </span>
              {whyRecommended}
            </p>
          </div>
        )}
      </div>

      {/* Action CTA: [Start] or [Continue] */}
      <div className="mt-4 pt-3 border-t border-border/60">
        <Link
          href={href}
          className="inline-flex items-center justify-center w-full gap-1.5 py-2.5 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground text-xs font-semibold transition-all cursor-pointer"
        >
          <span>{finalActionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}
