/**
 * ASCI Academy — Modular Widget Registry & Resolution Engine
 * 
 * Future functionality extends the system via registration rather than hardcoded layouts.
 * Filters strictly by role permissions and feature flags.
 */

import type {
  DashboardWidget,
  DashboardWidgetType,
  WidgetDefinition,
  WidgetRole,
  WidgetFeatureFlag,
} from "./widget-types"

/**
 * Registry of all available widgets across the ASCI Academy platform.
 */
class WidgetRegistryStore {
  private definitions: Map<DashboardWidgetType, WidgetDefinition> = new Map()

  constructor() {
    this.registerDefaults()
  }

  /**
   * Registers or updates a widget definition.
   */
  public register(definition: WidgetDefinition): void {
    this.definitions.set(definition.type, definition)
  }

  /**
   * Retrieves a definition by type.
   */
  public get(type: DashboardWidgetType): WidgetDefinition | undefined {
    return this.definitions.get(type)
  }

  /**
   * Returns all registered definitions.
   */
  public getAll(): WidgetDefinition[] {
    return Array.from(this.definitions.values())
  }

  /**
   * Resolves widgets eligible for a given role and visibility configuration.
   */
  public resolveWidgetsForUser({
    role = "student",
    enabledFeatureOverrides = {},
    showStrategicComingSoon = false,
  }: {
    role?: WidgetRole
    enabledFeatureOverrides?: Partial<Record<DashboardWidgetType, WidgetFeatureFlag>>
    showStrategicComingSoon?: boolean
  }): WidgetDefinition[] {
    return Array.from(this.definitions.values())
      .filter((def) => {
        // 1. Role Permission check
        if (!def.defaultPermissions.includes(role)) {
          return false
        }

        // 2. Feature Flag resolution
        const status = enabledFeatureOverrides[def.type] || def.defaultStatus

        if (status === "disabled") {
          return false
        }

        if (status === "comingSoon") {
          // Rule: Only show coming soon when feature has strategic value and is requested
          return Boolean(showStrategicComingSoon && def.strategicComingSoon)
        }

        // status is "enabled" or "beta"
        return true
      })
      .sort((a, b) => b.defaultPriority - a.defaultPriority)
  }

  /**
   * Populates the system with core active and architecture-ready future widgets.
   */
  private registerDefaults(): void {
    // ══════════════════════════════════════════════════════════════════════
    // 1. CORE ACTIVE WIDGETS (Always present & prioritized)
    // ══════════════════════════════════════════════════════════════════════

    this.register({
      type: "careerGoal",
      defaultTitle: "Target Career Trajectory",
      defaultPriority: 100,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "enabled",
      category: "career",
      colSpan: { sm: 12, md: 12, lg: 8, xl: 8 },
    })

    this.register({
      type: "continueLearning",
      defaultTitle: "Continue Learning",
      defaultPriority: 95,
      defaultPermissions: ["student", "mentor", "admin"],
      defaultStatus: "enabled",
      category: "learning",
      colSpan: { sm: 12, md: 12, lg: 8, xl: 8 },
    })

    this.register({
      type: "nextAction",
      defaultTitle: "Next Priority Action",
      defaultPriority: 90,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "enabled",
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "deadlines",
      defaultTitle: "Upcoming Deadlines",
      defaultPriority: 85,
      defaultPermissions: ["student", "mentor", "admin"],
      defaultStatus: "enabled",
      category: "opportunities",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "recommendations",
      defaultTitle: "Recommended Opportunities",
      defaultPriority: 80,
      defaultPermissions: ["student", "recruiter", "admin"],
      defaultStatus: "enabled",
      category: "opportunities",
      colSpan: { sm: 12, md: 12, lg: 8, xl: 8 },
    })

    this.register({
      type: "skills",
      defaultTitle: "Skill Benchmark & Readiness",
      defaultPriority: 75,
      defaultPermissions: ["student", "mentor", "recruiter", "admin"],
      defaultStatus: "enabled",
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "applications",
      defaultTitle: "Active Applications",
      defaultPriority: 70,
      defaultPermissions: ["student", "recruiter", "admin"],
      defaultStatus: "enabled",
      category: "opportunities",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "resume",
      defaultTitle: "ATS Resume Health",
      defaultPriority: 65,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "enabled",
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    // ══════════════════════════════════════════════════════════════════════
    // 2. ARCHITECTURE-READY EXTENSIBLE WIDGETS
    // ══════════════════════════════════════════════════════════════════════

    this.register({
      type: "skillGapAnalysis",
      defaultTitle: "Skill Gap Diagnostics",
      defaultPriority: 68,
      defaultPermissions: ["student", "mentor", "admin"],
      defaultStatus: "enabled",
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "codingPractice",
      defaultTitle: "Algorithm & DSA Practice",
      defaultPriority: 60,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "enabled",
      category: "practice",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "projects",
      defaultTitle: "Verified Production Projects",
      defaultPriority: 58,
      defaultPermissions: ["student", "recruiter", "admin"],
      defaultStatus: "enabled",
      category: "practice",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "aiResumeAnalyzer",
      defaultTitle: "AI Resume Diagnostics",
      defaultPriority: 55,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "beta",
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "aiJobMatching",
      defaultTitle: "AI Opportunity Match Score",
      defaultPriority: 52,
      defaultPermissions: ["student", "recruiter", "admin"],
      defaultStatus: "beta",
      category: "opportunities",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "assessments",
      defaultTitle: "Industry Readiness Assessments",
      defaultPriority: 50,
      defaultPermissions: ["student", "organization", "admin"],
      defaultStatus: "beta",
      category: "practice",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "github",
      defaultTitle: "GitHub Activity Sync",
      defaultPriority: 45,
      defaultPermissions: ["student", "recruiter", "admin"],
      defaultStatus: "enabled",
      category: "tools",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    // Strategic Coming Soon Widgets (displayed only in career or explicit preview contexts)
    this.register({
      type: "portfolio",
      defaultTitle: "Portfolio Builder",
      defaultPriority: 40,
      defaultPermissions: ["student", "recruiter", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: true, // Strategic value: communicates future portfolio publishing
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "mentorship",
      defaultTitle: "1-on-1 Senior Mentorship",
      defaultPriority: 38,
      defaultPermissions: ["student", "mentor", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: true, // Strategic value
      category: "network",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "mockInterview",
      defaultTitle: "Live Mock Technical Interviews",
      defaultPriority: 36,
      defaultPermissions: ["student", "mentor", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: true, // Strategic value
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "careerCoach",
      defaultTitle: "Dedicated Career Coach",
      defaultPriority: 34,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: true, // Strategic value
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    // Architecture-ready background widgets (registered, not cluttering the dashboard)
    this.register({
      type: "aiInterview",
      defaultTitle: "AI Technical Voice Interview",
      defaultPriority: 30,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: false,
      category: "career",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "linkedin",
      defaultTitle: "LinkedIn Network Integration",
      defaultPriority: 25,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: false,
      category: "network",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "calendar",
      defaultTitle: "Academic & Interview Calendar",
      defaultPriority: 24,
      defaultPermissions: ["student", "mentor", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: false,
      category: "tools",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "scholarships",
      defaultTitle: "Merit & Need Scholarships",
      defaultPriority: 22,
      defaultPermissions: ["student", "organization", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: false,
      category: "opportunities",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "rewards",
      defaultTitle: "Learning Bounties & Rewards",
      defaultPriority: 20,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: false,
      category: "learning",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "leaderboard",
      defaultTitle: "Global Engineering Leaderboard",
      defaultPriority: 18,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: false,
      category: "learning",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "studyGroups",
      defaultTitle: "Study Circles & Peer Groups",
      defaultPriority: 16,
      defaultPermissions: ["student", "mentor", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: false,
      category: "network",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })

    this.register({
      type: "peerGroups",
      defaultTitle: "Cohort & Batchmates",
      defaultPriority: 14,
      defaultPermissions: ["student", "admin"],
      defaultStatus: "comingSoon",
      strategicComingSoon: false,
      category: "network",
      colSpan: { sm: 12, md: 6, lg: 4, xl: 4 },
    })
  }
}

export const WidgetRegistry = new WidgetRegistryStore()
