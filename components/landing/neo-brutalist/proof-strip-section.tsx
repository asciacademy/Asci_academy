"use client"

import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, Terminal } from "lucide-react"
import { SectionLabel } from "./primitives"
import { createVelocityMarquee } from "@/lib/motion/marquee"

const PILLARS = [
  {
    step: "01",
    label: "LEARN",
    description: "First-principles engineering architecture without bloated video filler.",
  },
  {
    step: "02",
    label: "PRACTICE",
    description: "Real-time in-browser compilation with 474+ curated DSA problems.",
  },
  {
    step: "03",
    label: "BUILD",
    description: "Production capstone systems, distributed APIs, and AI agent loops.",
  },
  {
    step: "04",
    label: "PROVE",
    description: "Cryptographically verifiable certificates backed by real git commits.",
  },
]

export function BrutalistProofStrip() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const layer1Ref = useRef<HTMLDivElement>(null)
  const layer2Ref = useRef<HTMLDivElement>(null)
  const marqueeTrackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Multi-speed horizontal scrub movement
      if (sectionRef.current) {
        if (layer1Ref.current) {
          gsap.fromTo(
            layer1Ref.current,
            { x: 60 },
            {
              x: -180,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          )
        }

        if (layer2Ref.current) {
          gsap.fromTo(
            layer2Ref.current,
            { x: -40 },
            {
              x: 140,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          )
        }
      }
    }, sectionRef)

    // Velocity-reactive continuous marquee ticker
    let cleanupMarquee: (() => void) | undefined
    if (marqueeTrackRef.current) {
      cleanupMarquee = createVelocityMarquee(marqueeTrackRef.current, {
        baseSpeed: 1.1,
        maxMultiplier: 5,
      })
    }

    return () => {
      ctx.revert()
      cleanupMarquee?.()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full border-b-[1.5px] border-[#0A0A0A] bg-[#F4F3EF] overflow-hidden py-14 sm:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="02 / 07" label="POSITIONING • CORE PHILOSOPHY" accent="orange" />
          <span className="font-mono text-[11px] text-[#666666] uppercase tracking-widest flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
            ENGINEERING OVER CONSUMPTION
          </span>
        </div>
      </div>

      {/* MULTI-SPEED KINETIC HORIZONTAL SCRUB POSTER */}
      <div className="w-full overflow-hidden border-y border-[#0A0A0A] bg-white py-6 sm:py-8 flex flex-col gap-3">
        {/* ROW 1: "NOT ANOTHER VIDEO LIBRARY" */}
        <div
          ref={layer1Ref}
          className="flex items-center gap-6 whitespace-nowrap will-change-transform"
        >
          <span className="font-extrabold text-[clamp(32px,6vw,72px)] tracking-[-0.035em] uppercase text-[#0A0A0A]">
            NOT ANOTHER VIDEO LIBRARY.
          </span>
          <span className="h-4 w-4 bg-[#FF6B00] rotate-45 shrink-0" />
          <span className="font-extrabold text-[clamp(32px,6vw,72px)] tracking-[-0.035em] uppercase text-[#1C49C2]">
            LEARN → PRACTICE → BUILD → PROVE
          </span>
          <span className="h-4 w-4 bg-[#0A0A0A] rotate-45 shrink-0" />
          <span className="font-mono text-[clamp(16px,2.5vw,28px)] font-bold tracking-tight text-[#666666]">
            CODE &gt; PASSIVE WATCHING
          </span>
          <span className="h-4 w-4 bg-[#FF6B00] rotate-45 shrink-0" />
          <span className="font-extrabold text-[clamp(32px,6vw,72px)] tracking-[-0.035em] uppercase text-[#0A0A0A]">
            NOT ANOTHER VIDEO LIBRARY.
          </span>
        </div>

        {/* ROW 2: VELOCITY-REACTIVE TICKER */}
        <div className="overflow-hidden border-t border-[#0A0A0A]/10 pt-3">
          <div
            ref={marqueeTrackRef}
            className="flex items-center gap-8 whitespace-nowrap font-mono text-[14px] sm:text-[16px] font-bold tracking-wider text-[#666666] will-change-transform select-none"
          >
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className="flex items-center gap-6 shrink-0">
                <span className="text-[#0A0A0A]">01 / FIRST-PRINCIPLES</span>
                <span>•</span>
                <span className="text-[#1C49C2]">02 / IN-BROWSER COMPILER</span>
                <span>•</span>
                <span className="text-[#FF6B00]">03 / PRODUCTION CAPSTONES</span>
                <span>•</span>
                <span className="text-[#7C3AED]">04 / CRYPTOGRAPHIC PROOF</span>
                <span>•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4 PILLARS EDITORIAL GRID */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.step}
              data-cursor="explore"
              className="group relative border-[1.5px] border-[#0A0A0A] bg-white p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[5px_5px_0px_#0A0A0A]"
            >
              {/* Pillar Number & Status */}
              <div className="flex items-center justify-between pb-3 border-b border-[#0A0A0A]/10 font-mono text-[12px]">
                <span className="font-bold text-[#1C49C2]">{pillar.step}</span>
                <span className="text-[#666666] tracking-widest">PHASE</span>
              </div>

              {/* Title */}
              <h3 className="mt-4 font-extrabold text-[22px] sm:text-[24px] tracking-[-0.02em] uppercase text-[#0A0A0A] group-hover:text-[#1C49C2] transition-colors">
                {pillar.label}
              </h3>

              {/* Description */}
              <p className="mt-2 text-[14px] leading-[1.5] text-[#0A0A0A]/70">
                {pillar.description}
              </p>

              {/* Arrow Marker */}
              <div className="mt-5 flex items-center justify-end font-mono text-[12px] text-[#666666] group-hover:text-[#FF6B00]">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
