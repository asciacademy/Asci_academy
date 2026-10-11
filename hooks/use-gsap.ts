"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Scroll reveal with GSAP ScrollTrigger and automatic cleanup.
 */
export function useScrollReveal<T extends HTMLElement>(
  options?: {
    y?: number
    x?: number
    duration?: number
    delay?: number
    start?: string
    ease?: string
  }
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof window === "undefined") return

    const y = options?.y ?? 35
    const x = options?.x ?? 0
    const duration = options?.duration ?? 0.6
    const delay = options?.delay ?? 0
    const start = options?.start ?? "top 85%"
    const ease = options?.ease ?? "power2.out"

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y, x },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration,
          delay,
          ease,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none none",
          },
        }
      )
    })

    return () => {
      ctx.revert()
    }
  }, [options?.y, options?.x, options?.duration, options?.delay, options?.start, options?.ease])

  return ref
}

/**
 * Staggered children reveal using GSAP ScrollTrigger.
 */
export function useStaggerReveal<T extends HTMLElement>(
  childSelector: string,
  options?: {
    y?: number
    duration?: number
    stagger?: number
    start?: string
    ease?: string
  }
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof window === "undefined") return

    const y = options?.y ?? 30
    const duration = options?.duration ?? 0.55
    const stagger = options?.stagger ?? 0.08
    const start = options?.start ?? "top 85%"
    const ease = options?.ease ?? "power2.out"

    const ctx = gsap.context(() => {
      const children = el.querySelectorAll(childSelector)
      if (children.length > 0) {
        gsap.fromTo(
          children,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            ease,
            scrollTrigger: {
              trigger: el,
              start,
              toggleActions: "play none none none",
            },
          }
        )
      }
    })

    return () => {
      ctx.revert()
    }
  }, [childSelector, options?.y, options?.duration, options?.stagger, options?.start, options?.ease])

  return ref
}
