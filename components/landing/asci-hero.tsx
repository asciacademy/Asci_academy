"use client"

import React from "react"
import Link from "next/link"
import { motion, type Variants } from "framer-motion"
import { ArrowRight, Compass, Sparkles, CheckCircle2, ShieldCheck, Terminal, Users, Play, Code2 } from "lucide-react"
import { Container } from "@/components/foundation/container"
import { Button } from "@/components/foundation/button"
import { AsciHeroVisual } from "@/components/landing/asci-hero-visual"
import { useAuth } from "@/context/auth-context"

function useAuthSafe() {
  try {
    return useAuth()
  } catch {
    return { user: null }
  }
}

/**
 * ============================================================================
 * ASCI ACADEMY HERO SECTION (FLAGSHIP REDESIGN)
 * ============================================================================
 *
 * Professional, high-authority engineering hero page:
 * - 12-Column Responsive Split Layout (Editorial + Flagship Studio Visual)
 * - Direct value proposition: "Learn. Practice. Build. Get Career-Ready."
 * - Punchy signature: "Learn. Build. Grow."
 * - Plain English supporting copy describing practical education & opportunities
 * - High-intent action CTAs (Start Learning & Explore Live Classes)
 * - Verified student telemetry & proof badges
 * - Embedded authentic interactive ecosystem visual (Class → Code → Project → Career)
 * - Zero green tokens — Obsidian, Pearl & Sapphire design system
 */
export function AsciHero() {
  const { user } = useAuthSafe()

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  }

  return (
    <section
      aria-label="Overview"
      className="relative overflow-hidden bg-[#FDFDFC] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      {/* Subtle architectural grid pattern */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#E7E7E3_1px,transparent_1px)] dark:bg-[radial-gradient(#232D3F_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Atmospheric ambient glows */}
      <div
        className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#0073E6]/10 via-[#1C49C2]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-10 w-[320px] h-[320px] bg-[#D4B872]/5 rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <Container size="standard">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center"
        >
          {/* ==============================================================
              LEFT COLUMN: High-Authority Editorial & Conversion Actions
          ============================================================== */}
          <div className="lg:col-span-5 xl:col-span-5 space-y-6 text-left">

            {/* 2. Main Headline */}
            <motion.div variants={itemVariants} className="space-y-2.5">
              <h1 className="font-sans font-extrabold text-[36px] xs:text-[42px] sm:text-[48px] lg:text-[52px] xl:text-[58px] leading-[1.06] tracking-[-0.035em] text-[#151515] dark:text-[#EDEDED]">
                Learn. Practice. Build.
                <span className="block text-[#0073E6] dark:text-[#38BDF8]">
                  Get Career-Ready.
                </span>
              </h1>
              <p className="font-sans font-semibold text-[17px] sm:text-[20px] text-[#444444] dark:text-[#CBD5E1] tracking-[-0.01em]">
                Learn. Build. Grow.
              </p>
            </motion.div>

            {/* 3. Supporting Copy */}
            <motion.div variants={itemVariants} className="space-y-2 max-w-xl">
              <p className="font-sans text-[15.5px] sm:text-[17px] leading-[1.65] text-[#555555] dark:text-[#94A3B8]">
                ASCI Academy is a practical learning platform where students can learn technology, practice skills, build projects and prepare for real opportunities.
              </p>
              <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#777777] dark:text-[#64748B]">
                Learn technology through live classes, practical projects and AI-assisted guidance.
              </p>
            </motion.div>

            {/* 4. Action CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3 pt-2"
            >
              {user ? (
                <>
                  <Button
                    variant="primary"
                    size="lg"
                    href="/dashboard"
                    className="w-full sm:w-auto justify-center shadow-[0_4px_16px_rgba(0,115,230,0.25)] hover:shadow-[0_6px_20px_rgba(0,115,230,0.35)]"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Go to Dashboard
                  </Button>

                  <Button
                    variant="secondary"
                    size="lg"
                    href="#learning-paths"
                    className="w-full sm:w-auto justify-center"
                  >
                    Start Learning
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="primary"
                    size="lg"
                    href="#learning-paths"
                    className="w-full sm:w-auto justify-center shadow-[0_4px_16px_rgba(0,115,230,0.25)] hover:shadow-[0_6px_20px_rgba(0,115,230,0.35)]"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Start Learning
                  </Button>

                  <Button
                    variant="secondary"
                    size="lg"
                    href="/live-classes"
                    className="w-full sm:w-auto justify-center"
                    leftIcon={<Compass className="w-4 h-4" />}
                  >
                    Explore Live Classes
                  </Button>
                </>
              )}
            </motion.div>

            {/* 5. Verified Social Proof & Confidence Markers */}
            <motion.div
              variants={itemVariants}
              className="pt-4 border-t border-[#E7E7E3] dark:border-[#232D3F] flex flex-wrap items-center gap-y-2 gap-x-6 text-[12.5px] font-sans text-[#666666] dark:text-[#94A3B8]"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0073E6] dark:text-[#38BDF8]" />
                <span className="font-medium text-[#151515] dark:text-[#EDEDED]">100% Practical &amp; Portfolio Driven</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0073E6] dark:text-[#38BDF8]" />
                <span className="font-medium text-[#151515] dark:text-[#EDEDED]">Cryptographic Proof-of-Work</span>
              </div>
            </motion.div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN: Interactive Studio & Product Workspace Visual
          ============================================================== */}
          <motion.div variants={itemVariants} className="lg:col-span-7 xl:col-span-7 w-full">
            <AsciHeroVisual />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
