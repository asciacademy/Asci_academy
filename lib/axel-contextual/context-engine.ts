/**
 * ASCI Academy — Phase 7: Axel Context Engine
 * 
 * Understands the student's real-time environment:
 * - current page
 * - current course
 * - current lesson
 * - current skill
 * - current project
 * - career goal
 * - skill gaps
 * - current opportunity
 * - recent activity
 * 
 * Maps surfaces directly to required Phase 7 contextual actions.
 */

import {
  AxelContextualSurface,
  AxelContextualAction,
  AxelStudentContext,
} from "./types"

export class AxelContextEngine {
  /**
   * Surface-specific contextual actions mandated by Phase 7 specs:
   * 
   * On course: "Explain this"
   * On practice: "Give me a hint"
   * On project: "Review my approach"
   * On opportunity: "Am I ready?"
   * On resume: "Improve this bullet"
   * On roadmap: "What should I learn next?"
   * On dashboard: "Why are you recommending this?"
   */
  public static readonly CONTEXTUAL_ACTIONS: Record<AxelContextualSurface, AxelContextualAction> = {
    course: {
      surface: "course",
      actionLabel: "Explain this",
      subtext: "Intuitive real-world explanation & takeaways",
      promptTemplate: "Explain this concept intuitively with 3 key takeaways and a practical analogy.",
      iconName: "lightbulb",
    },
    practice: {
      surface: "practice",
      actionLabel: "Give me a hint",
      subtext: "Socratic nudge without spoiling the solution",
      promptTemplate: "Give me a subtle Socratic hint for this practice problem without giving away the complete code.",
      iconName: "sparkles",
    },
    project: {
      surface: "project",
      actionLabel: "Review my approach",
      subtext: "Architecture review, edge cases & proof readiness",
      promptTemplate: "Review my architectural approach for this milestone, verify potential edge cases, and check proof token requirements.",
      iconName: "compass",
    },
    opportunity: {
      surface: "opportunity",
      actionLabel: "Am I ready?",
      subtext: "Evidence comparison vs verified job criteria",
      promptTemplate: "Analyze my verified skills and capstone evidence against this opportunity's criteria. Am I ready to apply?",
      iconName: "shield",
    },
    resume: {
      surface: "resume",
      actionLabel: "Improve this bullet",
      subtext: "Action verb + quantified impact (Zero fabrication)",
      promptTemplate: "Refine this resume bullet using strong action verbs and verified impact metrics without fabricating experience.",
      iconName: "file-text",
    },
    roadmap: {
      surface: "roadmap",
      actionLabel: "What should I learn next?",
      subtext: "Highest ROI milestone for target role",
      promptTemplate: "Based on my target career goal and current skill gaps, what is the highest-ROI milestone I should learn next?",
      iconName: "target",
    },
    dashboard: {
      surface: "dashboard",
      actionLabel: "Why are you recommending this?",
      subtext: "Transparent 3-point grounded explanation",
      promptTemplate: "Why are you recommending this specific item? Give me a grounded explanation of prerequisites, evidence needs, and role alignment.",
      iconName: "help-circle",
    },
    general: {
      surface: "general",
      actionLabel: "Ask Axel",
      subtext: "Contextual engineering guidance",
      promptTemplate: "How can I make the most progress toward my engineering goals today?",
      iconName: "sparkles",
    },
  }

  /**
   * Automatically detects the contextual surface based on route and partial context.
   */
  public static detectSurface(
    pathname: string = "",
    contextOverride?: Partial<AxelStudentContext>
  ): AxelContextualSurface {
    if (contextOverride?.currentLesson || contextOverride?.currentCourse) {
      return "course"
    }
    if (contextOverride?.currentProject) {
      return "project"
    }
    if (contextOverride?.currentOpportunity) {
      return "opportunity"
    }

    const path = pathname.toLowerCase()

    if (path.includes("/learn/") || path.includes("/courses/") || path.includes("/curriculum/")) {
      return "course"
    }
    if (path.includes("/practice") || path.includes("/dsa") || path.includes("/sandbox")) {
      return "practice"
    }
    if (path.includes("/projects")) {
      return "project"
    }
    if (path.includes("/opportunities") || path.includes("/career/workspace")) {
      return "opportunity"
    }
    if (path.includes("/resume") || path.includes("/career/resume")) {
      return "resume"
    }
    if (path.includes("/roadmap") || path.includes("/career/goal-engine") || path.includes("/learning-paths")) {
      return "roadmap"
    }
    if (path.includes("/dashboard") || path === "/" || path === "") {
      return "dashboard"
    }

    return "general"
  }

  /**
   * Retrieves the canonical contextual action for a given surface.
   */
  public static getContextualAction(surface: AxelContextualSurface): AxelContextualAction {
    return this.CONTEXTUAL_ACTIONS[surface] || this.CONTEXTUAL_ACTIONS.general
  }

  /**
   * Builds a complete, hydrated student context from available signals.
   */
  public static resolveFullContext(
    pathname: string,
    partialContext?: Partial<AxelStudentContext>
  ): AxelStudentContext {
    const defaultCareerGoal = "AI Engineer"
    const defaultSkillGaps = ["Docker deployment", "Distributed Caching"]

    const defaultActivity = [
      {
        id: "act-1",
        type: "lesson_completed" as const,
        title: "RAG Fundamentals",
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: "act-2",
        type: "drill_passed" as const,
        title: "Vector Embeddings & Retrieval",
        timestamp: new Date(Date.now() - 86400000).toISOString(),
      },
    ]

    return {
      currentPage: pathname || "/",
      currentCourse: partialContext?.currentCourse || (pathname.includes("/courses") ? {
        id: "course-rag-101",
        title: "RAG Fundamentals",
        progressPercent: 100,
        currentModule: "Vector Search",
      } : undefined),
      currentLesson: partialContext?.currentLesson || (pathname.includes("/learn") ? {
        id: "lesson-rag-intro",
        title: "Vector Embeddings & Retrieval",
        topic: "RAG Architecture",
      } : undefined),
      currentSkill: partialContext?.currentSkill || {
        name: "Python",
        status: "mastered",
        proficiencyLevel: "intermediate",
      },
      currentProject: partialContext?.currentProject || (pathname.includes("/projects") ? {
        id: "proj-rag-knowledge-assistant",
        title: "RAG Knowledge Assistant",
        currentMilestone: "Milestone 2: Hybrid Search",
        techStack: ["Python", "FastAPI", "PyTorch"],
      } : undefined),
      careerGoal: partialContext?.careerGoal || defaultCareerGoal,
      skillGaps: partialContext?.skillGaps || defaultSkillGaps,
      currentOpportunity: partialContext?.currentOpportunity || (pathname.includes("/opportunities") ? {
        id: "opp-google-ai",
        title: "AI Engineer",
        company: "Google",
        requiredSkills: ["Python", "PyTorch", "Docker"],
        matchPercentage: 78,
      } : undefined),
      recentActivity: partialContext?.recentActivity || defaultActivity,
    }
  }
}
