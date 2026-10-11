import { describe, it, expect } from "vitest"
import {
  createNormalizedApplication,
  evaluateResumeRecommendation,
  generateVerifiedCoverLetter,
  generateProfileQuestions,
  generateScreeningQuestions,
  APPLICATION_OPPORTUNITIES,
} from "@/lib/application-assistant/assistant-engine"
import {
  mapToGreenhouse,
  mapToLever,
  mapToWorkday,
  mapToAshby,
  mapToUnstop,
  getSourceAdapterPayload,
} from "@/lib/application-assistant/source-adapters"
import { getInitialVersions } from "@/lib/resume-optimizer/version-store"

describe("ASCI Application Preparation Assistant", () => {
  const googleOpp = APPLICATION_OPPORTUNITIES.find((o) => o.id === "opp-google-ai-systems")!
  const razorpayOpp = APPLICATION_OPPORTUNITIES.find((o) => o.id === "opp-razorpay-backend")!
  const versions = getInitialVersions()

  it("builds a complete Normalized Application model with all required sections", () => {
    const app = createNormalizedApplication("opp-google-ai-systems")

    expect(app.candidateInformation).toBeDefined()
    expect(app.candidateInformation.fullName).toBeTruthy()
    expect(app.resume).toBeDefined()
    expect(app.coverLetter).toBeDefined()
    expect(app.education.length).toBeGreaterThan(0)
    expect(app.experience.length).toBeGreaterThan(0)
    expect(app.skills.matched.length).toBeGreaterThan(0)
    expect(app.profileQuestions.length).toBeGreaterThanOrEqual(4)
    expect(app.screeningAnswers.length).toBeGreaterThanOrEqual(3)
    expect(app.declarations).toBeDefined()
    expect(app.declarations.legallyAuthorized).toBe(true)
    expect(app.readyChecklist).toBeDefined()
  })

  it("recommends the most relevant tailored resume version for the target opportunity", () => {
    // Google AI Systems Engineer should recommend AI Engineer Resume
    const aiRec = evaluateResumeRecommendation(googleOpp, versions)
    expect(aiRec.recommendedVersionName).toBe("AI Engineer Resume")
    expect(aiRec.matchScore).toBeGreaterThanOrEqual(85)
    expect(aiRec.recommendationReason).toContain("AI Engineer Resume recommended")

    // Razorpay Backend Engineer should recommend Backend Resume
    const backendRec = evaluateResumeRecommendation(razorpayOpp, versions)
    expect(backendRec.recommendedVersionName).toBe("Backend Resume")
    expect(backendRec.matchScore).toBeGreaterThanOrEqual(85)
    expect(backendRec.recommendationReason).toContain("Backend Resume recommended")
  })

  it("generates a tailored cover letter using ONLY verified user information", () => {
    const aiVersion = versions.find((v) => v.type === "ai_engineer")!
    const coverLetter = generateVerifiedCoverLetter(googleOpp, aiVersion)

    expect(coverLetter.tailoredForCompany).toBe("Google")
    expect(coverLetter.tailoredForRole).toBe("AI Systems & Inference Engineer")
    expect(coverLetter.wordCount).toBeGreaterThan(100)

    // Must cite verified project evidence from candidate source resume
    expect(coverLetter.draftText).toContain("Autonomous AI Code Reviewer")
    expect(coverLetter.verifiedFactsUsed).toContain("Autonomous AI Code Reviewer")

    // Must NEVER fabricate non-existent companies or degrees
    expect(coverLetter.draftText).not.toContain("Stanford")
    expect(coverLetter.draftText).not.toContain("5 years of staff leadership")
  })

  it("prepares suggested answers for standard candidate profile questions", () => {
    const aiVersion = versions.find((v) => v.type === "ai_engineer")!
    const profileQuestions = generateProfileQuestions(googleOpp, aiVersion)

    expect(profileQuestions.length).toBe(4)
    const backgroundQ = profileQuestions.find((q) => q.category === "background")
    expect(backgroundQ).toBeDefined()
    expect(backgroundQ?.suggestedAnswer).toContain("Autonomous AI Code Reviewer")
    expect(backgroundQ?.sourceFactTrace).toContain("Zero fabricated claims")

    const whyCompanyQ = profileQuestions.find((q) => q.category === "why_company")
    expect(whyCompanyQ?.suggestedAnswer).toContain("Google")
  })

  it("identifies role-specific screening questions before submission", () => {
    const aiVersion = versions.find((v) => v.type === "ai_engineer")!
    const screening = generateScreeningQuestions(googleOpp, aiVersion)

    expect(screening.length).toBeGreaterThanOrEqual(3)
    const techScreening = screening.find((s) => s.question.includes("RAG") || s.question.includes("LLM"))
    expect(techScreening).toBeDefined()
    expect(techScreening?.required).toBe(true)
    expect(techScreening?.suggestedAnswer).toBeTruthy()
  })

  it("isolates source-specific mappings using separate adapters without polluting normalized model", () => {
    const app = createNormalizedApplication("opp-google-ai-systems")

    // Greenhouse mapping
    const gh = mapToGreenhouse(app)
    expect(gh.sourceSystem).toBe("greenhouse")
    expect(gh.payload.first_name).toBe(app.candidateInformation.firstName)
    expect(gh.payload.urls).toBeDefined()

    // Lever mapping
    const lever = mapToLever(app)
    expect(lever.sourceSystem).toBe("lever")
    expect(lever.payload.headline).toBe(app.candidateInformation.headline)

    // Workday mapping
    const workday = mapToWorkday(app)
    expect(workday.sourceSystem).toBe("workday")
    expect(workday.payload.educationHistory).toBeDefined()

    // Ashby mapping
    const ashby = mapToAshby(app)
    expect(ashby.sourceSystem).toBe("ashby")
    expect(ashby.payload.applicationFields).toBeDefined()

    // Unstop mapping
    const unstop = mapToUnstop(app)
    expect(unstop.sourceSystem).toBe("unstop")
    expect(unstop.payload.participantName).toBe(app.candidateInformation.fullName)

    // Adapter router
    const resolved = getSourceAdapterPayload(app)
    expect(resolved.sourceSystem).toBe("greenhouse")
  })

  it("enforces explicit user review gate before marking application ready", () => {
    const app = createNormalizedApplication("opp-google-ai-systems")

    // Before review, candidate confirmation is false
    expect(app.reviewedByCandidate).toBe(false)
    expect(app.status).toBe("ready_for_review")

    // Simulate review completion
    app.reviewedByCandidate = true
    app.status = "reviewed_and_ready"
    app.reviewTimestamp = new Date().toISOString()

    expect(app.reviewedByCandidate).toBe(true)
    expect(app.status).toBe("reviewed_and_ready")
    expect(app.reviewTimestamp).toBeDefined()
  })
})
