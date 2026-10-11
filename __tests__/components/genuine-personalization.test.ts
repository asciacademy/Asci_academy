import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { GenuinePersonalizationEngine } from "@/lib/personalization/engine"
import {
  UserProfileSignals,
  DEFAULT_RELEVANCE_WEIGHTS,
  RelevanceWeights,
} from "@/lib/personalization/types"
import {
  savePersonalizationSignals,
  getStoredPersonalizationSignals,
  saveRelevanceWeights,
  getStoredRelevanceWeights,
} from "@/lib/personalization/storage"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { PersonalizationModal } from "@/components/dashboard/personalization-modal"

describe("ASCI Academy — Genuine Personalization & Dynamic Dashboard Priority", () => {
  const sampleSignals: UserProfileSignals = {
    userId: "user-theja-1",
    userName: "Theja",
    careerGoal: "AI Engineer",
    skills: ["Python", "PyTorch", "SQL"],
    experience: "entry-level",
    education: {
      degree: "B.Tech",
      field: "Computer Science",
      institution: "Indian Institute of Information Technology",
      graduationYear: 2026,
    },
    interests: ["Artificial Intelligence", "Generative AI", "FinTech"],
    preferredLocations: ["Bengaluru", "Remote"],
    preferredOpportunityTypes: ["internships", "jobs", "hackathons", "competitions", "events"],
    learningHistory: [
      {
        courseId: "c-py",
        courseTitle: "Python Programming",
        slug: "python",
        progress: 65,
        lastLessonTitle: "Backpropagation & Loss Optimization",
        lastActiveAt: new Date().toISOString(),
        completedLessons: 8,
        totalLessons: 24,
      },
    ],
    savedItems: [
      {
        id: "intern-razorpay-ai",
        title: "AI & ML Engineering Summer Intern",
        type: "opportunity",
        savedAt: new Date().toISOString(),
      },
    ],
    applicationHistory: [
      {
        id: "app-1",
        org: "Razorpay",
        role: "AI Engineer Intern",
        status: "Technical Assessment",
        deadline: "Tomorrow at 11:59 PM",
        lastUpdate: "Updated 2h ago",
        nextAction: "Complete code assessment",
      },
    ],
    searchHistory: [
      {
        query: "PyTorch",
        category: "skills",
        searchedAt: new Date().toISOString(),
      },
    ],
    updatedAt: new Date().toISOString(),
  }

  // ──────────────────────────────────────────────────────────────────────────
  // 1. DATA MODEL INTEGRITY
  // ──────────────────────────────────────────────────────────────────────────
  it("verifies UserProfileSignals contains all 11 required personalization dimensions", () => {
    expect(sampleSignals.careerGoal).toBe("AI Engineer")
    expect(sampleSignals.skills).toContain("Python")
    expect(sampleSignals.experience).toBe("entry-level")
    expect(sampleSignals.education?.degree).toBe("B.Tech")
    expect(sampleSignals.interests).toContain("Generative AI")
    expect(sampleSignals.preferredLocations).toContain("Bengaluru")
    expect(sampleSignals.preferredOpportunityTypes).toContain("internships")
    expect(sampleSignals.learningHistory.length).toBeGreaterThan(0)
    expect(sampleSignals.savedItems.length).toBeGreaterThan(0)
    expect(sampleSignals.applicationHistory.length).toBeGreaterThan(0)
    expect(sampleSignals.searchHistory.length).toBeGreaterThan(0)
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. ALL 6 RECOMMENDATION CATEGORIES
  // ──────────────────────────────────────────────────────────────────────────
  it("generates recommendations across all 6 canonical categories", () => {
    const recommendations = GenuinePersonalizationEngine.generateAllRecommendations(sampleSignals)

    expect(recommendations.courses.length).toBeGreaterThan(0)
    expect(recommendations.jobs.length).toBeGreaterThan(0)
    expect(recommendations.internships.length).toBeGreaterThan(0)
    expect(recommendations.hackathons.length).toBeGreaterThan(0)
    expect(recommendations.competitions.length).toBeGreaterThan(0)
    expect(recommendations.events.length).toBeGreaterThan(0)

    // Verify recommendations have scores and human-readable natural reasons
    for (const cat of Object.keys(recommendations) as (keyof typeof recommendations)[]) {
      const items = recommendations[cat]
      expect(items[0].matchScore).toBeGreaterThanOrEqual(60)
      expect(items[0].matchScore).toBeLessThanOrEqual(100)
      expect(items[0].reason).toBeTruthy()
      expect(typeof items[0].reason).toBe("string")
    }
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. CONCEPTUAL RELEVANCE SCORING & CONFIGURABLE WEIGHTS
  // ──────────────────────────────────────────────────────────────────────────
  it("computes conceptual scoring with configurable weights", () => {
    const candidate = {
      id: "job-phonepe-mle",
      category: "jobs" as const,
      title: "Associate Machine Learning Engineer",
      subtitle: "Build fraud detection models",
      organization: "PhonePe",
      type: "Full-Time Job",
      location: "Bengaluru",
      requiredSkills: ["Python", "PyTorch", "SQL"],
      targetRoles: ["AI Engineer"],
      interests: ["FinTech", "Artificial Intelligence"],
      experienceLevel: "entry-level" as const,
      actionHref: "/discover",
      actionLabel: "Apply",
      tags: ["python", "pytorch"],
    }

    // Default weights
    const defaultRes = GenuinePersonalizationEngine.calculateRelevance(sampleSignals, candidate)
    expect(defaultRes.score).toBeGreaterThan(70)

    // Customized weights (elevate skills to 80%)
    const skillHeavyWeights: RelevanceWeights = {
      ...DEFAULT_RELEVANCE_WEIGHTS,
      skillMatch: 0.8,
      careerMatch: 0.05,
      interestMatch: 0.05,
      educationMatch: 0.02,
      experienceMatch: 0.02,
      locationMatch: 0.02,
      behaviorMatch: 0.02,
      recency: 0.02,
    }
    const skillHeavyRes = GenuinePersonalizationEngine.calculateRelevance(sampleSignals, candidate, skillHeavyWeights)
    expect(skillHeavyRes.score).toBeGreaterThan(80)
    expect(skillHeavyRes.breakdown.skillScore).toBe(100)
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. NATURAL LANGUAGE REASONING (NO ALGORITHMIC NUMBERS)
  // ──────────────────────────────────────────────────────────────────────────
  it("communicates reasons in natural human language without algorithmic jargon", () => {
    const recs = GenuinePersonalizationEngine.generateAllRecommendations(sampleSignals)

    const reasons = [
      ...recs.courses.map((r) => r.reason),
      ...recs.jobs.map((r) => r.reason),
      ...recs.internships.map((r) => r.reason),
      ...recs.hackathons.map((r) => r.reason),
    ]

    // Must match natural reasoning patterns
    const hasNaturalPatterns = reasons.some((reason) =>
      reason.startsWith("Because you're learning") ||
      reason.startsWith("Matches your") ||
      reason.startsWith("Based on your recent") ||
      reason.includes("deadline closes tomorrow")
    )
    expect(hasNaturalPatterns).toBe(true)

    // Must never contain raw algorithmic formula terms
    for (const r of reasons) {
      expect(r).not.toContain("0.")
      expect(r).not.toContain("weight")
      expect(r).not.toContain("coefficient")
    }
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. DYNAMIC WIDGET PRIORITIZATION
  // ──────────────────────────────────────────────────────────────────────────
  it("dynamically elevates urgent deadlines to top priority (priority 100)", () => {
    // Signals with deadline tomorrow
    const widgets = GenuinePersonalizationEngine.computeDynamicWidgets(sampleSignals)

    const deadlineWidget = widgets.find((w) => w.type === "application-deadline")
    expect(deadlineWidget).toBeDefined()
    expect(deadlineWidget?.priority).toBe(100)

    // Verify widgets are sorted descending by priority
    for (let i = 0; i < widgets.length - 1; i++) {
      expect(widgets[i].priority).toBeGreaterThanOrEqual(widgets[i + 1].priority)
    }
  })

  it("elevates continue-learning to priority 95 when a course is nearly complete", () => {
    const signalsNearlyComplete: UserProfileSignals = {
      ...sampleSignals,
      applicationHistory: [], // no urgent application
      learningHistory: [
        {
          courseId: "c-py",
          courseTitle: "Python Programming",
          slug: "python",
          progress: 88, // Nearly complete
          lastLessonTitle: "Final Capstone Evaluation",
          lastActiveAt: new Date().toISOString(),
          completedLessons: 21,
          totalLessons: 24,
        },
      ],
    }

    const widgets = GenuinePersonalizationEngine.computeDynamicWidgets(signalsNearlyComplete)
    const learningWidget = widgets.find((w) => w.type === "continue-learning")
    expect(learningWidget?.priority).toBe(95)
  })

  it("injects profile-completion widget at priority 92 when profile is incomplete", () => {
    const incompleteSignals: UserProfileSignals = {
      ...sampleSignals,
      careerGoal: "", // Missing goal
      skills: [],     // Missing skills
    }

    const widgets = GenuinePersonalizationEngine.computeDynamicWidgets(incompleteSignals)
    const profileWidget = widgets.find((w) => w.type === "profile-completion")
    expect(profileWidget).toBeDefined()
    expect(profileWidget?.priority).toBe(92)
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. BRAND NEW USER ONBOARDING-DRIVEN FLOW
  // ──────────────────────────────────────────────────────────────────────────
  it("renders onboarding-driven goal selection for a brand new user with no personalization data", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "NewStudent",
      })
    )

    // Displays onboarding callout
    expect(html).toContain("Tell us what you want to become")
    expect(html).toContain("AI Engineer")
    expect(html).toContain("Software Engineer")
    expect(html).toContain("Data Scientist")
    expect(html).toContain("Product Designer")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 7. PERSONALIZATION CONTROLS & USER CORRECTION
  // ──────────────────────────────────────────────────────────────────────────
  it("renders PersonalizationModal enabling user to correct career goals, skills, interests, and locations", () => {
    const modalHtml = renderToStaticMarkup(
      React.createElement(PersonalizationModal, {
        open: true,
        onOpenChange: () => {},
        signals: sampleSignals,
      })
    )

    expect(modalHtml).toContain("Personalize Your Recommendations")
    expect(modalHtml).toContain("Target Career Role")
    expect(modalHtml).toContain("Your Core Skills")
    expect(modalHtml).toContain("Domains of Interest")
    expect(modalHtml).toContain("Preferred Locations")
    expect(modalHtml).toContain("Preferred Opportunity Types")
    expect(modalHtml).toContain("Save &amp; Update Recommendations")
  })
})
