import React, { forwardRef } from "react"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export type ButtonVariant = "primary" | "secondary" | "accent" | "outline" | "ghost" | "dark"
export type ButtonSize = "sm" | "md" | "lg"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  href?: string
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE BUTTON
 * ============================================================================
 * 
 * Design Standards:
 * - Clear, tactile, recognizable affordance
 * - Strict 8–10px radius (rounded-[9px]) — NEVER full pill
 * - High-contrast accessible focus ring
 * - Automatic Link rendering if `href` is provided
 * - Reduced-motion compliant micro-feedback
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      href,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isActuallyDisabled = disabled || isLoading

    const baseStyles = cn(
      "inline-flex items-center justify-center font-sans font-medium select-none transition-all duration-150 ease-out",
      "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#151515] dark:focus-visible:ring-[#EDEDED] focus-visible:ring-offset-2",
      "hover:-translate-y-[1px] active:scale-[0.98] active:translate-y-0",
      "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 motion-reduce:transition-none",
      "disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
    )

    const variantStyles: Record<ButtonVariant, string> = {
      primary: cn(
        "bg-[#151515] hover:bg-[#262626] active:bg-[#000000] text-[#FFFFFF]",
        "border border-[#151515] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
      ),
      secondary: cn(
        "bg-[#FFFFFF] hover:bg-[#F7F7F5] active:bg-[#EFEFEF] text-[#151515]",
        "border border-[#E7E7E3] hover:border-[#D8D8D3] shadow-[0_1px_2px_rgba(0,0,0,0.02)]",
        "dark:bg-[#181818] dark:hover:bg-[#242424] dark:text-[#EDEDED] dark:border-[#262626]"
      ),
      accent: cn(
        "bg-[#F59E0B] hover:bg-[#D97706] active:bg-[#B45309] text-[#151515] font-semibold",
        "border border-[#F59E0B] shadow-[0_1px_2px_rgba(245,158,11,0.25)]",
        "focus-visible:ring-[#F59E0B]"
      ),
      outline: cn(
        "bg-transparent hover:bg-[#F7F7F5] active:bg-[#EFEFEF] text-[#151515]",
        "border border-[#E7E7E3] hover:border-[#D8D8D3]",
        "dark:text-[#EDEDED] dark:hover:bg-[#181818] dark:border-[#262626]"
      ),
      ghost: cn(
        "bg-transparent hover:bg-[#F7F7F5] active:bg-[#EFEFEF] text-[#666666] hover:text-[#151515]",
        "border border-transparent",
        "dark:text-[#94A3B8] dark:hover:text-[#EDEDED] dark:hover:bg-[#181818]"
      ),
      dark: cn(
        "bg-[#181818] hover:bg-[#262626] active:bg-[#111111] text-[#EDEDED]",
        "border border-[#262626] shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
      ),
    }

    const sizeStyles: Record<ButtonSize, string> = {
      sm: "h-[34px] px-3.5 text-[13px] rounded-[8px] gap-1.5",
      md: "h-[40px] px-4.5 text-[14px] rounded-[9px] gap-2",
      lg: "h-[48px] px-6 text-[15px] rounded-[10px] gap-2.5",
    }

    const content = (
      <>
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current shrink-0" aria-hidden="true" />
        ) : (
          leftIcon && <span className="shrink-0 leading-none">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && <span className="shrink-0 leading-none">{rightIcon}</span>}
      </>
    )

    if (href && !isActuallyDisabled) {
      return (
        <Link
          href={href}
          className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
          aria-disabled={isActuallyDisabled}
        >
          {content}
        </Link>
      )
    }

    return (
      <button
        ref={ref}
        disabled={isActuallyDisabled}
        aria-busy={isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {content}
      </button>
    )
  }
)
Button.displayName = "Button"
