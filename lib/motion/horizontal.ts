"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Creates a horizontal scrub translation attached to vertical scroll.
 */
export function createHorizontalScrub(
  target: HTMLElement,
  trigger: HTMLElement,
  options: { distance?: number; scrub?: number | boolean } = {}
) {
  if (typeof window === "undefined" || !target || !trigger) return () => {}

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {}
  }

  const { distance = -250, scrub = 1 } = options

  const tween = gsap.fromTo(
    target,
    { x: 0 },
    {
      x: distance,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub,
      },
    }
  )

  return () => {
    tween.scrollTrigger?.kill()
    tween.kill()
  }
}
