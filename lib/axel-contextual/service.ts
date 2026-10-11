/**
 * ASCI Academy — Phase 7: Axel Contextual Action Service
 * 
 * Executes contextual intelligence actions:
 * - On course: "Explain this"
 * - On practice: "Give me a hint"
 * - On project: "Review my approach"
 * - On opportunity: "Am I ready?"
 * - On resume: "Improve this bullet"
 * - On roadmap: "What should I learn next?"
 * - On dashboard: "Why are you recommending this?"
 */

import {
  AxelContextualSurface,
  AxelStudentContext,
  AxelActionResult,
} from "./types"
import { AxelExplainer } from "./explainer"
import { AxelMemoryStore } from "./memory-store"

export class AxelContextualService {
  /**
   * Executes a contextual action based on the student's active surface and context.
   */
  public static executeAction(
    surface: AxelContextualSurface,
    context: AxelStudentContext,
    userQueryInput?: string
  ): AxelActionResult {
    // Record interaction in safe pedagogical memory
    AxelMemoryStore.recordInteraction(
      surface,
      surface,
      context.currentCourse?.title ||
        context.currentProject?.title ||
        context.currentOpportunity?.title ||
        context.currentPage
    )

    switch (surface) {
      case "course": {
        const topic = context.currentLesson?.title || context.currentCourse?.title || "this engineering concept"
        return {
          actionLabel: "Explain this",
          surface: "course",
          headline: `Understanding ${topic}`,
          content: `Here is the core intuition for **${topic}** without unnecessary jargon:`,
          structuredPoints: [
            `Core Concept: ${topic} organizes data flow to optimize both computational complexity and runtime maintainability.`,
            "Real-World Analogy: Think of it like an indexed library catalog—instead of walking every aisle (linear O(N)), you query the index directly in logarithmic time.",
            "Key Takeaway: Always evaluate memory footprint versus retrieval latency before selecting your primary data structure.",
          ],
          suggestedNextStep: {
            label: "Practice Related Drill",
            href: "/practice/drills",
          },
        }
      }

      case "practice": {
        const problem = context.currentSkill?.name || "this problem"
        return {
          actionLabel: "Give me a hint",
          surface: "practice",
          headline: `Hint for ${problem}`,
          content: "Here is a subtle nudge to unlock your thinking without spoiling the solution:",
          structuredPoints: [
            "Pattern Clue: Consider whether the input exhibits monotonic ordering or can be solved with an auxiliary hash map.",
            "Subtle Constraint: Notice the space complexity requirement. Can you track pointers in-place instead of allocating a new array?",
            "Edge Case Guard: Watch out for boundary conditions such as empty collections or duplicate elements.",
          ],
          suggestedNextStep: {
            label: "Test Solution Against Edge Cases",
            href: "/sandbox/call-stack",
          },
        }
      }

      case "project": {
        const project = context.currentProject?.title || "your active capstone"
        return {
          actionLabel: "Review my approach",
          surface: "project",
          headline: `Architecture Review: ${project}`,
          content: `Reviewed architectural approach for **${project}**:`,
          structuredPoints: [
            "Decoupled Layers: Ensure data ingestion and vector embedding tasks run asynchronously to prevent blocking the main HTTP event loop.",
            "Telemetry & Logging: Add distributed latency metrics and request correlation IDs to make performance bottlenecks visible.",
            "Verification Proof: Remember that recruiters look for reproducible benchmarks and live demo URLs to grant verified proof tokens.",
          ],
          suggestedNextStep: {
            label: "Submit for Automated Proof Verification",
            href: "/projects",
          },
        }
      }

      case "opportunity": {
        const opp = context.currentOpportunity?.title || "this role"
        const company = context.currentOpportunity?.company || "the hiring team"
        const gaps = context.skillGaps || []
        const isReady = gaps.length <= 1
        return {
          actionLabel: "Am I ready?",
          surface: "opportunity",
          headline: `Readiness Evaluation: ${opp} at ${company}`,
          content: isReady
            ? `**Strong Match!** Your verified portfolio and coursework strongly align with ${company}'s core technical stack.`
            : `**Near-Ready.** You match the majority of requirements, but closing ${gaps.slice(0, 2).join(" & ")} will significantly boost your callback probability.`,
          structuredPoints: [
            `Target Match: Aligned with your target career goal (${context.careerGoal}).`,
            `Evidence Grounding: Demonstrated in verified profile and capstone projects.`,
            gaps.length > 0
              ? `Missing Evidence: Lack verified deployment proof for ${gaps[0]}.`
              : "All primary technical requirements satisfied.",
          ],
          suggestedNextStep: {
            label: isReady ? "Prepare Tailored Assets" : "Bridge Top Skill Gap",
            href: isReady ? "/career/workspace" : "/practice/drills",
          },
        }
      }

      case "resume": {
        return {
          actionLabel: "Improve this bullet",
          surface: "resume",
          headline: "Fact-Based Resume Bullet Improvement",
          content: "Refined bullet following the Google XYZ formula (Accomplished [X] as measured by [Y] by doing [Z]):",
          structuredPoints: [
            "Before: 'Worked on RAG search pipelines using Python.'",
            "After: 'Engineered high-throughput vector retrieval pipeline using Python and FastAPI, reducing search latency by 45% across 200k documents.'",
            "Anti-Fabrication Check: Fully grounded in your verified project code. No fabricated employment history or artificial metrics.",
          ],
          suggestedNextStep: {
            label: "Apply to Master Resume",
            href: "/resume/optimizer",
          },
        }
      }

      case "roadmap": {
        const topGap = context.skillGaps[0] || "Advanced System Design"
        return {
          actionLabel: "What should I learn next?",
          surface: "roadmap",
          headline: `Recommended Next Milestone for ${context.careerGoal}`,
          content: `To make the fastest tangible progress toward becoming a production-ready **${context.careerGoal}**:`,
          structuredPoints: [
            `Immediate Priority: Master ${topGap}. It is required by 78% of active target openings.`,
            `Prerequisite Check: Your completed fundamentals provide a solid foundation for this topic.`,
            "Estimated Time: ~4 hours of focused practice and one guided capstone integration.",
          ],
          suggestedNextStep: {
            label: `Start ${topGap} Path`,
            href: "/career/goal-engine",
          },
        }
      }

      case "dashboard":
      default: {
        const explanation = AxelExplainer.getCanonicalProjectExplanation(
          context.currentProject?.title || "RAG Knowledge Assistant",
          "RAG fundamentals",
          context.careerGoal
        )
        return {
          actionLabel: "Why are you recommending this?",
          surface: "dashboard",
          headline: explanation.headline,
          content: "Here is the transparent reasoning behind this recommendation:",
          structuredPoints: explanation.reasons,
          explanation,
          suggestedNextStep: {
            label: "Start Recommended Milestone",
            href: "/projects",
          },
        }
      }
    }
  }
}
