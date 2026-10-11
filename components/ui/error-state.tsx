"use client"

import * as React from "react"
import Link from "next/link"
import { AlertCircle, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export interface ErrorStateAction {
  label: string
  onClick?: () => void
  href?: string
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive"
}

export interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ComponentType<{ className?: string }> | React.ReactNode
  title?: string
  message?: string
  description?: string
  lastUpdated?: string
  onRetry?: () => void
  isRetrying?: boolean
  retryLabel?: string
  action?: ErrorStateAction | React.ReactNode
  secondaryAction?: ErrorStateAction | React.ReactNode
  compact?: boolean
  bordered?: boolean
}

/**
 * Standardized Error State with Mandatory Recovery Action
 * Communicates: failure context, human reason, and actionable recovery.
 */
export function ErrorState({
  icon: IconOrElement,
  title = "Something went wrong",
  message,
  description,
  lastUpdated,
  onRetry,
  isRetrying = false,
  retryLabel = "Retry",
  action,
  secondaryAction,
  compact = false,
  bordered = true,
  className,
  ...props
}: ErrorStateProps) {
  const displayMessage = message || description || "We encountered an issue while processing your request."

  const renderAction = (act: ErrorStateAction | React.ReactNode, isPrimary = true) => {
    if (!act) return null
    if (React.isValidElement(act)) return act

    const actionObj = act as ErrorStateAction
    const buttonVariant = actionObj.variant ?? (isPrimary ? "primary" : "secondary")

    if (actionObj.href) {
      return (
        <Button asChild variant={buttonVariant} size="sm">
          <Link href={actionObj.href}>{actionObj.label}</Link>
        </Button>
      )
    }

    return (
      <Button
        variant={buttonVariant}
        size="sm"
        onClick={actionObj.onClick}
      >
        {actionObj.label}
      </Button>
    )
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      data-slot="error-state"
      className={cn(
        "flex flex-col items-center justify-center text-center select-none",
        bordered && "rounded-2xl border border-destructive/20 bg-destructive/5 backdrop-blur-xs",
        compact ? "p-6 max-w-sm" : "p-8 sm:p-10 max-w-md mx-auto my-6",
        className
      )}
      {...props}
    >
      {/* Icon with subtle halo */}
      <div className="h-11 w-11 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mb-3.5 border border-destructive/20 shadow-xs">
        {IconOrElement ? (
          typeof IconOrElement === "function" ? (
            <IconOrElement className="h-5 w-5" />
          ) : (
            IconOrElement
          )
        ) : (
          <AlertCircle className="h-5 w-5" />
        )}
      </div>

      {/* Title & Human Explanation */}
      <h3 className="text-base font-semibold text-foreground tracking-tight font-sans font-bold">
        {title}
      </h3>
      <p className="mt-1.5 text-xs text-muted-foreground max-w-xs leading-relaxed font-sans">
        {displayMessage}
      </p>

      {/* Last Updated Context (if available) */}
      {lastUpdated && (
        <div className="mt-2 text-[11px] font-mono text-muted-foreground/80">
          Last updated: <span className="font-semibold text-foreground">{lastUpdated}</span>
        </div>
      )}

      {/* Mandatory / Recommended Recovery Actions */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        {onRetry && (
          <Button
            type="button"
            onClick={onRetry}
            disabled={isRetrying}
            loading={isRetrying}
            size="sm"
            className="gap-1.5"
          >
            {!isRetrying && <RotateCcw className="h-3.5 w-3.5" />}
            <span>{isRetrying ? "Retrying..." : retryLabel}</span>
          </Button>
        )}

        {renderAction(action, !onRetry)}
        {renderAction(secondaryAction, false)}
      </div>
    </div>
  )
}
