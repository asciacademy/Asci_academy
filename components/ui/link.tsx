import NextLink, { type LinkProps as NextLinkProps } from "next/link"
import * as React from "react"
import { cn } from "@/lib/utils"

export interface UILinkProps
  extends NextLinkProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof NextLinkProps> {
  variant?: "default" | "muted" | "inline"
  size?: "sm" | "md"
}

export function UILink({
  className,
  variant = "default",
  size = "md",
  ...props
}: UILinkProps) {
  return (
    <NextLink
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--ds-radius-sm)] font-medium transition-colors duration-[var(--ds-duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] disabled:pointer-events-none disabled:opacity-50",
        size === "sm" ? "text-xs min-h-[36px]" : "text-sm min-h-[44px]",
        variant === "default" && "text-[var(--ds-primary)] hover:underline underline-offset-4",
        variant === "muted" && "text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]",
        variant === "inline" && "min-h-0 inline text-[var(--ds-primary)] underline underline-offset-4 hover:text-[var(--ds-primary-hover)]",
        className
      )}
      {...props}
    />
  )
}
