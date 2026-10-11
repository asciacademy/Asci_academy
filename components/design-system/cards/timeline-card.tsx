"use client"

import * as React from "react"
import Link from "next/link"
import { CheckCircle2, Clock, Circle, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { BaseCard } from "./base-card"
import { Button } from "@/components/ui/button"

export type TimelineStatus = "completed" | "in-progress" | "upcoming"

export interface TimelineCardProps {
  step: number | string
  title: string
  description?: string
  status?: TimelineStatus
  duration?: string
  skills?: string[]
  href?: string
  className?: string
}

export function TimelineCard({
  step,
  title,
  description,
  status = "upcoming",
  duration,
  skills = [],
  href,
  className,
}: TimelineCardProps) {
  const statusConfig: Record<
    TimelineStatus,
    { label: string; icon: React.ElementType; badgeClass: string }
  > = {
    completed: {
      label: "Completed",
      icon: CheckCircle2,
      badgeClass: "text-primary dark:text-sky-400 bg-primary/10 border-primary/20",
    },
    "in-progress": {
      label: "Current",
      icon: Clock,
      badgeClass: "text-primary bg-primary/10 border-primary/20",
    },
    upcoming: {
      label: "Upcoming",
      icon: Circle,
      badgeClass: "text-muted-foreground bg-secondary border-border",
    },
  }

  const currentStatus = statusConfig[status] || statusConfig.upcoming
  const StatusIcon = currentStatus.icon

  return (
    <BaseCard
      className={cn(
        "group relative flex flex-col justify-between space-y-3",
        status === "in-progress" && "border-primary/40 ring-1 ring-primary/20",
        className
      )}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-[4px] bg-secondary text-foreground border border-border">
              Step {step}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 asci-label px-2 py-0.5 rounded-[6px] border font-semibold",
                currentStatus.badgeClass
              )}
            >
              <StatusIcon className="h-3 w-3" />
              <span>{currentStatus.label}</span>
            </span>
          </div>

          {duration && (
            <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{duration}</span>
            </span>
          )}
        </div>

        <div>
          <h4 className="asci-h4 font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {title}
          </h4>
          {description && (
            <p className="asci-small text-muted-foreground line-clamp-2 mt-1">
              {description}
            </p>
          )}
        </div>

        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {skills.map((skill) => (
              <span
                key={skill}
                className="text-[11px] font-mono px-2 py-0.5 rounded-[4px] bg-secondary/80 text-secondary-foreground border border-border/50"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {href && (
        <div className="pt-3 border-t border-border/50 flex justify-end">
          <Button
            size="xs"
            variant={status === "in-progress" ? "primary" : "secondary"}
            asChild
          >
            <Link href={href} className="flex items-center gap-1">
              <span>{status === "completed" ? "Review" : status === "in-progress" ? "Continue" : "Explore"}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
      )}
    </BaseCard>
  )
}
