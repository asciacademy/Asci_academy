"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export * from "./text-effects"
export * from "./magnetic"
export * from "./horizontal"
export * from "./svg-draw"
export * from "./easings"
export * from "./cursor"
export * from "./preloader"
export * from "./marquee"
export {
  useGsapEffect,
  useGsapStagger,
  useGsapScrollTrigger,
  useGsapCounter,
  useGsapMagnetic,
  useGsapFloating,
  useGsapPathDraw,
  useGsap3DTilt,
  useGsapPulse,
  useGsapParallax,
  useGsapOrbit,
  gsap,
  ScrollTrigger,
} from "../gsap-motion"

/**
 * ============================================================================
 * CENTRAL MOTION ARCHITECTURE UTILITIES
 * ============================================================================
 * Functional animation helpers that can be attached directly to elements
 * or called inside standard GSAP / React lifecycles.
 */

export function fadeReveal(
  target: gsap.TweenTarget,
  options: { duration?: number; delay?: number; y?: number; ease?: string } = {}
) {
  const { duration = 0.6, delay = 0, y = 20, ease = "power2.out" } = options
  return gsap.fromTo(
    target,
    { opacity: 0, y },
    { opacity: 1, y: 0, duration, delay, ease }
  )
}

export function splitReveal(
  target: gsap.TweenTarget,
  options: { stagger?: number; duration?: number; x?: number } = {}
) {
  const { stagger = 0.03, duration = 0.5, x = -8 } = options
  return gsap.fromTo(
    target,
    { opacity: 0, x },
    { opacity: 1, x: 0, duration, stagger, ease: "power2.out" }
  )
}

export function maskReveal(
  target: gsap.TweenTarget,
  options: { duration?: number; delay?: number } = {}
) {
  const { duration = 0.7, delay = 0 } = options
  return gsap.fromTo(
    target,
    { y: "100%", opacity: 0 },
    { y: "0%", opacity: 1, duration, delay, ease: "power3.out" }
  )
}

export function staggerReveal(
  targets: gsap.TweenTarget,
  options: { stagger?: number; y?: number; duration?: number } = {}
) {
  const { stagger = 0.08, y = 25, duration = 0.6 } = options
  return gsap.fromTo(
    targets,
    { opacity: 0, y },
    { opacity: 1, y: 0, stagger, duration, ease: "power2.out" }
  )
}

export function parallax(
  target: HTMLElement,
  depth: number = 0.04
) {
  const xTo = gsap.quickTo(target, "x", { duration: 0.5, ease: "power2.out" })
  const yTo = gsap.quickTo(target, "y", { duration: 0.5, ease: "power2.out" })

  return {
    update: (deltaX: number, deltaY: number) => {
      xTo(deltaX * depth)
      yTo(deltaY * depth)
    },
    reset: () => {
      xTo(0)
      yTo(0)
    },
  }
}

export function magnetic(
  element: HTMLElement,
  intensity: number = 0.3
) {
  const handleMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * intensity
    const dy = (e.clientY - (rect.top + rect.height / 2)) * intensity
    gsap.to(element, { x: dx, y: dy, duration: 0.3, ease: "power2.out", overwrite: "auto" })
  }
  const handleLeave = () => {
    gsap.to(element, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)", overwrite: "auto" })
  }
  element.addEventListener("mousemove", handleMove)
  element.addEventListener("mouseleave", handleLeave)
  return () => {
    element.removeEventListener("mousemove", handleMove)
    element.removeEventListener("mouseleave", handleLeave)
  }
}

export function counter(
  element: HTMLElement,
  targetValue: number,
  options: { duration?: number; prefix?: string; suffix?: string } = {}
) {
  const { duration = 1.5, prefix = "", suffix = "" } = options
  const obj = { val: 0 }
  return gsap.to(obj, {
    val: targetValue,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      element.innerText = `${prefix}${Math.round(obj.val).toLocaleString()}${suffix}`
    },
  })
}

export function pathProgress(
  path: SVGPathElement,
  trigger: HTMLElement
) {
  const length = path.getTotalLength()
  gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
  return ScrollTrigger.create({
    trigger,
    start: "top 75%",
    end: "bottom 30%",
    scrub: 1.2,
    onUpdate: (self) => {
      gsap.set(path, { strokeDashoffset: length * (1 - self.progress) })
    },
  })
}
