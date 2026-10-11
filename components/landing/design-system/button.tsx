"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type ButtonVariant = "primary" | "secondary" | "text" | "icon"
export type ButtonSize = "sm" | "md" | "lg"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

/**
 * ============================================================================
 * ASCI ACADEMY SYSTEM BUTTON
 * ============================================================================
 * Strict Variants:
 * - primary: High-contrast Action Sapphire fill with crisp white text.
 * - secondary: Crisp Pearl/White or Obsidian Surface with thin 1px structural border.
 * - text: Pure editorial text link button with zero border and tactile hover color shift.
 * - icon: Strict square optical frame (36px, 40px, 44px) with perfectly centered icon.
 * 
 * Strict States:
 * - default
 * - hover
 * - active (1px downward translation for real tactile feedback)
 * - focus (accessible 2px Sapphire focus ring with offset)
 * - disabled (subdued opacity, pointer-events-none, aria-disabled)
 * - loading (accessible inline spinner with layout width preservation)
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isActuallyDisabled = disabled || loading

    // Base structure: typography, transitions, focus rings, flex alignment
    // Motion: Hover translateY(-1px), Active scale(0.98), Focus visible ring
    const baseStyles = cn(
      "inline-flex items-center justify-center font-ui font-medium select-none transition-all duration-150 ease-out",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian",
      // Hover & Active feedback
      "hover:-translate-y-[1px] active:scale-[0.98]",
      // Reduced motion fallback
      "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
      // Disabled state
      isActuallyDisabled && "opacity-50 pointer-events-none cursor-not-allowed hover:translate-y-0 active:scale-100"
    )

    // Variant Styles
    const variantStyles: Record<ButtonVariant, string> = {
      primary: cn(
        "bg-action-sapphire hover:bg-brand-sapphire text-white shadow-none",
        "border border-action-sapphire hover:border-brand-sapphire"
      ),
      secondary: cn(
        // Light mode: Pure white with thin pearl border
        "bg-white hover:bg-pearl text-obsidian border border-pearl-border",
        // Dark mode: Obsidian surface with thin obsidian border
        "dark:bg-obsidian-surface dark:hover:bg-[#18212F] dark:text-pearl dark:border-obsidian-border"
      ),
      text: cn(
        "bg-transparent border-transparent text-[#475569] hover:text-action-sapphire dark:text-[#94A3B8] dark:hover:text-pearl p-0 h-auto"
      ),
      icon: cn(
        "bg-transparent hover:bg-[#F1F5F9] dark:hover:bg-obsidian-surface text-[#475569] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl",
        "border border-pearl-border dark:border-obsidian-border"
      ),
    }

    // Size Styles (Respects Spacing Scale & Radius Tokens: 8px sm, 10px md, 12px lg)
    const sizeStyles: Record<ButtonVariant, Record<ButtonSize, string>> = {
      primary: {
        sm: "h-[34px] px-3 text-[13px] rounded-[8px] gap-1.5",
        md: "h-[40px] px-4 text-[14px] rounded-[10px] gap-2",
        lg: "h-[48px] px-6 text-[15px] rounded-[12px] gap-2.5",
      },
      secondary: {
        sm: "h-[34px] px-3 text-[13px] rounded-[8px] gap-1.5",
        md: "h-[40px] px-4 text-[14px] rounded-[10px] gap-2",
        lg: "h-[48px] px-6 text-[15px] rounded-[12px] gap-2.5",
      },
      text: {
        sm: "text-[13px] gap-1.5",
        md: "text-[14px] gap-2",
        lg: "text-[15px] gap-2.5",
      },
      icon: {
        sm: "w-[34px] h-[34px] p-0 rounded-[8px]",
        md: "w-[40px] h-[40px] p-0 rounded-[10px]",
        lg: "w-[48px] h-[48px] p-0 rounded-[12px]",
      },
    }

    return (
      <button
        ref={ref}
        disabled={isActuallyDisabled}
        aria-busy={loading}
        aria-disabled={isActuallyDisabled}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[variant][size], className)}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              role="status"
              aria-label="Loading"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {variant !== "icon" && <span>{children}</span>}
          </span>
        ) : (
          <>
            {leftIcon && <span className="inline-flex shrink-0 items-center justify-center">{leftIcon}</span>}
            {children && <span>{children}</span>}
            {rightIcon && <span className="inline-flex shrink-0 items-center justify-center">{rightIcon}</span>}
          </>
        )}
      </button>
    )
  }
)
Button.displayName = "Button"

export interface IconButtonProps extends Omit<ButtonProps, "variant" | "leftIcon" | "rightIcon"> {
  "aria-label": string
  variant?: "primary" | "secondary" | "outline" | "ghost"
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      "aria-label": ariaLabel,
      variant = "secondary",
      size = "md",
      loading = false,
      disabled = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isActuallyDisabled = disabled || loading

    const baseStyles = cn(
      "inline-flex items-center justify-center font-ui font-medium select-none transition-all duration-150 ease-out shrink-0",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian",
      "hover:-translate-y-[1px] active:scale-[0.98]",
      "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
      isActuallyDisabled && "opacity-50 pointer-events-none cursor-not-allowed hover:translate-y-0 active:scale-100"
    )

    const variantStyles = {
      primary: "bg-action-sapphire hover:bg-brand-sapphire text-white border border-action-sapphire",
      secondary: "bg-white hover:bg-pearl text-obsidian border border-pearl-border dark:bg-obsidian-surface dark:hover:bg-[#18212F] dark:text-pearl dark:border-obsidian-border",
      outline: "bg-transparent hover:bg-pearl text-[#475569] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border hover:text-obsidian dark:hover:text-pearl",
      ghost: "bg-transparent hover:bg-[#F1F5F9] dark:hover:bg-obsidian-surface text-[#475569] dark:text-[#94A3B8] border border-transparent hover:text-obsidian dark:hover:text-pearl",
    }[variant]

    const sizeStyles = {
      sm: "w-[34px] h-[34px] rounded-[8px]",
      md: "w-[40px] h-[40px] rounded-[10px]",
      lg: "w-[48px] h-[48px] rounded-[12px]",
    }[size]

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        disabled={isActuallyDisabled}
        aria-busy={loading}
        aria-disabled={isActuallyDisabled}
        className={cn(baseStyles, variantStyles, sizeStyles, className)}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            role="status"
            aria-label="Loading"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : (
          children
        )}
      </button>
    )
  }
)
IconButton.displayName = "IconButton"
