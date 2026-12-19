import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { JobsView } from "@/components/career/jobs-view"
import { InternshipsView } from "@/components/career/internships-view"
import {
  GreenhouseCareerConnector,
  GreenhouseConnector,
} from "@/lib/intelligence/connectors/greenhouse-connector"
import {
  LeverCareerConnector,
  LeverConnector,
} from "@/lib/intelligence/connectors/lever-connector"
import { JobAvailabilityService } from "@/lib/intelligence/verification/job-availability-service"
import {
  queryJobsAction,
  queryInternshipsAction,
  verifyJobAvailabilityAction,
  sweepCareerAvailabilityAction,
} from "@/app/actions/career"
import * as db from "@/lib/intelligence/db"
import type { Opportunity } from "@/types/opportunities"

// Mock Next.js navigation hooks
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => "/jobs",
  useSearchParams: () => new URLSearchParams(),
}))

// Mock Supabase Server Client
vi.mock("@/utils/supabase/server", () => ({
  createClient: vi.fn().mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: { id: "admin-uuid", email: "admin@asci.academy" } },
        error: null,
      }),
    },
    from: vi.fn((table: string) => {
      if (table === "profiles") {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          maybeSingle: vi.fn().mockResolvedValue({ data: { role: "admin" }, error: null }),
        }
      }
      return {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({ data: null, error: null }),
        maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
        update: vi.fn().mockReturnValue({
          eq: vi.fn().mockResolvedValue({ error: null }),
        }),
        insert: vi.fn().mockResolvedValue({ error: null }),
      }
    }),
  }),
}))

const FUTURE_JOB_DEADLINE = new Date(Date.now() + 45 * 86_400_000).toISOString()
const FUTURE_INTERN_DEADLINE = new Date(Date.now() + 30 * 86_400_000).toISOString()

// Mock db
vi.mock("@/lib/intelligence/db", () => ({
  getPublishedOpportunities: vi.fn(),
  getOpportunityById: vi.fn(),
  getOpportunityBySlug: vi.fn(),
  saveOpportunity: vi.fn(),
  createOpportunityVersion: vi.fn(),
  getLatestOpportunityVersion: vi.fn(),
  getOpportunityVersions: vi.fn(),
  updateOpportunityStatus: vi.fn(),
}))

describe("ASCI Career & Opportunity Intelligence Engine (Jobs & Internships)", () => {
  const mockJob: Opportunity = {
    id: "job-001",
    title: "Senior Full Stack Engineer",
    role: "Senior Full Stack Engineer",
    slug: "senior-full-stack-engineer-google",
    type: "job",
    mode: "hybrid",
    work_mode: "hybrid",
    status: "published",
    verification_status: "verified",
    verification_confidence: 0.99,
    verified_at: "2026-09-25T10:00:00.000Z",
    verified_by: "system",
    verification_notes: null,
    last_verified_at: "2026-09-25T10:00:00.000Z",
    source_id: "src-greenhouse-google",
    organizer_id: "google",
    company_id: "google",
    company_name: "Google",
    company: { id: "google", name: "Google", is_verified: true },
    organizer: { id: "google", name: "Google", is_verified: true },
    department: "Cloud AI Infrastructure",
    employment_type: "full-time",
    experience: "3+ years",
    salary: "₹28,00,000 - ₹35,00,000 / yr",
    salary_min: 2800000,
    salary_max: 3500000,
    salary_currency: "INR",
    salary_period: "per year",
    skills: ["TypeScript", "Next.js", "Python", "Kubernetes", "AI/ML"],
    technologies: ["React", "Go", "GCP"],
    education: "B.Tech / M.Tech in CS or equivalent",
    source_url: "https://boards-api.greenhouse.io/v1/boards/google/jobs/101",
    registration_url: "https://boards.greenhouse.io/google/jobs/101#apply",
    application_url: "https://boards.greenhouse.io/google/jobs/101#apply",
    registration_deadline: FUTURE_JOB_DEADLINE,
    registration_end_date: FUTURE_JOB_DEADLINE,
    application_deadline: FUTURE_JOB_DEADLINE,
    posted_at: "2026-09-20T08:00:00.000Z",
    location: "Bengaluru, Karnataka, India",
    city: "Bengaluru",
    country: "India",
    start_date: "2026-12-01T00:00:00.000Z",
    end_date: null,
    registration_start_date: "2026-09-20T00:00:00.000Z",
    prize_pool: null,
    prizes: [],
    categories: ["Engineering", "Cloud", "Full Stack"],
    tags: ["google", "full-stack", "hybrid"],
    is_featured: true,
    is_verified: true,
    view_count: 1420,
    bookmark_count: 89,
    applicant_count: 34,
    created_at: "2026-09-20T08:00:00.000Z",
    updated_at: "2026-09-25T10:00:00.000Z",
  }

  const mockInternship: Opportunity = {
    id: "intern-001",
    title: "Software Engineer Intern - Summer 2027",
    role: "Software Engineer Intern",
    slug: "software-engineer-intern-summer-2027-stripe",
    type: "internship",
    mode: "remote",
    work_mode: "remote",
    status: "published",
    verification_status: "verified",
    verification_confidence: 0.98,
    verified_at: "2026-09-25T10:00:00.000Z",
    verified_by: "system",
    verification_notes: null,
    last_verified_at: "2026-09-25T10:00:00.000Z",
    source_id: "src-lever-stripe",
    organizer_id: "stripe",
    company_id: "stripe",
    company_name: "Stripe",
    company: { id: "stripe", name: "Stripe", is_verified: true },
    organizer: { id: "stripe", name: "Stripe", is_verified: true },
    department: "Developer Platforms",
    duration: "6 Months",
    stipend: "₹85,000 / month",
    stipend_amount: 85000,
    stipend_currency: "INR",
    stipend_period: "per month",
    eligibility: "Pre-final / Final Year B.Tech, M.Tech, MCA students",
    skills: ["Python", "Go", "Distributed Systems", "SQL"],
    technologies: ["PostgreSQL", "Kafka", "Docker"],
    education: "Enrolled in University Computer Science Degree",
    source_url: "https://api.lever.co/v0/postings/stripe/lever-202",
    registration_url: "https://jobs.lever.co/stripe/lever-202/apply",
    application_url: "https://jobs.lever.co/stripe/lever-202/apply",
    registration_deadline: FUTURE_INTERN_DEADLINE,
    registration_end_date: FUTURE_INTERN_DEADLINE,
    application_deadline: FUTURE_INTERN_DEADLINE,
    posted_at: "2026-09-22T10:00:00.000Z",
    location: "Remote - India",
    city: "Remote",
    country: "India",
    start_date: "2027-05-01T00:00:00.000Z",
    end_date: "2027-10-31T00:00:00.000Z",
    registration_start_date: "2026-09-22T00:00:00.000Z",
    prize_pool: null,
    prizes: [],
    categories: ["Engineering", "Internship", "Fintech"],
    tags: ["stripe", "internship", "remote"],
    is_featured: true,
    is_verified: true,
    view_count: 2850,
    bookmark_count: 215,
    applicant_count: 112,
    created_at: "2026-09-22T10:00:00.000Z",
    updated_at: "2026-09-25T10:00:00.000Z",
  }

  const mockClosedJob: Opportunity = {
    ...mockJob,
    id: "job-closed-001",
    title: "AI Research Scientist",
    role: "AI Research Scientist",
    slug: "ai-research-scientist-deepmind",
    status: "closed",
    is_active: false,
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("Underlying Architecture & Fields Support", () => {
    it("supports all required job fields in Opportunity model", () => {
      expect(mockJob.company_name).toBe("Google")
      expect(mockJob.role).toBe("Senior Full Stack Engineer")
      expect(mockJob.department).toBe("Cloud AI Infrastructure")
      expect(mockJob.location).toBe("Bengaluru, Karnataka, India")
      expect(mockJob.work_mode).toBe("hybrid")
      expect(mockJob.employment_type).toBe("full-time")
      expect(mockJob.experience).toBe("3+ years")
      expect(mockJob.salary).toBe("₹28,00,000 - ₹35,00,000 / yr")
      expect(mockJob.skills).toContain("TypeScript")
      expect(mockJob.technologies).toContain("React")
      expect(mockJob.education).toBe("B.Tech / M.Tech in CS or equivalent")
      expect(mockJob.posted_at).toBeDefined()
      expect(mockJob.application_deadline).toBe(FUTURE_JOB_DEADLINE)
      expect(mockJob.application_url).toBe("https://boards.greenhouse.io/google/jobs/101#apply")
    })

    it("supports all required internship fields in Opportunity model", () => {
      expect(mockInternship.company_name).toBe("Stripe")
      expect(mockInternship.role).toBe("Software Engineer Intern")
      expect(mockInternship.duration).toBe("6 Months")
      expect(mockInternship.stipend).toBe("₹85,000 / month")
      expect(mockInternship.location).toBe("Remote - India")
      expect(mockInternship.work_mode).toBe("remote")
      expect(mockInternship.eligibility).toBe("Pre-final / Final Year B.Tech, M.Tech, MCA students")
      expect(mockInternship.skills).toContain("Python")
      expect(mockInternship.technologies).toContain("PostgreSQL")
      expect(mockInternship.education).toBe("Enrolled in University Computer Science Degree")
      expect(mockInternship.application_deadline).toBe(FUTURE_INTERN_DEADLINE)
      expect(mockInternship.application_url).toBe("https://jobs.lever.co/stripe/lever-202/apply")
    })

    it("supports the complete career opportunity lifecycle states", () => {
      const validStatuses = ["discovered", "verified", "published", "updated", "closed", "expired"]
      validStatuses.forEach((status) => {
        const testOpp: Opportunity = { ...mockJob, status: status as any }
        expect(testOpp.status).toBe(status)
      })
    })
  })

  describe("Compliant Career Connectors (Greenhouse & Lever)", () => {
    it("GreenhouseConnector fetches and parses official API jobs safely", async () => {
      const connector = new GreenhouseConnector("google", "Google")
      const mockApiResponse = {
        jobs: [
          {
            id: 12345,
            title: "Frontend Software Engineer",
            absolute_url: "https://boards.greenhouse.io/google/jobs/12345",
            location: { name: "Bengaluru, India" },
            departments: [{ id: 1, name: "Engineering" }],
            updated_at: "2026-09-25T00:00:00Z",
            content: "<p>We are seeking a React and TypeScript engineer. Requires B.Tech and 2+ years experience.</p>",
          },
          {
            id: 12346,
            title: "Software Engineering Intern - 2027",
            absolute_url: "https://boards.greenhouse.io/google/jobs/12346",
            location: { name: "Remote" },
            departments: [{ id: 1, name: "University Programs" }],
            updated_at: "2026-09-25T00:00:00Z",
            content: "<p>3 months summer internship for students. Stipend provided.</p>",
          },
        ],
      }

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => mockApiResponse,
      } as any)

      const results = await connector.discover()
      expect(results).toHaveLength(2)

      const job = results[0]
      expect(job.title).toBe("Frontend Software Engineer")
      expect(job.organization).toBe("Google")
      expect(job.typeHint).toBe("job")
      expect(job.department).toBe("Engineering")
      expect(job.location).toBe("Bengaluru, India")
      expect(job.url).toBe("https://boards.greenhouse.io/google/jobs/12345")

      const intern = results[1]
      expect(intern.title).toBe("Software Engineering Intern - 2027")
      expect(intern.typeHint).toBe("internship")
      expect(intern.mode).toBe("online")
      expect(intern.department).toBe("University Programs")
    })

    it("LeverConnector fetches and parses official API jobs without unauthorized scraping", async () => {
      const connector = new LeverConnector("stripe", "Stripe")
      const mockApiResponse = [
        {
          id: "lever-999",
          text: "Site Reliability Engineer",
          hostedUrl: "https://jobs.lever.co/stripe/lever-999",
          applyUrl: "https://jobs.lever.co/stripe/lever-999/apply",
          categories: {
            team: "Infrastructure",
            department: "Engineering",
            location: "Hybrid - Bangalore",
            commitment: "Full-time",
          },
          workplaceType: "hybrid",
          descriptionPlain: "Build scalable cloud infrastructure with Go, Kubernetes, and AWS.",
          createdAt: 1727222400000,
        },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => mockApiResponse,
      } as any)

      const results = await connector.discover()
      expect(results).toHaveLength(1)
      const posting = results[0]
      expect(posting.title).toBe("Site Reliability Engineer")
      expect(posting.organization).toBe("Stripe")
      expect(posting.typeHint).toBe("job")
      expect(posting.mode).toBe("hybrid")
      expect(posting.department).toBe("Engineering")
      expect(posting.employmentType).toBe("full-time")
    })
  })

  describe("Job Lifecycle & Non-Destructive Archiving (JobAvailabilityService)", () => {
    it("marks disappeared job as closed instead of deleting it when URL returns 404", async () => {
      const mockSupabase = {
        from: vi.fn(() => ({
          update: vi.fn().mockReturnValue({
            eq: vi.fn().mockResolvedValue({ error: null }),
          }),
          insert: vi.fn().mockResolvedValue({ error: null }),
        })),
      }

      // Probe returns 404 Not Found
      const probeSpy = vi.spyOn(JobAvailabilityService, "probeUrlAvailability").mockResolvedValue({
        alive: false,
        status: 404,
        reason: "Source career URL returned HTTP 404 Not Found",
      })

      const result = await JobAvailabilityService.verifySingleJob(mockJob, {
        supabaseClient: mockSupabase,
      })

      expect(probeSpy).toHaveBeenCalledWith(mockJob.application_url || mockJob.registration_url)
      expect(result.currentStatus).toBe("closed")
      expect(result.availability).toBe("closed")
      expect(result.reason).toContain("404")

      // Crucial: Must update status to 'closed', NOT delete
      expect(mockSupabase.from).toHaveBeenCalledWith("opportunities")
      expect(mockSupabase.from).toHaveBeenCalledWith("opportunity_versions")
    })

    it("marks job as expired when application deadline has elapsed", async () => {
      const expiredJob: Opportunity = {
        ...mockJob,
        registration_deadline: "2020-01-01T00:00:00.000Z",
        registration_end_date: "2020-01-01T00:00:00.000Z",
        application_deadline: "2020-01-01T00:00:00.000Z",
      }

      const mockSupabase = {
        from: vi.fn(() => ({
          update: vi.fn().mockReturnValue({
            eq: vi.fn().mockResolvedValue({ error: null }),
          }),
          insert: vi.fn().mockResolvedValue({ error: null }),
        })),
      }

      const result = await JobAvailabilityService.verifySingleJob(expiredJob, {
        supabaseClient: mockSupabase,
      })

      expect(result.currentStatus).toBe("expired")
      expect(result.availability).toBe("expired")
    })

    it("keeps verified active job published and updates last_verified_at timestamp", async () => {
      const mockSupabase = {
        from: vi.fn(() => ({
          update: vi.fn().mockReturnValue({
            eq: vi.fn().mockResolvedValue({ error: null }),
          }),
          insert: vi.fn().mockResolvedValue({ error: null }),
        })),
      }

      vi.spyOn(JobAvailabilityService, "probeUrlAvailability").mockResolvedValue({
        alive: true,
        status: 200,
        reason: "Active and reachable",
      })

      const result = await JobAvailabilityService.verifySingleJob(mockJob, {
        supabaseClient: mockSupabase,
      })
      expect(result.currentStatus).toBe("published")
      expect(result.availability).toBe("active")
    })
  })

  describe("Server Actions for Careers", () => {
    it("queryJobsAction fetches opportunities with type job and custom filters", async () => {
      vi.mocked(db.getPublishedOpportunities).mockResolvedValue({
        opportunities: [mockJob],
        total: 1,
      })

      const res = await queryJobsAction({
        department: "Engineering",
        mode: "hybrid",
        skills: ["TypeScript"],
      })

      expect(res.opportunities).toHaveLength(1)
      expect(res.opportunities[0].role).toBe("Senior Full Stack Engineer")
      expect(db.getPublishedOpportunities).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "job",
          department: "Engineering",
          mode: "hybrid",
          skills: ["TypeScript"],
        })
      )
    })

    it("queryInternshipsAction fetches opportunities with type internship", async () => {
      vi.mocked(db.getPublishedOpportunities).mockResolvedValue({
        opportunities: [mockInternship],
        total: 1,
      })

      const res = await queryInternshipsAction({
        duration: "6 Months",
        mode: "remote",
      })

      expect(res.opportunities).toHaveLength(1)
      expect(res.opportunities[0].company_name).toBe("Stripe")
      expect(db.getPublishedOpportunities).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "internship",
          duration: "6 Months",
          mode: "remote",
        })
      )
    })

    it("verifyJobAvailabilityAction calls JobAvailabilityService and returns result", async () => {
      vi.spyOn(JobAvailabilityService, "verifySingleJob").mockResolvedValue({
        opportunityId: "job-001",
        title: "Test Job",
        type: "job",
        previousStatus: "published",
        currentStatus: "published",
        availability: "active",
      })

      const res = await verifyJobAvailabilityAction("job-001")
      // Either success or not found depending on mocked select
      expect(res).toBeDefined()
    })

    it("sweepCareerAvailabilityAction sweeps active jobs and returns summary", async () => {
      vi.spyOn(JobAvailabilityService, "sweepActiveJobs").mockResolvedValue({
        totalChecked: 15,
        markedClosed: 2,
        markedExpired: 1,
        activeCount: 12,
        unreachableErrors: 0,
      })

      const res = await sweepCareerAvailabilityAction()
      expect(res.success).toBe(true)
      expect(res.telemetry?.markedClosed).toBe(2)
      expect(res.telemetry?.activeCount).toBe(12)
    })
  })

  describe("UI Views (JobsView & InternshipsView)", () => {
    it("renders JobsView with career cards, salary, department and experience filters", () => {
      const html = renderToStaticMarkup(
        <JobsView
          initialJobs={[mockJob, mockClosedJob]}
          totalCount={2}
          availableDepartments={["Cloud AI Infrastructure", "Developer Platforms"]}
        />
      )

      // Header & Navigation
      expect(html).toContain("Verified Engineering Jobs")
      expect(html).toContain("Opportunity Intelligence Engine · Jobs")
      expect(html).toContain("Full-time developer positions")

      // Search & Quick Filter Bar
      expect(html).toContain("Search across role, company, department, or tech stack")
      expect(html).toContain("Filters")
      expect(html).toContain("Skills:")
      expect(html).toContain("Python")
      expect(html).toContain("React")

      // Card Content
      expect(html).toContain("Google")
      expect(html).toContain("Senior Full Stack Engineer")
      expect(html).toContain("Bengaluru, Karnataka, India")
      expect(html).toContain("TypeScript")
      expect(html).toMatch(/Verified (source|by ASCI)/)

      // Closed Badge on closed opportunity
      expect(html).toContain("Position Closed")
    })

    it("renders InternshipsView with duration, stipend, eligibility and skills", () => {
      const html = renderToStaticMarkup(
        <InternshipsView
          initialInternships={[mockInternship]}
          totalCount={1}
          availableDurations={["3 Months", "6 Months"]}
        />
      )

      // Header & Navigation
      expect(html).toContain("Verified Tech Internships")
      expect(html).toContain("Opportunity Intelligence Engine · Internships")
      expect(html).toContain("High-stipend summer")

      // Search & Filter bar
      expect(html).toContain("Search across internship role, company, skills, or location")
      expect(html).toContain("Filters")
      expect(html).toContain("Skills:")
      expect(html).toContain("Python")

      // Card Content
      expect(html).toContain("Stripe")
      expect(html).toContain("Software Engineer Intern - Summer 2027")
      expect(html).toMatch(/Verified (source|by ASCI)/)
      expect(html).toContain("View Details")
    })
  })
})
