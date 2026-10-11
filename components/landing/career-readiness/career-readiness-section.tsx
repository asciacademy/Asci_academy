"use client"

import React from "react"
import { motion } from "framer-motion"
import type { Variants } from "framer-motion"
import { Briefcase, ShieldCheck, ArrowRight, Sparkles } from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"
import { CareerJourneyStepper } from "./career-journey-stepper"
import { PreparedCandidateDossier } from "./prepared-candidate-dossier"
import { CareerFeaturesGrid } from "./career-features-grid"
import { CareerVisualCards } from "./career-visual-cards"

/**
 * ============================================================================
 * ASCI ACADEMY CAREER READINESS (PHASE 6)
 * ============================================================================
 * 
 * Core Message:
 * "Learn with a career in mind."
 * 
 * Positioning:
 * "Build the skills, projects and proof you need to compete for opportunities."
 * 
 * Includes:
 * 1. 4 Visual Career Previews (Resume, Mock Interview, Portfolio, Opportunity Match)
 * 2. Career Journey Timeline (Learn → Build → Portfolio → Resume → Interview → Opportunity)
 * 3. Opportunity UI (Prepared Candidate Dossier)
 * 4. 11 Concrete Career Features Grid
 */
export function CareerReadinessSection() {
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
      id="career-readiness"
      aria-label="Career Readiness"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#F7F7F5] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] overflow-hidden"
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
              eyebrow="Market Readiness & Placement Evidence • Learning is only useful when you can apply it."
              title="Learn with a career in mind."
              description="Build the skills, projects and proof you need to compete for opportunities. Real engineering opportunities are won through demonstrated competence."
              align="split"
              action={{
                label: "Explore Placement Intelligence",
                href: "/career",
              }}
            />
          </motion.div>

          {/* 1.5 Visual Career Preparation Cards */}
          <motion.div variants={childVariants}>
            <CareerVisualCards />
          </motion.div>

          {/* 2. The 8-Stage Career Journey Stepper (LEARN → OPPORTUNITY) */}
          <motion.div variants={childVariants} className="space-y-4">
            <div className="flex items-center justify-between px-1 text-xs font-mono text-[#8A8A8A]">
              <span className="uppercase tracking-[0.06em] font-semibold">
                6-Stage Career Progression
              </span>
              <span className="hidden sm:inline">From Conceptual Foundations to Real-World Employment</span>
            </div>

            <CareerJourneyStepper />
          </motion.div>

          {/* 3. The Opportunity UI: Prepared Candidate Dossier */}
          <motion.div variants={childVariants}>
            <PreparedCandidateDossier />
          </motion.div>

          {/* 4. Comprehensive 11 Career Features Grid */}
          <motion.div variants={childVariants}>
            <CareerFeaturesGrid />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
