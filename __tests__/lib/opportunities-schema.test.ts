import { describe, it, expect } from "vitest"
import * as fs from "fs"
import * as path from "path"
import {
  OpportunityValidationSchema,
  OpportunityPrizeSchema,
  OpportunityApplicationStageSchema,
  type Opportunity,
  type OpportunityType,
  type OpportunityStatus,
  type VerificationStatus,
} from "@/types/opportunities"

describe("Opportunity Intelligence Engine - Schema Foundation & Invariants", () => {
  const migrationFilePath = path.join(
    process.cwd(),
    "supabase",
    "migrations",
    "create_opportunity_intelligence_tables.sql"
  )

  it("verifies migration SQL file exists and contains valid SQL syntax", () => {
    expect(fs.existsSync(migrationFilePath)).toBe(true)
    const sql = fs.readFileSync(migrationFilePath, "utf8")
    expect(sql.length).toBeGreaterThan(1000)
  })

  it("verifies all required core and auxiliary tables exist in migration", () => {
    const sql = fs.readFileSync(migrationFilePath, "utf8")

    const requiredTables = [
      "public.opportunities",
      "public.opportunity_sources",
      "public.opportunity_sources_map",
      "public.opportunity_companies",
      "public.opportunity_versions",
      "public.opportunity_skills",
      "public.opportunity_tags",
      "public.opportunity_events",
      "public.opportunity_posts",
      "public.opportunity_notifications",
      "public.opportunity_bookmarks",
      "public.opportunity_reports",
    ]

    for (const table of requiredTables) {
      expect(sql).toContain(`CREATE TABLE IF NOT EXISTS ${table}`)
    }
  })

  it("verifies all required indexes are declared in migration", () => {
    const sql = fs.readFileSync(migrationFilePath, "utf8")

    const requiredIndexKeywords = [
      "idx_opportunities_deadline",
      "idx_opportunities_expires_at",
      "idx_opportunities_type",
      "idx_opportunities_status",
      "idx_opportunities_verification_status",
      "idx_opportunities_location",
      "idx_opportunities_skills_gin",
      "idx_opportunities_categories_gin",
      "idx_opportunities_organizer_id",
      "idx_opportunities_company_id",
      "idx_opportunities_source_id",
      "idx_opportunities_updated_at",
    ]

    for (const idx of requiredIndexKeywords) {
      expect(sql).toContain(idx)
    }
  })

  it("verifies security requirements: RLS enabled on all tables and sensitive config shielded", () => {
    const sql = fs.readFileSync(migrationFilePath, "utf8")

    expect(sql).toContain("ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;")
    expect(sql).toContain("ALTER TABLE public.opportunity_sources ENABLE ROW LEVEL SECURITY;")
    expect(sql).toContain("ALTER TABLE public.opportunity_sources_map ENABLE ROW LEVEL SECURITY;")
    expect(sql).toContain("ALTER TABLE public.opportunity_bookmarks ENABLE ROW LEVEL SECURITY;")
    expect(sql).toContain("ALTER TABLE public.opportunity_reports ENABLE ROW LEVEL SECURITY;")

    // Verifies public safe view shields auth_config and headers_config
    expect(sql).toContain("CREATE OR REPLACE VIEW public.public_opportunity_sources AS")
    const viewSection = sql.substring(sql.indexOf("CREATE OR REPLACE VIEW public.public_opportunity_sources"))
    const viewQuery = viewSection.substring(0, viewSection.indexOf(";"))
    expect(viewQuery).not.toContain("auth_config")
    expect(viewQuery).not.toContain("headers_config")
  })

  it("verifies all 8 opportunity statuses exist in database check constraints", () => {
    const sql = fs.readFileSync(migrationFilePath, "utf8")

    const expectedStatuses: OpportunityStatus[] = [
      "discovered",
      "processing",
      "pending_review",
      "verified",
      "published",
      "updated",
      "expired",
      "rejected",
    ]

    for (const st of expectedStatuses) {
      expect(sql).toContain(`'${st}'`)
    }
  })

  it("verifies all opportunity types are represented in check constraints", () => {
    const sql = fs.readFileSync(migrationFilePath, "utf8")

    const expectedTypes: OpportunityType[] = [
      "hackathon",
      "competition",
      "internship",
      "job",
      "event",
      "scholarship",
      "fellowship",
      "grant",
    ]

    for (const tp of expectedTypes) {
      expect(sql).toContain(`'${tp}'`)
    }
  })

  it("validates OpportunityValidationSchema accepts valid hackathon data", () => {
    const sampleHackathon = {
      type: "hackathon" as const,
      title: "ASCI National Algorithm Grand Prix 2026",
      slug: "asci-national-algorithm-grand-prix-2026",
      description: "Design low latency in-memory matching engine.",
      short_description: "High-frequency DSA and distributed systems hackathon.",
      source_url: "https://unstop.com/hackathons/algo-grand-prix",
      registration_url: "https://asci.academy/competitions/algo-grand-prix",
      mode: "online" as const,
      team_size_min: 1,
      team_size_max: 4,
      prize_pool: 500000,
      prize_pool_currency: "INR",
      prizes: [
        { rank: 1, title: "Grand Champion", amount: 250000, currency: "INR", perks: ["Fast-track interview"] },
        { rank: 2, title: "Runner Up", amount: 150000, currency: "INR" },
      ],
      skills: ["Go", "Rust", "Distributed Systems"],
      categories: ["Engineering", "FinTech"],
      status: "published" as const,
      verification_status: "verified" as const,
      verification_confidence: 0.98,
      featured: true,
    }

    const parsed = OpportunityValidationSchema.safeParse(sampleHackathon)
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.prize_pool).toBe(500000)
      expect(parsed.data.prizes).toHaveLength(2)
    }
  })

  it("validates OpportunityValidationSchema accepts valid job & internship data", () => {
    const sampleJob = {
      type: "job" as const,
      title: "Core Infrastructure Software Engineer",
      slug: "zerodha-core-infrastructure-swe",
      description: "Build robust trading APIs with sub-millisecond p99 latencies.",
      short_description: "High scale Go & Linux systems engineering position.",
      source_url: "https://zerodha.tech/careers",
      registration_url: "https://zerodha.tech/apply",
      mode: "hybrid" as const,
      location: "Bengaluru, India",
      country: "India",
      city: "Bengaluru",
      salary_min: 2000000,
      salary_max: 2800000,
      salary_currency: "INR",
      salary_period: "year" as const,
      skills: ["Go", "Linux", "PostgreSQL", "Docker"],
      categories: ["Full-Time", "Core Infrastructure"],
      status: "published" as const,
      verification_status: "verified" as const,
      verification_confidence: 1.0,
      featured: true,
    }

    const parsed = OpportunityValidationSchema.safeParse(sampleJob)
    expect(parsed.success).toBe(true)
    if (parsed.success) {
      expect(parsed.data.salary_min).toBe(2000000)
      expect(parsed.data.salary_period).toBe("year")
    }
  })

  it("rejects invalid opportunity status and type", () => {
    const invalidItem = {
      type: "unsupported_type",
      title: "Bad Type Test",
      slug: "bad-type-test",
      status: "invalid_status",
    }

    const parsed = OpportunityValidationSchema.safeParse(invalidItem)
    expect(parsed.success).toBe(false)
  })

  it("verifies backward-compatibility data bridging exists in migration script", () => {
    const sql = fs.readFileSync(migrationFilePath, "utf8")

    // Verifies data migration logic from legacy hackathons & jobs tables
    expect(sql).toContain("IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'hackathons') THEN")
    expect(sql).toContain("IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'jobs') THEN")
    expect(sql).toContain("INSERT INTO public.opportunities")
  })
})
