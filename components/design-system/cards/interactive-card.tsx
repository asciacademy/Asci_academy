"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { BaseCard, type BaseCardProps } from "./base-card"

export interface InteractiveCardProps extends BaseCardProps {
  onClick?: () => void
  selected?: boolean
}

export const InteractiveCard = React.forwardRef<HTMLDivElement, InteractiveCardProps>(
  ({ className, onClick, selected, onKeyDown, children, ...props }, ref) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (onClick && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault()
        onClick()
      }
      onKeyDown?.(e)
    }

    return (
      <BaseCard
        ref={ref}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        className={cn(
          "cursor-pointer transition-all duration-150 ease-out select-none",
          "hover:border-primary/40 hover:bg-secondary/20 hover:shadow-sm",
          "active:scale-[0.99] active:translate-y-px",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1",
          selected && "border-primary ring-1 ring-primary/40 bg-primary/5",
          className
        )}
        {...props}
      >
        {children}
      </BaseCard>
    )
  }
)
InteractiveCard.displayName = "InteractiveCard"
