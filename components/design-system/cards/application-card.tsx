"use client"

import * as React from "react"
import Link from "next/link"
import {
  Building,
  Calendar,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  UserCheck,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { BaseCard } from "./base-card"
import { Button } from "@/components/ui/button"

export type ApplicationStage =
  | "applied"
  | "active"
  | "assessment"
  | "interview"
  | "selected"
  | "rejected"
  | "saved"

export interface ApplicationCardProps {
  id: string
  role: string
  company: string
  stage: ApplicationStage
  appliedDate?: string
  lastUpdated?: string
  nextStep?: string
  scheduledAt?: string
  href?: string
  onAction?: (id: string) => void
  className?: string
}

export function ApplicationCard({
  id,
  role,
  company,
  stage = "applied",
  appliedDate,
  lastUpdated,
  nextStep,
  scheduledAt,
  href = `/applications`,
  onAction,
  className,
}: ApplicationCardProps) {
  const stageConfig: Record<
    ApplicationStage,
    { label: string; badgeClass: string; icon: React.ElementType }
  > = {
    applied: {
      label: "Applied",
      badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
      icon: Clock,
    },
    active: {
      label: "In Review",
      badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      icon: Clock,
    },
    assessment: {
      label: "Assessment",
      badgeClass: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
      icon: FileText,
    },
    interview: {
      label: "Interview",
      badgeClass: "bg-primary/10 text-primary border-primary/20",
      icon: UserCheck,
    },
    selected: {
      label: "Offer / Selected",
      badgeClass: "bg-primary/10 text-primary dark:text-sky-400 border-primary/20",
      icon: CheckCircle2,
    },
    rejected: {
      label: "Archived",
      badgeClass: "bg-muted text-muted-foreground border-border",
      icon: AlertCircle,
    },
    saved: {
      label: "Saved Draft",
      badgeClass: "bg-secondary text-secondary-foreground border-border",
      icon: Clock,
    },
  }

  const currentStage = stageConfig[stage] || stageConfig.applied
  const StageIcon = currentStage.icon

  return (
    <BaseCard
      className={cn(
        "group relative flex flex-col justify-between hover:border-primary/40 hover:shadow-xs transition-all duration-150",
        className
      )}
    >
      <div className="space-y-3">
        {/* Top: Status Badge & Applied Date */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 asci-label px-2.5 py-0.5 rounded-[6px] border font-bold",
              currentStage.badgeClass
            )}
          >
            <StageIcon className="h-3 w-3" />
            <span>{currentStage.label}</span>
          </span>

          {appliedDate && (
            <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{appliedDate}</span>
            </span>
          )}
        </div>

        {/* Role & Company */}
        <div>
          <h4 className="asci-h4 font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            <Link href={href}>{role}</Link>
          </h4>
          <p className="asci-small text-muted-foreground flex items-center gap-1.5 mt-0.5">
            <Building className="h-3.5 w-3.5 shrink-0 opacity-70" />
            <span className="line-clamp-1">{company}</span>
          </p>
        </div>

        {/* Next Step / Alert Banner */}
        {nextStep && (
          <div className="p-2.5 rounded-[6px] bg-secondary/50 border border-border/60 text-xs text-foreground space-y-0.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold block">
              Next Action:
            </span>
            <p className="font-medium line-clamp-1">{nextStep}</p>
            {scheduledAt && (
              <span className="text-[11px] font-mono text-primary font-semibold block">
                Scheduled: {scheduledAt}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="pt-3.5 mt-3 border-t border-border/50 flex items-center justify-between">
        <span className="text-xs font-mono text-muted-foreground">
          {lastUpdated ? `Updated ${lastUpdated}` : "ID: " + id.slice(0, 6)}
        </span>

        <Button
          size="xs"
          variant={stage === "interview" || stage === "assessment" ? "primary" : "secondary"}
          asChild
        >
          <Link href={href} className="flex items-center gap-1">
            <span>Track</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </Button>
      </div>
    </BaseCard>
  )
}
