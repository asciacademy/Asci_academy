"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowRight, Compass, Sparkles } from "lucide-react"
import { Container } from "@/components/foundation/container"
import { Button } from "@/components/foundation/button"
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
 * ASCI ACADEMY FINAL CLOSING CALL TO ACTION (PHASE 8)
 * ============================================================================
 *
 * Decisive, premium closing CTA in Obsidian Midnight:
 * - Dark background (#0B0E14) with subtle structural grid
 * - Large statement: "Build what you can imagine."
 * - Supporting copy: "Your next level starts with what you build. Choose a path, join a live class, and start building practical skills."
 * - Primary CTA: "Start Learning"
 * - Secondary CTA: "Explore Live Classes" / "Explore Tracks"
 * - Restrained motion: heading clip-path entrance, smooth button reveal
 * - Strict zero green tokens, zero fake urgency, zero countdown timers
 */
export function AsciFinalCta() {
  const { user } = useAuthSafe()

  return (
    <section
      aria-label="Get Started with ASCI Academy"
      className="relative overflow-hidden py-24 sm:py-32 bg-[#0B0E14] text-[#EDEDED] border-t border-[#1E2638]"
    >
      {/* Subtle structural grid pattern */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#1E2638_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      {/* Architectural blueprint focal ring */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[280px] rounded-full border border-[#1E2638] pointer-events-none -z-10 opacity-60"
        aria-hidden="true"
      />

      <Container size="narrow">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative text-center space-y-6"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0073E6]/10 text-[#38BDF8] border border-[#0073E6]/25 text-xs font-semibold font-mono uppercase tracking-wider backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6] animate-pulse motion-reduce:animate-none" />
            <span>Start building your future today.</span>
          </div>

          {/* Large Decisive Statement */}
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#EDEDED] tracking-tight leading-[1.1]">
            Build what you can imagine.
          </h2>

          {/* Supporting Copy */}
          <div className="space-y-2 max-w-xl mx-auto">
            <p className="font-sans font-semibold text-[16px] sm:text-[18px] text-[#CBD5E1]">
              Your next level starts with what you build.
            </p>
            <p className="text-sm sm:text-[15.5px] text-[#94A3B8] leading-relaxed">
              Choose a path, join a live class, and start building practical skills.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            {user ? (
              <Button
                variant="primary"
                size="lg"
                href="/dashboard"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto shadow-[0_4px_16px_rgba(0,115,230,0.25)] hover:shadow-[0_6px_20px_rgba(0,115,230,0.35)]"
              >
                Go to Dashboard
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                href="#learning-paths"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto shadow-[0_4px_16px_rgba(0,115,230,0.25)] hover:shadow-[0_6px_20px_rgba(0,115,230,0.35)]"
              >
                Start Learning
              </Button>
            )}

            <Button
              variant="secondary"
              size="lg"
              href="#live-classes"
              className="w-full sm:w-auto border-[#1E2638] bg-[#111722] hover:bg-[#161F2E] text-[#EDEDED]"
              leftIcon={<Compass className="w-4 h-4 text-[#0073E6]" />}
            >
              Explore Live Classes
            </Button>
          </div>

          <div className="pt-1 text-xs text-[#8A8A8A] font-mono">
            <span>Direct live schedule: </span>
            <a href="/live-classes" className="text-[#38BDF8] hover:underline">
              /live-classes
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
