import React from "react"
import { cn } from "@/lib/utils"

export type TypographyVariant =
  | "display"
  | "headline-lg"
  | "headline-md"
  | "title-lg"
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "label-md"
  | "label-sm"
  | "micro"
  // Legacy aliases for backward compatibility
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "body"
  | "small"
  | "caption"
  | "label"

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant
  as?: React.ElementType
  color?: "default" | "muted" | "brand" | "inverse" | "success" | "warning" | "error" | "gold"
  weight?: "normal" | "medium" | "semibold" | "bold"
  children: React.ReactNode
}

const VARIANT_CLASS_MAP: Record<TypographyVariant, string> = {
  // Master Typography Scale (design.md)
  display: "type-display text-foreground",
  "headline-lg": "type-headline-lg text-foreground",
  "headline-md": "type-headline-md text-foreground",
  "title-lg": "type-title-lg text-foreground",
  "body-lg": "type-body-lg text-foreground",
  "body-md": "type-body-md text-foreground",
  "body-sm": "type-body-sm text-muted-foreground",
  "label-md": "type-label-md text-foreground",
  "label-sm": "type-label-sm text-muted-foreground",
  micro: "type-micro text-muted-foreground",

  // Backward-compatible aliases
  h1: "type-display text-foreground",
  h2: "type-headline-lg text-foreground",
  h3: "type-headline-md text-foreground",
  h4: "type-title-lg text-foreground",
  body: "type-body-md text-foreground",
  small: "type-body-sm text-muted-foreground",
  caption: "type-label-sm text-muted-foreground",
  label: "type-micro text-muted-foreground",
}

const DEFAULT_ELEMENT_MAP: Record<TypographyVariant, React.ElementType> = {
  display: "h1",
  "headline-lg": "h2",
  "headline-md": "h3",
  "title-lg": "h4",
  "body-lg": "p",
  "body-md": "p",
  "body-sm": "p",
  "label-md": "span",
  "label-sm": "span",
  micro: "span",

  // Aliases
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  body: "p",
  small: "p",
  caption: "span",
  label: "span",
}

const COLOR_MAP = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  brand: "text-primary",
  inverse: "text-primary-foreground",
  success: "text-[var(--tertiary-action)]",
  warning: "text-[var(--warning)]",
  error: "text-[var(--error)]",
  gold: "text-[var(--secondary-gold)]",
}

const WEIGHT_MAP = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
}

export const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  (
    {
      variant = "body-md",
      as,
      color,
      weight,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const Component = as || DEFAULT_ELEMENT_MAP[variant] || "p"

    return (
      <Component
        ref={ref as any}
        className={cn(
          VARIANT_CLASS_MAP[variant],
          color && COLOR_MAP[color],
          weight && WEIGHT_MAP[weight],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Typography.displayName = "Typography"
