"use client"

import React, { useEffect, useState, useRef } from "react"
import { motion, useReducedMotion, useInView } from "framer-motion"

/**
 * ============================================================================
 * ASCI ACADEMY — MOTION SYSTEM PRIMITIVES
 * ============================================================================
 * Reusable, GPU-friendly, reduced-motion compliant animation tokens & wrappers.
 */

export const EASING_SPRING = [0.16, 1, 0.3, 1] as const
export const EASING_SMOOTH = [0.25, 0.1, 0.25, 1] as const

export interface FadeUpProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  distance?: number
  className?: string
}

export function FadeUp({
  children,
  delay = 0,
  duration = 0.5,
  distance = 24,
  className = "",
}: FadeUpProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration, delay, ease: EASING_SPRING }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export interface StaggerContainerProps {
  children: React.ReactNode
  staggerDelay?: number
  className?: string
}

export function StaggerContainer({
  children,
  staggerDelay = 0.08,
  className = "",
}: StaggerContainerProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASING_SPRING },
  },
}

export interface FloatingElementProps {
  children: React.ReactNode
  yOffset?: number
  duration?: number
  delay?: number
  className?: string
}

export function FloatingElement({
  children,
  yOffset = 4,
  duration = 5,
  delay = 0,
  className = "",
}: FloatingElementProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      animate={{ y: [-yOffset, yOffset, -yOffset] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Animated number counter for Stats Band */
export interface CountUpNumberProps {
  target: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

export function CountUpNumber({
  target,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className = "",
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-20px" })
  const [current, setCurrent] = useState(0)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!isInView || prefersReduced) {
      if (!prefersReduced) return
      let active = true
      queueMicrotask(() => { if (active) setCurrent(target) })
      return () => { active = false }
    }

    const start = 0
    const startTime = performance.now()
    const durationMs = duration * 1000

    const updateCounter = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / durationMs, 1)
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const value = Math.floor(easeProgress * target)
      setCurrent(value)

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      } else {
        setCurrent(target)
      }
    }

    const frameId = requestAnimationFrame(updateCounter)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, target, duration, prefersReduced])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {current.toLocaleString()}
      {suffix}
    </span>
  )
}
