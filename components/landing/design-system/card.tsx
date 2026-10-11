"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type CardVariant = "static" | "interactive" | "elevated"
export type CardRadius = "sm" | "md" | "lg" | "xl"

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  radius?: CardRadius
  disabled?: boolean
  selected?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "static",
      radius = "lg",
      disabled = false,
      selected = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const radiusStyles: Record<CardRadius, string> = {
      sm: "rounded-[8px]",
      md: "rounded-[10px]",
      lg: "rounded-[12px]",
      xl: "rounded-[16px]",
    }

    const baseStyles = cn(
      "border bg-white dark:bg-obsidian-surface text-obsidian dark:text-pearl transition-all duration-150 relative overflow-hidden",
      radiusStyles[radius],
      disabled && "opacity-50 pointer-events-none cursor-not-allowed"
    )

    const variantStyles: Record<CardVariant, string> = {
      static: "border-pearl-border dark:border-obsidian-border shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none",
      interactive: cn(
        "border-pearl-border dark:border-obsidian-border shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none cursor-pointer",
        "hover:border-action-sapphire/50 dark:hover:border-action-sapphire/60 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_0_rgba(11,14,20,0.06)] dark:hover:shadow-none",
        "active:scale-[0.99] active:translate-y-0",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian"
      ),
      elevated: "border-pearl-border dark:border-obsidian-border shadow-[0_4px_12px_0_rgba(11,14,20,0.06)] dark:shadow-none",
    }

    const selectedStyle = selected && "border-action-sapphire ring-1 ring-action-sapphire bg-[#F8FAFC] dark:bg-[#151D2A]"

    return (
      <div
        ref={ref}
        aria-disabled={disabled}
        tabIndex={variant === "interactive" && !disabled ? 0 : undefined}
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
      className={cn("px-5 sm:px-6 pt-5 sm:pt-6 pb-3 space-y-1.5", className)}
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
        "font-ui text-[16px] sm:text-[18px] font-bold tracking-[-0.015em] text-obsidian dark:text-pearl",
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
      className={cn("font-ui text-[13px] sm:text-[14px] leading-[1.55] text-[#475569] dark:text-[#94A3B8]", className)}
      {...props}
    >
      {children}
    </p>
  )
)
CardDescription.displayName = "CardDescription"

export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("px-5 sm:px-6 py-3", className)} {...props}>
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
        "px-5 sm:px-6 pt-3 pb-5 sm:pb-6 border-t border-pearl-border/80 dark:border-obsidian-border/80 flex items-center justify-between",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
CardFooter.displayName = "CardFooter"
