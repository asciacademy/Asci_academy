"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Creates an infinite marquee where horizontal velocity accelerates
 * smoothly with vertical scroll velocity and decays gracefully.
 */
export function createVelocityMarquee(
  contentElement: HTMLElement,
  options: { baseSpeed?: number; maxMultiplier?: number } = {}
) {
  if (typeof window === "undefined" || !contentElement) return () => {}

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {}
  }

  const { baseSpeed = 0.8, maxMultiplier = 4.5 } = options
  let currentSpeed = baseSpeed
  let xPos = 0
  let isKilled = false

  // Track scroll velocity via ScrollTrigger
  const scrollTrigger = ScrollTrigger.create({
    onUpdate: (self) => {
      const velocity = Math.abs(self.getVelocity()) / 350
      const targetSpeed = Math.min(baseSpeed + velocity, baseSpeed * maxMultiplier)
      currentSpeed = targetSpeed
    },
  })

  // Animation frame loop for continuous hardware-accelerated translation
  const tick = () => {
    if (isKilled) return

    // Decay speed smoothly back to baseSpeed
    currentSpeed += (baseSpeed - currentSpeed) * 0.05

    // Advance position
    xPos -= currentSpeed

    // Reset loop point (half width of repeated track)
    const halfWidth = contentElement.scrollWidth / 2
    if (Math.abs(xPos) >= halfWidth) {
      xPos = 0
    }

    contentElement.style.transform = `translate3d(${xPos}px, 0, 0)`
    requestAnimationFrame(tick)
  }

  const animFrame = requestAnimationFrame(tick)

  return () => {
    isKilled = true
    cancelAnimationFrame(animFrame)
    scrollTrigger.kill()
  }
}
