"use client"

import gsap from "gsap"

/**
 * Creates a magnetic hover effect on a target element.
 * Only activates on fine pointer devices (desktop mouse).
 */
export function createMagnetic(
  element: HTMLElement,
  options: { strength?: number; ease?: string } = {}
) {
  if (typeof window === "undefined" || !element) return () => {}

  // Respect reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {}
  }

  const { strength = 0.35, ease = "power2.out" } = options
  const xTo = gsap.quickTo(element, "x", { duration: 0.3, ease })
  const yTo = gsap.quickTo(element, "y", { duration: 0.3, ease })

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const deltaX = (e.clientX - centerX) * strength
    const deltaY = (e.clientY - centerY) * strength

    xTo(deltaX)
    yTo(deltaY)
  }

  const handleMouseLeave = () => {
    xTo(0)
    yTo(0)
  }

  element.addEventListener("mousemove", handleMouseMove)
  element.addEventListener("mouseleave", handleMouseLeave)

  return () => {
    element.removeEventListener("mousemove", handleMouseMove)
    element.removeEventListener("mouseleave", handleMouseLeave)
  }
}
