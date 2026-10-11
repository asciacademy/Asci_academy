"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export interface EmptyStateAction {
  label: string
  onClick?: () => void
  href?: string
  variant?: "primary" | "secondary" | "outline" | "ghost"
}

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ComponentType<{ className?: string }> | React.ReactNode
  title: string
  description?: string
  action?: EmptyStateAction | React.ReactNode
  secondaryAction?: EmptyStateAction | React.ReactNode
  compact?: boolean
  bordered?: boolean
}

export function EmptyState({
  icon: IconOrElement,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  bordered = true,
  className,
  children,
  ...props
}: EmptyStateProps) {
  const renderAction = (act: EmptyStateAction | React.ReactNode, isPrimary = true) => {
    if (!act) return null
    if (React.isValidElement(act)) return act

    const actionObj = act as EmptyStateAction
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
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center justify-center text-center",
        bordered && "rounded-lg border border-dashed border-border bg-card/50",
        compact ? "py-8 px-4" : "py-14 px-6 md:py-18",
        className
      )}
      {...props}
    >
      {IconOrElement && (
        <div className="mb-3.5 flex size-11 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground shadow-xs">
          {typeof IconOrElement === "function" ? (
            <IconOrElement className="size-5" />
          ) : React.isValidElement(IconOrElement) ? (
            IconOrElement
          ) : null}
        </div>
      )}

      <h3 className="text-base font-semibold text-foreground tracking-tight max-w-sm">
        {title}
      </h3>

      {description && (
        <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed text-balance">
          {description}
        </p>
      )}

      {(action || secondaryAction) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {renderAction(action, true)}
          {renderAction(secondaryAction, false)}
        </div>
      )}

      {children && <div className="mt-4 w-full max-w-md">{children}</div>}
    </div>
  )
}
