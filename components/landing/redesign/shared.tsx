import React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY DESIGN SYSTEM — SHARED UTILITIES (UNSTOP THEME & COLORS)
 * ============================================================================
 * Strictly follows the Unstop theme & visual hierarchy:
 * - Unstop Signature Royal Blue: #1C4980
 * - Sapphire Action Blue: #0D6EFD
 * - Bright Trophy Amber / Gold: #F59E0B / #FFB800
 * - Crisp Pearl Canvas: bg-[#F8FAFC] / bg-white dark:bg-[#0B0E14]
 * - Card Surfaces: bg-white dark:bg-[#131B2E]
 * - Hairline Borders: border-slate-200 dark:border-white/10
 * - Elevation: shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all
 */

export function LandingContainer({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <div
      id={id}
      className={cn(
        "w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </div>
  )
}

export interface SectionHeaderProps {
  badge?: string
  title: string
  description?: string
  action?: {
    label: string
    href: string
  }
  className?: string
}

export function SectionHeader({
  badge,
  title,
  description,
  action,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8",
        className
      )}
    >
      <div className="max-w-3xl">
        {badge && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-[#1C4980] dark:text-blue-300 mb-3 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#1C4980] dark:bg-blue-400 animate-pulse" />
            {badge}
          </div>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            {description}
          </p>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C4980] hover:text-[#0D6EFD] dark:text-blue-400 dark:hover:text-blue-300 transition-colors group shrink-0 self-start md:self-end"
        >
          <span>{action.label}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  )
}

export function AsciBadge({
  children,
  variant = "neutral",
  size = "md",
  className = "",
}: {
  children: React.ReactNode
  variant?: "neutral" | "sapphire" | "unstop" | "orange" | "gold" | "success" | "purple" | "warning" | "error" | "outline"
  size?: "sm" | "md"
  className?: string
}) {
  const variantStyles: Record<string, string> = {
    neutral: "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10",
    unstop: "bg-blue-50 text-[#1C4980] border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/60",
    sapphire: "bg-blue-50 text-[#0D6EFD] border-blue-200 dark:bg-blue-950/50 dark:text-[#38BDF8] dark:border-blue-800/60",
    orange: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50",
    gold: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50",
    warning: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50",
    success: "bg-blue-50 text-[#1C4980] border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/50",
    purple: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800/50",
    error: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-800/50",
    outline: "bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10",
  }

  const sizeStyles = {
    sm: "text-[11px] px-2.5 py-0.5 font-medium",
    md: "text-xs px-3 py-1 font-medium",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border transition-colors select-none font-sans",
        variantStyles[variant] || variantStyles.neutral,
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  )
}

export function AsciButton({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  onClick,
  ...props
}: {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline" | "gold" | "ghost"
  size?: "sm" | "md" | "lg"
  href?: string
  className?: string
  onClick?: () => void
  [key: string]: any
}) {
  const base =
    "inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-xl select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C4980] focus-visible:ring-offset-2 active:scale-[0.98]"

  const variants = {
    primary:
      "bg-[#1C4980] hover:bg-[#153a66] text-white shadow-sm hover:shadow-md dark:bg-[#0D6EFD] dark:hover:bg-[#0060c2]",
    secondary:
      "bg-blue-50 text-[#1C4980] hover:bg-blue-100 border border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60",
    outline:
      "bg-white hover:bg-slate-50 dark:bg-[#111722] dark:hover:bg-white/5 text-slate-800 dark:text-white border border-slate-200 dark:border-white/10 hover:border-[#1C4980] dark:hover:border-blue-400 hover:text-[#1C4980] dark:hover:text-blue-300 shadow-2xs",
    gold:
      "bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold shadow-sm hover:shadow-md",
    ghost:
      "bg-transparent text-slate-700 dark:text-slate-300 hover:text-[#1C4980] dark:hover:text-white hover:bg-blue-50/60 dark:hover:bg-white/5",
  }

  const sizes = {
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-10 px-4 text-sm gap-2",
    lg: "h-12 px-6 text-base gap-2.5",
  }

  const combined = cn(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <Link href={href} className={combined} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={combined} {...props}>
      {children}
    </button>
  )
}

/**
 * Clean Empty State Component (Rule 41)
 * Never show fictional content; show an honest empty state with a single clear next action.
 */
export function EmptyState({
  title,
  description,
  action,
  className = "",
  icon: Icon,
}: {
  title: string
  description?: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
  className?: string
  icon?: React.ElementType
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 sm:p-12 rounded-2xl border border-dashed border-slate-300 dark:border-white/10 bg-slate-50/60 dark:bg-white/[0.02]",
        className
      )}
    >
      {Icon && (
        <div className="w-12 h-12 rounded-xl bg-slate-200/60 dark:bg-white/5 border border-slate-300/80 dark:border-white/10 flex items-center justify-center mb-4 text-slate-500 dark:text-slate-400">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
          {description}
        </p>
      )}
      {action && (
        <div className="mt-5">
          {action.href ? (
            <Link
              href={action.href}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#0D6EFD] hover:bg-[#1C49C2] text-white transition-colors shadow-2xs"
            >
              <span>{action.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#0D6EFD] hover:bg-[#1C49C2] text-white transition-colors shadow-2xs"
            >
              <span>{action.label}</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * Clean Error State Component (Rule 39 & 42)
 */
export function ErrorState({
  title = "Unable to load data",
  description = "A connection error occurred. Please try again.",
  onRetry,
  className = "",
}: {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 sm:p-10 rounded-2xl border border-red-200/80 dark:border-red-950/60 bg-red-50/40 dark:bg-red-950/10",
        className
      )}
    >
      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        {description}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 px-4 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-white/10 text-slate-900 dark:text-white border border-slate-300 dark:border-white/20 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          Retry
        </button>
      )}
    </div>
  )
}

/**
 * Skeleton Components (Rule 40)
 * Visual placeholders matching exact dimensions with zero fake data.
 */
export function CourseCardSkeleton() {
  return (
    <div className="flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 animate-pulse">
      <div>
        <div className="w-full h-36 rounded-xl bg-slate-200 dark:bg-white/5 mb-4" />
        <div className="w-20 h-4 rounded-md bg-slate-200 dark:bg-white/5 mb-2" />
        <div className="w-3/4 h-5 rounded-md bg-slate-200 dark:bg-white/5 mb-2" />
        <div className="w-full h-12 rounded-md bg-slate-200 dark:bg-white/5" />
      </div>
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
        <div className="w-24 h-4 rounded bg-slate-200 dark:bg-white/5" />
        <div className="w-16 h-4 rounded bg-slate-200 dark:bg-white/5" />
      </div>
    </div>
  )
}

export function ProjectSkeleton() {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 animate-pulse">
      <div className="w-28 h-5 rounded bg-slate-200 dark:bg-white/5 mb-3" />
      <div className="w-3/4 h-6 rounded bg-slate-200 dark:bg-white/5 mb-3" />
      <div className="w-full h-12 rounded bg-slate-200 dark:bg-white/5 mb-4" />
      <div className="flex gap-2">
        <div className="w-16 h-5 rounded bg-slate-200 dark:bg-white/5" />
        <div className="w-16 h-5 rounded bg-slate-200 dark:bg-white/5" />
      </div>
    </div>
  )
}

