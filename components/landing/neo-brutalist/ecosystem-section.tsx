"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  Code2,
  Terminal,
  Trophy,
  Briefcase,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Cpu,
  Layers,
} from "lucide-react"
import { SectionLabel, CornerCross, BrutalistButton } from "./primitives"

export function BrutalistEcosystemSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mainBlockRef = useRef<HTMLDivElement>(null)
  const subBlocksContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Choreographed Assembly: Main block enters first, then complementary blocks assemble around it
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 85%",
        },
      })

      if (mainBlockRef.current) {
        tl.fromTo(
          mainBlockRef.current,
          { opacity: 0, x: -30, scale: 0.97 },
          { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: "power3.out" }
        )
      }

      const subBlocks = subBlocksContainerRef.current?.children
      if (subBlocks && subBlocks.length) {
        tl.fromTo(
          subBlocks,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out" },
          "-=0.4"
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full border-b-[1.5px] border-[#0A0A0A] bg-white py-16 sm:py-24 lg:py-28"
    >
      <CornerCross position="top-left" />
      <CornerCross position="top-right" />
      <CornerCross position="bottom-left" />
      <CornerCross position="bottom-right" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#0A0A0A]">
          <div>
            <SectionLabel index="05 / 07" label="ECOSYSTEM PLATFORM" accent="blue" />
            <h2 className="mt-4 font-extrabold text-[clamp(32px,5.5vw,72px)] leading-[0.95] tracking-[-0.035em] uppercase text-[#0A0A0A]">
              MORE THAN COURSES.
            </h2>
          </div>
          <div className="max-w-md font-mono text-[13px] text-[#666666] leading-relaxed">
            <p>
              An integrated technical platform bridging learning, daily practice,
              open competitions, and verified career placement evidence.
            </p>
          </div>
        </div>

        {/* ASYMMETRIC ASSEMBLED GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LARGE DOMINANT BLOCK (7 COLS): BUILD — PRODUCTION CAPSTONES */}
          <div
            ref={mainBlockRef}
            data-cursor="explore"
            className="lg:col-span-7 group relative border-2 border-[#0A0A0A] bg-[#F4F3EF] p-8 sm:p-10 flex flex-col justify-between transition-all duration-200 hover:shadow-[6px_6px_0px_#0A0A0A] hover:border-[#1C49C2]"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#0A0A0A]/15 font-mono text-[12px]">
                <span className="font-bold text-[#1C49C2]">SYS_BUILD // CAPSTONES</span>
                <span className="text-[#666666]">FEATURED HUB</span>
              </div>

              {/* Title & Badge */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <h3 className="font-black text-[32px] sm:text-[40px] tracking-[-0.03em] uppercase text-[#0A0A0A] group-hover:text-[#1C49C2] transition-colors leading-none">
                  BUILD SYSTEMS
                </h3>
                <span className="bg-[#1C49C2] text-white font-mono text-[11px] px-2.5 py-0.5 uppercase tracking-wider font-bold">
                  PRODUCTION READY
                </span>
              </div>

              <p className="mt-4 text-[16px] leading-[1.55] text-[#0A0A0A]/80 max-w-xl">
                Go beyond toy tutorials. Construct distributed vector databases,
                multi-tenant task queues, and autonomous agent loops. Every capstone
                includes full test suites and architectural documentation.
              </p>

              {/* Visual Terminal Snippet inside */}
              <div className="mt-6 border border-[#0A0A0A] bg-white p-4 font-mono text-[12px] leading-relaxed text-[#0A0A0A]">
                <div className="text-[#666666] pb-2 border-b border-[#0A0A0A]/10 flex items-center justify-between">
                  <span>TERMINAL: asci-cli</span>
                  <span>NODE_ENV=production</span>
                </div>
                <div className="mt-2 text-[#1C49C2]">$ asci test --coverage --strict</div>
                <div className="text-[#10B981]">✓ 48 test suites passed (100% assertions)</div>
                <div className="text-[#666666]">$ asci build --target distributed-engine</div>
                <div className="text-[#FF6B00]">&gt; Artifact packaged: 0x82a9f... [VERIFIED]</div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0A0A0A]/15 flex items-center justify-between">
              <Link
                href="/build"
                className="inline-flex items-center gap-2 font-mono text-[13px] font-bold text-[#0A0A0A] group-hover:text-[#1C49C2] uppercase"
              >
                <span>ENTER BUILD PLATFORM</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="font-mono text-[11px] text-[#666666]">8 REAL CAPSTONES</span>
            </div>
          </div>

          {/* RIGHT 5 COLS: 3 COMPLEMENTARY ASSEMBLED BLOCKS */}
          <div ref={subBlocksContainerRef} className="lg:col-span-5 flex flex-col gap-6">
            {/* BLOCK 1: PRACTICE — INTERACTIVE DSA ARENA */}
            <div
              data-cursor="explore"
              className="group border-[1.5px] border-[#0A0A0A] bg-white p-6 transition-all duration-200 hover:shadow-[4px_4px_0px_#0A0A0A] hover:border-[#FF6B00] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#0A0A0A]/10 font-mono text-[11px]">
                  <span className="font-bold text-[#FF6B00]">PRACTICE // DSA</span>
                  <Terminal className="h-4 w-4 text-[#0A0A0A] transition-transform group-hover:scale-110" />
                </div>
                <h4 className="mt-3 font-extrabold text-[22px] tracking-tight uppercase text-[#0A0A0A] group-hover:text-[#1C49C2] transition-colors">
                  INTERACTIVE DSA ARENA
                </h4>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#0A0A0A]/70">
                  474 curated coding challenges with real-time memory visualizer and
                  multi-language compiler runner.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#0A0A0A]/10 flex items-center justify-between font-mono text-[12px]">
                <Link
                  href="/dsa"
                  className="inline-flex items-center gap-1.5 font-bold text-[#0A0A0A] group-hover:text-[#FF6B00]"
                >
                  <span>LAUNCH ARENA</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="text-[#666666]">A2Z CURRICULUM</span>
              </div>
            </div>

            {/* BLOCK 2: COMPETE — HACKATHONS & CONTESTS */}
            <div
              data-cursor="explore"
              className="group border-[1.5px] border-[#0A0A0A] bg-white p-6 transition-all duration-200 hover:shadow-[4px_4px_0px_#0A0A0A] hover:border-[#7C3AED] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#0A0A0A]/10 font-mono text-[11px]">
                  <span className="font-bold text-[#7C3AED]">COMPETE // HACKATHONS</span>
                  <Trophy className="h-4 w-4 text-[#0A0A0A] transition-transform group-hover:scale-110" />
                </div>
                <h4 className="mt-3 font-extrabold text-[22px] tracking-tight uppercase text-[#0A0A0A] group-hover:text-[#7C3AED] transition-colors">
                  ENGINEERING CONTESTS
                </h4>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#0A0A0A]/70">
                  Compete in live timed code sprints, algorithmic hackathons, and global
                  leaderboard challenges.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#0A0A0A]/10 flex items-center justify-between font-mono text-[12px]">
                <Link
                  href="/competitions"
                  className="inline-flex items-center gap-1.5 font-bold text-[#0A0A0A] group-hover:text-[#7C3AED]"
                >
                  <span>VIEW CONTESTS</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="text-[#666666]">LIVE TIMED SPRINTS</span>
              </div>
            </div>

            {/* BLOCK 3: CAREER & VERIFIABLE CREDENTIALS */}
            <div
              data-cursor="explore"
              className="group border-[1.5px] border-[#0A0A0A] bg-white p-6 transition-all duration-200 hover:shadow-[4px_4px_0px_#0A0A0A] hover:border-[#10B981] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#0A0A0A]/10 font-mono text-[11px]">
                  <span className="font-bold text-[#10B981]">PROVE // CAREER & CERTS</span>
                  <ShieldCheck className="h-4 w-4 text-[#0A0A0A] transition-transform group-hover:scale-110" />
                </div>
                <h4 className="mt-3 font-extrabold text-[22px] tracking-tight uppercase text-[#0A0A0A] group-hover:text-[#1C49C2] transition-colors">
                  ATS INTELLIGENCE & CERTS
                </h4>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#0A0A0A]/70">
                  Analyze resumes with ATS intelligence and share tamper-proof credentials
                  backed by real code execution logs.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#0A0A0A]/10 flex items-center justify-between font-mono text-[12px]">
                <Link
                  href="/career"
                  className="inline-flex items-center gap-1.5 font-bold text-[#0A0A0A] group-hover:text-[#1C49C2]"
                >
                  <span>CAREER PORTAL</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <span className="text-[#666666]">ON-CHAIN VERIFIED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
