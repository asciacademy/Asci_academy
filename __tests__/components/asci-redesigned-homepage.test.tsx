import React from "react"
import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"

// Mock Next.js navigation hooks for static testing
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}))

import { StudentEcosystemHome } from "@/components/home/student-ecosystem-home"
import { AsciNavbar, NAV_LINKS } from "@/components/landing/asci-navbar"
import { AsciHero } from "@/components/landing/asci-hero"
import { AsciHeroVisual } from "@/components/landing/asci-hero-visual"
import { IndustryTrustStrip } from "@/components/landing/industry-trust-strip"
import { FeaturesGrid, CORE_FEATURES } from "@/components/landing/features-grid"
import { PracticeCompilerSection } from "@/components/landing/practice-compiler-section"
import { LiveClassesSection } from "@/components/landing/live-classes/live-classes-section"
import { FeaturedLiveSession } from "@/components/landing/live-classes/featured-live-session"
import { LIVE_STUDIO_SESSIONS } from "@/components/landing/live-classes/data"
import { LearningPathsSection, VISUAL_COURSES } from "@/components/landing/learning-paths/learning-paths-section"
import { CourseCard } from "@/components/landing/learning-paths/course-card"
import { BuildProductsSection } from "@/components/landing/build-products/build-products-section"
import { CURRICULUM_PROJECTS } from "@/components/landing/build-products/data"
import { ProjectCard } from "@/components/landing/build-products/project-card"
import { AiLearningCompanionSection } from "@/components/landing/ai-learning-companion/ai-learning-companion-section"
import { CareerReadinessSection } from "@/components/landing/career-readiness/career-readiness-section"
import { CareerVisualCards } from "@/components/landing/career-readiness/career-visual-cards"
import { CommunitySection } from "@/components/landing/community/community-section"
import { CommunityVisualCards } from "@/components/landing/community/community-visual-cards"
import { AsciFinalCta } from "@/components/landing/asci-final-cta"
import { AsciFooter } from "@/components/landing/asci-footer"
import { CourseThumbnail } from "@/components/landing/visuals/course-thumbnails"
import { LiveClassThumbnail } from "@/components/landing/visuals/live-class-thumbnails"
import { ProjectPreview } from "@/components/landing/visuals/project-previews"
import { CareerPreview } from "@/components/landing/visuals/career-previews"

describe("ASCI Academy — Redesigned Visual Homepage (CodeChef UX Reference)", () => {
  describe("1. Navigation & Information Architecture", () => {
    it("renders simple, clean navigation with primary links including Practice", () => {
      const html = renderToStaticMarkup(<AsciNavbar />)

      expect(html).toContain("ASCI")
      expect(html).toContain("Learn")
      expect(html).toContain("Live Classes")
      expect(html).toContain("Practice")
      expect(html).toContain("Projects")
      expect(html).toContain("AI")
      expect(html).toContain("Careers")
      expect(html).toContain("Community")
      expect(html).toContain("Sign In")
      expect(html).toContain("Get Started")

      // Check intuitive 7 primary links
      expect(NAV_LINKS).toHaveLength(7)
    })
  })

  describe("2. Hero & Industry Trust Strip", () => {
    it("renders headline, supporting text, and dual CTAs in AsciHero", () => {
      const html = renderToStaticMarkup(<AsciHero />)

      expect(html).not.toContain("LIVE CLASSES • PROJECTS • AI • CAREER")
      expect(html).toContain("Learn. Build. Grow.")
      expect(html).toContain("Learn technology through live classes, practical projects and AI-assisted guidance.")
      expect(html).toContain("Explore Live Classes")
      expect(html).toContain("Start Learning")
      expect(html).toContain('href="/live-classes"')
      expect(html).toContain('href="#learning-paths"')
    })

    it("renders IndustryTrustStrip with active learner metrics and tech stack", () => {
      const html = renderToStaticMarkup(<IndustryTrustStrip />)

      expect(html).toContain("10,000+ Student Engineers")
      expect(html).toContain("400+ Algorithmic Katas")
      expect(html).toContain("Sub-50ms Cloud Runtimes")
      expect(html).toContain("Public Proof-of-Work")
      expect(html).toContain("TypeScript")
      expect(html).toContain("Go")
      expect(html).toContain("Rust")
      expect(html).toContain("Next.js 15")
    })

    it("renders polished ASCI interface containing live class, course, and project indicators", () => {
      const html = renderToStaticMarkup(<AsciHeroVisual />)

      expect(html).toContain("Live Studio")
      expect(html).toContain("Arjun Kumar")
      expect(html).toContain("event_bus.go")
      expect(html).toContain("Full-Stack Systems Architecture")
      expect(html).toContain("asci-academy/event-bus")
      expect(html).toContain("Axel AI Companion")
    })
  })

  describe("3. CodeChef-Inspired 6-Feature Matrix", () => {
    it("renders all 6 hallmark features with icons and direct action labels", () => {
      const html = renderToStaticMarkup(<FeaturesGrid />)

      expect(html).toContain("Everything you need to master code for real.")
      expect(html).toContain("Features that drive our learning programs")
      expect(CORE_FEATURES).toHaveLength(6)

      expect(html).toContain("AI Mentor Support")
      expect(html).toContain("Practice Made Simple")
      expect(html).toContain("In-Browser Sandbox &amp; Compiler")
      expect(html).toContain("Live Cohort Studios")
      expect(html).toContain("Production Project Blueprints")
      expect(html).toContain("Coding Contests &amp; Hackathons")

      expect(html).toContain("Ask AI Mentor")
      expect(html).toContain("Start Practice")
      expect(html).toContain("Explore Compiler")
      expect(html).toContain("Join Live Studio")
      expect(html).toContain("Inspect Projects")
      expect(html).toContain("Enter Contests")
    })
  })

  describe("4. In-Browser Practice & Compiler Playground", () => {
    it("renders practice compiler with language tabs, run button, and terminal console", () => {
      const html = renderToStaticMarkup(<PracticeCompilerSection />)

      expect(html).toContain("Practice and run code in 30+ languages.")
      expect(html).toContain("Bored of reading documentation? Code for real.")
      expect(html).toContain("typescript")
      expect(html).toContain("python")
      expect(html).toContain("go")
      expect(html).toContain("rust")
      expect(html).toContain("Run Code")
      expect(html).toContain("Axel Hint")
      expect(html).toContain("Execution Console Output")
      expect(html).toContain("Instant Cloud Execution")
      expect(html).toContain("Automated Test Assertion Suites")
      expect(html).toContain("Axel Socratic AI Assistance")
    })
  })

  describe("5. Live Classes & 16:9 Visual Thumbnails", () => {
    it("renders headline, description, featured session and timeline", () => {
      const html = renderToStaticMarkup(<LiveClassesSection />)

      expect(html).toContain("Live classes. Real learning.")
      expect(html).toContain("Learn directly with instructors, ask questions and build together")
      expect(html).toContain("Upcoming Timeline")
      expect(html).toContain("Studio Focus")
    })

    it("renders FeaturedLiveSession with embedded 16:9 thumbnail and Join CTA", () => {
      const html = renderToStaticMarkup(<FeaturedLiveSession session={LIVE_STUDIO_SESSIONS[0]} />)

      expect(html).toContain("Join Live Studio Session")
      expect(html).toContain("Arjun Kumar")
      expect(html).toContain("Distributed Systems")
    })

    it("renders LiveClassThumbnail variants across all curriculum disciplines", () => {
      const webHtml = renderToStaticMarkup(<LiveClassThumbnail id="web-dev" />)
      const aiHtml = renderToStaticMarkup(<LiveClassThumbnail id="ai-agents" />)
      const sysHtml = renderToStaticMarkup(<LiveClassThumbnail id="distributed-systems" />)
      const dsaHtml = renderToStaticMarkup(<LiveClassThumbnail id="dsa-algorithms" />)

      expect(webHtml).toContain("Full-Stack Studio")
      expect(aiHtml).toContain("Multi-Agent AI")
      expect(sysHtml).toContain("Event Streams")
      expect(dsaHtml).toContain("Live Algorithms")
    })
  })

  describe("6. Learning Paths (CodeChef-style Course Cards)", () => {
    it("renders 6 structured visual learning paths with 16:9 thumbnails", () => {
      const html = renderToStaticMarkup(<LearningPathsSection />)

      expect(html).toContain("Choose where you want to grow.")
      expect(html).toContain("Follow a structured path from fundamentals to real-world projects.")
      expect(VISUAL_COURSES).toHaveLength(6)

      const courseTitles = VISUAL_COURSES.map((c) => c.category)
      expect(courseTitles).toContain("Web Development")
      expect(courseTitles).toContain("App Development")
      expect(courseTitles).toContain("AI & ML")
      expect(courseTitles).toContain("Software Engineering")
      expect(courseTitles).toContain("Digital Products")
      expect(courseTitles).toContain("Career")
    })

    it("renders CARD A with CodeChef ratings, learner counts, modules, and Enrol now CTA", () => {
      const html = renderToStaticMarkup(<CourseCard course={VISUAL_COURSES[0]} />)

      expect(html).toContain("Web Development")
      expect(html).toContain("Full-Stack Web Architecture")
      expect(html).toContain("4.9")
      expect(html).toContain("14.8k")
      expect(html).toContain("8 Modules")
      expect(html).toContain("4 Capstones")
      expect(html).toContain("32,400+ learners")
      expect(html).toContain("Enrol now")
    })

    it("renders CourseThumbnail components with rich vector-crisp details", () => {
      const webHtml = renderToStaticMarkup(<CourseThumbnail id="web-dev" />)
      const appHtml = renderToStaticMarkup(<CourseThumbnail id="app-dev" />)
      const aiHtml = renderToStaticMarkup(<CourseThumbnail id="ai-ml" />)
      const sweHtml = renderToStaticMarkup(<CourseThumbnail id="software-eng" />)

      expect(webHtml).toContain("Next.js 15")
      expect(appHtml).toContain("React Native &amp; Expo")
      expect(aiHtml).toContain("LangGraph &amp; MCP")
      expect(sweHtml).toContain("Topological Sort")
    })
  })

  describe("7. Build Projects (CARD C 70% Visual Ratio)", () => {
    it("renders visual project showcase with headline and 16:10 preview mockups", () => {
      const html = renderToStaticMarkup(<BuildProductsSection />)

      expect(html).toMatch(/Don(&#x27;|&apos;|&#39;|')t just learn\. Build\./)
      expect(html).toContain("Turn what you learn into projects you can actually show.")
      expect(html).toContain("Curriculum Build Blueprints")
    })

    it("renders ProjectCard with large visual preview interface and tech tags", () => {
      const html = renderToStaticMarkup(<ProjectCard project={CURRICULUM_PROJECTS[0]} />)

      expect(html).toContain("Headless E-Commerce &amp; Editorial Engine")
      expect(html).toContain("View Project")
      expect(html).toContain("Next.js 15")
    })

    it("renders ProjectPreview interfaces representing real products", () => {
      const resumeHtml = renderToStaticMarkup(<ProjectPreview id="ai-resume" />)
      const streamHtml = renderToStaticMarkup(<ProjectPreview id="event-stream" />)
      const ecomHtml = renderToStaticMarkup(<ProjectPreview id="ecommerce" />)
      const agentHtml = renderToStaticMarkup(<ProjectPreview id="agent-sandbox" />)

      expect(resumeHtml).toContain("AI Resume Analyzer")
      expect(resumeHtml).toContain("ATS Engine v2.4")
      expect(streamHtml).toContain("Distributed Stream Telemetry")
      expect(ecomHtml).toContain("Headless Storefront")
      expect(agentHtml).toContain("Autonomous Agent Sandbox")
    })
  })

  describe("8. AI Learning Companion Workflow", () => {
    it("renders Socratic AI headline and 5-stage reveal sequence", () => {
      const html = renderToStaticMarkup(<AiLearningCompanionSection />)

      expect(html).toContain("Your AI learning companion.")
      expect(html).toContain("Get explanations, debugging help, project guidance and practice support while you learn.")
      expect(html).toContain("Question → AI Explanation → Practice → Feedback → Improvement")
    })
  })

  describe("9. Career Readiness & Preview Cards", () => {
    it("renders career headline, visual preview cards, and milestone timeline", () => {
      const html = renderToStaticMarkup(<CareerReadinessSection />)

      expect(html).toContain("Learn with a career in mind.")
      expect(html).toContain("Build the skills, projects and proof you need to compete for opportunities.")
      expect(html).toContain("Build a stronger resume")
      expect(html).toContain("Practice technical interviews")
      expect(html).toContain("Showcase verified proof of work")
      expect(html).toContain("Discover opportunities")
      expect(html).toContain("The Merit-Based Career Sequence")
    })

    it("renders CareerVisualCards with 4 preview cards", () => {
      const html = renderToStaticMarkup(<CareerVisualCards />)

      expect(html).toContain("Resume Engine")
      expect(html).toContain("Mock Interviews")
      expect(html).toContain("Proof-of-Work")
      expect(html).toContain("Direct Matching")
    })

    it("renders CareerPreview components for Resume and Interview UI", () => {
      const resumeHtml = renderToStaticMarkup(<CareerPreview id="resume" />)
      const interviewHtml = renderToStaticMarkup(<CareerPreview id="interview" />)

      expect(resumeHtml).toContain("ATS Resume Engine")
      expect(interviewHtml).toContain("Technical Interview Simulator")
    })
  })

  describe("10. Community, Challenges, and Authentic Proof", () => {
    it("renders compact CommunityVisualCards for hackathons and coding challenges", () => {
      const html = renderToStaticMarkup(<CommunityVisualCards />)

      expect(html).toContain("Weekend Sprint: Build a Local-First Tool")
      expect(html).toContain("Weekly Algorithm: DAG Cycle Detection")
      expect(html).toContain("Sunday Peer Code Jam: Sockets &amp; Streams")
      expect(html).toContain("Active Cohort Builders This Week")
    })

    it("renders CommunitySection with headline and verified modalities", () => {
      const html = renderToStaticMarkup(<CommunitySection />)

      expect(html).toContain("Build together.")
      expect(html).toContain("Join challenges, collaborate on projects and learn alongside ambitious peers.")
      expect(html).toContain("Collective Engineering (7 Modalities)")
      expect(html).toContain("Core Faculty &amp; Instructors")
      expect(html).toContain("Student Repositories &amp; Proofs")
    })
  })

  describe("11. Final CTA & Zero Green Tokens Design System Compliance", () => {
    it("renders final conversion section with exact headline and dual CTAs", () => {
      const html = renderToStaticMarkup(<AsciFinalCta />)

      expect(html).toContain("Start building your future today.")
      expect(html).toContain("Choose a path, join a live class, and start building practical skills.")
      expect(html).toContain("Explore Live Classes")
      expect(html).toContain("Start Learning")
      expect(html).toContain('href="/live-classes"')
      expect(html).toContain('href="#learning-paths"')
    })

    it("renders full homepage narrative with strict ZERO green tokens compliance", () => {
      const fullHtml = renderToStaticMarkup(
        <div>
          <AsciNavbar />
          <StudentEcosystemHome />
          <AsciFooter />
        </div>
      )

      // Strict prohibition of green color tokens
      expect(fullHtml).not.toContain("bg-green-")
      expect(fullHtml).not.toContain("text-green-")
      expect(fullHtml).not.toContain("border-green-")
      expect(fullHtml).not.toContain("bg-emerald-")
      expect(fullHtml).not.toContain("text-emerald-")
      expect(fullHtml).not.toContain("border-emerald-")
      expect(fullHtml).not.toContain("#10B981")
      expect(fullHtml).not.toContain("#16A34A")
    })
  })
})
