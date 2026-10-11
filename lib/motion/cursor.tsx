"use client"

import React, { useEffect, useRef, useState } from "react"
import gsap from "gsap"

export function IntelligentCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorTextRef = useRef<HTMLSpanElement>(null)
  const [cursorText, setCursorText] = useState("")
  const [cursorMode, setCursorMode] = useState<"default" | "hover" | "view" | "explore" | "enter">("default")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Only desktop and fine pointers
    if (typeof window === "undefined") return
    const isTouch = window.matchMedia("(pointer: coarse)").matches
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (isTouch || prefersReducedMotion) return

    const cursor = cursorRef.current
    if (!cursor) return

    // GSAP quickTo for 60fps buttery tracking
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.18, ease: "power2.out" })
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.18, ease: "power2.out" })

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true)
      xTo(e.clientX)
      yTo(e.clientY)

      // Detect data-cursor attribute from target or parents
      const target = e.target as HTMLElement | null
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null
      const isInteractive = target?.closest("button, a, input, select, textarea, [role='button']")

      if (cursorTarget) {
        const mode = cursorTarget.getAttribute("data-cursor")
        if (mode === "view") {
          setCursorMode("view")
          setCursorText("VIEW →")
        } else if (mode === "explore") {
          setCursorMode("explore")
          setCursorText("EXPLORE")
        } else if (mode === "enter") {
          setCursorMode("enter")
          setCursorText("ENTER")
        } else {
          setCursorMode("hover")
          setCursorText("")
        }
      } else if (isInteractive) {
        setCursorMode("hover")
        setCursorText("")
      } else {
        setCursorMode("default")
        setCursorText("")
      }
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [isVisible])

  if (!isVisible) return null

  // Styles based on cursor mode
  const isBadge = cursorMode === "view" || cursorMode === "explore" || cursorMode === "enter"
  const isHover = cursorMode === "hover"

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none select-none z-[9999] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      aria-hidden="true"
    >
      <div
        className={`flex items-center justify-center transition-all duration-150 ease-out font-mono font-bold uppercase tracking-wider text-[10px] ${
          isBadge
            ? "h-11 px-3.5 bg-[#1C49C2] text-white border border-white shadow-[2px_2px_0px_#0A0A0A] rounded-none scale-100 opacity-100"
            : isHover
            ? "h-7 w-7 bg-[#FF6B00]/20 border-[1.5px] border-[#FF6B00] rounded-full scale-125 opacity-100"
            : "h-3 w-3 bg-[#0A0A0A] rounded-full opacity-75"
        }`}
      >
        {isBadge && <span ref={cursorTextRef}>{cursorText}</span>}
      </div>
    </div>
  )
}
