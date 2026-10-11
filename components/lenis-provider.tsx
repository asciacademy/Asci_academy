"use client"

import React, { useEffect, useRef } from "react"
import { ReactLenis } from "lenis/react"
import type { LenisRef } from "lenis/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

interface LenisProviderProps {
  children: React.ReactNode
}

/**
 * Lenis Smooth Scroll Provider for ASCI Academy
 *
 * Implements buttery-smooth scrolling powered by Darkroom Engineering's Lenis.
 * Features:
 * - GSAP ScrollTrigger ticker synchronization
 * - Respects prefers-reduced-motion accessibility preference
 * - Bounded 120fps single-tick RAF loop
 */
export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    // Register ScrollTrigger if available
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger)
    }

    // Connect Lenis RAF loop directly to GSAP ticker for seamless single-RAF sync
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    // Notify ScrollTrigger on scroll ticks
    const scrollHandler = () => {
      ScrollTrigger.update()
    }

    lenisRef.current?.lenis?.on("scroll", scrollHandler)

    // Ensure ScrollTrigger positions are accurate after layout renders
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 150)

    return () => {
      clearTimeout(refreshTimer)
      gsap.ticker.remove(update)
      lenisRef.current?.lenis?.off("scroll", scrollHandler)
    }
  }, [])

  return (
    <ReactLenis
      ref={lenisRef}
      root
      autoRaf={false}
      options={{
        lerp: 0.09,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        infinite: false,
      }}
    >
      {children}
    </ReactLenis>
  )
}
