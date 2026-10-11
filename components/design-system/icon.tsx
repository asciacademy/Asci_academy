import React from "react"
import type { LucideIcon, LucideProps } from "lucide-react"
import { cn } from "@/lib/utils"

export type IconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl"

const SIZE_MAP: Record<IconSize, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
}

export interface IconProps extends Omit<LucideProps, "size"> {
  icon: LucideIcon
  size?: IconSize | number
  className?: string
}

/**
 * Standardized Lucide Icon Component
 * Guarantees uniform stroke weight (1.75), size scale, and optical alignment
 */
export function Icon({
  icon: LucideIconComponent,
  size = "md",
  strokeWidth = 1.75,
  className,
  ...props
}: IconProps) {
  const pixelSize = typeof size === "number" ? size : SIZE_MAP[size] || 16

  return (
    <LucideIconComponent
      size={pixelSize}
      strokeWidth={strokeWidth}
      className={cn("shrink-0 text-current", className)}
      aria-hidden="true"
      {...props}
    />
  )
}
