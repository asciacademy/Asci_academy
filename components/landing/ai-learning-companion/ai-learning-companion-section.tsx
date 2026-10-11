"use client"

import React from "react"
import { motion } from "framer-motion"
import type { Variants } from "framer-motion"
import { Sparkles, Bot, Zap, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"
import { Button } from "@/components/foundation/button"
import { LearningLoopStepper } from "./learning-loop-stepper"
import { CapabilitiesMatrix } from "./capabilities-matrix"

/**
 * ============================================================================
 * ASCI ACADEMY AI LEARNING COMPANION (PHASE 5)
 * ============================================================================
 * 
 * Core Message:
 * "AI should help students learn faster, think better and build better—not replace learning."
 * 
 * Avoids:
 * - Generic chat bubbles
 * - Glowing brains, excessive 3D, or floating holograms
 * - Empty marketing buzzwords ("AI revolution", "supercharge your career")
 * 
 * Demonstrates:
 * - Embedded 7-step practice loop (Student asks → AI responds → Practice → Reviews → Fixes → Test → Telemetry)
 * - 8 Concrete engineering use cases (Tutor, Reviewer, Debugger, Mentor, Planner, Interview Coach, Resume, Career Guide)
 */
export function AiLearningCompanionSection() {
  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  }

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  }

  return (
    <section
      id="ai-companion"
      aria-label="AI Learning Companion"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#FDFDFC] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] overflow-hidden"
    >
      <Container size="standard">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
          className="space-y-12 sm:space-y-16"
        >
          {/* 1. Restrained Editorial Section Header */}
          <motion.div variants={childVariants}>
            <SectionHeader
              eyebrow="Socratic Engineering Companion • Think Better, Build Better"
              title="Your AI learning companion."
              description="Get explanations, debugging help, project guidance and practice support while you learn. Socratic AI embedded across your compiler and code reviews to build independent technical instinct."
              align="split"
              action={{
                label: "Explore Axel Companion",
                href: "/axel",
              }}
            />
          </motion.div>

          {/* 2. Embedded Socratic Workflow (7-Step Deliberate Practice Loop) */}
          <motion.div variants={childVariants} className="space-y-4">
            <div className="flex items-center justify-between px-1 text-xs font-mono text-[#8A8A8A]">
              <span className="uppercase tracking-[0.06em] font-semibold">
                5-Stage Socratic Feedback Loop
              </span>
              <span className="hidden sm:inline">From Question to Verified Capability</span>
            </div>

            <LearningLoopStepper />
          </motion.div>

          {/* 3. 8 Specialized Copilots Matrix */}
          <motion.div variants={childVariants} className="pt-4">
            <CapabilitiesMatrix />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
