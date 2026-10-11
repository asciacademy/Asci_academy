import * as React from "react"
import { cn } from "@/lib/utils"

export interface BaseCardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg"
  border?: boolean
}

export const BaseCard = React.forwardRef<HTMLDivElement, BaseCardProps>(
  ({ className, padding = "md", border = true, children, ...props }, ref) => {
    const paddingMap = {
      none: "p-0",
      sm: "p-3 sm:p-4",
      md: "p-4 sm:p-5",
      lg: "p-5 sm:p-6",
    }

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[8px] bg-card text-card-foreground transition-all duration-150",
          border && "border border-border",
          "shadow-subtle",
          paddingMap[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
BaseCard.displayName = "BaseCard"

export const BaseCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 pb-3", className)}
    {...props}
  />
))
BaseCardHeader.displayName = "BaseCardHeader"

export const BaseCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "asci-h4 font-semibold text-foreground tracking-tight",
      className
    )}
    {...props}
  />
))
BaseCardTitle.displayName = "BaseCardTitle"

export const BaseCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("asci-small text-muted-foreground", className)}
    {...props}
  />
))
BaseCardDescription.displayName = "BaseCardDescription"

export const BaseCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("pt-0", className)} {...props} />
))
BaseCardContent.displayName = "BaseCardContent"

export const BaseCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center pt-3 border-t border-border/60", className)}
    {...props}
  />
))
BaseCardFooter.displayName = "BaseCardFooter"
