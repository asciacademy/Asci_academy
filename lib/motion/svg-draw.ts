"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Progressively draws an SVG path based on ScrollTrigger progress.
 */
export function createSvgPathDraw(
  pathElement: SVGPathElement,
  triggerElement: HTMLElement,
  options: { scrub?: number; start?: string; end?: string } = {}
) {
  if (typeof window === "undefined" || !pathElement || !triggerElement) return () => {}

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {}
  }

  const { scrub = 0.8, start = "top 75%", end = "bottom 75%" } = options
  const length = pathElement.getTotalLength ? pathElement.getTotalLength() : 1000

  gsap.set(pathElement, {
    strokeDasharray: length,
    strokeDashoffset: length,
  })

  const tween = gsap.to(pathElement, {
    strokeDashoffset: 0,
    ease: "none",
    scrollTrigger: {
      trigger: triggerElement,
      start,
      end,
      scrub,
    },
  })

  return () => {
    tween.scrollTrigger?.kill()
    tween.kill()
  }
}
