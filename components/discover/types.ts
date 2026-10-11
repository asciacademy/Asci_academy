/**
 * ASCI Academy - Unified Opportunity Discovery Experience Types
 */

import type { Opportunity, OpportunityType } from "@/types/opportunities"
import type { GuidedProject } from "@/lib/projects-data"

export type DiscoverTabId =
  | "all"
  | "jobs"
  | "internships"
  | "hackathons"
  | "competitions"
  | "events"
  | "scholarships"
  | "projects"

export type DiscoverSortOption =
  | "recommended"
  | "newest"
  | "deadline"
  | "relevant"

export interface DiscoverFilterState {
  search: string
  category: DiscoverTabId
  locations: string[]
  remoteOnly: boolean
  skills: string[]
  organizations: string[]
  deadline: string // "all" | "closing_today" | "this_week" | "this_month" | "later"
  eligibility: string[]
  savedOnly: boolean

  // Internship-specific
  stipendMin: number | null
  paidOnly: boolean
  duration: string[] // "1-3m", "3-6m", "6m+"
  internshipMode: string[] // "online", "hybrid", "in-person"

  // Job-specific
  salaryMin: number | null
  experience: string[] // "entry", "0-1", "1-3", "3+"
  employmentType: string[] // "full-time", "contract", "intern-to-hire"

  // Hackathon-specific
  teamSize: string[] // "solo", "2-4", "5+"
  hackathonMode: string[] // "online", "in-person"
  themes: string[] // "ai", "web3", "fintech", "open"
  prizeType: string[] // "cash", "offer", "swag"

  // Competition-specific
  competitionCategory: string[] // "coding", "design", "data", "math"
  difficulty: string[] // "beginner", "intermediate", "advanced"
  competitionEligibility: string[] // "student", "open"
}

export const INITIAL_DISCOVER_FILTERS: DiscoverFilterState = {
  search: "",
  category: "all",
  locations: [],
  remoteOnly: false,
  skills: [],
  organizations: [],
  deadline: "all",
  eligibility: [],
  savedOnly: false,

  stipendMin: null,
  paidOnly: false,
  duration: [],
  internshipMode: [],

  salaryMin: null,
  experience: [],
  employmentType: [],

  teamSize: [],
  hackathonMode: [],
  themes: [],
  prizeType: [],

  competitionCategory: [],
  difficulty: [],
  competitionEligibility: [],
}

export type UnifiedItem =
  | { kind: "opportunity"; data: Opportunity }
  | { kind: "project"; data: GuidedProject }
