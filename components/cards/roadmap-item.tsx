"use client"

import * as React from "react"
import Link from "next/link"
import { Check, Lock, Play, Clock, BookOpen, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export type RoadmapStatus = "completed" | "in_progress" | "locked"

export interface RoadmapItemProps {
  stepNumber: number
  title: string
  description?: string
  status: RoadmapStatus
  duration?: string
  skills?: string[]
  completedLessons?: number
  totalLessons?: number
  projectTitle?: string
  href?: string
  onContinue?: () => void
  className?: string
}

export function RoadmapItem({
  stepNumber,
  title,
  description,
  status,
  duration = "2 weeks",
  skills = [],
  completedLessons = 0,
  totalLessons = 10,
  projectTitle,
  href = `/courses/roadmap/step-${stepNumber}`,
  onContinue,
  className,
}: RoadmapItemProps) {
  const isCompleted = status === "completed"
  const isInProgress = status === "in_progress"
  const isLocked = status === "locked"

  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

  return (
    <div
      data-slot="roadmap-item"
      className={cn(
        "group relative flex flex-col md:flex-row md:items-center justify-between gap-5 p-5 rounded-xl border transition-all",
        isInProgress
          ? "border-primary/50 bg-card"
          : isCompleted
          ? "border-border bg-card/60"
          : "border-border/60 bg-secondary/30 opacity-75",
        className
      )}
    >
      {/* Left Column: Step & Description */}
      <div className="flex items-start gap-4 min-w-0">
        {/* Step Indicator */}
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold select-none",
            isCompleted
              ? "bg-[var(--success)]/10 text-[var(--success)] border-[var(--success)]/30"
              : isInProgress
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-secondary text-muted-foreground border-border"
          )}
        >
          {isCompleted ? (
            <Check className="size-4 stroke-[2.5]" />
          ) : isLocked ? (
            <Lock className="size-4" />
          ) : (
            <span>{String(stepNumber).padStart(2, "0")}</span>
          )}
        </div>

        {/* Content */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-medium">
              Phase {stepNumber}
            </span>
            {isInProgress && (
              <Badge variant="accent" dot className="text-[10px]">
                In Progress
              </Badge>
            )}
            {isCompleted && (
              <Badge variant="success" className="text-[10px]">
                Completed
              </Badge>
            )}
            {isLocked && (
              <Badge variant="secondary" className="text-[10px]">
                Locked
              </Badge>
            )}
          </div>

          <h3 className="mt-1 font-semibold text-base text-foreground tracking-tight group-hover:text-primary transition-colors">
            {title}
          </h3>

          {description && (
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2 max-w-xl">
              {description}
            </p>
          )}

          {/* Metadata & Skills */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {duration && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                <Clock className="size-3" />
                {duration}
              </span>
            )}
            {totalLessons > 0 && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                <BookOpen className="size-3" />
                {completedLessons}/{totalLessons} lessons
              </span>
            )}
            {projectTitle && (
              <span className="text-[11px] text-foreground font-medium truncate max-w-xs">
                Capstone: {projectTitle}
              </span>
            )}
          </div>

          {skills.length > 0 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-full bg-secondary border border-border text-[10px] font-mono text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Progress & CTA */}
      <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-border/60">
        {!isLocked && totalLessons > 0 && (
          <div className="w-full sm:w-36 md:w-36 space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-muted-foreground">
              <span>Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <Progress
              value={progressPercent}
              variant={isCompleted ? "success" : "accent"}
              className="h-1.5"
            />
          </div>
        )}

        <div className="w-full sm:w-auto">
          {isInProgress ? (
            onContinue ? (
              <Button size="sm" variant="primary" onClick={onContinue} className="w-full sm:w-auto gap-1.5">
                <Play className="size-3.5 fill-current" />
                <span>Continue</span>
              </Button>
            ) : (
              <Button asChild size="sm" variant="primary" className="w-full sm:w-auto gap-1.5">
                <Link href={href}>
                  <Play className="size-3.5 fill-current" />
                  <span>Continue</span>
                </Link>
              </Button>
            )
          ) : isCompleted ? (
            <Button asChild size="sm" variant="outline" className="w-full sm:w-auto">
              <Link href={href}>Review Content</Link>
            </Button>
          ) : (
            <Button size="sm" variant="ghost" disabled className="w-full sm:w-auto gap-1.5 opacity-60">
              <Lock className="size-3.5" />
              <span>Locked</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
