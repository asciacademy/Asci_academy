"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, Terminal, Sparkles } from "lucide-react"
import { SectionLabel, BrutalistButton, CornerCross } from "./primitives"
import { createMagnetic } from "@/lib/motion/magnetic"

export function BrutalistFinalCtaSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const arrowSvgRef = useRef<SVGPathElement>(null)
  const primaryBtnRef = useRef<HTMLDivElement>(null)
  const secondaryBtnRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Signature Moment 5: Final CTA typography starts compact and expands on scroll scrub
      if (headingRef.current && containerRef.current) {
        gsap.fromTo(
          headingRef.current,
          { scale: 0.9, letterSpacing: "-0.02em" },
          {
            scale: 1,
            letterSpacing: "-0.04em",
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              end: "top 25%",
              scrub: 0.8,
            },
          }
        )
      }

      // Giant connecting arrow SVG draw
      if (arrowSvgRef.current && containerRef.current) {
        gsap.fromTo(
          arrowSvgRef.current,
          { strokeDashoffset: 300 },
          {
            strokeDashoffset: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
              end: "top 30%",
              scrub: 1,
            },
          }
        )
      }
    }, containerRef)

    // Magnetic CTA button interactions
    let cleanMag1: (() => void) | undefined
    let cleanMag2: (() => void) | undefined
    if (primaryBtnRef.current) {
      cleanMag1 = createMagnetic(primaryBtnRef.current, { strength: 0.3 })
    }
    if (secondaryBtnRef.current) {
      cleanMag2 = createMagnetic(secondaryBtnRef.current, { strength: 0.3 })
    }

    return () => {
      ctx.revert()
      cleanMag1?.()
      cleanMag2?.()
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full border-b-[2px] border-[#0A0A0A] bg-[#0A0A0A] text-white py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <CornerCross position="top-left" />
      <CornerCross position="top-right" />
      <CornerCross position="bottom-left" />
      <CornerCross position="bottom-right" />

      {/* Subtle Engineering Grid on dark surface */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[radial-gradient(#FFFFFF_1.5px,transparent_1.5px)] [background-size:32px_32px]"
        aria-hidden="true"
      />

      {/* Connecting Vector Line into Footer */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[2px] h-12 bg-white/30" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold border border-white/20 bg-white/5 text-white">
          <span>06 / 07</span>
          <span className="opacity-30">•</span>
          <span>GET STARTED</span>
        </div>

        {/* Giant Kinetic Headline */}
        <h2
          ref={headingRef}
          className="mt-8 font-black text-[clamp(44px,8vw,110px)] leading-[0.92] uppercase text-white max-w-4xl will-change-transform"
        >
          READY TO BUILD?
          <span className="block text-[#FF6B00]">START WITH ONE SKILL.</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-6 text-[17px] sm:text-[20px] text-white/70 max-w-xl font-normal leading-relaxed">
          Pick a path, open your editor, and prove your craft on real code. No credit
          card required for core curriculum.
        </p>

        {/* Primary & Secondary Buttons with Magnetic Pointer Physics */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <div ref={primaryBtnRef}>
            <Link
              href="/signup"
              data-cursor="enter"
              className="group inline-flex items-center gap-3 bg-[#1C49C2] text-white border-[1.5px] border-white px-8 py-4 font-mono text-[14px] sm:text-[15px] font-bold uppercase tracking-wider transition-all duration-150 hover:bg-white hover:text-[#0A0A0A] shadow-[4px_4px_0px_#FFFFFF]"
            >
              <span>EXPLORE ASCI</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div ref={secondaryBtnRef}>
            <Link
              href="/learn"
              data-cursor="explore"
              className="group inline-flex items-center gap-3 bg-transparent text-white border-[1.5px] border-white/40 px-8 py-4 font-mono text-[14px] sm:text-[15px] font-bold uppercase tracking-wider transition-all duration-150 hover:bg-white/10 hover:border-white"
            >
              <span>VIEW LEARNING PATHS</span>
            </Link>
          </div>
        </div>

        {/* Terminal Microcopy */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 font-mono text-[11px] text-[#A1A1A1]">
          <span>&gt; git clone https://github.com/asci-academy/sandbox</span>
          <span className="opacity-30">•</span>
          <span className="text-[#10B981]">SYSTEM STATUS: 100% OPERATIONAL</span>
          <span className="opacity-30">•</span>
          <span>LATENCY: 12ms</span>
        </div>
      </div>
    </section>
  )
}
