import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type ContainerSize = "narrow" | "standard" | "wide" | "full"

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize
  asGrid?: boolean
  as?: React.ElementType
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE CONTAINER
 * ============================================================================
 * 
 * Strict Layout Geometry:
 * - Standard: 1240px canonical width
 * - Narrow: 1040px for editorial reading & forms
 * - Wide: 1280px upper bound for showcases
 * - Full: 100% width with responsive gutter padding
 * - Consistent horizontal padding: px-4 sm:px-6 lg:px-8
 */
export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      size = "standard",
      asGrid = false,
      as: Component = "div",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const maxWidthClasses: Record<ContainerSize, string> = {
      narrow: "max-w-[1040px]",
      standard: "max-w-[1240px]", // Canonical ASCI sweet spot
      wide: "max-w-[1280px]",
      full: "max-w-full",
    }

    const gridClasses = asGrid
      ? "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8"
      : ""

    return (
      <Component
        ref={ref}
        className={cn(
          "w-full mx-auto px-4 sm:px-6 lg:px-8",
          maxWidthClasses[size],
          gridClasses,
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
Container.displayName = "Container"
