import React from "react"
import { describe, it, expect } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import {
  OpportunityMatchingEngine,
  OpportunityFeedBuilder,
  StudentRecommendationProfileBuilder,
  DEFAULT_STUDENT_PROFILE,
} from "@/lib/intelligence/recommendation"
import {
  OpportunityRecommendationBadge,
  RecommendedOpportunityCard,
  OpportunityFeed,
} from "@/components/opportunities"
import { RecommendedForYouDashboard } from "@/components/dashboard/recommended-for-you-dashboard"
import type { Opportunity } from "@/types/opportunities"
import type { StudentRecommendationProfile } from "@/lib/intelligence/recommendation/types"

describe("ASCI Career Intelligence + Opportunity Intelligence Engine", () => {
  // Candidate profile with all 12 inputs specified
  const sampleStudent: StudentRecommendationProfile = {
    userId: "user-alex-1",
    name: "Alex",
    // 1. Target role
    targetRoles: ["AI Engineering", "Software Engineer"],
    // 2. Skills
    skills: ["Python", "Machine Learning", "FastAPI", "PostgreSQL", "React"],
    // 3. Education
    education: {
      degree: "B.Tech",
      field: "Computer Science and Engineering",
      graduationYear: 2027,
      college: "Engineering Institute",
      cgpa: "8.8",
    },
    // 4. Experience
    experience: [
      {
        company: "Tech Innovations",
        role: "AI Engineering Intern",
        responsibilities: ["Developed core Python microservices with REST APIs and ML pipelines."],
        technologies: ["Python", "Machine Learning", "FastAPI"],
      },
    ],
    // 5. Technologies
    technologies: ["FastAPI", "Next.js", "Docker", "PostgreSQL"],
    // 6. Location
    location: {
      city: "Bengaluru",
      country: "India",
      preferredLocations: ["Bengaluru", "Remote"],
    },
    // 7. Work mode
    preferredWorkModes: ["remote", "hybrid"],
    // 8. Career interests
    careerInterests: ["Artificial Intelligence", "Autonomous Systems", "FinTech"],
    // 9. Opportunity type
    preferredTypes: ["hackathon", "internship", "competition", "job", "hiring_challenge"],
    // 10. Eligibility
    eligibility: {
      minDegree: "B.Tech",
      graduationYears: [2026, 2027, 2028],
      minCgpa: 7.0,
    },
    // 11. Resume evidence
    resumeEvidence: {
      skills: ["Python", "Machine Learning", "FastAPI"],
      projects: [
        {
          title: "Microservice AI Gateway",
          technologies: ["Python", "Machine Learning", "FastAPI"],
          impact: "Processed 10k req/min with sub-100ms latency",
        },
      ],
      certifications: ["ASCI Python Foundations"],
    },
    // 12. Learning progress
    courseProgress: [
      {
        courseSlug: "python-architect",
        title: "Python for Z — Architect Edition",
        category: "Programming",
        progressPercent: 85,
        brand: "python",
      },
      {
        courseSlug: "dsa-sprint",
        title: "Data Structures & Algorithms Sprint",
        category: "Computer Science",
        progressPercent: 50,
        brand: "algorithm",
      },
    ],
    // Additional affinities
    targetCompanies: ["Google", "Razorpay", "Zerodha"],
    learningPaths: ["Artificial Intelligence & ML", "Backend Systems"],
    interests: ["Artificial Intelligence", "Autonomous Systems", "FinTech"],
    previousBookmarks: ["opp-bookmarked-1"],
    previousApplications: ["opp-applied-1"],
    careerGoals: ["AI Engineering", "Software Engineer"],
  }

  const sampleOpportunities: Opportunity[] = [
    // 1. Python + Machine Learning Opportunity (Exact positive match prompt example)
    {
      id: "opp-ai-hackathon",
      type: "hackathon",
      title: "National Generative AI & Autonomous Hackathon 2026",
      slug: "national-genai-hackathon-2026",
      description: "Build cutting-edge agentic workflows with Python and Machine Learning.",
      short_description: "Build generative AI systems in a 48h buildathon.",
      organizer_id: "org-1",
      company_id: "org-1",
      company: { id: "org-1", name: "Google", slug: "google", is_verified: true },
      source_id: "src-1",
      source_url: "https://unstop.com/hackathons/genai-2026",
      registration_url: "https://unstop.com/hackathons/genai-2026/apply",
      logo_url: "https://example.com/logo.png",
      banner_url: "https://example.com/banner.png",
      location: "Bengaluru, Karnataka",
      country: "India",
      city: "Bengaluru",
      mode: "online",
      start_date: "2026-11-01T09:00:00.000Z",
      end_date: "2026-11-03T18:00:00.000Z",
      registration_deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      expires_at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      eligibility: "Open to B.Tech, M.Tech, and MCA students.",
      education_requirements: ["B.Tech", "M.Tech"],
      experience_requirements: null,
      skills: ["Python", "Machine Learning", "FastAPI"],
      technologies: ["FastAPI", "Docker"],
      categories: ["AI Engineering", "Artificial Intelligence"],
      team_size_min: 2,
      team_size_max: 4,
      prize_pool: 250000,
      prize_pool_currency: "INR",
      prizes: [{ rank: 1, title: "1st Place", amount: 150000, currency: "INR" }],
      salary_min: null,
      salary_max: null,
      salary_currency: "INR",
      salary_period: "year",
      stipend_amount: null,
      stipend_currency: "INR",
      stipend_period: "month",
      application_process: [{ step: 1, title: "Round 1" }],
      rules: "Original code only",
      judging_criteria: [{ name: "Innovation", weight: 100, description: "Depth" }],
      problem_statement: "Autonomous Agent Ops",
      status: "published",
      verification_status: "verified",
      verification_confidence: 0.98,
      verified_at: "2026-09-20T12:00:00.000Z",
      verified_by: null,
      verification_notes: "Verified",
      last_verified_at: "2026-09-20T12:00:00.000Z",
      content_hash: "hash-ai-1",
      featured: true,
      views_count: 1400,
      saves_count: 180,
      applicants_count: 95,
      discovered_at: "2026-09-18T10:00:00.000Z",
      published_at: "2026-09-20T12:00:00.000Z",
      updated_at: "2026-09-20T12:00:00.000Z",
      version_number: 1,
    },
    // 2. AI Engineering Role with Gap (PyTorch missing - exact gap prompt example)
    {
      id: "opp-pytorch-role",
      type: "job",
      title: "Junior AI Engineer - Deep Learning Models",
      slug: "junior-ai-engineer-pytorch",
      description: "Design and train deep learning models using PyTorch.",
      short_description: "Deep learning engineer position.",
      organizer_id: "org-razorpay",
      company_id: "org-razorpay",
      company: { id: "org-razorpay", name: "Razorpay", slug: "razorpay", is_verified: true },
      source_id: "src-1",
      source_url: "https://example.com/ai-role",
      registration_url: "https://example.com/ai-role/apply",
      logo_url: null,
      banner_url: null,
      location: "Bengaluru, Karnataka",
      country: "India",
      city: "Bengaluru",
      mode: "hybrid",
      start_date: "2026-11-01T09:00:00.000Z",
      end_date: null,
      registration_deadline: "2026-10-15T23:59:59.000Z",
      expires_at: "2026-10-15T23:59:59.000Z",
      eligibility: "B.Tech Computer Science",
      education_requirements: ["B.Tech"],
      experience_requirements: "0-2 years",
      skills: ["PyTorch", "Python"],
      technologies: ["PyTorch", "CUDA"],
      categories: ["AI Engineering"],
      team_size_min: 1,
      team_size_max: 1,
      prize_pool: null,
      prize_pool_currency: "INR",
      prizes: [],
      salary_min: 1200000,
      salary_max: 1800000,
      salary_currency: "INR",
      salary_period: "year",
      stipend_amount: null,
      stipend_currency: "INR",
      stipend_period: "month",
      application_process: [{ step: 1, title: "Tech Screen" }],
      rules: "",
      judging_criteria: [],
      problem_statement: null,
      status: "published",
      verification_status: "verified",
      verification_confidence: 0.99,
      verified_at: "2026-09-20T12:00:00.000Z",
      verified_by: null,
      verification_notes: "Verified",
      last_verified_at: "2026-09-20T12:00:00.000Z",
      content_hash: "hash-pytorch-1",
      featured: false,
      views_count: 500,
      saves_count: 45,
      applicants_count: 20,
      discovered_at: "2026-09-18T10:00:00.000Z",
      published_at: "2026-09-20T12:00:00.000Z",
      updated_at: "2026-09-20T12:00:00.000Z",
      version_number: 1,
    },
    // 3. Internship (Closing soon - 2 days)
    {
      id: "opp-internship-closing",
      type: "internship",
      title: "Backend Engineering Intern",
      slug: "backend-engineering-intern",
      description: "Build high-throughput REST APIs and database queries in Python & PostgreSQL.",
      short_description: "6-month backend internship.",
      organizer_id: "org-zerodha",
      company_id: "org-zerodha",
      company: { id: "org-zerodha", name: "Zerodha", slug: "zerodha", is_verified: true },
      source_id: "src-1",
      source_url: "https://example.com/intern",
      registration_url: "https://example.com/intern/apply",
      logo_url: null,
      banner_url: null,
      location: "Bengaluru, Karnataka",
      country: "India",
      city: "Bengaluru",
      mode: "remote",
      start_date: "2026-10-01T09:00:00.000Z",
      end_date: "2027-04-01T18:00:00.000Z",
      registration_deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // ~2 days left
      expires_at: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      eligibility: "Open to 2026, 2027 batch",
      education_requirements: ["B.Tech"],
      experience_requirements: null,
      skills: ["Python", "PostgreSQL"],
      technologies: ["PostgreSQL", "Docker"],
      categories: ["Backend Engineering", "FinTech"],
      team_size_min: 1,
      team_size_max: 1,
      prize_pool: null,
      prize_pool_currency: "INR",
      prizes: [],
      salary_min: null,
      salary_max: null,
      salary_currency: "INR",
      salary_period: "year",
      stipend_amount: 50000,
      stipend_currency: "INR",
      stipend_period: "month",
      application_process: [{ step: 1, title: "Assignment" }],
      rules: "",
      judging_criteria: [],
      problem_statement: null,
      status: "published",
      verification_status: "verified",
      verification_confidence: 0.96,
      verified_at: "2026-09-20T12:00:00.000Z",
      verified_by: null,
      verification_notes: "Verified",
      last_verified_at: "2026-09-20T12:00:00.000Z",
      content_hash: "hash-intern-1",
      featured: true,
      views_count: 850,
      saves_count: 110,
      applicants_count: 65,
      discovered_at: "2026-09-18T10:00:00.000Z",
      published_at: "2026-09-20T12:00:00.000Z",
      updated_at: "2026-09-20T12:00:00.000Z",
      version_number: 1,
    },
    // 4. Unrelated Bio-chemical Internship
    {
      id: "opp-biotech",
      type: "internship",
      title: "Biochemical Wet Lab Research Trainee",
      slug: "biochem-wet-lab-trainee",
      description: "Conduct chromatography in biological facility.",
      short_description: "Biochem laboratory testing.",
      organizer_id: "org-3",
      company_id: "org-3",
      source_id: "src-3",
      source_url: "https://example.com/biochem",
      registration_url: "https://example.com/biochem/apply",
      logo_url: null,
      banner_url: null,
      location: "Pune, Maharashtra",
      country: "India",
      city: "Pune",
      mode: "in-person",
      start_date: "2026-12-01T09:00:00.000Z",
      end_date: "2027-05-30T18:00:00.000Z",
      registration_deadline: "2026-11-20T23:59:59.000Z",
      expires_at: "2026-11-20T23:59:59.000Z",
      eligibility: "M.Sc Biochemistry only",
      education_requirements: ["M.Sc Biochemistry"],
      experience_requirements: "Lab safety experience required",
      skills: ["Chromatography", "Spectrometry"],
      technologies: ["LabView"],
      categories: ["Biochemistry", "Healthcare"],
      team_size_min: 1,
      team_size_max: 1,
      prize_pool: null,
      prize_pool_currency: "INR",
      prizes: [],
      salary_min: null,
      salary_max: null,
      salary_currency: "INR",
      salary_period: "year",
      stipend_amount: 15000,
      stipend_currency: "INR",
      stipend_period: "month",
      application_process: [{ step: 1, title: "Lab Interview" }],
      rules: "Strict protocol",
      judging_criteria: [],
      problem_statement: null,
      status: "published",
      verification_status: "verified",
      verification_confidence: 0.9,
      verified_at: "2026-09-20T12:00:00.000Z",
      verified_by: null,
      verification_notes: "Verified",
      last_verified_at: "2026-09-20T12:00:00.000Z",
      content_hash: "hash-bio-1",
      featured: false,
      views_count: 40,
      saves_count: 2,
      applicants_count: 1,
      discovered_at: "2026-09-15T10:00:00.000Z",
      published_at: "2026-09-15T12:00:00.000Z",
      updated_at: "2026-09-15T12:00:00.000Z",
      version_number: 1,
    },
  ]

  // =========================================================================
  // 1. INPUTS & TRANSPARENT RULE-BASED MATCHING
  // =========================================================================

  describe("1. Inputs & Transparent Matching", () => {
    it("evaluates all 12 student inputs and generates an internal score (0-100)", () => {
      const match = OpportunityMatchingEngine.matchOpportunity(
        sampleStudent,
        sampleOpportunities[0]
      )

      expect(match.score).toBeGreaterThanOrEqual(70)
      expect(match.score).toBeLessThanOrEqual(100)
      expect(Number.isInteger(match.score)).toBe(true)

      // Rule contributions verifying the 12 inputs
      expect(match.ruleContributions.target_role).toBe(25) // Target role match
      expect(match.ruleContributions.skill_match).toBe(30) // Skills match (Python, ML, FastAPI)
      expect(match.ruleContributions.technology_match).toBeGreaterThan(0) // Technologies match (Docker, FastAPI)
      expect(match.ruleContributions.experience_proof).toBe(15) // Experience verified
      expect(match.ruleContributions.learning_match).toBe(15) // Enrolled course match
      expect(match.ruleContributions.location).toBe(5) // Location match
      expect(match.ruleContributions.work_mode).toBe(5) // Work mode match
      expect(match.ruleContributions.company_affinity).toBe(10) // Target company match (Google)
    })

    it("strictly eliminates fake precision like '97.43% match' in favor of honest categorical tiers", () => {
      const match = OpportunityMatchingEngine.matchOpportunity(
        sampleStudent,
        sampleOpportunities[0]
      )

      // Valid tiers
      const validTiers = [
        "Strong match",
        "Good match",
        "Some requirements missing",
        "Needs improvement",
      ]
      expect(validTiers).toContain(match.matchLabel)

      // Strictly NO fake precision decimals in explanation or match label
      expect(match.explanation).not.toMatch(/\d+\.\d+%/)
      expect(match.matchLabel).not.toMatch(/\d+\.\d+%/)
      expect(match.explanation).not.toMatch(/97\.43/)
    })

    it("generates positive match explanation with target role and skills", () => {
      const match = OpportunityMatchingEngine.matchOpportunity(
        sampleStudent,
        sampleOpportunities[0]
      )

      // Match explanation: "Recommended because you are targeting AI Engineering and have Python + Machine Learning experience."
      expect(match.matchLabel).toBe("Strong match")
      expect(match.explanation).toBe(
        "Recommended because you are targeting AI Engineering and have Python + Machine Learning experience."
      )
    })

    it("generates gap explanation when listing asks for skill not demonstrated in profile", () => {
      const gapMatch = OpportunityMatchingEngine.matchOpportunity(
        sampleStudent,
        sampleOpportunities[1] // Requires PyTorch
      )

      // Gap warning: "This role matches your target career, but the listing asks for PyTorch, which is not currently demonstrated in your profile."
      expect(gapMatch.matchLabel).toBe("Some requirements missing")
      expect(gapMatch.explanation).toBe(
        "This role matches your target career, but the listing asks for PyTorch, which is not currently demonstrated in your profile."
      )
      expect(gapMatch.matchDetails.missingSkills).toContain("PyTorch")
    })

    it("ranks relevant opportunities above unrelated ones", () => {
      const ranked = OpportunityMatchingEngine.rankOpportunities(
        sampleStudent,
        sampleOpportunities
      )

      expect(ranked.length).toBeGreaterThanOrEqual(2)
      const aiRankIndex = ranked.findIndex((r) => r.opportunity.id === "opp-ai-hackathon")
      const bioRankIndex = ranked.findIndex((r) => r.opportunity.id === "opp-biotech")

      expect(aiRankIndex).toBe(0)
      if (bioRankIndex !== -1) {
        expect(aiRankIndex).toBeLessThan(bioRankIndex)
      }
    })
  })

  // =========================================================================
  // 2. OPPORTUNITY CATEGORIES & FEED SECTIONS
  // =========================================================================

  describe("2. Opportunity Categories & Feed Organization", () => {
    it("partitions opportunities into the 6 required dashboard sections", () => {
      const feed = OpportunityFeedBuilder.buildFeed(sampleStudent, sampleOpportunities, {
        sectionLimit: 4,
      })

      // Section 1: Best role matches
      expect(feed.bestRoleMatches.length).toBeGreaterThan(0)
      expect(feed.bestRoleMatches[0].opportunity.id).toBe("opp-ai-hackathon")

      // Section 2: Internships
      expect(feed.internships.length).toBeGreaterThan(0)
      expect(feed.internships[0].opportunity.type).toBe("internship")

      // Section 3: Closing soon
      expect(feed.closingSoon.length).toBeGreaterThan(0)
      expect(feed.closingSoon[0].id).toBe("opp-internship-closing")

      // Section 4: Based on your skills
      expect(feed.basedOnYourSkills.length).toBeGreaterThan(0)

      // Section 5: Based on your learning
      expect(feed.basedOnYourLearning.length).toBeGreaterThan(0)
      expect(feed.basedOnYourLearning[0].matchDetails.matchedCourses.length).toBeGreaterThan(0)

      // Section 6: Companies you may be interested in
      expect(feed.companiesOfInterest.length).toBeGreaterThan(0)
      const companyNames = feed.companiesOfInterest.map(
        (c) => c.opportunity.company?.name
      )
      expect(companyNames.some((n) => ["Google", "Razorpay", "Zerodha"].includes(n!))).toBe(true)

      // Relevance constraint: Never overwhelm student (curated <= 4 per section)
      expect(feed.bestRoleMatches.length).toBeLessThanOrEqual(4)
      expect(feed.internships.length).toBeLessThanOrEqual(4)
      expect(feed.closingSoon.length).toBeLessThanOrEqual(4)
      expect(feed.basedOnYourSkills.length).toBeLessThanOrEqual(4)
      expect(feed.basedOnYourLearning.length).toBeLessThanOrEqual(4)
      expect(feed.companiesOfInterest.length).toBeLessThanOrEqual(4)
    })

    it("strictly returns empty sections when no real opportunities exist (non-invention rule)", () => {
      const emptyFeed = OpportunityFeedBuilder.buildFeed(sampleStudent, [])

      expect(emptyFeed.bestRoleMatches).toHaveLength(0)
      expect(emptyFeed.internships).toHaveLength(0)
      expect(emptyFeed.closingSoon).toHaveLength(0)
      expect(emptyFeed.basedOnYourSkills).toHaveLength(0)
      expect(emptyFeed.basedOnYourLearning).toHaveLength(0)
      expect(emptyFeed.companiesOfInterest).toHaveLength(0)
    })
  })

  // =========================================================================
  // 3. UI COMPONENTS & DASHBOARD
  // =========================================================================

  describe("3. UI Components & Dashboard Integration", () => {
    it("renders OpportunityRecommendationBadge with the 4 honest tiers", () => {
      const strongEl = React.createElement(OpportunityRecommendationBadge, {
        label: "Strong match",
        explanation: "Matches Python and FastAPI",
      })
      const htmlStrong = renderToStaticMarkup(strongEl)
      expect(htmlStrong).toContain("Strong match")
      expect(htmlStrong).toContain("recommendation-badge")

      const gapEl = React.createElement(OpportunityRecommendationBadge, {
        label: "Some requirements missing",
      })
      const htmlGap = renderToStaticMarkup(gapEl)
      expect(htmlGap).toContain("Some requirements missing")
    })

    it("renders RecommendedOpportunityCard with explanation box and skill gap indicators", () => {
      const gapMatch = OpportunityMatchingEngine.matchOpportunity(
        sampleStudent,
        sampleOpportunities[1] // Requires PyTorch (gap)
      )

      const cardEl = React.createElement(RecommendedOpportunityCard, {
        recommendation: gapMatch,
      })
      const html = renderToStaticMarkup(cardEl)

      // Title & Company
      expect(html).toContain("Junior AI Engineer - Deep Learning Models")
      expect(html).toContain("Razorpay")
      // Explanation box with amber styling for gaps
      expect(html).toContain("recommendation-explanation-box")
      expect(html).toContain("This role matches your target career, but the listing asks for PyTorch")
      // Gap badge indicator
      expect(html).toContain("PyTorch (gap)")
      expect(html).toContain("Python ✓")
    })

    it("renders RecommendedForYouDashboard with all 6 sections and curated relevance", () => {
      const feed = OpportunityFeedBuilder.buildFeed(sampleStudent, sampleOpportunities, {
        sectionLimit: 3,
      })

      const dashboardEl = React.createElement(RecommendedForYouDashboard, {
        initialFeed: feed,
        userName: "Alex",
        limitPerSection: 3,
      })
      const html = renderToStaticMarkup(dashboardEl)

      // Header
      expect(html).toContain("Recommended for you")
      expect(html).toContain("Opportunity Intelligence Engine")

      // 6 Section headers
      expect(html).toContain("Best role matches")
      expect(html).toContain("Internships")
      expect(html).toContain("Closing soon")
      expect(html).toContain("Based on your skills")
      expect(html).toContain("Based on your learning")
      expect(html).toContain("Companies you may be interested in")

      // Clean card rendering
      expect(html).toContain("National Generative AI &amp; Autonomous Hackathon 2026")
    })

    it("renders OpportunityFeed with all requested sections", () => {
      const feed = OpportunityFeedBuilder.buildFeed(sampleStudent, sampleOpportunities)

      const feedEl = React.createElement(OpportunityFeed, { feed })
      const html = renderToStaticMarkup(feedEl)

      expect(html).toContain("Recommended for you")
      expect(html).toContain("Best role matches")
      expect(html).toContain("Internships")
      expect(html).toContain("Based on your skills")
      expect(html).toContain("Based on your learning")
      expect(html).toContain("Closing soon")
      expect(html).toContain("Companies you may be interested in")
    })
  })
})
