"use client"

import * as React from "react"
import Link from "next/link"
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Bookmark,
  Building,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { BaseCard } from "./base-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export interface OpportunityCardProps {
  id: string
  title: string
  company: string
  location?: string
  mode?: "online" | "hybrid" | "in-person" | string
  type: "job" | "internship" | "hackathon" | "competition" | "scholarship" | "event" | string
  compensation?: string
  deadline?: string
  skills?: string[]
  matchScore?: number
  saved?: boolean
  onSave?: (id: string) => void
  href?: string
  className?: string
}

export function OpportunityCard({
  id,
  title,
  company,
  location = "Remote",
  mode,
  type,
  compensation,
  deadline,
  skills = [],
  matchScore,
  saved = false,
  onSave,
  href = `/discover?type=${type}`,
  className,
}: OpportunityCardProps) {
  const [isSaved, setIsSaved] = React.useState(saved)

  const handleSaveToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsSaved(!isSaved)
    onSave?.(id)
  }

  const typeColorMap: Record<string, string> = {
    job: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    internship: "bg-primary/10 text-primary dark:text-sky-400 border-primary/20",
    hackathon: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    competition: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    scholarship: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    event: "bg-primary/10 text-primary border-primary/20",
  }

  return (
    <BaseCard
      className={cn(
        "group relative flex flex-col justify-between hover:border-primary/40 hover:shadow-xs transition-all duration-150",
        className
      )}
    >
      <div className="space-y-3.5">
        {/* Top Header: Category Tag & Save Bookmark */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "asci-label px-2.5 py-0.5 rounded-[6px] border font-bold capitalize",
                typeColorMap[type] || "bg-secondary text-secondary-foreground border-border"
              )}
            >
              {type}
            </span>
            {matchScore && (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-[6px] bg-primary/10 text-primary dark:text-sky-400 border border-primary/20 font-semibold">
                <CheckCircle2 className="h-3 w-3" />
                <span>{matchScore}% Match</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleSaveToggle}
            aria-label={isSaved ? "Remove from saved" : "Save opportunity"}
            className={cn(
              "size-8 rounded-[6px] flex items-center justify-center border transition-colors",
              isSaved
                ? "bg-primary/10 text-primary border-primary/30"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary border-transparent"
            )}
          >
            <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
          </button>
        </div>

        {/* Title & Organization */}
        <div>
          <h4 className="asci-h4 font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            <Link href={href}>{title}</Link>
          </h4>
          <p className="asci-small text-muted-foreground flex items-center gap-1.5 mt-0.5">
            <Building className="h-3.5 w-3.5 shrink-0 opacity-70" />
            <span className="line-clamp-1">{company}</span>
          </p>
        </div>

        {/* Metadata Details: Location & Stipend/Compensation */}
        <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3 shrink-0" />
            <span>{location}</span>
          </span>
          {compensation && (
            <span className="font-semibold text-foreground font-mono">
              {compensation}
            </span>
          )}
          {deadline && (
            <span className="flex items-center gap-1 font-mono text-[11px]">
              <Clock className="h-3 w-3 shrink-0" />
              <span>{deadline}</span>
            </span>
          )}
        </div>

        {/* Skills Tags */}
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="text-[11px] font-mono px-2 py-0.5 rounded-[4px] bg-secondary/80 text-secondary-foreground border border-border/50"
              >
                {skill}
              </span>
            ))}
            {skills.length > 3 && (
              <span className="text-[10px] text-muted-foreground self-center">
                +{skills.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Card Action */}
      <div className="pt-4 mt-3 border-t border-border/50 flex items-center justify-between">
        <span className="text-xs text-muted-foreground font-medium capitalize">
          {mode || "Online"}
        </span>
        <Button size="xs" variant="primary" asChild>
          <Link href={href} className="flex items-center gap-1">
            <span>View Details</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </Button>
      </div>
    </BaseCard>
  )
}
