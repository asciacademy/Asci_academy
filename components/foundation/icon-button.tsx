"use client"

import React, { forwardRef } from "react"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export type IconButtonVariant = "default" | "primary" | "secondary" | "outline" | "ghost" | "dark"
export type IconButtonSize = "sm" | "md" | "lg"

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode
  "aria-label": string // Enforce aria-label for accessibility on icon-only buttons
  variant?: IconButtonVariant
  size?: IconButtonSize
  isLoading?: boolean
  loading?: boolean // alias for isLoading
  href?: string
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE ICON BUTTON
 * ============================================================================
 * 
 * Optical square frame designed for toolbars, pagination, tabs, and actions.
 * - Strict accessibility: aria-label is required
 * - Restrained radius: rounded-[7px] to rounded-[9px]
 * - Optical center alignment for SVG strokes
 * - Supports both icon prop and children
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      "aria-label": ariaLabel,
      variant = "default",
      size = "md",
      isLoading = false,
      loading = false,
      disabled = false,
      href,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isBusy = isLoading || loading
    const isActuallyDisabled = disabled || isBusy

    const baseStyles = cn(
      "inline-flex items-center justify-center select-none transition-all duration-150 ease-out shrink-0",
      "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#151515] dark:focus-visible:ring-[#EDEDED] focus-visible:ring-offset-2",
      "hover:-translate-y-[1px] active:scale-[0.96] active:translate-y-0",
      "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 motion-reduce:transition-none",
      "disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
    )

    const variantStyles: Record<IconButtonVariant, string> = {
      default: cn(
        "bg-[#FFFFFF] hover:bg-[#F7F7F5] active:bg-[#EFEFEF] text-[#151515]",
        "border border-[#E7E7E3] hover:border-[#D8D8D3] shadow-[0_1px_2px_rgba(0,0,0,0.02)]",
        "dark:bg-[#181818] dark:hover:bg-[#242424] dark:text-[#EDEDED] dark:border-[#262626]"
      ),
      primary: cn(
        "bg-[#151515] hover:bg-[#262626] active:bg-[#000000] text-[#FFFFFF]",
        "border border-[#151515] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
      ),
      secondary: cn(
        "bg-[#F7F7F5] hover:bg-[#EAEAE7] text-[#151515] border border-[#E7E7E3]",
        "dark:bg-[#202020] dark:hover:bg-[#282828] dark:text-[#EDEDED] dark:border-[#2C2C2C]"
      ),
      outline: cn(
        "bg-transparent hover:bg-[#F7F7F5] text-[#151515] border border-[#E7E7E3] hover:border-[#D8D8D3]",
        "dark:text-[#EDEDED] dark:hover:bg-[#181818] dark:border-[#262626]"
      ),
      ghost: cn(
        "bg-transparent hover:bg-[#F7F7F5] text-[#666666] hover:text-[#151515] border border-transparent",
        "dark:text-[#94A3B8] dark:hover:text-[#EDEDED] dark:hover:bg-[#181818]"
      ),
      dark: cn(
        "bg-[#181818] hover:bg-[#262626] text-[#EDEDED] border border-[#262626]"
      ),
    }

    const sizeStyles: Record<IconButtonSize, string> = {
      sm: "w-8 h-8 rounded-[7px] text-[13px]",
      md: "w-9 h-9 rounded-[8px] text-[14px]",
      lg: "w-11 h-11 rounded-[9px] text-[16px]",
    }

    const iconContent = icon || children

    const content = isBusy ? (
      <Loader2 className="w-4 h-4 animate-spin text-current" aria-hidden="true" />
    ) : (
      iconContent
    )

    if (href && !isActuallyDisabled) {
      return (
        <Link
          href={href}
          aria-label={ariaLabel}
          className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        >
          {content}
        </Link>
      )
    }

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        disabled={isActuallyDisabled}
        aria-busy={isBusy}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {content}
      </button>
    )
  }
)
IconButton.displayName = "IconButton"
