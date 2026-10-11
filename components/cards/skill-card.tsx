"use client"

import * as React from "react"
import Link from "next/link"
import { CheckCircle2, TrendingUp, Layers, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BrandIcon } from "@/components/ui/brand-icon"
import { LabeledProgress } from "@/components/ui/progress"
import { detectTechIcon } from "@/components/cards/course-card"

export interface SkillCardProps {
  id: string
  name: string
  category?: string
  level?: "Beginner" | "Intermediate" | "Advanced" | "Expert" | string
  score?: number // 0 - 100
  verified?: boolean
  projectsCount?: number
  marketDemand?: "High" | "Very High" | "Moderate" | string
  gapToGoal?: string
  lastAssessed?: string
  href?: string
  onPractice?: () => void
  className?: string
}

export function SkillCard({
  id,
  name,
  category = "Development",
  level = "Intermediate",
  score = 75,
  verified = false,
  projectsCount = 3,
  marketDemand = "High",
  gapToGoal,
  lastAssessed,
  href = `/practice/skill/${id}`,
  onPractice,
  className,
}: SkillCardProps) {
  const iconName = detectTechIcon(name, category)

  const getScoreColor = (val: number) => {
    if (val >= 80) return "success"
    if (val >= 60) return "accent"
    if (val >= 40) return "warning"
    return "default"
  }

  return (
    <div
      data-slot="skill-card"
      className={cn(
        "group relative flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-all hover:border-border-hover",
        className
      )}
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary">
              <BrandIcon name={iconName} size={22} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-semibold text-foreground text-sm tracking-tight group-hover:text-primary transition-colors">
                  {name}
                </h3>
                {verified && (
                  <CheckCircle2
                    className="size-3.5 text-[var(--success)] shrink-0"
                    aria-label="Verified Skill"
                  />
                )}
              </div>
              <p className="text-xs text-muted-foreground">{category}</p>
            </div>
          </div>

          <Badge variant="outline" className="text-[11px] font-mono">
            {level}
          </Badge>
        </div>

        {/* Mastery Bar */}
        <div className="mt-4">
          <LabeledProgress
            label={<span className="text-[11px] text-muted-foreground">Skill Mastery</span>}
            value={score}
            variant={getScoreColor(score)}
            size="sm"
          />
        </div>

        {/* Goal Gap Notice */}
        {gapToGoal && (
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-accent font-medium">
            <TrendingUp className="size-3 shrink-0" />
            <span>{gapToGoal}</span>
          </div>
        )}

        {/* Badges / Metrics */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground pt-3 border-t border-border/60">
          <span className="inline-flex items-center gap-1 text-[11px]">
            <Layers className="size-3" />
            {projectsCount} {projectsCount === 1 ? "project" : "projects"}
          </span>
          <span>·</span>
          <span className="text-[11px] font-mono">
            Demand: <span className="font-semibold text-foreground">{marketDemand}</span>
          </span>
          {lastAssessed && (
            <>
              <span>·</span>
              <span className="text-[11px]">Assessed {lastAssessed}</span>
            </>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-4 pt-3 flex items-center justify-end gap-2 border-t border-border">
        {onPractice ? (
          <Button variant="secondary" size="xs" onClick={onPractice} className="w-full">
            Practice Benchmark
          </Button>
        ) : (
          <Button asChild variant="secondary" size="xs" className="w-full justify-between">
            <Link href={href}>
              <span>Practice Benchmark</span>
              <ArrowUpRight className="size-3 ml-1 opacity-70" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  )
}
