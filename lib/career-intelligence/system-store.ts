/**
 * ASCI Career Intelligence Store
 * Manages active career operating system state, tabs, opportunities, and sync with Resume Intelligence.
 */

import { create } from "zustand"
import type {
  CareerReadinessOverview,
  NextBestAction,
  TopImprovementItem,
  PositiveInsight,
  NegativeRiskInsight,
  ResumeTimelineEvent,
  ResumeChangeComparison,
  CareerSkillItem,
  RecommendedCourseItem,
  RecommendedProjectItem,
  MatchedJobOpportunity,
  MatchedInternshipOpportunity,
  CareerGapMapNode,
  PersonalizedPathStep,
  MonthlyProgressItem,
  WeeklyCareerBrief,
  WeeklyActionPlanDay,
  CompanyIntelligenceProfile,
} from "@/types/career-intelligence-system"

import {
  DEFAULT_CAREER_READINESS,
  DEFAULT_NEXT_BEST_ACTION,
  DEFAULT_TOP_IMPROVEMENTS,
  DEFAULT_POSITIVE_INSIGHTS,
  DEFAULT_NEGATIVE_RISKS,
  DEFAULT_RESUME_TIMELINE,
  DEFAULT_CHANGE_DETECTION,
  DEFAULT_SKILL_PROFILES,
  DEFAULT_RECOMMENDED_COURSES,
  DEFAULT_RECOMMENDED_PROJECTS,
  DEFAULT_MATCHED_JOBS,
  DEFAULT_MATCHED_INTERNSHIPS,
  DEFAULT_CAREER_GAP_MAP,
  DEFAULT_PERSONALIZED_PATH,
  DEFAULT_PROGRESS_HISTORY,
  DEFAULT_WEEKLY_BRIEF,
  DEFAULT_ACTION_PLAN,
  DEFAULT_COMPANY_INTELLIGENCE,
} from "./mock-system-data"

export type CareerTabKey =
  | "overview"
  | "resume"
  | "jobs"
  | "internships"
  | "recommendations"
  | "progress"
  | "gap-map"
  | "company-intel"

export interface InternshipFilterState {
  search: string
  remoteOnly: boolean
  paidOnly: boolean
  urgentOnly: boolean
  roleCategory: string
}

export interface CareerIntelligenceSystemState {
  dataMode: "empty" | "demo"
  activeTab: CareerTabKey
  readiness: CareerReadinessOverview
  nextAction: NextBestAction
  topImprovements: TopImprovementItem[]
  positiveInsights: PositiveInsight[]
  negativeRisks: NegativeRiskInsight[]
  resumeTimeline: ResumeTimelineEvent[]
  changeComparison: ResumeChangeComparison
  skills: CareerSkillItem[]
  recommendedCourses: RecommendedCourseItem[]
  recommendedProjects: RecommendedProjectItem[]
  jobs: MatchedJobOpportunity[]
  internships: MatchedInternshipOpportunity[]
  gapMap: CareerGapMapNode[]
  personalizedPath: PersonalizedPathStep[]
  progressHistory: MonthlyProgressItem[]
  weeklyBrief: WeeklyCareerBrief
  actionPlan: WeeklyActionPlanDay[]
  companies: CompanyIntelligenceProfile[]
  selectedCompanyId: string
  internshipFilters: InternshipFilterState
  selectedJobId: string | null

  // Actions
  setActiveTab: (tab: CareerTabKey) => void
  setSelectedCompanyId: (companyId: string) => void
  setSelectedJobId: (jobId: string | null) => void
  setInternshipFilters: (partial: Partial<InternshipFilterState>) => void
  applyCourseSkillsToResume: (courseId: string) => void
  markDayTaskDone: (day: WeeklyActionPlanDay["dayOfWeek"]) => void
}

// Explicit build-time preview opt-in; never infer demo mode from a failed lookup.
const demoEnabled = process.env.NEXT_PUBLIC_CAREER_DEMO_DATA === "true"

export const useCareerIntelligenceStore = create<CareerIntelligenceSystemState>((set, get) => ({
  dataMode: demoEnabled ? "demo" : "empty",
  activeTab: "overview",
  readiness: DEFAULT_CAREER_READINESS,
  nextAction: DEFAULT_NEXT_BEST_ACTION,
  topImprovements: DEFAULT_TOP_IMPROVEMENTS,
  positiveInsights: DEFAULT_POSITIVE_INSIGHTS,
  negativeRisks: DEFAULT_NEGATIVE_RISKS,
  resumeTimeline: DEFAULT_RESUME_TIMELINE,
  changeComparison: DEFAULT_CHANGE_DETECTION,
  skills: DEFAULT_SKILL_PROFILES,
  recommendedCourses: DEFAULT_RECOMMENDED_COURSES,
  recommendedProjects: DEFAULT_RECOMMENDED_PROJECTS,
  jobs: DEFAULT_MATCHED_JOBS,
  internships: DEFAULT_MATCHED_INTERNSHIPS,
  gapMap: DEFAULT_CAREER_GAP_MAP,
  personalizedPath: DEFAULT_PERSONALIZED_PATH,
  progressHistory: DEFAULT_PROGRESS_HISTORY,
  weeklyBrief: DEFAULT_WEEKLY_BRIEF,
  actionPlan: DEFAULT_ACTION_PLAN,
  companies: DEFAULT_COMPANY_INTELLIGENCE,
  selectedCompanyId: demoEnabled ? "google" : "",
  // Placeholder scores are never rendered by the production view. No personal
  // evidence, matches, history or achievements exist until an integration supplies them.
  ...(!demoEnabled ? {
    readiness: { overallScore: 0, monthlyChange: 0, targetRole: "", targetCompany: "", dimensions: { resume: 0, skills: 0, projects: 0, experience: 0, jobMatch: 0, interview: 0 } },
    nextAction: { id: "setup", title: "Create your career profile", category: "resume" as const, rationale: "Add your own experience to get started.", evidenceStat: "", estimatedTime: "", actionHref: "/career/resume-analyzer", actionLabel: "Analyze a resume", priority: "STRATEGIC" as const },
    changeComparison: { previousVersionTag: "", currentVersionTag: "", metrics: { ats: { before: 0, after: 0 }, technicalRelevance: { before: 0, after: 0 }, jobMatch: { before: 0, after: 0 }, impact: { before: 0, after: 0 } }, improvements: [], newRisks: [], overallRecommendation: "No analysis available", nextHighestValueStep: "" },
    weeklyBrief: { weekDateRange: "", completedAchievements: [], keyGapObservation: "", recommendedNextAction: "", actionHref: "/career/resume-analyzer", alerts: [] },
    topImprovements: [], positiveInsights: [], negativeRisks: [], resumeTimeline: [],
    skills: [], recommendedCourses: [], recommendedProjects: [], jobs: [], internships: [],
    gapMap: [], personalizedPath: [], progressHistory: [], actionPlan: [], companies: [],
  } : {}),
  internshipFilters: {
    search: "",
    remoteOnly: false,
    paidOnly: true,
    urgentOnly: false,
    roleCategory: "all",
  },
  selectedJobId: null,

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedCompanyId: (companyId) => set({ selectedCompanyId: companyId }),
  setSelectedJobId: (jobId) => set({ selectedJobId: jobId }),
  setInternshipFilters: (partial) =>
    set((state) => ({
      internshipFilters: { ...state.internshipFilters, ...partial },
    })),

  applyCourseSkillsToResume: (courseId) => {
    if (get().dataMode !== "demo") return
    // Add new timeline event indicating skill addition
    const course = get().recommendedCourses.find((c) => c.id === courseId)
    if (!course) return

    const newTimelineItem: ResumeTimelineEvent = {
      id: `time-added-${Date.now()}`,
      dateLabel: "Just now",
      type: "addition",
      title: `Preview: Synced ${course.title} to sample profile`,
      description: `Simulated skills [${course.skillsTaught.join(", ")}]. No credentials were verified or saved.`,
      metricDelta: "Sample Career Readiness +2 pts",
    }

    set((state) => ({
      resumeTimeline: [newTimelineItem, ...state.resumeTimeline],
      readiness: {
        ...state.readiness,
        overallScore: Math.min(100, state.readiness.overallScore + 2),
        dimensions: {
          ...state.readiness.dimensions,
          skills: Math.min(100, state.readiness.dimensions.skills + 4),
        },
      },
    }))
  },

  markDayTaskDone: (day) => {
    set((state) => ({
      actionPlan: state.actionPlan.map((d) =>
        d.dayOfWeek === day ? { ...d, status: "done" } : d
      ),
    }))
  },
}))
