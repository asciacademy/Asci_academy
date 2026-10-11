"use client"

import React from "react"
import Link from "next/link"
import { AlertCircle, RotateCcw, CheckCircle2, X } from "lucide-react"
import { CategoryIllustration, IllustrationCategory } from "@/components/ui/category-illustrations"
import { cn } from "@/lib/utils"

export type ComponentState = "idle" | "loading" | "empty" | "error" | "success"

/* ==========================================================================
   1. EMPTY STATE
   Requirement: Small illustration, Short explanation, One CTA
   ========================================================================== */

export interface EmptyStateProps {
  illustration?: IllustrationCategory | React.ReactNode
  illustrationSize?: number
  title?: string
  explanation?: string
  description?: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
  className?: string
}

export function EmptyState({
  illustration = "learning",
  illustrationSize = 56,
  title = "No items found",
  explanation,
  description,
  action,
  className,
}: EmptyStateProps) {
  const message = explanation || description || "There are no entries available in this category yet."

  return (
    <div
      role="region"
      aria-label={title}
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 sm:p-12 rounded-2xl border border-hairline/60 bg-card/60 backdrop-blur-xs select-none max-w-lg mx-auto my-6",
        className
      )}
    >
      {/* Small Illustration */}
      <div className="mb-4 flex items-center justify-center shrink-0">
        {typeof illustration === "string" ? (
          <CategoryIllustration
            category={illustration as IllustrationCategory}
            size={illustrationSize}
            className="drop-shadow-xs"
          />
        ) : (
          illustration
        )}
      </div>

      {/* Short Explanation */}
      <h3 className="text-base font-sans font-semibold text-foreground tracking-tight">
        {title}
      </h3>
      <p className="mt-1.5 text-xs text-muted-foreground max-w-xs leading-relaxed font-sans">
        {message}
      </p>

      {/* Exactly One CTA */}
      {action && (
        <div className="mt-5">
          {action.href ? (
            <Link
              href={action.href}
              className="inline-flex items-center justify-center rounded-xl bg-foreground text-background px-4 py-2 text-xs font-medium hover:bg-foreground/90 transition-colors shadow-xs"
            >
              {action.label}
            </Link>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className="inline-flex items-center justify-center rounded-xl bg-foreground text-background px-4 py-2 text-xs font-medium hover:bg-foreground/90 transition-colors shadow-xs cursor-pointer"
            >
              {action.label}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   2. ERROR STATE
   Phase 10 Requirement:
   "Couldn't refresh opportunities."
   Last updated:
   12 minutes ago
   [Retry]
   ========================================================================== */

export interface ErrorStateProps {
  title?: string
  message?: string
  lastUpdated?: string
  onRetry?: () => void
  isRetrying?: boolean
  className?: string
}

export function ErrorState({
  title = "Something went wrong.",
  message,
  lastUpdated,
  onRetry,
  isRetrying = false,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center text-center p-6 sm:p-8 rounded-2xl border border-rose-500/20 bg-rose-500/5 select-none max-w-md mx-auto my-6 space-y-3",
        className
      )}
    >
      <div className="h-10 w-10 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center">
        <AlertCircle className="h-5 w-5" />
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-foreground tracking-tight font-sans font-bold">
          {title}
        </h3>
        {message && (
          <p className="text-xs text-muted-foreground max-w-xs leading-relaxed font-sans">
            {message}
          </p>
        )}
        {lastUpdated && (
          <div className="text-[11px] font-mono text-muted-foreground/80 pt-0.5">
            Last updated: <span className="font-semibold text-foreground">{lastUpdated}</span>
          </div>
        )}
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-foreground text-background px-4 py-2 text-xs font-semibold hover:bg-foreground/90 active:scale-[0.98] transition-all duration-150 shadow-xs cursor-pointer disabled:opacity-60"
        >
          <RotateCcw className={cn("h-3.5 w-3.5", isRetrying && "animate-spin")} />
          <span>{isRetrying ? "Retrying..." : "Retry"}</span>
        </button>
      )}
    </div>
  )
}


/* ==========================================================================
   3. SUCCESS FEEDBACK
   Requirement: Clear feedback. Do not use giant toast systems.
   ========================================================================== */

export interface SuccessFeedbackProps {
  message: string
  description?: string
  onDismiss?: () => void
  inline?: boolean
  className?: string
}

export function SuccessFeedback({
  message,
  description,
  onDismiss,
  inline = false,
  className,
}: SuccessFeedbackProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-primary/25 bg-primary/10 text-foreground transition-all",
        !inline && "my-3 max-w-lg mx-auto shadow-xs",
        className
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="h-6 w-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
          <CheckCircle2 className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-foreground truncate">
            {message}
          </p>
          {description && (
            <p className="text-[11px] text-muted-foreground truncate">
              {description}
            </p>
          )}
        </div>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-primary/20 transition-colors cursor-pointer shrink-0"
          aria-label="Dismiss feedback"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  )
}

/* ==========================================================================
   4. UNIFIED COMPONENT STATE SYSTEM CONTAINER
   Orchestrates: loading | empty | error | success | ready
   ========================================================================== */

export interface StateSystemContainerProps {
  state: ComponentState
  skeleton?: React.ReactNode
  empty?: {
    illustration?: IllustrationCategory | React.ReactNode
    title?: string
    explanation?: string
    action?: {
      label: string
      href?: string
      onClick?: () => void
    }
  }
  error?: {
    title?: string
    message?: string
    onRetry?: () => void
  }
  success?: {
    message: string
    description?: string
  }
  children?: React.ReactNode
  className?: string
}

export function StateSystemContainer({
  state,
  skeleton,
  empty,
  error,
  success,
  children,
  className,
}: StateSystemContainerProps) {
  if (state === "loading") {
    return <div className={cn("w-full animate-in fade-in-50 duration-200", className)}>{skeleton}</div>
  }

  if (state === "error") {
    return (
      <div className={className}>
        <ErrorState
          title={error?.title || "Something went wrong."}
          message={error?.message}
          onRetry={error?.onRetry}
        />
      </div>
    )
  }

  if (state === "empty") {
    return (
      <div className={className}>
        <EmptyState
          illustration={empty?.illustration}
          title={empty?.title}
          explanation={empty?.explanation}
          action={empty?.action}
        />
      </div>
    )
  }

  return (
    <div className={className}>
      {state === "success" && success && (
        <SuccessFeedback message={success.message} description={success.description} />
      )}
      {children}
    </div>
  )
}
