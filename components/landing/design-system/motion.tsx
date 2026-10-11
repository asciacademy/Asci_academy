"use client"

import React from "react"
import { motion, useReducedMotion, type Variants, type Transition } from "framer-motion"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * PHASE 17 — MOTION SYSTEM
 * ============================================================================
 * Motion communicates:
 *   • Hierarchy
 *   • Feedback
 *   • Continuity
 *   • State
 * Motion does not exist just to look impressive.
 *
 * Exact Specifications:
 * - Page Entry (Hero): opacity 0 → 1, translateY 16px → 0 (Duration: 600–800ms)
 * - Section Reveal: opacity 0 → 1, translateY 16–20px (Duration: 500–700ms)
 * - Button: Hover translateY(-1px), Active scale(0.98), Focus visible ring
 * - Card: Hover translateY(-2px), Border subtle transition, Arrow translateX(3–4px)
 * - Tab: Active indicator smooth horizontal movement (layoutId spring)
 * - Mega Menu: opacity, translateY(-6px → 0), Duration: 180–220ms
 * - Carousel: ease-out, spring, scroll snap (no auto-rotation of critical info)
 * - Logos: Hover opacity / authentic brand-color transition (never spin)
 * - Product Showcase: Tab transition opacity, translateX 8–16px (200–300ms)
 * - Simulation: Clear educational animation (active ring, edge highlight, code line)
 * - Scroll Motion: Subtle reveal, max 4–12px for secondary elements, zero scrolljacking
 * - Performance: Exclusively transform and opacity; zero layout recalculation
 * - Reduced Motion: prefers-reduced-motion removes decorative movement, preserves states
 */

// 1. RESTRAINED EDITORIAL EASING CURVES
export const MOTION_EASE = [0.16, 1, 0.3, 1] as const // Decisive acceleration, settled deceleration
export const MOTION_EASE_OUT = [0.25, 1, 0.5, 1] as const

// 2. TIMING TOKENS (Milliseconds to Seconds)
export const MOTION_DURATIONS = {
  instant: 0,
  micro: 0.15,
  menu: 0.2, // 200ms (within 180–220ms)
  interactive: 0.2,
  tabTransition: 0.28, // 280ms
  section: 0.6, // 600ms (within 500–700ms)
  hero: 0.72, // 720ms (within 600–800ms)
} as const

// 3. MOTION TRANSITIONS
export const TRANSITIONS = {
  hero: {
    duration: MOTION_DURATIONS.hero,
    ease: MOTION_EASE,
  } satisfies Transition,
  section: {
    duration: MOTION_DURATIONS.section,
    ease: MOTION_EASE,
  } satisfies Transition,
  menu: {
    duration: MOTION_DURATIONS.menu,
    ease: "easeOut",
  } satisfies Transition,
  tab: {
    duration: MOTION_DURATIONS.tabTransition,
    ease: MOTION_EASE,
  } satisfies Transition,
  smoothSpring: {
    type: "spring",
    stiffness: 420,
    damping: 34,
  } satisfies Transition,
  carouselSpring: {
    type: "spring",
    stiffness: 300,
    damping: 30,
  } satisfies Transition,
}

// 4. ANIMATION VARIANTS
export const VARIANTS = {
  // Page Entry (Hero)
  heroEntry: {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: TRANSITIONS.hero,
    },
  } satisfies Variants,

  // Section Reveal (Whole section as a coherent unit, never line-by-line)
  sectionReveal: {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: TRANSITIONS.section,
    },
  } satisfies Variants,

  // Product Showcase Tab Transition (opacity + translateX 8–16px)
  productTab: {
    hidden: { opacity: 0, x: 12, scale: 0.995 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: TRANSITIONS.tab,
    },
    exit: {
      opacity: 0,
      x: -12,
      scale: 0.995,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  } satisfies Variants,

  // Mega Menu (opacity + translateY -6px → 0)
  megaMenu: {
    hidden: { opacity: 0, y: -6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: TRANSITIONS.menu,
    },
    exit: {
      opacity: 0,
      y: -4,
      transition: { duration: 0.15, ease: "easeIn" },
    },
  } satisfies Variants,

  // Reduced Motion Safe Fallback
  reducedReveal: {
    hidden: { opacity: 0, y: 0, x: 0 },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.15, ease: "easeOut" },
    },
  } satisfies Variants,
}

// 5. CSS CLASS HELPER TOKENS (For Native CSS Components)
export const MOTION_CLASSES = {
  // Button: Hover translateY(-1px), Active scale(0.98), Focus visible ring
  button: cn(
    "transition-all duration-150 ease-out select-none cursor-pointer",
    "hover:-translate-y-[1px]",
    "active:scale-[0.98]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0E14]"
  ),

  // Card: Hover translateY(-2px), subtle border transition, arrow translateX(4px)
  card: cn(
    "group transition-all duration-200 ease-out",
    "hover:-translate-y-[2px]",
    "hover:border-[#0073E6]/60 dark:hover:border-[#0073E6]/60"
  ),

  // Arrow inside Card: translateX(4px)
  cardArrow: "transition-transform duration-200 ease-out group-hover:translate-x-[4px]",

  // Logo: Authentic hover opacity / brand color, never spin
  logo: "transition-opacity duration-200 hover:opacity-100 opacity-75",
} as const

// 6. REUSABLE SECTION REVEAL COMPONENT
export interface MotionSectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  className?: string
  id?: string
}

export function MotionSection({ children, className, id, ...props }: MotionSectionProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={shouldReduceMotion ? VARIANTS.reducedReveal : VARIANTS.sectionReveal}
      className={cn("w-full", className)}
      {...(props as any)}
    >
      {children}
    </motion.section>
  )
}

// 7. REUSABLE HERO MOTION ENTRY
export interface MotionHeroProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function MotionHeroEntry({ children, className, delay = 0 }: MotionHeroProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.15 : MOTION_DURATIONS.hero,
        delay: shouldReduceMotion ? 0 : delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// 8. REUSABLE VIEWPORT REVEAL WRAPPER
export interface MotionRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function MotionReveal({ children, className, delay = 0, ...props }: MotionRevealProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: shouldReduceMotion ? 0.15 : MOTION_DURATIONS.section,
        delay: shouldReduceMotion ? 0 : delay,
        ease: MOTION_EASE,
      }}
      className={cn("w-full", className)}
      {...(props as any)}
    >
      {children}
    </motion.div>
  )
}
