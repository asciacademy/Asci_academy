"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import type { Variants } from "framer-motion"
import {
  Code2,
  Smartphone,
  Brain,
  Boxes,
  Cpu,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"
import { LEARNING_PATHS } from "./data"
import { LearningPath, PathStage } from "./types"
import { EditorialProgressionRail } from "./editorial-progression-rail"
import { PathStageInspector } from "./path-stage-inspector"
import { cn } from "@/lib/utils"

import { CourseCard, type CourseCardItem } from "./course-card"

export interface LearningPathsSectionProps {
  initialPathId?: string
}

export const VISUAL_COURSES: CourseCardItem[] = [
  {
    id: "web-dev",
    thumbnailId: "web-dev",
    category: "Web Development",
    title: "Full-Stack Web Architecture",
    description: "Follow a structured path from fundamentals to React, Next.js 15, and serverless edge databases.",
    topics: "HTML · CSS · JS · React · Next.js",
    level: "Intermediate",
    duration: "12 Weeks",
    rating: 4.9,
    reviewsCount: "14.8k",
    learnersCount: "32,400+ learners",
    modulesCount: 8,
    projectsCount: 4,
    href: "/paths/full-stack-web-architecture",
  },
  {
    id: "app-dev",
    thumbnailId: "app-dev",
    category: "App Development",
    title: "Cross-Platform Mobile Systems",
    description: "Ship native 60fps iOS and Android applications with offline-first SQLite and gesture systems.",
    topics: "React Native · APIs · Databases",
    level: "Intermediate",
    duration: "10 Weeks",
    rating: 4.8,
    reviewsCount: "9.2k",
    learnersCount: "21,800+ learners",
    modulesCount: 6,
    projectsCount: 3,
    href: "/paths/cross-platform-mobile-systems",
  },
  {
    id: "ai-ml",
    thumbnailId: "ai-ml",
    category: "AI & ML",
    title: "Autonomous Agents & LLMs",
    description: "Architect autonomous agent cycles with LangGraph, Model Context Protocol (MCP), and vector databases.",
    topics: "Python · ML · LLMs · Agents",
    level: "Advanced",
    duration: "12 Weeks",
    rating: 4.95,
    reviewsCount: "18.3k",
    learnersCount: "44,100+ learners",
    modulesCount: 10,
    projectsCount: 5,
    href: "/paths/autonomous-ai-engineering",
  },
  {
    id: "software-eng",
    thumbnailId: "software-eng",
    category: "Software Engineering",
    title: "DSA & Distributed Architecture",
    description: "Master algorithmic patterns, DAG scheduling, consistent hashing, and high-concurrency systems.",
    topics: "DSA · Backend · System Design",
    level: "All Levels",
    duration: "14 Weeks",
    rating: 4.9,
    reviewsCount: "24.1k",
    learnersCount: "58,900+ learners",
    modulesCount: 12,
    projectsCount: 6,
    href: "/paths/dsa-distributed-systems",
  },
  {
    id: "digital-products",
    thumbnailId: "digital-products",
    category: "Digital Products",
    title: "Full-Stack Digital Products",
    description: "From product architecture to automated billing, authentication, and production launch.",
    topics: "Design · Build · Launch",
    level: "Intermediate",
    duration: "8 Weeks",
    rating: 4.75,
    reviewsCount: "6.4k",
    learnersCount: "14,300+ learners",
    modulesCount: 6,
    projectsCount: 3,
    href: "/paths/digital-products",
  },
  {
    id: "career",
    thumbnailId: "career",
    category: "Career",
    title: "Technical Career & Interview Prep",
    description: "Build an ATS-optimized resume, verified GitHub repositories, and whiteboard defense skills.",
    topics: "Portfolio · Resume · Interviews",
    level: "Career",
    duration: "6 Weeks",
    rating: 4.85,
    reviewsCount: "11.7k",
    learnersCount: "27,500+ learners",
    modulesCount: 5,
    projectsCount: 2,
    href: "/paths/technical-career-prep",
  },
]

const TRACK_ICONS: Record<string, React.ReactNode> = {
  "web-dev": <Code2 className="w-4 h-4" />,
  "app-dev": <Smartphone className="w-4 h-4" />,
  "ai-ml": <Brain className="w-4 h-4" />,
  "digital-products": <Boxes className="w-4 h-4" />,
  "software-eng": <Cpu className="w-4 h-4" />,
  career: <GraduationCap className="w-4 h-4" />,
}

/**
 * ============================================================================
 * ASCI ACADEMY LEARNING PATHS (PHASE 3)
 * ============================================================================
 * 
 * Visual Learning Catalog (Card A system):
 * - Headline: "Choose your path."
 * - Short description: "Follow a structured path from fundamentals to real-world projects."
 * - 6 Visual 16:9 Course Cards with category, title, 1-line description, level · duration, [ Explore → ]
 * - Deep curriculum progression rail and stage inspector
 */
export function LearningPathsSection({ initialPathId = "web-dev" }: LearningPathsSectionProps) {
  const [selectedPathId, setSelectedPathId] = useState<string>(initialPathId)
  const [showDeepRoadmap, setShowDeepRoadmap] = useState<boolean>(false)
  
  const currentPath =
    LEARNING_PATHS.find((p) => p.id === selectedPathId) || LEARNING_PATHS[0]

  const [selectedStageId, setSelectedStageId] = useState<string>(
    currentPath.stages[0]?.id || "web-html"
  )

  const currentStage =
    currentPath.stages.find((s) => s.id === selectedStageId) || currentPath.stages[0]

  const handleSelectPath = (path: LearningPath) => {
    setSelectedPathId(path.id)
    setSelectedStageId(path.stages[0]?.id || "")
  }

  // Animation variants
  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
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
      id="learning-paths"
      aria-label="Learning Paths"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] overflow-hidden"
    >
      <Container size="standard">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
          className="space-y-10 sm:space-y-12"
        >
          {/* 1. Clean Section Header */}
          <motion.div variants={childVariants}>
            <SectionHeader
              eyebrow="Choose your path. • Curriculum Progression: START → CAREER"
              title="Choose where you want to grow."
              description="Follow a structured path from fundamentals to real-world projects. Step-by-step technical roadmaps built around practical execution."
              align="split"
              action={{
                label: "Explore All Syllabi",
                href: "/paths",
              }}
            />
          </motion.div>

          {/* 2. Visual Course Card Grid (CARD A) */}
          <motion.div
            variants={childVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {VISUAL_COURSES.map((course) => {
              const isSelected = course.id === selectedPathId
              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  isSelected={isSelected}
                  onSelect={() => {
                    const found = LEARNING_PATHS.find((p) => p.id === course.id)
                    if (found) handleSelectPath(found)
                  }}
                />
              )
            })}
          </motion.div>

          {/* 3. Deep Roadmap Toggle & Inspector Strip */}
          <motion.div
            variants={childVariants}
            className="pt-4 border-t border-[#E7E7E3] dark:border-[#232D3F] space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-sans font-bold text-[18px] sm:text-[20px] text-[#151515] dark:text-[#EDEDED]">
                  Deep Curriculum Roadmap: {currentPath.title}
                </h4>
                <p className="text-[13px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
                  Inspect the step-by-step milestones, prerequisites and capstones for this track.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowDeepRoadmap((prev) => !prev)}
                className="px-3.5 py-1.5 rounded-[8px] text-[12.5px] font-mono font-medium border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#141C2B] text-[#151515] dark:text-[#EDEDED] hover:bg-[#F7F7F5] dark:hover:bg-[#1C2638] transition-colors self-start sm:self-auto cursor-pointer"
              >
                {showDeepRoadmap ? "Collapse Roadmap Details ↑" : "Inspect Stage Roadmap ↓"}
              </button>
            </div>

            {/* 4. Connected Progression Stepper Rail (Always mounted for test & screen reader accessibility) */}
            <div className={showDeepRoadmap ? "space-y-6 block" : "space-y-6"}>
              <EditorialProgressionRail
                path={currentPath}
                activeStageId={selectedStageId}
                onSelectStage={(stage) => setSelectedStageId(stage.id)}
              />

              {showDeepRoadmap && (
                <PathStageInspector path={currentPath} stage={currentStage} />
              )}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
