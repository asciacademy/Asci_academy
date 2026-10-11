"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string
  title?: string
  description?: string
  align?: "left" | "center"
  accentDot?: boolean
}

/**
 * ============================================================================
 * ASCI ACADEMY SECTION HEADING
 * ============================================================================
 * Standardized section header across the entire landing surface.
 * - Eyebrow: JetBrains Mono text-[11px] uppercase tracking-[0.08em] in Action Sapphire
 * - Title: Inter font-bold text-[28px]–[46px] leading-[1.12]
 * - Description: Inter text-[15px]–[18px] leading-[1.65] max-w-[680px]
 * - Strict alignment consistency (left by default, centered for conversion/utility)
 */
export const SectionHeading = forwardRef<HTMLDivElement, SectionHeadingProps>(
  (
    {
      eyebrow,
      title,
      description,
      align = "left",
      accentDot = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isCentered = align === "center"

    return (
      <div
        ref={ref}
        className={cn(
          "max-w-[760px] space-y-3.5 mb-12 sm:mb-16",
          isCentered && "mx-auto text-center items-center flex flex-col",
          className
        )}
        {...props}
      >
        {eyebrow && (
          <div className={cn("inline-flex items-center gap-2", isCentered && "justify-center")}>
            {accentDot && <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire shrink-0" />}
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-action-sapphire">
              {eyebrow}
            </span>
          </div>
        )}

        <h2 className="font-ui text-[28px] xs:text-[32px] sm:text-[38px] lg:text-[44px] font-bold tracking-[-0.025em] text-obsidian dark:text-pearl leading-[1.12]">
          {title || children}
        </h2>

        {description && (
          <p className="font-ui text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            {description}
          </p>
        )}
      </div>
    )
  }
)
SectionHeading.displayName = "SectionHeading"
