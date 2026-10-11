import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type CardVariant = "default" | "interactive" | "subtle" | "elevated" | "dark"
export type CardRadius = "sm" | "md" | "lg" | "xl"

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  radius?: CardRadius
  disabled?: boolean
  selected?: boolean
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE CARD
 * ============================================================================
 * 
 * Modular container for features, modules, lessons, and metrics.
 * - Subtle 1px structural borders (#E7E7E3)
 * - Restrained radius (14px canonical)
 * - Minimal, non-distracting elevation
 * - Accessible keyboard focus and tab navigation on interactive cards
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "default",
      radius = "lg",
      disabled = false,
      selected = false,
      tabIndex,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const radiusStyles: Record<CardRadius, string> = {
      sm: "rounded-[8px]",
      md: "rounded-[10px]",
      lg: "rounded-[14px]", // Canonical card radius
      xl: "rounded-[18px]",
    }

    const baseStyles = cn(
      "border transition-all duration-150 relative overflow-hidden",
      radiusStyles[radius],
      disabled && "opacity-50 pointer-events-none cursor-not-allowed"
    )

    const variantStyles: Record<CardVariant, string> = {
      default: cn(
        "bg-[#FFFFFF] text-[#151515] border-[#E7E7E3] shadow-[0_1px_3px_rgba(0,0,0,0.03)]",
        "dark:bg-[#161D2B] dark:text-[#EDEDED] dark:border-[#232D3F]"
      ),
      interactive: cn(
        "bg-[#FFFFFF] text-[#151515] border-[#E7E7E3] shadow-[0_1px_3px_rgba(0,0,0,0.03)] cursor-pointer",
        "hover:border-[#D8D8D3] hover:-translate-y-[1px] hover:shadow-[0_2px_8px_rgba(0,0,0,0.05)]",
        "active:scale-[0.99] active:translate-y-0",
        "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#151515] focus-visible:ring-offset-2",
        "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 motion-reduce:transition-none",
        "dark:bg-[#161D2B] dark:text-[#EDEDED] dark:border-[#232D3F] dark:hover:border-[#334155] dark:focus-visible:ring-[#EDEDED]"
      ),
      subtle: cn(
        "bg-[#F7F7F5] text-[#151515] border-[#E7E7E3]",
        "dark:bg-[#111722] dark:text-[#EDEDED] dark:border-[#232D3F]"
      ),
      elevated: cn(
        "bg-[#FFFFFF] text-[#151515] border-[#E7E7E3] shadow-[0_4px_16px_rgba(0,0,0,0.06)]",
        "dark:bg-[#161D2B] dark:text-[#EDEDED] dark:border-[#232D3F]"
      ),
      dark: cn(
        "bg-[#111111] text-[#EDEDED] border-[#262626] shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
      ),
    }

    const selectedStyle = selected && "border-[#F59E0B] ring-1 ring-[#F59E0B] bg-[#FFFBEB]/40 dark:bg-[#1A1A1A]"

    const effectiveTabIndex = disabled
      ? undefined
      : tabIndex !== undefined
      ? tabIndex
      : variant === "interactive"
      ? 0
      : undefined

    return (
      <div
        ref={ref}
        role={variant === "interactive" ? "button" : undefined}
        aria-disabled={disabled}
        tabIndex={effectiveTabIndex}
        className={cn(baseStyles, variantStyles[variant], selectedStyle, className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Card.displayName = "Card"

export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("px-5 sm:px-6 pt-5 sm:pt-6 pb-2 space-y-1", className)}
      {...props}
    >
      {children}
    </div>
  )
)
CardHeader.displayName = "CardHeader"

export const CardTitle = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "font-sans text-[16px] sm:text-[18px] font-semibold tracking-[-0.015em] text-[#151515] dark:text-[#EDEDED] leading-snug",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  )
)
CardTitle.displayName = "CardTitle"

export const CardDescription = forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        "font-sans text-[13.5px] sm:text-[14px] leading-[1.55] text-[#666666] dark:text-[#94A3B8]",
        className
      )}
      {...props}
    >
      {children}
    </p>
  )
)
CardDescription.displayName = "CardDescription"

export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("px-5 sm:px-6 py-4", className)} {...props}>
      {children}
    </div>
  )
)
CardContent.displayName = "CardContent"

export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-between mt-auto",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
CardFooter.displayName = "CardFooter"
