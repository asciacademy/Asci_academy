/**
 * ============================================================================
 * ASCI ACADEMY AI LEARNING COMPANION DATA CONTRACTS (PHASE 5)
 * ============================================================================
 * 
 * Strict contracts for:
 * 1. The 8 Practical AI Capabilities
 * 2. The 7-Step Socratic Learning Loop Workflow
 */

export interface AICapability {
  id: string
  title: string
  role: string
  shortDescription: string
  promptExample: string
  responseSnippet: {
    lead: string
    codeOrDetails: string
    pedagogicalTakeaway: string
  }
  toolIntegration: string
  impactLabel: string
}

export type WorkflowActor = "student" | "ai" | "system"

export interface WorkflowStep {
  stepNumber: number
  title: string
  actor: WorkflowActor
  actorLabel: string
  description: string
  artifact: {
    type: "chat" | "explanation" | "code_diff" | "terminal" | "telemetry"
    label: string
    content: string
    statusBadge?: string
  }
}
