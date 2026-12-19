"use client"

import React, { useState, useMemo } from "react"
import { motion } from "framer-motion"
import type { Variants } from "framer-motion"
import {
  Boxes,
  Code2,
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle2,
} from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"
import { Button } from "@/components/foundation/button"
import { CURRICULUM_PROJECTS, PROJECT_CATEGORIES } from "./data"
import { CurriculumProject, ProjectCategory } from "./types"
import { ScrollStoryStepper } from "./scroll-story-stepper"
import { ProjectCard } from "./project-card"
import { cn } from "@/lib/utils"

export interface BuildProductsSectionProps {
  initialCategory?: string
}

/**
 * ============================================================================
 * ASCI ACADEMY BUILD REAL PRODUCTS (PHASE 4 — SECTION 2)
 * ============================================================================
 * 
 * Headline: "Learn by building things that actually exist."
 * - Scroll-driven building sequence: Idea → Research → Design → Code → Test → Deploy → Portfolio
 * - 8 Project categories: websites, SaaS, mobile apps, AI applications, APIs, automations, developer tools, digital products
 * - Zero fake completed claims; clearly labeled as Curriculum Blueprints
 */
export function BuildProductsSection({ initialCategory = "All" }: BuildProductsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return CURRICULUM_PROJECTS
    }
    return CURRICULUM_PROJECTS.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  // Animation variants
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
      id="build-products"
      aria-label="Build Real Products"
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
          {/* 1. Editorial Section Header */}
          <motion.div variants={childVariants}>
            <SectionHeader
              eyebrow="Don't just learn. Build. • Production Engineering Lab"
              title="Learn by building things that actually exist."
              description="Turn what you learn into projects you can actually show. Production-hardened blueprints designed to solve real architectural challenges."
              align="split"
              action={{
                label: "Browse Full Project Catalog",
                href: "/build",
              }}
            />
          </motion.div>

          {/* 2. Scroll Story: 7-Phase Build Lifecycle (Idea → Portfolio) */}
          <motion.div variants={childVariants} className="space-y-4">
            <div className="flex items-center justify-between px-1 text-xs font-mono text-[#8A8A8A]">
              <span className="uppercase tracking-[0.06em] font-semibold">
                5-Phase Engineering Lifecycle
              </span>
              <span className="hidden sm:inline">From Initial Concept to Production Deployment</span>
            </div>

            <ScrollStoryStepper />
          </motion.div>

          {/* 3. Category Filter Tabs */}
          <motion.div variants={childVariants} className="space-y-6 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.01em]">
                  Curriculum Build Blueprints
                </h3>
                <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
                  Select a software domain to inspect real engineering project specifications.
                </p>
              </div>

              {/* Counter badge */}
              <span className="text-xs font-mono text-[#8A8A8A] px-3 py-1 rounded-[6px] bg-white dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626] self-start sm:self-auto">
                Showing {filteredProjects.length} of {CURRICULUM_PROJECTS.length} Blueprints
              </span>
            </div>

            {/* Filter Pills */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-2 pt-1 no-scrollbar select-none"
              role="tablist"
              aria-label="Filter Project Categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "All"}
                onClick={() => setSelectedCategory("All")}
                className={cn(
                  "px-3.5 py-1.5 rounded-[8px] text-[13px] font-sans font-medium whitespace-nowrap transition-all duration-150 cursor-pointer shrink-0",
                  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#151515] dark:focus-visible:ring-[#EDEDED]",
                  selectedCategory === "All"
                    ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                    : "bg-white dark:bg-[#181818] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border border-[#E7E7E3] dark:border-[#262626]"
                )}
              >
                All Projects
              </button>

              {PROJECT_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-[8px] text-[13px] font-sans font-medium whitespace-nowrap transition-all duration-150 cursor-pointer shrink-0 capitalize",
                      "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#151515] dark:focus-visible:ring-[#EDEDED]",
                      isSelected
                        ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                        : "bg-white dark:bg-[#181818] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border border-[#E7E7E3] dark:border-[#262626]"
                    )}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            {/* 4. Realistic Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
