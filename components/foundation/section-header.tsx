import React, { forwardRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string
  label?: string // alias for eyebrow
  title?: string
  headline?: string // alias for title
  description?: string
  supportingText?: string // alias for description
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
  align?: "left" | "center" | "split"
  displayTypeface?: boolean // Optional editorial display typeface (Instrument Serif)
  dark?: boolean
  accentDot?: boolean
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE SECTION HEADER
 * ============================================================================
 * 
 * Standardized section header across the landing and platform surfaces.
 * - Eyebrow: JetBrains Mono text-[11px] uppercase tracking-[0.06em]
 * - Title: Inter font-semibold/bold text-[24px]–[36px] (restrained scale)
 * - Description: Inter text-[15px]–[17px] leading-[1.65] max-w-[680px]
 * - Alignments: left (canonical), center (conversion/trust), split (master-detail)
 */
export const SectionHeader = forwardRef<HTMLDivElement, SectionHeaderProps>(
  (
    {
      eyebrow,
      label,
      title,
      headline,
      description,
      supportingText,
      action,
      align = "left",
      displayTypeface = false,
      dark = false,
      accentDot = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const finalEyebrow = eyebrow || label
    const finalTitle = title || headline || (typeof children === "string" ? children : undefined)
    const finalDescription = description || supportingText
    const isCentered = align === "center"
    const isSplit = align === "split"

    const eyebrowStyles = cn(
      "font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.06em] font-semibold select-none",
      dark ? "text-[#F59E0B]" : "text-[#151515] dark:text-[#F59E0B]"
    )

    const titleStyles = cn(
      displayTypeface
        ? "font-serif text-[32px] sm:text-[42px] lg:text-[50px] font-normal leading-[1.08] tracking-[-0.02em]"
        : "font-sans text-[24px] sm:text-[30px] lg:text-[36px] font-bold leading-[1.18] tracking-[-0.02em]",
      dark ? "text-[#EDEDED]" : "text-[#151515] dark:text-[#EDEDED]"
    )

    const descStyles = cn(
      "font-sans text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] font-normal",
      dark ? "text-[#A1A1A1]" : "text-[#666666] dark:text-[#94A3B8]"
    )

    const actionButton = action && (
      <div className="shrink-0 pt-2 md:pt-0">
        {action.href ? (
          <Link
            href={action.href}
            className={cn(
              "inline-flex items-center gap-1.5 text-[13.5px] font-sans font-medium transition-all group",
              dark
                ? "text-[#EDEDED] hover:text-white"
                : "text-[#151515] hover:text-[#0D6EFD] dark:text-[#EDEDED] dark:hover:text-[#F59E0B]"
            )}
          >
            <span>{action.label}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={action.onClick}
            className={cn(
              "inline-flex items-center gap-1.5 text-[13.5px] font-sans font-medium transition-all group cursor-pointer",
              dark
                ? "text-[#EDEDED] hover:text-white"
                : "text-[#151515] hover:text-[#0D6EFD] dark:text-[#EDEDED] dark:hover:text-[#F59E0B]"
            )}
          >
            <span>{action.label}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        )}
      </div>
    )

    if (isSplit) {
      return (
        <header
          ref={ref as any}
          className={cn("flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14", className)}
          {...props}
        >
          <div className="max-w-[720px] space-y-2.5">
            {finalEyebrow && (
              <div className="inline-flex items-center gap-2">
                {accentDot && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" aria-hidden="true" />
                )}
                <span className={eyebrowStyles}>{finalEyebrow}</span>
              </div>
            )}
            {finalTitle && <h2 className={titleStyles}>{finalTitle}</h2>}
            {finalDescription && <p className={descStyles}>{finalDescription}</p>}
            {!finalTitle && children}
          </div>
          {actionButton}
        </header>
      )
    }

    return (
      <header
        ref={ref as any}
        className={cn(
          "space-y-2.5 mb-10 sm:mb-14",
          isCentered ? "text-center max-w-[680px] mx-auto items-center flex flex-col" : "max-w-[720px]",
          className
        )}
        {...props}
      >
        {finalEyebrow && (
          <div className={cn("inline-flex items-center gap-2", isCentered && "justify-center")}>
            {accentDot && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" aria-hidden="true" />
            )}
            <span className={eyebrowStyles}>{finalEyebrow}</span>
          </div>
        )}
        {finalTitle && <h2 className={titleStyles}>{finalTitle}</h2>}
        {finalDescription && <p className={descStyles}>{finalDescription}</p>}
        {!finalTitle && children}
        {actionButton}
      </header>
    )
  }
)
SectionHeader.displayName = "SectionHeader"
