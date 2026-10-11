"use client"

import { useEffect, useRef, useState } from "react"
import { Variants, useReducedMotion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * ============================================================================
 * ASCI ACADEMY MOTION SYSTEM
 * ============================================================================
 * 
 * Guiding Principle:
 * "Animation must explain hierarchy, interaction or progression.
 * Never animate simply because animation is possible."
 * 
 * Level 1: Micro Interactions (opacity, translate, scale, underline, icon movement)
 * Level 2: Section Reveals (stagger, fade, slide, clip reveal, masked text, SVG drawing)
 * Level 3: Scroll Storytelling (Live Classes, Learning Paths, Projects, AI, Career)
 */

export const TRANSITION_FAST = { duration: 0.15, ease: "easeOut" }
export const TRANSITION_NORMAL = { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }
export const TRANSITION_EDITORIAL = { duration: 0.5, ease: [0.16, 1, 0.3, 1] }

/** Level 1: Micro-interaction variants */
export const microHover = {
  hover: { y: -2, transition: TRANSITION_FAST },
  tap: { scale: 0.98, y: 0, transition: TRANSITION_FAST },
}

export const iconSlide = {
  initial: { x: 0 },
  hover: { x: 3, transition: TRANSITION_FAST },
}

export const subtleScale = {
  initial: { scale: 1 },
  hover: { scale: 1.015, transition: TRANSITION_NORMAL },
  tap: { scale: 0.99, transition: TRANSITION_FAST },
}

/** Level 2: Section entrance & reveal variants */
export const sectionContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

export const sectionItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export const clipRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0%)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export const pathDrawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 0.8, ease: "easeInOut" },
      opacity: { duration: 0.2 },
    },
  },
}

/**
 * Hook to execute GSAP ScrollTrigger safely on desktop without breaking SSR,
 * respecting prefers-reduced-motion, and cleaning up context on unmount.
 */
export function useGsapScrollTimeline(
  setupCallback: (ctx: gsap.Context) => void,
  dependencies: React.DependencyList = []
) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return

    // Accessibility check: Skip heavy scroll triggers if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    // Mobile check: Keep scrolling natural on mobile screens (do not force desktop pinned scrub)
    const isMobile = window.innerWidth < 768

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      setupCallback(ctx)
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, dependencies)

  return containerRef
}
