"use client"

import * as React from "react"
import Link from "next/link"
import { AlertCircle, Clock, ArrowRight, Trophy, Briefcase, FileCode2, GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export type DeadlineType = "hackathon" | "job" | "internship" | "assignment" | "assessment" | string

export interface DeadlineItemProps {
  id: string
  title: string
  organization?: string
  type?: DeadlineType
  dueAt: string
  daysRemaining?: number
  hoursRemaining?: number
  actionUrl?: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function DeadlineItem({
  id,
  title,
  organization,
  type = "assignment",
  dueAt,
  daysRemaining,
  hoursRemaining,
  actionUrl = `/deadlines/${id}`,
  actionLabel = "Action",
  onAction,
  className,
}: DeadlineItemProps) {
  // Compute urgency: <= 2 days or hoursRemaining is urgent
  const isCritical =
    (typeof daysRemaining === "number" && daysRemaining <= 2) ||
    (typeof hoursRemaining === "number" && hoursRemaining <= 48)

  const isWarning =
    typeof daysRemaining === "number" && daysRemaining > 2 && daysRemaining <= 7

  const renderCountdown = () => {
    if (typeof hoursRemaining === "number" && hoursRemaining < 24) {
      return `${hoursRemaining}h remaining`
    }
    if (typeof daysRemaining === "number") {
      if (daysRemaining === 0) return "Closes today"
      if (daysRemaining === 1) return "Closes tomorrow"
      return `${daysRemaining} days left`
    }
    return `Due ${dueAt}`
  }

  const getTypeIcon = () => {
    switch (type) {
      case "hackathon":
        return <Trophy className="size-3.5 text-accent" />
      case "job":
      case "internship":
        return <Briefcase className="size-3.5 text-foreground" />
      case "assessment":
        return <FileCode2 className="size-3.5 text-primary" />
      default:
        return <GraduationCap className="size-3.5 text-muted-foreground" />
    }
  }

  return (
    <div
      data-slot="deadline-item"
      className={cn(
        "group flex items-center justify-between gap-4 p-3.5 rounded-lg border transition-all",
        isCritical
          ? "border-destructive/40 bg-destructive/5 hover:border-destructive/60"
          : isWarning
          ? "border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50"
          : "border-border bg-card hover:border-border-hover",
        className
      )}
    >
      <div className="flex items-start sm:items-center gap-3 min-w-0">
        <div
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-md border",
            isCritical
              ? "bg-destructive/10 border-destructive/20 text-destructive"
              : isWarning
              ? "bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400"
              : "bg-secondary border-border text-muted-foreground"
          )}
        >
          {isCritical ? (
            <AlertCircle className="size-4 animate-pulse" />
          ) : (
            <Clock className="size-4" />
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-xs sm:text-sm text-foreground tracking-tight truncate group-hover:text-primary transition-colors">
              {title}
            </span>
            <Badge
              variant={isCritical ? "destructive" : isWarning ? "warning" : "secondary"}
              className="text-[10px] font-mono shrink-0 py-0"
            >
              {renderCountdown()}
            </Badge>
          </div>

          <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
            {organization && <span className="truncate">{organization}</span>}
            {organization && <span>·</span>}
            <span className="inline-flex items-center gap-1 capitalize text-[11px]">
              {getTypeIcon()}
              {type}
            </span>
            <span>·</span>
            <span className="font-mono text-[11px]">{dueAt}</span>
          </div>
        </div>
      </div>

      <div className="shrink-0">
        {onAction ? (
          <Button
            size="xs"
            variant={isCritical ? "destructive" : "secondary"}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        ) : (
          <Button
            asChild
            size="xs"
            variant={isCritical ? "destructive" : "secondary"}
          >
            <Link href={actionUrl}>
              <span>{actionLabel}</span>
              <ArrowRight className="size-3 ml-1" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  )
}
