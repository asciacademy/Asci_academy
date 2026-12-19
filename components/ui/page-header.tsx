import * as React from "react"
import { cn } from "@/lib/utils"

export interface PageHeaderProps {
  title: string
  description?: string
  breadcrumb?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}

/**
 * Canonical Phase 5 page header (no all-caps labels above headings).
 */
export function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "border-b border-[var(--ds-border)] pb-6",
        className
      )}
    >
      {breadcrumb && <div className="mb-3 text-xs font-medium text-[var(--ds-text-muted)]">{breadcrumb}</div>}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="us-section-accent font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-[38px] sm:leading-[1.12]">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl pl-3.5 text-[15px] leading-relaxed text-[var(--ds-text-muted)] sm:text-base">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
    </header>
  )
}
