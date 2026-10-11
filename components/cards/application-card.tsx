"use client"

import * as React from "react"
import Link from "next/link"
import { Building2, MapPin, Calendar, Clock, ArrowRight, CheckCircle2, AlertCircle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export type ApplicationStage = "applied" | "screening" | "assessment" | "interview" | "offer" | "rejected"

export interface ApplicationCardProps {
  id: string
  roleTitle: string
  company: string
  companyLogo?: string
  location?: string
  workType?: string
  appliedDate: string
  status: ApplicationStage
  salary?: string
  nextStep?: string
  nextStepDeadline?: string
  href?: string
  onAction?: () => void
  actionLabel?: string
  className?: string
}

const PIPELINE_STAGES: { key: ApplicationStage; label: string }[] = [
  { key: "applied", label: "Applied" },
  { key: "screening", label: "Screening" },
  { key: "assessment", label: "Assessment" },
  { key: "interview", label: "Interview" },
  { key: "offer", label: "Offer" },
]

export function ApplicationCard({
  id,
  roleTitle,
  company,
  companyLogo,
  location = "Bengaluru / Remote",
  workType = "Full-Time",
  appliedDate,
  status,
  salary,
  nextStep,
  nextStepDeadline,
  href = `/career/applications/${id}`,
  onAction,
  actionLabel = "View Application",
  className,
}: ApplicationCardProps) {
  const currentStageIndex = PIPELINE_STAGES.findIndex((s) => s.key === status)
  const isRejected = status === "rejected"

  const statusBadge = () => {
    switch (status) {
      case "offer":
        return <Badge variant="success" dot>Offer Received</Badge>
      case "interview":
        return <Badge variant="accent" dot>Interview Scheduled</Badge>
      case "assessment":
        return <Badge variant="warning" dot>Assessment Pending</Badge>
      case "screening":
        return <Badge variant="info" dot>In Review</Badge>
      case "applied":
        return <Badge variant="secondary">Applied</Badge>
      case "rejected":
        return <Badge variant="destructive">Archived</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div
      data-slot="application-card"
      className={cn(
        "group relative flex flex-col rounded-xl border border-border bg-card p-5 transition-all hover:border-border-hover",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary font-semibold text-foreground text-sm">
            {companyLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={companyLogo} alt={company} className="size-full object-cover rounded-lg" />
            ) : (
              <Building2 className="size-5 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-foreground tracking-tight truncate group-hover:text-primary transition-colors">
              {roleTitle}
            </h3>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{company}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" />
                {location}
              </span>
              <span>·</span>
              <span>{workType}</span>
              {salary && (
                <>
                  <span>·</span>
                  <span className="font-mono text-foreground font-medium">{salary}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0">{statusBadge()}</div>
      </div>

      {/* Visual Pipeline Stepper */}
      {!isRejected ? (
        <div className="mt-5 pt-4 border-t border-border/60">
          <div className="flex items-center justify-between relative">
            {/* Background line */}
            <div className="absolute top-2 left-3 right-3 h-[2px] bg-secondary -z-0" />
            
            {PIPELINE_STAGES.map((stage, idx) => {
              const isPast = currentStageIndex > idx
              const isCurrent = currentStageIndex === idx

              return (
                <div key={stage.key} className="relative z-10 flex flex-col items-center">
                  <div
                    className={cn(
                      "size-4 rounded-full border-2 transition-all flex items-center justify-center",
                      isPast
                        ? "bg-[var(--success)] border-[var(--success)]"
                        : isCurrent
                        ? "bg-accent border-accent ring-4 ring-accent/20"
                        : "bg-secondary border-border"
                    )}
                  >
                    {isPast && <CheckCircle2 className="size-2.5 text-white" />}
                  </div>
                  <span
                    className={cn(
                      "mt-1.5 text-[10px] tracking-tight whitespace-nowrap",
                      isCurrent
                        ? "font-semibold text-foreground"
                        : isPast
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60"
                    )}
                  >
                    {stage.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="mt-4 p-2.5 rounded-lg bg-secondary/50 border border-border/60 flex items-center gap-2 text-xs text-muted-foreground">
          <XCircle className="size-4 text-destructive shrink-0" />
          <span>Application was reviewed and concluded. Feedback logged in profile.</span>
        </div>
      )}

      {/* Next Step Banner if present */}
      {nextStep && !isRejected && (
        <div className="mt-4 flex items-center justify-between gap-3 p-3 rounded-lg bg-accent/5 border border-accent/20 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="size-4 text-accent shrink-0" />
            <div className="min-w-0">
              <span className="font-medium text-foreground truncate block">{nextStep}</span>
              {nextStepDeadline && (
                <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1 mt-0.5">
                  <Clock className="size-3" />
                  Due by {nextStepDeadline}
                </span>
              )}
            </div>
          </div>
          {onAction && (
            <Button size="xs" variant="primary" onClick={onAction}>
              Start
            </Button>
          )}
        </div>
      )}

      {/* Footer Meta */}
      <div className="mt-5 pt-3.5 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Calendar className="size-3.5" />
          Applied on {appliedDate}
        </span>
        <Button asChild variant="ghost" size="xs" className="gap-1 text-primary hover:text-primary-active p-0 h-auto">
          <Link href={href}>
            {actionLabel}
            <ArrowRight className="size-3" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
