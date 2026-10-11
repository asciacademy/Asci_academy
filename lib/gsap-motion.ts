"use client"

import { useEffect, useRef, useCallback } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export { gsap, ScrollTrigger }

/**
 * Hook to safely execute GSAP animations with automatic React cleanup via gsap.context()
 */
export function useGsapEffect(
  effect: (context: gsap.Context) => void,
  dependencies: any[] = []
) {
  const scopeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !scopeRef.current) return

    const ctx = gsap.context(() => {
      effect(ctx)
    }, scopeRef)

    return () => {
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)

  return scopeRef
}

/**
 * Staggered entrance animation for child elements within a parent container
 */
export function useGsapStagger(
  childSelector: string,
  options: {
    y?: number
    x?: number
    opacity?: number
    scale?: number
    duration?: number
    stagger?: number
    ease?: string
    start?: string
    once?: boolean
  } = {},
  dependencies: any[] = []
) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return

    const {
      y = 30,
      x = 0,
      opacity = 0,
      scale = 0.98,
      duration = 0.6,
      stagger = 0.08,
      ease = "power2.out",
      start = "top 85%",
      once = true,
    } = options

    const ctx = gsap.context(() => {
      const items = containerRef.current?.querySelectorAll(childSelector)
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y, x, opacity, scale },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            duration,
            stagger,
            ease,
            scrollTrigger: {
              trigger: containerRef.current,
              start,
              toggleActions: once ? "play none none none" : "play reverse play reverse",
            },
          }
        )
      }
    }, containerRef)

    return () => {
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)

  return containerRef
}

/**
 * ScrollTrigger reveal for a single element or container
 */
export function useGsapScrollTrigger(
  options: {
    y?: number
    x?: number
    opacity?: number
    scale?: number
    duration?: number
    ease?: string
    start?: string
    delay?: number
    once?: boolean
  } = {},
  dependencies: any[] = []
) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !elementRef.current) return

    const {
      y = 35,
      x = 0,
      opacity = 0,
      scale = 1,
      duration = 0.7,
      ease = "power2.out",
      start = "top 82%",
      delay = 0,
      once = true,
    } = options

    const ctx = gsap.context(() => {
      gsap.fromTo(
        elementRef.current,
        { y, x, opacity, scale },
        {
          y: 0,
          x: 0,
          opacity: 1,
          scale: 1,
          duration,
          delay,
          ease,
          scrollTrigger: {
            trigger: elementRef.current,
            start,
            toggleActions: once ? "play none none none" : "play reverse play reverse",
          },
        }
      )
    }, elementRef)

    return () => {
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)

  return elementRef
}

/**
 * High-performance hardware-accelerated GSAP counter for numbers
 */
export function useGsapCounter(
  targetValue: number,
  options: {
    duration?: number
    start?: string
    suffix?: string
    prefix?: string
    formatCommas?: boolean
  } = {}
) {
  const textRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !textRef.current) return

    const {
      duration = 1.8,
      start = "top 90%",
      suffix = "",
      prefix = "",
      formatCommas = true,
    } = options

    const counter = { val: 0 }
    const el = textRef.current

    // Set initial text
    el.innerText = `${prefix}0${suffix}`

    const ctx = gsap.context(() => {
      gsap.to(counter, {
        val: targetValue,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          const rounded = Math.round(counter.val)
          const formatted = formatCommas ? rounded.toLocaleString() : rounded.toString()
          if (el) {
            el.innerText = `${prefix}${formatted}${suffix}`
          }
        },
      })
    })

    return () => {
      ctx.revert()
    }
  }, [targetValue, options.duration, options.start, options.suffix, options.prefix, options.formatCommas])

  return textRef
}

/**
 * Tactile magnetic pull effect for interactive buttons, knobs, and CTA pills
 */
export function useGsapMagnetic<T extends HTMLElement = HTMLElement>(
  intensity: number = 0.35,
  maxDistance: number = 18
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !ref.current) return
    const el = ref.current

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const deltaX = (e.clientX - centerX) * intensity
      const deltaY = (e.clientY - centerY) * intensity

      // Constrain within maximum distance
      const dist = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
      const clampedX = dist > maxDistance ? (deltaX / dist) * maxDistance : deltaX
      const clampedY = dist > maxDistance ? (deltaY / dist) * maxDistance : deltaY

      gsap.to(el, {
        x: clampedX,
        y: clampedY,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      })
    }

    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.4)",
        overwrite: "auto",
      })
    }

    el.addEventListener("mousemove", handleMouseMove)
    el.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      el.removeEventListener("mousemove", handleMouseMove)
      el.removeEventListener("mouseleave", handleMouseLeave)
      gsap.killTweensOf(el)
    }
  }, [intensity, maxDistance])

  return ref
}

/**
 * Smooth floating drift animation for sparkles, dials, and tactile nodes
 */
export function useFloatingAnimation(
  elementRef: React.RefObject<HTMLElement | null>,
  config: { xRange?: number; yRange?: number; duration?: number; delay?: number } = {}
) {
  useEffect(() => {
    if (typeof window === "undefined" || !elementRef.current) return

    const el = elementRef.current
    const { xRange = 8, yRange = 12, duration = 3.5, delay = 0 } = config

    const tween = gsap.to(el, {
      x: `+=${xRange}`,
      y: `-=${yRange}`,
      rotation: 3,
      duration,
      delay,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })

    return () => {
      tween.kill()
    }
  }, [elementRef, config.xRange, config.yRange, config.duration, config.delay])
}

/**
 * ScrollTrigger scrub for an SVG path (drawing effect on scroll)
 */
export function useScrollDrawPath(
  pathRef: React.RefObject<SVGPathElement | null>,
  triggerRef: React.RefObject<HTMLElement | null>,
  options: { start?: string; end?: string; scrub?: boolean | number } = {}
) {
  useEffect(() => {
    if (typeof window === "undefined" || !pathRef.current || !triggerRef.current) return

    const path = pathRef.current
    const length = path.getTotalLength()

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    })

    const st = ScrollTrigger.create({
      trigger: triggerRef.current,
      start: options.start || "top 75%",
      end: options.end || "bottom 30%",
      scrub: options.scrub ?? 1.2,
      onUpdate: (self) => {
        const draw = length * (1 - self.progress)
        gsap.set(path, { strokeDashoffset: draw })
      },
    })

    return () => {
      st.kill()
    }
  }, [pathRef, triggerRef, options.start, options.end, options.scrub])
}

export const useGsapFloating = useFloatingAnimation
export const useGsapPathDraw = useScrollDrawPath

/**
 * 3D perspective tilt on hover using GSAP quickTo for 60-120fps hardware-accelerated tracking
 */
export function useGsap3DTilt<T extends HTMLElement = HTMLElement>(
  maxTilt: number = 6,
  perspective: number = 1000
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !ref.current) return
    const el = ref.current

    // GSAP quickTo for zero-garbage collection 60fps tracking
    const xTo = gsap.quickTo(el, "rotateY", { duration: 0.4, ease: "power2.out" })
    const yTo = gsap.quickTo(el, "rotateX", { duration: 0.4, ease: "power2.out" })
    const scaleTo = gsap.quickTo(el, "scale", { duration: 0.4, ease: "power2.out" })

    gsap.set(el, { transformPerspective: perspective, transformStyle: "preserve-3d" })

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      xTo(x * maxTilt * 2)
      yTo(-y * maxTilt * 2)
      scaleTo(1.015)
    }

    const handleMouseLeave = () => {
      xTo(0)
      yTo(0)
      scaleTo(1)
    }

    el.addEventListener("mousemove", handleMouseMove)
    el.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      el.removeEventListener("mousemove", handleMouseMove)
      el.removeEventListener("mouseleave", handleMouseLeave)
      gsap.killTweensOf(el)
    }
  }, [maxTilt, perspective])

  return ref
}

/**
 * Smooth pulsing beacon tween for live studio indicators and active status pills
 */
export function useGsapPulse<T extends HTMLElement = HTMLElement>(
  scaleRange: [number, number] = [0.96, 1.06],
  duration: number = 2
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !ref.current) return
    const el = ref.current

    const tween = gsap.fromTo(
      el,
      { scale: scaleRange[0], opacity: 0.8 },
      {
        scale: scaleRange[1],
        opacity: 1,
        duration,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      }
    )

    return () => {
      tween.kill()
    }
  }, [scaleRange, duration])

  return ref
}

/**
 * Smooth multi-layer mouse parallax on a container using GSAP quickTo
 * Target child elements matching `itemSelector` can have `data-parallax-depth="0.04"`
 */
export function useGsapParallax<T extends HTMLElement = HTMLElement>(
  itemSelector: string = "[data-parallax-depth]",
  defaultDepth: number = 0.05
) {
  const containerRef = useRef<T>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return
    const container = containerRef.current
    const items = container.querySelectorAll<HTMLElement>(itemSelector)
    if (!items.length) return

    // Create quickTo setters for each element for 60-120fps hardware-accelerated movement
    const quickSetters = Array.from(items).map((el) => {
      const depth = parseFloat(el.getAttribute("data-parallax-depth") || String(defaultDepth))
      return {
        xTo: gsap.quickTo(el, "x", { duration: 0.5, ease: "power2.out" }),
        yTo: gsap.quickTo(el, "y", { duration: 0.5, ease: "power2.out" }),
        depth,
      }
    })

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const deltaX = e.clientX - centerX
      const deltaY = e.clientY - centerY

      quickSetters.forEach(({ xTo, yTo, depth }) => {
        xTo(deltaX * depth)
        yTo(deltaY * depth)
      })
    }

    const handleMouseLeave = () => {
      quickSetters.forEach(({ xTo, yTo }) => {
        xTo(0)
        yTo(0)
      })
    }

    container.addEventListener("mousemove", handleMouseMove)
    container.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      container.removeEventListener("mousemove", handleMouseMove)
      container.removeEventListener("mouseleave", handleMouseLeave)
      items.forEach((el) => gsap.killTweensOf(el))
    }
  }, [itemSelector, defaultDepth])

  return containerRef
}

/**
 * Continuous smooth orbital rotation for satellite nodes around a central point
 */
export function useGsapOrbit(
  nodeRefs: React.RefObject<HTMLElement | null>[],
  options: { radiusX?: number; radiusY?: number; duration?: number; reverse?: boolean; enabled?: boolean } = {}
) {
  useEffect(() => {
    if (typeof window === "undefined") return
    if (options.enabled === false) return
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    if (prefersReduced) return
    const { radiusX = 140, radiusY = 70, duration = 18, reverse = false } = options

    const tweens = nodeRefs.map((ref, idx) => {
      const el = ref.current
      if (!el) return null

      const angleOffset = (idx / nodeRefs.length) * Math.PI * 2
      const progress = { angle: angleOffset }

      return gsap.to(progress, {
        angle: reverse ? angleOffset - Math.PI * 2 : angleOffset + Math.PI * 2,
        duration,
        repeat: -1,
        ease: "none",
        onUpdate: () => {
          const x = Math.cos(progress.angle) * radiusX
          const y = Math.sin(progress.angle) * radiusY
          // Adjust zIndex and slight scale based on y position (near vs far)
          const scale = 0.92 + (Math.sin(progress.angle) + 1) * 0.08
          const zIndex = Math.sin(progress.angle) > 0 ? 20 : 5
          gsap.set(el, { x, y, scale, zIndex })
        },
      })
    })

    return () => {
      tweens.forEach((t) => t?.kill())
    }
  }, [nodeRefs, options.radiusX, options.radiusY, options.duration, options.reverse])
}

