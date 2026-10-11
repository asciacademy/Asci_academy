"use client"

import React, { forwardRef } from "react"
import NextLink from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

export type LinkVariant = "default" | "subtle" | "editorial" | "standalone"

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: LinkVariant
  showArrow?: boolean
  isExternal?: boolean
  disabled?: boolean
}

/**
 * ============================================================================
 * ASCI ACADEMY SYSTEM LINK
 * ============================================================================
 * Variants:
 * - default: Action Sapphire text link with hover underline & contrast shift
 * - subtle: Neutral slate (#475569) shifting to Sapphire on hover
 * - editorial: Underlined with text-underline-offset-4
 * - standalone: Distinct action with trailing ArrowRight or ExternalLink
 *
 * States:
 * - default
 * - hover (color shift, subtle arrow translate-x)
 * - active (slight opacity dip)
 * - focus (2px Sapphire focus ring with offset)
 * - disabled (opacity-50, pointer-events-none)
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      href,
      variant = "default",
      showArrow = false,
      isExternal = false,
      disabled = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isStandalone = variant === "standalone" || showArrow

    const baseStyles = cn(
      "inline-flex items-center gap-1.5 font-ui transition-all duration-150 ease-out select-none",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian rounded-[2px]",
      disabled && "opacity-50 pointer-events-none cursor-not-allowed"
    )

    const variantStyles: Record<LinkVariant, string> = {
      default: "text-action-sapphire hover:text-brand-sapphire font-semibold",
      subtle: "text-[#475569] dark:text-[#94A3B8] hover:text-action-sapphire dark:hover:text-pearl font-medium",
      editorial: "text-obsidian dark:text-pearl underline underline-offset-4 decoration-[#CBD5E1] dark:decoration-[#334155] hover:decoration-action-sapphire font-medium",
      standalone: "text-action-sapphire hover:text-brand-sapphire font-semibold group",
    }

    const content = (
      <>
        <span>{children}</span>
        {isStandalone && !isExternal && (
          <ArrowRight
            size={14}
            className="transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
            aria-hidden="true"
          />
        )}
        {isExternal && (
          <ExternalLink
            size={13}
            className="transition-opacity opacity-75 group-hover:opacity-100 shrink-0"
            aria-hidden="true"
          />
        )}
      </>
    )

    if (isExternal || href.startsWith("http")) {
      return (
        <a
          ref={ref}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={disabled}
          className={cn(baseStyles, variantStyles[variant], className)}
          {...props}
        >
          {content}
        </a>
      )
    }

    return (
      <NextLink
        ref={ref}
        href={href}
        aria-disabled={disabled}
        className={cn(baseStyles, variantStyles[variant], className)}
        {...props}
      >
        {content}
      </NextLink>
    )
  }
)
Link.displayName = "Link"
