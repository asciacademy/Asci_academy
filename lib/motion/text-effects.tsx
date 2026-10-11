"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * ============================================================================
 * ASCI ACADEMY — REUSABLE TEXT EFFECT & KINETIC MOTION SYSTEM
 * ============================================================================
 * Adheres strictly to the ASCI Design System:
 * - Editorial typography reveals
 * - GPU-friendly CSS transforms and opacity
 * - Strict prefers-reduced-motion safety
 * - Zero green tokens (ASCI Orange #F05A00 + Sapphire Blue #0073E6)
 */

/**
 * SplitTextReveal: Characters assemble horizontally with staggered entrance
 */
export function SplitTextReveal({
  text,
  className = "",
  stagger = 0.03,
  delay = 0,
  as: Component = "span",
}: {
  text: string
  className?: string
  stagger?: number
  delay?: number
  as?: React.ElementType
}) {
  const prefersReduced = useReducedMotion()
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (prefersReduced || !containerRef.current) return
    const chars = containerRef.current.querySelectorAll(".split-char")
    if (!chars.length) return

    gsap.fromTo(
      chars,
      { opacity: 0, x: -8, filter: "blur(4px)" },
      {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: 0.5,
        stagger,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [stagger, delay, prefersReduced])

  return (
    <Component ref={containerRef} className={`inline-block ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="split-char inline-block will-change-transform"
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </Component>
  )
}

/**
 * MaskReveal: Text rises vertically from an overflow-hidden container
 */
export function MaskReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}) {
  const prefersReduced = useReducedMotion()
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReduced || !innerRef.current) return

    gsap.fromTo(
      innerRef.current,
      { y: "115%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: innerRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [delay, duration, prefersReduced])

  return (
    <div className={`overflow-hidden inline-block ${className}`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  )
}

/**
 * BlurToSharp: Text starts with subtle blur and resolves into sharp focus
 */
export function BlurToSharp({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}) {
  const prefersReduced = useReducedMotion()
  const elRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReduced || !elRef.current) return

    gsap.fromTo(
      elRef.current,
      { filter: "blur(10px)", opacity: 0, scale: 0.98 },
      {
        filter: "blur(0px)",
        opacity: 1,
        scale: 1,
        duration,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: elRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [delay, duration, prefersReduced])

  return (
    <div ref={elRef} className={`will-change-auto ${className}`}>
      {children}
    </div>
  )
}

/**
 * TrackingReveal: Letter spacing starts expanded and contracts into place
 */
export function TrackingReveal({
  children,
  className = "",
  initialTracking = "0.15em",
  targetTracking = "normal",
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  initialTracking?: string
  targetTracking?: string
  delay?: number
}) {
  const prefersReduced = useReducedMotion()
  const elRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReduced || !elRef.current) return

    gsap.fromTo(
      elRef.current,
      { letterSpacing: initialTracking, opacity: 0 },
      {
        letterSpacing: targetTracking,
        opacity: 1,
        duration: 0.75,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: elRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [initialTracking, targetTracking, delay, prefersReduced])

  return (
    <div ref={elRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  )
}

/**
 * AccentSweep: Subtle orange or sapphire light-sweep passes through the text
 */
export function AccentSweep({
  children,
  color = "#F05A00",
  className = "",
}: {
  children: React.ReactNode
  color?: string
  className?: string
}) {
  return (
    <span className={`relative inline-block overflow-hidden ${className}`}>
      <span className="relative z-10">{children}</span>
      <span
        className="absolute inset-0 -translate-x-full animate-[shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"
        style={{ mixBlendMode: "overlay" }}
        aria-hidden="true"
      />
    </span>
  )
}

/**
 * ScrambleText: Selective subtle technical scramble for labels (e.g. BUILDING)
 */
export function ScrambleText({
  text,
  className = "",
  duration = 0.8,
  triggerOnScroll = true,
}: {
  text: string
  className?: string
  duration?: number
  triggerOnScroll?: boolean
}) {
  const [displayText, setDisplayText] = useState(text)
  const prefersReduced = useReducedMotion()
  const elRef = useRef<HTMLSpanElement>(null)
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#/"

  useEffect(() => {
    if (prefersReduced || !elRef.current) return
    let frame = 0
    const totalFrames = Math.round(duration * 60)
    let interval: NodeJS.Timeout

    const startScramble = () => {
      frame = 0
      clearInterval(interval)
      interval = setInterval(() => {
        frame++
        const progress = frame / totalFrames
        if (progress >= 1) {
          setDisplayText(text)
          clearInterval(interval)
          return
        }

        const scrambled = text
          .split("")
          .map((char, idx) => {
            if (char === " " || idx / text.length < progress) return char
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join("")
        setDisplayText(scrambled)
      }, 1000 / 60)
    }

    if (triggerOnScroll) {
      const st = ScrollTrigger.create({
        trigger: elRef.current,
        start: "top 88%",
        onEnter: startScramble,
      })
      return () => {
        clearInterval(interval)
        st.kill()
      }
    } else {
      startScramble()
      return () => clearInterval(interval)
    }
  }, [text, duration, triggerOnScroll, prefersReduced])

  return (
    <span ref={elRef} className={`font-mono ${className}`}>
      {displayText}
    </span>
  )
}
