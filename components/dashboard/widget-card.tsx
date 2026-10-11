"use client"

import React from "react"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { ErrorState } from "@/components/ui/error-state"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { DashboardWidget } from "@/lib/widgets/widget-types"
import { Sparkles, Clock, Lock } from "lucide-react"

export interface WidgetCardProps {
  widget: DashboardWidget
  children?: React.ReactNode
  skeleton?: React.ReactNode
  onRetry?: () => void
  className?: string
}

/**
 * Responsive Column Span Helper
 */
const COL_SPAN_SM: Record<number, string> = {
  4: "col-span-4",
  6: "col-span-6",
  8: "col-span-8",
  12: "col-span-12",
}

const COL_SPAN_MD: Record<number, string> = {
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
  12: "md:col-span-12",
}

const COL_SPAN_LG: Record<number, string> = {
  4: "lg:col-span-4",
  6: "lg:col-span-6",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
}

const COL_SPAN_XL: Record<number, string> = {
  4: "xl:col-span-4",
  6: "xl:col-span-6",
  8: "xl:col-span-8",
  12: "xl:col-span-12",
}

function getColSpanClasses(span?: DashboardWidget["colSpan"]): string {
  if (!span) return "col-span-12 md:col-span-6 lg:col-span-4"

  const sm = span.sm ? (COL_SPAN_SM[span.sm] || `col-span-${span.sm}`) : "col-span-12"
  const md = span.md ? (COL_SPAN_MD[span.md] || `md:col-span-${span.md}`) : ""
  const lg = span.lg ? (COL_SPAN_LG[span.lg] || `lg:col-span-${span.lg}`) : ""
  const xl = span.xl ? (COL_SPAN_XL[span.xl] || `xl:col-span-${span.xl}`) : ""

  return cn(sm, md, lg, xl)
}

/**
 * Standardized Widget Container with Error Isolation & Dynamic States
 */
export function WidgetCard({
  widget,
  children,
  skeleton,
  onRetry,
  className,
}: WidgetCardProps) {
  const colSpanClass = getColSpanClasses(widget.colSpan)

  // 1. Dynamic State: Loading Skeleton
  if (widget.loading) {
    return (
      <div
        data-testid={`widget-skeleton-${widget.id}`}
        className={cn(
          "rounded-3xl border border-border/70 bg-card p-6 shadow-xs animate-in fade-in duration-200",
          colSpanClass,
          className
        )}
      >
        {skeleton || (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-36 rounded-md" />
              <Skeleton className="h-4 w-12 rounded-full" />
            </div>
            <Skeleton className="h-20 w-full rounded-2xl" />
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Skeleton className="h-10 rounded-xl" />
              <Skeleton className="h-10 rounded-xl" />
            </div>
          </div>
        )}
      </div>
    )
  }

  // 2. Dynamic State: Isolated Error
  if (widget.error) {
    return (
      <div className={cn("col-span-12 md:col-span-6 lg:col-span-4", colSpanClass, className)}>
        <ErrorState
          title={`Couldn't load ${widget.title.toLowerCase()}`}
          message={widget.error.message}
          lastUpdated={widget.error.lastUpdated}
          onRetry={widget.error.onRetry || onRetry}
          compact
        />
      </div>
    )
  }

  // 3. Strategic Coming Soon State (Only when marked with strategicComingSoon)
  if (widget.status === "comingSoon") {
    return (
      <div
        data-testid={`widget-coming-soon-${widget.id}`}
        className={cn(
          "rounded-2xl border border-dashed border-border/80 bg-secondary/15 p-6 flex flex-col justify-between select-none relative overflow-hidden group",
          colSpanClass,
          className
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-sans text-sm font-bold text-foreground">
                {widget.title}
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-primary/10 text-primary border border-primary/20">
                Coming Soon
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {widget.subtitle || "Under active development for the ASCI roadmap."}
            </p>
          </div>
          <div className="size-8 rounded-xl bg-secondary/50 flex items-center justify-center text-muted-foreground shrink-0">
            <Lock className="size-4 opacity-70" />
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="size-3 text-primary" />
            <span>Roadmap Integration</span>
          </span>
          <span className="opacity-70">Architecture Ready</span>
        </div>
      </div>
    )
  }

  // 4. Default / Ready Widget wrapped in strict Error Boundary
  return (
    <div
      data-testid={`widget-${widget.id}`}
      className={cn(
        "rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs flex flex-col transition-all duration-200 hover:border-border hover:shadow-subtle group",
        colSpanClass,
        className
      )}
    >
      <ErrorBoundary
        title={`Error in ${widget.title}`}
        message="This widget encountered an unexpected error and was safely isolated."
        compact
      >
        {/* Widget Header */}
        <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-sans text-sm sm:text-base font-bold text-foreground tracking-tight truncate">
                {widget.title}
              </h3>
              {widget.status === "beta" && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  Beta
                </span>
              )}
            </div>
            {widget.subtitle && (
              <p className="text-xs text-muted-foreground truncate font-sans">
                {widget.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Widget Body */}
        <div className="flex-1 min-w-0">
          {children}
        </div>
      </ErrorBoundary>
    </div>
  )
}
