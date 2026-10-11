"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"
import { LandingContainer } from "./shared"

export function RedesignHero() {
  return (
    <section className="relative w-full pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-18 lg:pb-22 xl:pt-22 xl:pb-26 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10 overflow-hidden">
      {/* 1. Subtle ASCI Visual System: Radial Blue Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_72%_35%,rgba(0,115,230,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_72%_35%,rgba(0,115,230,0.20),transparent_70%)] pointer-events-none"
      />

      {/* 2. Precision Engineering Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,115,230,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,115,230,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_65%,transparent_100%)] pointer-events-none"
      />

      <LandingContainer className="relative z-10 max-w-[1360px] xl:max-w-[1440px]">
        {/* TWO-COLUMN HERO COMPOSITION: [ TEXT & FEATURE DECK / CTA ] [ AXEL 3D COMPANION ] */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center">
          
          {/* ==============================================================
              LEFT COLUMN: Editorial Typography, Action CTAs, Bento Feature Ribbon
              Spacious, free, and structured without generic "text in a div" feel
              ============================================================== */}
          <div className="lg:col-span-6 flex flex-col items-start text-left z-10">

            {/* 1. High-Impact Display Headline per Section 13 */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[62px] 2xl:text-[70px] font-black text-slate-900 dark:text-white tracking-[-0.035em] leading-[1.05]"
            >
              Level Up Your{" "}
              <span className="bg-gradient-to-r from-[#0073E6] via-[#2563EB] to-[#38BDF8] dark:from-[#38BDF8] dark:via-[#60A5FA] dark:to-[#0073E6] bg-clip-text text-transparent drop-shadow-[0_4px_28px_rgba(0,115,230,0.28)]">
                Engineering
              </span>
            </motion.h1>

            {/* 2. Supportive Editorial Copy per Section 13 */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-4 sm:mt-5 text-base sm:text-lg xl:text-xl text-slate-600 dark:text-slate-300 max-w-xl font-normal leading-[1.7] sm:leading-[1.75]"
            >
              Master software engineering through hands-on courses, real-world projects, DSA simulations, AI engineering, and career opportunities.
            </motion.p>

            {/* 3. Action CTAs per Section 13 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.20 }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto"
            >
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {/* Primary CTA */}
                <Link
                  href="/signup"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 rounded-full bg-[#0073E6] hover:bg-[#1C49C2] active:bg-[#0f3d99] text-white font-semibold text-sm sm:text-base shadow-[0_6px_20px_rgba(0,115,230,0.36)] hover:shadow-[0_10px_28px_rgba(0,115,230,0.48)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group cursor-pointer"
                >
                  <span>Get Started — It&apos;s Free</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>

                {/* Secondary CTA */}
                <Link
                  href="/courses"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full border border-slate-300/80 dark:border-white/15 bg-white/90 dark:bg-white/[0.05] hover:bg-slate-100 dark:hover:bg-white/[0.10] text-slate-900 dark:text-white font-semibold text-sm sm:text-base hover:border-slate-400 dark:hover:border-white/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-xs cursor-pointer backdrop-blur-sm"
                >
                  <span>Explore Courses</span>
                </Link>
              </div>

              {/* Small Supporting Text per Section 13 */}
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono select-none">
                Free to start · Learn at your own pace
              </div>
            </motion.div>

            {/* 4. Trust Indicators Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-slate-200/80 dark:border-white/10 w-full max-w-[640px]"
            >
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0073E6] dark:text-[#38BDF8]" />
                  <span>Hands-on Learning</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0073E6] dark:text-[#38BDF8]" />
                  <span>No Credit Card Required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0073E6] dark:text-[#38BDF8]" />
                  <span>Industry-focused Skills</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* ==============================================================
              RIGHT COLUMN: Axel 3D Hero Integration + Brand System Anchor
              Desktop: ~55-58% (col-span-7) | Tablet: ~50% | Mobile: Centered
              Axel is the visual centerpiece, naturally fitted, no artificial min-height
              ============================================================== */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end select-none w-full">
            
            {/* Visual Backdrop Layer 1: Soft Ambient Blue Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 max-w-[500px] max-h-[500px] m-auto rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(23,105,255,0.14)_0%,rgba(79,124,255,0.05)_55%,transparent_75%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(23,105,255,0.22)_0%,rgba(79,124,255,0.07)_55%,transparent_75%)] blur-3xl pointer-events-none"
            />

            {/* Visual Backdrop Layer 2: Soft Geometric ASCI "A" Shape Behind Axel */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-85 dark:opacity-75 overflow-visible"
            >
              <svg
                viewBox="-130 -30 700 470"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full max-w-[660px] sm:max-w-[740px] lg:max-w-[820px] h-auto text-[#1769FF] overflow-visible"
              >
                <defs>
                  <linearGradient id="asci-hero-a-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1769FF" stopOpacity="0.09" />
                    <stop offset="50%" stopColor="#4F7CFF" stopOpacity="0.04" />
                    <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.015" />
                  </linearGradient>
                  <linearGradient id="asci-hero-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1769FF" stopOpacity="0.22" />
                    <stop offset="50%" stopColor="#4F7CFF" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.08" />
                  </linearGradient>
                  <linearGradient id="axel-name-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#1769FF" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#1769FF" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="axel-name-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.80" />
                    <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#818CF8" stopOpacity="0.35" />
                  </linearGradient>
                </defs>

                {/* Outer structural apex */}
                <path
                  d="M220 44 L366 366 H288 L258 294 H182 L152 366 H74 L220 44Z"
                  fill="url(#asci-hero-a-grad)"
                  stroke="url(#asci-hero-stroke)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />

                {/* Inner architectural triangle */}
                <path
                  d="M220 126 L248 230 H192 L220 126Z"
                  fill="#FFFFFF"
                  fillOpacity="0.65"
                  stroke="url(#asci-hero-stroke)"
                  strokeWidth="1.2"
                />

                {/* AXEL Typographic Backdrop: Behind character, symmetrically framed at shoulder/torso level */}
                <g
                  aria-label="AXEL"
                  className="select-none pointer-events-none"
                  fill="url(#axel-name-fill)"
                  stroke="url(#axel-name-stroke)"
                  strokeWidth="0.9"
                  style={{
                    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                    fontSize: "155px",
                    fontWeight: 900,
                  }}
                >
                  <title>AXEL</title>
                  <text x="15" y="80" textAnchor="middle" dominantBaseline="central">
                    A
                  </text>
                  <text x="135" y="80" textAnchor="middle" dominantBaseline="central">
                    X
                  </text>
                  <text x="365" y="80" textAnchor="middle" dominantBaseline="central">
                    E
                  </text>
                  <text x="485" y="80" textAnchor="middle" dominantBaseline="central">
                    L
                  </text>
                </g>

                {/* Blueprint engineering guides */}
                <circle cx="220" cy="220" r="166" stroke="url(#asci-hero-stroke)" strokeWidth="0.75" strokeDasharray="4 6" opacity="0.5" />
                <line x1="56" y1="294" x2="384" y2="294" stroke="#1769FF" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 4" />
                <line x1="220" y1="24" x2="220" y2="386" stroke="#1769FF" strokeOpacity="0.10" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
            </div>

            {/* Axel Main Container: Balanced height, elegant breathing room */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 w-full max-w-[400px] sm:max-w-[480px] md:max-w-[540px] lg:max-w-[620px] xl:max-w-[680px] flex items-center justify-center lg:translate-x-2"
            >
              {/* Idle floating motion: 3-5px vertical movement, slow & serene */}
              <motion.div
                animate={{
                  y: [-3, 3, -3],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full flex items-center justify-center"
              >
                {/* 
                  Axel Multi-Format Picture Implementation:
                  AVIF primary -> WebP fallback -> PNG original fallback.
                  Zero background, complete character visibility preserved.
                */}
                <picture className="block w-full text-center">
                  <source srcSet="/images/axel/axel-hero.avif" type="image/avif" />
                  <source srcSet="/images/axel/axel-hero.webp" type="image/webp" />
                  <img
                    src="/images/axel/axel-hero.png"
                    alt="Axel — ASCI Academy learning companion"
                    width={1448}
                    height={1086}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto max-h-[440px] sm:max-h-[480px] lg:max-h-[540px] xl:max-h-[580px] object-contain mx-auto select-none pointer-events-none drop-shadow-[0_20px_40px_rgba(0,115,230,0.18)]"
                  />
                </picture>
              </motion.div>
            </motion.div>

          </div>

        </div>
      </LandingContainer>
    </section>
  )
}
