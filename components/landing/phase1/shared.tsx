"use client"

import React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { ArrowRight, Star } from "lucide-react"
import { ValidBadgeType } from "./design-tokens"

/**
 * ============================================================================
 * ASCI ACADEMY — PHASE 0 SHARED PRIMITIVES & ALIGNMENT SYSTEM
 * ============================================================================
 *
 * Core Principle: "Simple components, strong hierarchy, precise alignment."
 *
 * Rules Enforced:
 *   - Rule 02: Master Container (max 1280px, expand to 1360px, 32px tablet, 20px mobile)
 *   - Rule 04: Vertical Rhythm scale (80–120px desktop, 48–72px mobile)
 *   - Rule 05: Typography scale & intentional weights (no 800/900 bloat)
 *   - Rule 06: Max text width (Hero 560px, Section description 620px)
 *   - Rule 07 & 08: 16px radius cards, neutral 1px border, consistent internal gap
 *   - Rule 14: Standardized badges (BESTSELLER, NEW, BEGINNER, INTERMEDIATE, ADVANCED, FREE, FEATURED)
 *   - Rule 18: Button system (3 primary variants, 44–48px desktop height, min 44px touch target)
 *   - Rule 19 & 21: Lucide icon family, optical alignment (display: flex; align-items: center; gap: 8px)
 *   - Rule 22: Reusable section header with left-aligned hierarchy
 */

// ─── MASTER CONTAINER (Rule 02) ─────────────────────────────────────────────

export function P1Container({
  children,
  className,
  id,
  as: Tag = "div",
}: {
  children: React.ReactNode
  className?: string
  id?: string
  as?: "div" | "section" | "nav" | "header" | "footer"
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "w-full max-w-[1280px] xl:max-w-[1360px] mx-auto px-5 sm:px-6 md:px-8 lg:px-8",
        className
      )}
    >
      {children}
    </Tag>
  )
}

// ─── SECTION WRAPPER (Rule 04 & 23) ─────────────────────────────────────────

export function P1Section({
  children,
  className,
  id,
  padding = "md",
}: {
  children: React.ReactNode
  className?: string
  id?: string
  padding?: "sm" | "md" | "lg" | "none"
}) {
  const paddings = {
    none: "",
    sm: "py-10 sm:py-12 lg:py-16",
    md: "py-12 sm:py-16 lg:py-24", // 48px mobile, 64px tablet, 96px desktop
    lg: "py-16 sm:py-20 lg:py-28", // 64px mobile, 80px tablet, 112px desktop
  }

  return (
    <section
      id={id}
      className={cn("relative w-full", paddings[padding], className)}
    >
      {children}
    </section>
  )
}

// ─── SECTION HEADER (Rule 22 & 06) ──────────────────────────────────────────

export function P1SectionHeader({
  badge,
  title,
  description,
  action,
  align = "left",
  className,
}: {
  badge?: string
  title: string
  description?: string
  action?: { label: string; href: string }
  align?: "left" | "center"
  className?: string
}) {
  return (
    <div
      className={cn(
        "mb-8 sm:mb-10 lg:mb-12",
        align === "center" ? "text-center" : "flex flex-col md:flex-row md:items-end justify-between gap-4",
        className
      )}
    >
      <div className={cn(align === "center" ? "mx-auto max-w-[620px]" : "max-w-[680px]")}>
        {badge && (
          <div className="mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase bg-[#7C3AED]/10 text-[#C084FC] border border-[#7C3AED]/20">
              {badge}
            </span>
          </div>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight text-white leading-[1.15]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base lg:text-[17px] text-[#9CA3AF] leading-relaxed max-w-[620px]">
            {description}
          </p>
        )}
      </div>

      {action && align === "left" && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#C084FC] hover:text-[#D946EF] transition-colors group shrink-0 self-start md:self-end pb-1"
        >
          <span>{action.label}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  )
}

// ─── BUTTON SYSTEM (Rule 18) ────────────────────────────────────────────────

type ButtonVariant = "primary" | "secondary" | "tertiary"
type ButtonSize = "sm" | "md" | "lg"

export function P1Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  onClick,
  disabled,
  ...props
}: {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  className?: string
  onClick?: () => void
  disabled?: boolean
  [key: string]: unknown
}) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-xl transition-colors duration-150 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A] disabled:opacity-50 disabled:pointer-events-none"

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-xs",
    secondary:
      "bg-white/[0.04] hover:bg-white/[0.08] text-white border border-[#2E2E38] hover:border-[#3E3E4C]",
    tertiary:
      "bg-transparent text-[#9CA3AF] hover:text-white px-2",
  }

  // Desktop: 44-48px height, Small: 36-40px, Touch target: >= 44px
  const sizes: Record<ButtonSize, string> = {
    sm: "h-9 sm:h-10 min-h-[36px] px-3.5 text-xs gap-1.5",
    md: "h-11 sm:h-12 min-h-[44px] px-5 text-sm gap-2",
    lg: "h-12 sm:h-12 min-h-[48px] px-6 text-base gap-2.5",
  }

  const combined = cn(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <Link href={href} className={combined} {...(props as Record<string, unknown>)}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled} className={combined}>
      {children}
    </button>
  )
}

// ─── STANDARDIZED BADGE (Rule 14) ───────────────────────────────────────────

type BadgeVariant = "accent" | "secondary" | "neutral" | "success" | "outline"

export function P1Badge({
  children,
  variant = "neutral",
  size = "md",
  className,
  dot,
}: {
  children: React.ReactNode
  variant?: BadgeVariant
  size?: "sm" | "md"
  className?: string
  dot?: boolean
}) {
  const variantStyles: Record<BadgeVariant, string> = {
    accent: "bg-[#7C3AED]/12 text-[#C084FC] border-[#7C3AED]/25",
    secondary: "bg-[#FF2EFF]/10 text-[#F0ABFC] border-[#FF2EFF]/25",
    neutral: "bg-white/[0.05] text-[#D1D5DB] border-white/10",
    success: "bg-[#10B981]/12 text-[#6EE7B7] border-[#10B981]/25",
    outline: "bg-transparent text-[#9CA3AF] border-[#2E2E38]",
  }

  const dotColors: Record<BadgeVariant, string> = {
    accent: "bg-[#7C3AED]",
    secondary: "bg-[#FF2EFF]",
    neutral: "bg-[#9CA3AF]",
    success: "bg-[#10B981]",
    outline: "bg-[#9CA3AF]",
  }

  const sizes = {
    sm: "text-[10px] px-2 py-0.5",
    md: "text-[11px] px-2.5 py-0.5",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border font-semibold tracking-wider uppercase select-none",
        variantStyles[variant],
        sizes[size],
        className
      )}
    >
      {dot && (
        <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotColors[variant])} />
      )}
      {children}
    </span>
  )
}

// ─── CARD WRAPPER (Rule 07) ─────────────────────────────────────────────────

export function P1Card({
  children,
  className,
  featured = false,
  as: Tag = "div",
  onClick,
}: {
  children: React.ReactNode
  className?: string
  featured?: boolean
  as?: "div" | "article"
  onClick?: () => void
}) {
  return (
    <Tag
      onClick={onClick}
      className={cn(
        "bg-[#121217] border border-[#262630] rounded-2xl overflow-hidden shadow-xs transition-colors duration-150 hover:border-[#3E3E4C]",
        featured && "border-[#7C3AED]/40 bg-[#16161D]",
        className
      )}
    >
      {children}
    </Tag>
  )
}

// ─── RATING (Rule 19 & 21) ──────────────────────────────────────────────────

export function P1Rating({
  value,
  count,
  className,
}: {
  value: number
  count?: number
  className?: string
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "w-3.5 h-3.5",
              star <= Math.floor(value)
                ? "fill-[#F59E0B] text-[#F59E0B]"
                : star - 0.5 <= value
                  ? "fill-[#F59E0B]/50 text-[#F59E0B]"
                  : "fill-none text-[#374151]"
            )}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-[#E5E7EB] tabular-nums">
        {value.toFixed(1)}
        {count !== undefined && (
          <span className="text-[#6B7280] font-normal ml-1">({count.toLocaleString()})</span>
        )}
      </span>
    </div>
  )
}

// ─── CATEGORY FILTER PILL ───────────────────────────────────────────────────

export function P1CategoryChip({
  children,
  active,
  onClick,
  className,
}: {
  children: React.ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 border select-none cursor-pointer",
        active
          ? "bg-[#7C3AED] text-white border-[#7C3AED]"
          : "bg-white/[0.03] text-[#9CA3AF] border-[#2E2E38] hover:border-[#3E3E4C] hover:text-white",
        className
      )}
    >
      {children}
    </button>
  )
}

// ─── AVATAR (Rule 10: 1:1 Aspect Ratio) ─────────────────────────────────────

export function P1Avatar({
  src,
  alt,
  size = "md",
  className,
  fallback,
}: {
  src?: string
  alt: string
  size?: "sm" | "md" | "lg"
  className?: string
  fallback?: string
}) {
  const sizes = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
    lg: "w-12 h-12 text-base",
  }

  return (
    <div
      className={cn(
        "rounded-full bg-[#1C1C24] border border-[#2E2E38] flex items-center justify-center overflow-hidden shrink-0 aspect-square",
        sizes[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span className="font-semibold text-[#D1D5DB]">
          {fallback || alt.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  )
}

// ─── PROGRESS INDICATOR ─────────────────────────────────────────────────────

export function P1Progress({
  value,
  max = 100,
  className,
}: {
  value: number
  max?: number
  className?: string
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className={cn("h-1.5 w-full bg-[#262630] rounded-full overflow-hidden", className)}>
      <div
        className="h-full rounded-full bg-[#7C3AED] transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

// ─── SUBTLE REVEAL (Rule 01) ────────────────────────────────────────────────

export function P1Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ─── DIVIDER ────────────────────────────────────────────────────────────────

export function P1Divider({ className }: { className?: string }) {
  return <div className={cn("w-full h-px bg-[#262630]", className)} />
}
