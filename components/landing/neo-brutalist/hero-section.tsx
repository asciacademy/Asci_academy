"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, Terminal, Code2, Cpu, CheckCircle2 } from "lucide-react"
import { SectionLabel, TechnicalMeta, BrutalistButton, Tag, CornerCross } from "./primitives"
import { createMagnetic } from "@/lib/motion/magnetic"

export function BrutalistHeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const primaryBtnRef = useRef<HTMLDivElement>(null)
  const secondaryBtnRef = useRef<HTMLDivElement>(null)
  const svgLineRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    // Only run on client
    if (typeof window === "undefined") return

    gsap.registerPlugin(ScrollTrigger)

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) {
      // Show immediately if reduced motion is preferred
      gsap.set([headlineRef.current, previewRef.current, metaRef.current, ctaRef.current], {
        opacity: 1,
        y: 0,
      })
      return
    }

    const ctx = gsap.context(() => {
      // Master Hero Choreographed Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      // 1. Technical markers & grid fade in
      tl.fromTo(
        metaRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.5 }
      )

      // 2. Connecting SVG lines draw around composition
      if (svgLineRef.current) {
        tl.fromTo(
          svgLineRef.current,
          { strokeDashoffset: 800 },
          { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" },
          "-=0.3"
        )
      }

      // 3. Giant headline words rise from clipped masks
      const words = headlineRef.current?.querySelectorAll(".hero-word")
      if (words && words.length > 0) {
        tl.fromTo(
          words,
          { yPercent: 110, rotate: 2 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.7"
        )
      }

      // 4. Supporting copy & CTAs slide in
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      )

      // 5. Runtime developer panel enters with physical settle
      if (previewRef.current) {
        tl.fromTo(
          previewRef.current,
          { opacity: 0, scale: 0.94, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.5"
        )
      }

      // SCROLL CHOREOGRAPHY (PARALLAX DEPTH LAYERS)
      // Layer 1: Typography moves upward
      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: 48,
          opacity: 0.85,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        })
      }

      // Layer 2: Connecting SVG Line compresses
      if (svgLineRef.current) {
        gsap.to(svgLineRef.current, {
          strokeDashoffset: 400,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        })
      }

      // Layer 3: Runtime compiler panel translates at distinct velocity
      if (previewRef.current) {
        gsap.to(previewRef.current, {
          y: -32,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        })
      }
    }, containerRef)

    // Magnetic buttons setup
    let cleanupMag1: (() => void) | undefined
    let cleanupMag2: (() => void) | undefined
    if (primaryBtnRef.current) {
      cleanupMag1 = createMagnetic(primaryBtnRef.current, { strength: 0.25 })
    }
    if (secondaryBtnRef.current) {
      cleanupMag2 = createMagnetic(secondaryBtnRef.current, { strength: 0.25 })
    }

    // Subtle pointer parallax on desktop
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024 || prefersReducedMotion) return
      const { clientX, clientY } = e
      const xNorm = (clientX / window.innerWidth - 0.5) * 16
      const yNorm = (clientY / window.innerHeight - 0.5) * 16

      if (previewRef.current) {
        gsap.to(previewRef.current, {
          x: xNorm,
          y: yNorm,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        })
      }
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })

    return () => {
      ctx.revert()
      cleanupMag1?.()
      cleanupMag2?.()
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full border-b border-[#0A0A0A] bg-white overflow-hidden"
    >
      {/* Background Engineering Cross Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#0A0A0A_1.5px,transparent_1.5px)] [background-size:32px_32px]"
        aria-hidden="true"
      />

      {/* Handcrafted Connecting SVG Vector Paths */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        aria-hidden="true"
      >
        <path
          ref={svgLineRef}
          d="M 60,180 L 60,320 L 420,320 L 420,540"
          fill="none"
          stroke="#1C49C2"
          strokeWidth="1.5"
          strokeDasharray="800"
          strokeDashoffset="800"
        />
      </svg>

      {/* Structural Corner Crosses */}
      <CornerCross position="top-left" />
      <CornerCross position="top-right" />
      <CornerCross position="bottom-left" />
      <CornerCross position="bottom-right" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24 lg:pb-28">
        {/* TOP STATUS BAR & SECTION LABEL */}
        <div
          ref={metaRef}
          className="flex flex-wrap items-center justify-between gap-3 pb-8 sm:pb-12 border-b border-[#0A0A0A]/10 font-mono text-[11px]"
        >
          <div className="flex items-center gap-3">
            <SectionLabel index="01 / 07" label="HERO • ACTIVE" accent="blue" />
            <span className="hidden sm:inline-block text-[#666666]">
              ACADEMY OF SOFTWARE CRAFT & INTELLIGENCE
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#666666]">
            <span className="hidden md:inline-block font-mono tracking-wider">
              COORD: 37.7749° N, 122.4194° W
            </span>
            <TechnicalMeta status="ONLINE" tag="CRAFT > THEORY" />
          </div>
        </div>

        {/* HERO POSTER COMPOSITION */}
        <div className="relative mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT 8 COLS: MASSIVE EDITORIAL TYPOGRAPHY */}
          <div className="lg:col-span-8 flex flex-col z-10">
            <div
              ref={headlineRef}
              className="flex flex-col tracking-[-0.04em] font-extrabold uppercase"
            >
              {/* LINE 1: LEARN */}
              <div className="overflow-hidden">
                <h1 className="hero-word text-[clamp(54px,10vw,135px)] leading-[0.88] text-[#0A0A0A]">
                  LEARN.
                </h1>
              </div>

              {/* LINE 2: BUILD with controlled horizontal offset */}
              <div className="overflow-hidden sm:pl-10 lg:pl-16 mt-1 sm:mt-2">
                <span className="hero-word inline-block text-[clamp(54px,10vw,135px)] leading-[0.88] text-[#1C49C2]">
                  BUILD.
                </span>
              </div>

              {/* LINE 3: BECOME overlapping line */}
              <div className="overflow-hidden sm:pl-4 lg:pl-8 mt-1 sm:mt-2 flex items-baseline gap-3">
                <span className="hero-word inline-block text-[clamp(54px,10vw,135px)] leading-[0.88] text-[#0A0A0A]">
                  BECOME.
                </span>
                <span className="hidden sm:inline-block font-mono text-[13px] tracking-widest text-[#FF6B00] border-b-2 border-[#FF6B00] pb-1">
                  [REAL TECH]
                </span>
              </div>
            </div>

            {/* SUPPORTING CONTENT & EDITORIAL PARAGRAPH */}
            <div ref={ctaRef} className="mt-8 sm:mt-12 max-w-xl">
              <p className="text-[17px] sm:text-[20px] leading-[1.4] text-[#0A0A0A]/80 font-normal">
                ASCI Academy is where students learn software engineering, AI, and
                practical technical skills by building real things.
                <span className="block mt-1 font-mono text-[13px] text-[#666666]">
                  No video filler. No synthetic certificates. Only code, systems, and proof.
                </span>
              </p>

              {/* DUAL CTAS WITH MAGNETIC POINTER RESPONSE */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div ref={primaryBtnRef}>
                  <BrutalistButton
                    href="/learn"
                    variant="primary"
                    size="lg"
                    withArrow
                    data-cursor="enter"
                  >
                    EXPLORE COURSES
                  </BrutalistButton>
                </div>

                <div ref={secondaryBtnRef}>
                  <BrutalistButton
                    href="/practice"
                    variant="outline"
                    size="lg"
                    withArrow
                    data-cursor="explore"
                  >
                    START LEARNING
                  </BrutalistButton>
                </div>
              </div>

              {/* MICRO SPECS */}
              <div className="mt-8 pt-6 border-t border-[#0A0A0A]/10 flex flex-wrap items-center gap-4 text-xs font-mono text-[#666666]">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-[#1C49C2] rounded-full" />
                  474+ CURATED PROBLEMS
                </span>
                <span className="opacity-30">•</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-[#FF6B00] rounded-full" />
                  INTERACTIVE COMPILER
                </span>
                <span className="opacity-30">•</span>
                <span>CRYPTOGRAPHIC CERTS</span>
              </div>
            </div>
          </div>

          {/* RIGHT 4 COLS: INTERACTIVE RUNTIME & COMPILER TERMINAL PANEL */}
          <div className="lg:col-span-4 relative flex justify-center lg:justify-end mt-6 lg:mt-0">
            <div
              ref={previewRef}
              data-cursor="explore"
              className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[380px]"
            >
              {/* Neo-brutalist technical frame */}
              <div className="relative border-2 border-[#0A0A0A] bg-[#F4F3EF] p-5 shadow-[6px_6px_0px_#0A0A0A]">
                {/* Header tag */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#0A0A0A]/15 font-mono text-[10px] text-[#666666]">
                  <span className="font-bold text-[#0A0A0A] flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-[#1C49C2]" />
                    ASCI_RUNTIME // V2.5
                  </span>
                  <span className="text-[#10B981] font-semibold">● ACTIVE</span>
                </div>

                {/* Code / Test Runner Sandbox Box */}
                <div className="bg-[#0A0A0A] text-white p-3.5 border border-[#0A0A0A] font-mono text-[11px] leading-[1.6]">
                  <div className="text-[#666666] pb-2 mb-2 border-b border-white/10 flex items-center justify-between text-[10px]">
                    <span>COMPILER: C++20 / TS</span>
                    <span>TARGET: WASM</span>
                  </div>
                  <div className="text-[#A1A1A1]">{"//"} Zero boilerplate. Test-driven.</div>
                  <div className="text-white mt-1">
                    <span className="text-[#FF6B00]">const</span> runner ={" "}
                    <span className="text-[#1C49C2]">new</span> ASCIEngine();
                  </div>
                  <div className="text-white">
                    <span className="text-[#FF6B00]">await</span> runner.verify(
                    <span className="text-[#10B981]">&quot;dsa-474&quot;</span>);
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-white/10 text-[10px]">
                    <span className="text-[#10B981] font-semibold">✓ 42/42 TEST CASES PASSED</span>
                    <div className="text-[#A1A1A1] mt-0.5">TIME: 1.2ms • MEM: 14.8MB</div>
                  </div>
                </div>

                {/* Capabilities Checklist */}
                <div className="mt-3.5 flex flex-col gap-1.5 font-mono text-[11px] text-[#0A0A0A]">
                  <div className="flex items-center justify-between py-1 border-b border-[#0A0A0A]/10">
                    <span className="text-[#666666]">EXECUTION:</span>
                    <span className="font-bold">IN-BROWSER WASM</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-[#0A0A0A]/10">
                    <span className="text-[#666666]">TEST COVERAGE:</span>
                    <span className="font-bold text-[#10B981]">100% STRICT</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-[#666666]">CREDENTIAL:</span>
                    <span className="font-bold text-[#1C49C2]">CRYPTOGRAPHIC</span>
                  </div>
                </div>

                {/* Technical Corner Accents */}
                <div className="mt-3 pt-2.5 border-t border-[#0A0A0A]/15 flex items-center justify-between font-mono text-[9px] text-[#666666]">
                  <span>LATENCY: 12ms</span>
                  <span className="text-[#1C49C2] font-semibold">RUNTIME: READY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
