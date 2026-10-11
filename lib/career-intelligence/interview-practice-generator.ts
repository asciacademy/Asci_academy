/**
 * ASCI Academy — Phase 6: Targeted Interview Practice Generator
 * 
 * Generates custom interview practice sessions based on:
 * - target role
 * - skills
 * - specific opportunity / company
 * - student weaknesses / identified skill gaps
 */

import type {
  InterviewPracticeSession,
  InterviewPracticeQuestion,
} from "./types"

export interface PracticeSessionOptions {
  targetRole: string
  skills?: string[]
  specificOpportunity?: string
  opportunityName?: string
  studentWeaknesses?: string[]
}

export class InterviewPracticeGenerator {
  /**
   * Generates a targeted interview practice session.
   */
  public static generateSession(options: PracticeSessionOptions): InterviewPracticeSession {
    const role = options.targetRole || "AI Engineer"
    const oppName = options.specificOpportunity || options.opportunityName || "Target Tech Organization"
    const skills = options.skills || ["Python", "Machine Learning", "System Design"]
    const weaknesses = options.studentWeaknesses || ["Docker deployment", "Distributed Caching"]

    const questions: InterviewPracticeQuestion[] = []

    // 1. Weakness-targeted Technical Deep Dive Question
    if (weaknesses.length > 0) {
      const primaryWeakness = weaknesses[0]
      questions.push({
        id: `q-weakness-${Math.random().toString(36).substring(2, 7)}`,
        prompt: `In the context of ${role} systems, how do you handle ${primaryWeakness}? What are the common failure modes and production trade-offs?`,
        category: "technical",
        difficulty: "intermediate",
        targetedSkillOrGap: primaryWeakness,
        suggestedFramework: "Component breakdown → Core trade-offs → Failure isolation → Monitoring & telemetry",
        evaluationChecklist: [
          `Identifies clear root causes and production constraints for ${primaryWeakness}`,
          "Distinguishes between development configuration and production high-availability",
          "Explains concrete diagnostic steps and metrics to monitor",
        ],
      })
    }

    // 2. Opportunity-targeted System Design Scenario
    questions.push({
      id: `q-sysdesign-${Math.random().toString(36).substring(2, 7)}`,
      prompt: `Design a high-throughput, low-latency ${role} pipeline tailored to ${oppName}'s scale. How do you partition state, ensure idempotency, and maintain p99 response times?`,
      category: "system-design",
      difficulty: "advanced",
      targetedSkillOrGap: "System Design & Architecture",
      suggestedFramework: "Requirements & SLOs → High-level architecture → Data model & storage → Deep dive into bottleneck → Resiliency & failure handling",
      evaluationChecklist: [
        "Defines clear functional requirements and non-functional SLOs (latency, throughput, availability)",
        "Draws clean separation between ingestion, processing, caching, and persistence tiers",
        "Addresses backpressure, rate-limiting, and circuit breakers",
        `Tailors architectural decisions to ${oppName}'s typical workload characteristics`,
      ],
    })

    // 3. Role-specific Algorithmic / Coding Challenge
    const primarySkill = skills[0] || "Python"
    questions.push({
      id: `q-coding-${Math.random().toString(36).substring(2, 7)}`,
      prompt: `Write an optimal algorithm in ${primarySkill} to solve a real-time data streaming challenge with windowed deduplication under memory limits.`,
      category: "coding",
      difficulty: "intermediate",
      targetedSkillOrGap: `${primarySkill} Data Structures & Algorithms`,
      suggestedFramework: "Problem analysis → Edge cases → Brute force vs optimal design → Clean implementation → Time & space complexity",
      evaluationChecklist: [
        "Clarifies edge cases (null inputs, duplicate timestamps, high burst rates)",
        `Writes idiomatic, production-quality ${primarySkill} with clear variable names`,
        "Correctly computes Big-O time and space complexity",
      ],
    })

    // 4. Behavioral & Culture Fit Question
    questions.push({
      id: `q-behavioral-${Math.random().toString(36).substring(2, 7)}`,
      prompt: `Tell me about a time when you discovered a subtle bug or discrepancy in a project that was about to be deployed. How did you resolve it with your team?`,
      category: "behavioral",
      difficulty: "junior",
      targetedSkillOrGap: "Engineering Ownership & Communication",
      suggestedFramework: "STAR Method: Situation → Task → Action → Result (with quantified outcome)",
      evaluationChecklist: [
        "Clearly describes the technical context and stakes without placing blame",
        "Details specific personal actions and engineering rigor applied",
        "Concludes with measurable impact and lessons carried forward into team workflows",
      ],
    })

    return {
      id: `session-${Date.now()}`,
      targetRole: role,
      opportunityName: oppName,
      studentWeaknesses: weaknesses,
      focusWeaknesses: weaknesses,
      questions,
      createdAt: new Date().toISOString(),
    }
  }
}
