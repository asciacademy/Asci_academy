import { describe, it, expect, beforeEach, afterAll, vi } from "vitest"
vi.hoisted(() => { vi.stubEnv("NEXT_PUBLIC_CAREER_DEMO_DATA", "true") })
afterAll(() => vi.unstubAllEnvs())
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"
import {
  CareerNavigationBar,
  CareerOverviewTab,
  CareerResumeModuleTab,
  CareerSkillGapTab,
  CareerOpportunitiesTab,
  CareerInternshipsTab,
  CareerRecommendationsCenterTab,
  CareerProgressTab,
  CareerCompanyIntelTab,
  CareerIntelligenceSystemView,
} from "@/components/career-intelligence"

describe("ASCI Career Intelligence System — Full System & Views Integration", () => {
  beforeEach(() => {
    // Reset store to default state
    useCareerIntelligenceStore.setState({
      activeTab: "overview",
      selectedJobId: null,
      selectedCompanyId: "google",
    })
  })

  it("renders CareerNavigationBar with Readiness score and tab triggers", () => {
    const html = renderToStaticMarkup(<CareerNavigationBar />)

    expect(html).toContain("ASCI Career Intelligence")
    expect(html).toContain("82/100")
    expect(html).toContain("Career Overview")
    expect(html).toContain("Resume Intelligence")
    expect(html).toContain("Job Match")
    expect(html).toContain("Internships")
    expect(html).toContain("Recommendations")
    expect(html).toContain("Career Progress")
    expect(html).toContain("Skill Gap Map")
    expect(html).toContain("Company Intel")
  })

  it("renders CareerOverviewTab with Next Best Action, 6 Dimensions, and 3 Things to Improve", () => {
    const html = renderToStaticMarkup(<CareerOverviewTab />)

    // Greeting & Headline
    expect(html).toContain("Your career profile is becoming stronger")

    // 82 / 100 Overall Score
    expect(html).toContain("82")
    expect(html).toContain("+8 this month")

    // 6 Dimensions (Resume Health, Skills Evidence, Projects Scale, Experience Scope, Job Alignment, Interview Prep)
    expect(html).toContain("Resume Health")
    expect(html).toContain("91")
    expect(html).toContain("Skills Evidence")
    expect(html).toContain("78")
    expect(html).toContain("Projects Scale")
    expect(html).toContain("84")
    expect(html).toContain("Experience Scope")
    expect(html).toContain("62")
    expect(html).toContain("Job Alignment")
    expect(html).toContain("86")
    expect(html).toContain("Interview Prep")
    expect(html).toContain("71")

    // Next Best Action
    expect(html).toContain("Advanced Data Structures")
    expect(html).toContain("12 target engineering internships currently require strong tree")

    // 3 Things to Improve
    expect(html).toContain("Add stronger backend project evidence with measurable scale")
    expect(html).toContain("Incorporate automated testing")
    expect(html).toContain("Deploy one production-style project on live infrastructure")
  })

  it("renders CareerResumeModuleTab with Positive, Negative Risk, Timeline, and Change Detection", () => {
    const html = renderToStaticMarkup(<CareerResumeModuleTab />)

    // Health Score
    expect(html).toContain("Resume Health Score")
    expect(html).toContain("91")
    expect(html).toContain("ATS Compatibility")
    expect(html).toContain("Technical Strength")

    // Positive Analysis ("What's Working")
    expect(html).toContain("Strong Technical Depth in Distributed Systems")

    // Negative / Risk Analysis ("What Is Holding You Back")
    expect(html).toContain("Weak Quantification in Project Bullets")
    expect(html).toContain("measurable outcome metrics")

    // Resume Health Timeline
    expect(html).toContain("Added Docker")
    expect(html).toContain("Job Match improved from 78% → 86%")

    // Resume Change Detection (Before vs After)
    expect(html).toContain("KEEP THIS VERSION")
  })

  it("renders CareerSkillGapTab with Strong, Developing, and Missing skills, plus course/project bridges", () => {
    const html = renderToStaticMarkup(<CareerSkillGapTab />)

    // Skills profile
    expect(html).toContain("Go (Golang)")
    expect(html).toContain("PostgreSQL")
    expect(html).toContain("Apache Kafka")
    expect(html).toContain("Terraform")

    // Recommended Courses
    expect(html).toContain("System Design")

    // Recommended Projects
    expect(html).toContain("Distributed Event Processing &amp; Ledger Platform")
  })

  it("renders CareerOpportunitiesTab with job match details, gap explanation, and application strategy", () => {
    const html = renderToStaticMarkup(<CareerOpportunitiesTab />)

    // Roles present
    expect(html).toContain("Google India")
    expect(html).toContain("Razorpay")
    expect(html).toContain("Stripe")

    // Strong match & gaps for default selected job
    expect(html).toContain("Strong Match")
    expect(html).toContain("Potential Gaps")

    // Strategy options (A vs B)
    expect(html).toContain("Option A: Apply Now")
    expect(html).toContain("Option B: Improve First")
    expect(html).toContain("APPLY NOW + CONTINUE LEARNING")
  })

  it("renders CareerInternshipsTab with 72h urgency alert, stipend, and requirement coverage", () => {
    const html = renderToStaticMarkup(<CareerInternshipsTab />)

    expect(html).toContain("Urgent Deadline Alert")
    expect(html).toContain("Gravit AI Labs")
    expect(html).toContain("₹1,25,000 / month")
    expect(html).toContain("Requirement Coverage")
  })

  it("renders CareerRecommendationsCenterTab with 7-Day execution plan and allows marking day task done", () => {
    const html = renderToStaticMarkup(<CareerRecommendationsCenterTab />)

    expect(html).toContain("Your Next 7 Days Execution Plan")
    expect(html).toContain("MON")
    expect(html).toContain("WED")

    // Test store mutation
    useCareerIntelligenceStore.getState().markDayTaskDone("WED")
    expect(useCareerIntelligenceStore.getState().actionPlan.find((d) => d.dayOfWeek === "WED")?.status).toBe("done")
  })

  it("renders CareerProgressTab with monthly trajectory, gap map tree, and 10-step personalized path", () => {
    const html = renderToStaticMarkup(<CareerProgressTab />)

    // Monthly Trajectory
    expect(html).toContain("September")
    expect(html).toContain("October")
    expect(html).toContain("November")
    expect(html).toContain("+14") // Skills gained in Nov

    // Competency Gap Map
    expect(html).toContain("Competency Gap Map")
    expect(html).toContain("Systems Programming (Go, Rust, C++)")

    // 10-Step Personalized Path
    expect(html).toContain("Dynamic 10-Step Career Learning Path")
    expect(html).toContain("Systems Programming in Go")
    expect(html).toContain("Production Capstone Deployment")
  })

  it("renders CareerCompanyIntelTab with verified company rubrics and source disclosure", () => {
    const html = renderToStaticMarkup(<CareerCompanyIntelTab />)

    expect(html).toContain("Company-Specific Placement Intelligence")
    expect(html).toContain("Google")
    expect(html).toContain("Razorpay")
    expect(html).toContain("Zerodha")
    expect(html).toContain("NVIDIA")
    expect(html).toContain("ASCI Trust")
  })

  it("switches tabs smoothly inside master CareerIntelligenceSystemView", () => {
    // 1. Initial overview
    const overviewHtml = renderToStaticMarkup(<CareerIntelligenceSystemView />)
    expect(overviewHtml).toContain("Your career profile is becoming stronger")
    expect(overviewHtml).toContain("Demo preview")
    expect(overviewHtml).toContain("sample data, not your profile")

    // 2. Switch to Job Match tab
    const jobsHtml = renderToStaticMarkup(<CareerIntelligenceSystemView activeTabOverride="jobs" />)
    expect(jobsHtml).toContain("Google India")
    expect(jobsHtml).toContain("Personalized Matching Engine")

    // 3. Switch to Company Intel tab
    const companyHtml = renderToStaticMarkup(<CareerIntelligenceSystemView activeTabOverride="company-intel" />)
    expect(companyHtml).toContain("Company-Specific Placement Intelligence")
  })

  it("simulates course-to-resume sync only as explicitly labeled preview data", () => {
    const initialTimelineCount = useCareerIntelligenceStore.getState().resumeTimeline.length
    const initialReadiness = useCareerIntelligenceStore.getState().readiness.overallScore

    useCareerIntelligenceStore.getState().applyCourseSkillsToResume("crs-sys-design")

    const updatedTimeline = useCareerIntelligenceStore.getState().resumeTimeline
    expect(updatedTimeline.length).toBe(initialTimelineCount + 1)
    expect(updatedTimeline[0].title).toContain("Synced System Design & Distributed Primitives")
    expect(updatedTimeline[0].title).toContain("Preview:")
    expect(updatedTimeline[0].description).toContain("No credentials were verified or saved")
    expect(useCareerIntelligenceStore.getState().readiness.overallScore).toBe(initialReadiness + 2)
  })
})
