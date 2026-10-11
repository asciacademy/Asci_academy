"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY GRID & LAYOUT PRIMITIVES
 * ============================================================================
 * - Desktop: 12 columns
 * - Container: 1200–1280px (canonical 1240px)
 * - Page gutters: 16px (mobile) -> 24px (tablet) -> 32px/40px (desktop)
 * - Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160
 */

// 1. CONTAINER (1200–1280px constrained page boundary)
export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "standard" | "narrow" | "wide"
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ size = "standard", className, children, ...props }, ref) => {
    const maxWidthClass = {
      narrow: "max-w-[1040px]",
      standard: "max-w-[1240px]", // Canonical sweetspot between 1200px and 1280px
      wide: "max-w-[1280px]",     // Full 1280px upper bound
    }[size]

    return (
      <div
        ref={ref}
        className={cn(
          "w-full mx-auto px-4 sm:px-6 lg:px-8",
          maxWidthClass,
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Container.displayName = "Container"

// 2. 12-COLUMN DESKTOP GRID
export interface Grid12Props extends React.HTMLAttributes<HTMLDivElement> {
  gap?: "compact" | "standard" | "wide"
}

export const Grid12 = forwardRef<HTMLDivElement, Grid12Props>(
  ({ gap = "standard", className, children, ...props }, ref) => {
    const gapClass = {
      compact: "gap-4 sm:gap-4 lg:gap-4",   // 16px
      standard: "gap-4 sm:gap-6 lg:gap-6",  // 24px
      wide: "gap-6 sm:gap-8 lg:gap-8",      // 32px
    }[gap]

    return (
      <div
        ref={ref}
        className={cn("grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12", gapClass, className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Grid12.displayName = "Grid12"

// 3. SECTION (Section Spacing: 64, 80, 96, 120, 160)
export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: "compact" | "standard" | "generous" | "hero" | "monumental"
  borderBottom?: boolean
  borderTop?: boolean
  surface?: "pearl" | "white" | "obsidian" | "obsidianSurface"
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      spacing = "standard",
      borderBottom = false,
      borderTop = false,
      surface = "pearl",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const spacingClass = {
      compact: "py-16",         // 64px
      standard: "py-20",        // 80px
      generous: "py-24",        // 96px
      hero: "py-24 sm:py-30",   // 120px
      monumental: "py-32 sm:py-40", // 160px
    }[spacing]

    const surfaceClass = {
      pearl: "bg-pearl dark:bg-obsidian text-obsidian dark:text-pearl",
      white: "bg-white dark:bg-obsidian-surface text-obsidian dark:text-pearl",
      obsidian: "bg-obsidian text-pearl",
      obsidianSurface: "bg-obsidian-surface text-pearl",
    }[surface]

    return (
      <section
        ref={ref}
        className={cn(
          "w-full transition-colors",
          spacingClass,
          surfaceClass,
          borderTop && "border-t border-pearl-border dark:border-obsidian-border",
          borderBottom && "border-b border-pearl-border dark:border-obsidian-border",
          className
        )}
        {...props}
      >
        {children}
      </section>
    )
  }
)
Section.displayName = "Section"

// 4. PROSE CONTAINER (Text Width Constraint: 560px, 640px, 768px)
export interface ProseContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: "narrow" | "standard" | "wide"
  centered?: boolean
}

export const ProseContainer = forwardRef<HTMLDivElement, ProseContainerProps>(
  ({ width = "standard", centered = false, className, children, ...props }, ref) => {
    const widthClass = {
      narrow: "max-w-[560px]",
      standard: "max-w-[640px]", // ~65ch optimal readability
      wide: "max-w-[768px]",
    }[width]

    return (
      <div
        ref={ref}
        className={cn(
          widthClass,
          centered && "mx-auto text-center",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
ProseContainer.displayName = "ProseContainer"

// 5. SECTION HEADER BLOCK (Consistent editorial title + metadata chip + description)
export interface SectionHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  label?: string
  title: string | React.ReactNode
  description?: string | React.ReactNode
  centered?: boolean
  editorialEmphasis?: string
}

export function SectionHeader({
  label,
  title,
  description,
  centered = false,
  editorialEmphasis,
  className,
  children,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 sm:mb-16",
        centered ? "text-center mx-auto max-w-[680px]" : "max-w-[720px]",
        className
      )}
      {...props}
    >
      {label && (
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
          <span className="font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.06em] font-semibold text-action-sapphire">
            {label}
          </span>
        </div>
      )}
      <h2 className="font-ui text-[28px] sm:text-[34px] lg:text-[40px] font-semibold tracking-[-0.025em] text-obsidian dark:text-pearl leading-[1.18]">
        {title}
        {editorialEmphasis && (
          <span className="font-display italic font-normal text-action-sapphire block sm:inline sm:ml-2">
            {editorialEmphasis}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 font-ui text-[16px] sm:text-[17px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
          {description}
        </p>
      )}
      {children}
    </div>
  )
}
