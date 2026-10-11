"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY TYPOGRAPHY SYSTEM
 * ============================================================================
 * - Instrument Serif: editorial emphasis only
 * - Inter: primary interface/body
 * - Plus Jakarta Sans: secondary option for UI
 * - JetBrains Mono: technical metadata only
 */

// 1. DISPLAY (Instrument Serif — Editorial Emphasis Only)
export interface DisplayProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "span" | "div"
  italic?: boolean
}

export const Display = forwardRef<HTMLHeadingElement, DisplayProps>(
  ({ as: Component = "h1", italic = false, className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          "font-display text-[44px] sm:text-[56px] lg:text-[72px] leading-[1.05] tracking-[-0.025em] font-normal text-obsidian dark:text-pearl transition-colors",
          italic && "italic font-normal",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
Display.displayName = "Display"

// 2. HERO (Primary value proposition above the fold — Inter)
export interface HeroHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2"
}

export const HeroHeading = forwardRef<HTMLHeadingElement, HeroHeadingProps>(
  ({ as: Component = "h1", className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          "font-ui text-[36px] sm:text-[46px] lg:text-[56px] leading-[1.12] tracking-[-0.03em] font-bold text-obsidian dark:text-pearl transition-colors",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
export const Hero = HeroHeading

// 3. H1 (Primary page-level headings — Inter bold)
export interface H1Props extends React.HTMLAttributes<HTMLHeadingElement> {}
export const H1 = forwardRef<HTMLHeadingElement, H1Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <h1
        ref={ref}
        className={cn(
          "font-ui text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.16] tracking-[-0.025em] font-bold text-obsidian dark:text-pearl transition-colors",
          className
        )}
        {...props}
      >
        {children}
      </h1>
    )
  }
)
H1.displayName = "H1"

// 4. H2 (Major chapter and section titles — Inter semibold/bold)
export interface H2Props extends React.HTMLAttributes<HTMLHeadingElement> {}
export const H2 = forwardRef<HTMLHeadingElement, H2Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <h2
        ref={ref}
        className={cn(
          "font-ui text-[24px] sm:text-[28px] lg:text-[34px] leading-[1.2] tracking-[-0.02em] font-semibold text-obsidian dark:text-pearl transition-colors",
          className
        )}
        {...props}
      >
        {children}
      </h2>
    )
  }
)
H2.displayName = "H2"

// 5. H3 (Sub-section headings and modal titles — Inter semibold)
export interface H3Props extends React.HTMLAttributes<HTMLHeadingElement> {}
export const H3 = forwardRef<HTMLHeadingElement, H3Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn(
          "font-ui text-[18px] sm:text-[20px] lg:text-[24px] leading-[1.35] tracking-[-0.015em] font-semibold text-obsidian dark:text-pearl transition-colors",
          className
        )}
        {...props}
      >
        {children}
      </h3>
    )
  }
)
H3.displayName = "H3"

// 6. SECTION TITLE (Structural chapter/section titles — Inter)
export interface SectionTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h2" | "h3" | "h4"
}

export const SectionTitle = forwardRef<HTMLHeadingElement, SectionTitleProps>(
  ({ as: Component = "h2", className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          "font-ui text-[24px] sm:text-[28px] lg:text-[34px] leading-[1.2] tracking-[-0.02em] font-semibold text-obsidian dark:text-pearl transition-colors",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
SectionTitle.displayName = "SectionTitle"

// 7. SUBHEADING (Descriptive lead-in & section contextualizer — Inter)
export interface SubheadingProps extends React.HTMLAttributes<HTMLParagraphElement> {
  as?: "p" | "h3" | "h4" | "span"
}

export const Subheading = forwardRef<HTMLParagraphElement, SubheadingProps>(
  ({ as: Component = "p", className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          "font-ui text-[17px] sm:text-[19px] lg:text-[21px] leading-[1.4] tracking-[-0.015em] font-normal text-[#475569] dark:text-[#94A3B8] transition-colors",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
Subheading.displayName = "Subheading"

// 5. BODY (Standard narrative reading prose — Inter)
export interface BodyProps extends React.HTMLAttributes<HTMLParagraphElement> {
  as?: "p" | "span" | "div"
  secondary?: boolean
  useJakarta?: boolean
}

export const Body = forwardRef<HTMLParagraphElement, BodyProps>(
  ({ as: Component = "p", secondary = false, useJakarta = false, className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref as any}
        className={cn(
          useJakarta ? "font-sans" : "font-ui",
          "text-[15px] sm:text-[16px] leading-[1.6] tracking-[-0.011em]",
          secondary
            ? "text-[#475569] dark:text-[#94A3B8]"
            : "text-[#1E293B] dark:text-[#F1F5F9]",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
Body.displayName = "Body"

// 6. SMALL (Secondary labels, controls, and card secondary text — Inter / Plus Jakarta)
export interface SmallProps extends React.HTMLAttributes<HTMLElement> {
  as?: "p" | "span" | "div"
  medium?: boolean
  secondary?: boolean
  useJakarta?: boolean
}

export const Small = forwardRef<HTMLElement, SmallProps>(
  ({ as: Component = "p", medium = false, secondary = false, useJakarta = false, className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref as any}
        className={cn(
          useJakarta ? "font-sans" : "font-ui",
          "text-[13px] sm:text-[14px] leading-[1.5] tracking-[-0.006em]",
          medium ? "font-medium" : "font-normal",
          secondary
            ? "text-[#64748B] dark:text-[#94A3B8]"
            : "text-[#0F172A] dark:text-[#F8FAFC]",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
Small.displayName = "Small"

// 7. CAPTION (Auxiliary details, helper hints, and tertiary notes)
export interface CaptionProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: "span" | "p"
}

export const Caption = forwardRef<HTMLSpanElement, CaptionProps>(
  ({ as: Component = "span", className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref as any}
        className={cn(
          "font-ui text-[12px] leading-[1.45] tracking-[0.005em] text-[#64748B] dark:text-[#64748B]",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
Caption.displayName = "Caption"

// 8. METADATA (JetBrains Mono — Technical metadata only)
// Timestamps, hashes, module numbers, durations, complexity bounds
export interface MetadataProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: "span" | "div"
  accent?: "default" | "sapphire" | "gold"
}

export const Metadata = forwardRef<HTMLSpanElement, MetadataProps>(
  ({ as: Component = "span", accent = "default", className, children, ...props }, ref) => {
    const accentStyles = {
      default: "text-[#64748B] dark:text-[#94A3B8]",
      sapphire: "text-action-sapphire dark:text-action-sapphire font-semibold",
      gold: "text-imperial-gold dark:text-imperial-gold font-semibold",
    }[accent]

    return (
      <Component
        ref={ref as any}
        className={cn(
          "font-mono text-[11px] sm:text-[12px] leading-[1.4] tracking-[0.04em] uppercase font-medium [font-feature-settings:'tnum'_1]",
          accentStyles,
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
Metadata.displayName = "Metadata"
export const Technical = Metadata

// 9. CODE (JetBrains Mono — Technical code syntax, paths, & variables)
export interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  block?: boolean
}

export const Code = forwardRef<HTMLElement, CodeProps>(
  ({ block = false, className, children, ...props }, ref) => {
    if (block) {
      return (
        <pre
          ref={ref as any}
          className={cn(
            "font-mono text-[13px] leading-[1.6] bg-obsidian text-pearl p-4 rounded-[10px] border border-obsidian-border overflow-x-auto [font-feature-settings:'tnum'_1]",
            className
          )}
          {...props}
        >
          <code>{children}</code>
        </pre>
      )
    }

    return (
      <code
        ref={ref}
        className={cn(
          "font-mono text-[12px] sm:text-[13px] px-1.5 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-obsidian-surface text-obsidian dark:text-pearl border border-pearl-border dark:border-obsidian-border [font-feature-settings:'tnum'_1]",
          className
        )}
        {...props}
      >
        {children}
      </code>
    )
  }
)
Code.displayName = "Code"
