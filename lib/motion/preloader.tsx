"use client"

import React, { useEffect, useState, useRef } from "react"
import gsap from "gsap"

export function CinematicPreloader({ onComplete }: { onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const progressLineRef = useRef<HTMLDivElement>(null)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    // Skip if reduced motion or already seen in current session
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const hasSeen = sessionStorage.getItem("asci_intro_seen")

    if (prefersReducedMotion || hasSeen) {
      let active = true
      queueMicrotask(() => {
        if (!active) return
        setIsDone(true)
        onComplete?.()
      })
      return () => {
        active = false
      }
    }

    sessionStorage.setItem("asci_intro_seen", "true")

    const ctx = gsap.context(() => {
      const counterObj = { val: 0 }
      const tl = gsap.timeline({
        onComplete: () => {
          setIsDone(true)
          onComplete?.()
        },
      })

      // Count 0 to 100 rapidly in ~500ms
      tl.to(counterObj, {
        val: 100,
        duration: 0.55,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.floor(counterObj.val)).padStart(2, "0")
          }
          if (progressLineRef.current) {
            progressLineRef.current.style.width = `${counterObj.val}%`
          }
        },
      })

      // Split open & reveal page
      tl.to(containerRef.current, {
        yPercent: -100,
        duration: 0.45,
        ease: "power3.inOut",
        delay: 0.1,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [onComplete])

  if (isDone) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] bg-[#0A0A0A] text-white flex flex-col justify-between p-6 sm:p-12 font-mono select-none"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between text-[11px] text-[#A1A1A1] border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
          <span>ASCI // ACADEMY_CORE</span>
        </div>
        <span>INIT_KERNEL_V2.5</span>
      </div>

      {/* Center Counter */}
      <div className="my-auto text-center flex flex-col items-center">
        <div className="text-[clamp(64px,12vw,140px)] font-black leading-none tracking-[-0.04em] flex items-baseline">
          <span ref={counterRef}>00</span>
          <span className="text-[clamp(24px,4vw,48px)] text-[#FF6B00] ml-2">%</span>
        </div>
        <div className="mt-4 text-[12px] tracking-[0.2em] text-[#A1A1A1] uppercase">
          CHOREOGRAPHING PLATFORM
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="w-full">
        <div className="w-full h-[2px] bg-white/15 overflow-hidden">
          <div ref={progressLineRef} className="h-full bg-[#1C49C2] w-0 transition-all duration-75" />
        </div>
        <div className="mt-4 flex items-center justify-between text-[10px] text-[#666666]">
          <span>BUILT FOR BUILDERS</span>
          <span>SYSTEM: READY</span>
        </div>
      </div>
    </div>
  )
}
