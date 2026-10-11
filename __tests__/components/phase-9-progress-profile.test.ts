import { describe, it, expect } from "vitest"
import React from "react"
import { StudentProfileView } from "@/components/profile/student-profile-view"
import { resolveStudentProfile } from "@/lib/student-profile-data"

describe("Phase 9: Progress & Student Profile (Evidence-First Architecture)", () => {
  it("exports StudentProfileView component", () => {
    expect(StudentProfileView).toBeDefined()
    expect(typeof StudentProfileView).toBe("function")
  })

  it("resolves Profile Header with Student, Career Goal, Current Path, and Profile Completion", () => {
    const profile = resolveStudentProfile({
      username: "alexcarter",
      name: "Alex Carter",
      bio: "Full-Stack & Systems Engineer — CS Scholar @ ASCI",
      career_goal: "AI Engineer",
      current_path: "AI & Systems Engineering Track",
      profile_completion: 85,
    })

    expect(profile.name).toBe("Alex Carter")
    expect(profile.username).toBe("alexcarter")
    expect(profile.career_goal).toBe("AI Engineer")
    expect(profile.current_path).toBe("AI & Systems Engineering Track")
    expect(profile.profile_completion).toBe(85)

    const element = React.createElement(StudentProfileView, {
      initialProfile: profile,
      isOwner: true,
    })

    expect(element.props.initialProfile.career_goal).toBe("AI Engineer")
    expect(element.props.initialProfile.current_path).toBe("AI & Systems Engineering Track")
    expect(element.props.initialProfile.profile_completion).toBe(85)
  })

  it("verifies Skills exhibit all 6 required fields: skill, evidence, projects, practice, assessment, confidence", () => {
    const profile = resolveStudentProfile(null)
    expect(profile.detailedSkills).toBeDefined()
    expect(profile.detailedSkills!.length).toBeGreaterThanOrEqual(4)

    for (const skillItem of profile.detailedSkills!) {
      // 1. skill
      expect(skillItem.skill).toBeTruthy()
      expect(typeof skillItem.skill).toBe("string")

      // 2. evidence
      expect(skillItem.evidence).toBeTruthy()
      expect(skillItem.evidence.length).toBeGreaterThan(15)

      // 3. projects
      expect(Array.isArray(skillItem.projects)).toBe(true)
      expect(skillItem.projects.length).toBeGreaterThanOrEqual(1)

      // 4. practice
      expect(skillItem.practice).toBeTruthy()
      expect(typeof skillItem.practice).toBe("string")

      // 5. assessment
      expect(skillItem.assessment).toBeTruthy()
      expect(typeof skillItem.assessment).toBe("string")

      // 6. confidence
      expect(["Mastered", "Advanced", "Proficient"]).toContain(skillItem.confidence)
    }
  })

  it("verifies Projects showcase completed work with live demos, repos, and verified benchmarks", () => {
    const profile = resolveStudentProfile(null)
    expect(profile.projects.length).toBeGreaterThan(0)

    for (const proj of profile.projects) {
      expect(proj.title).toBeTruthy()
      expect(proj.description).toBeTruthy()
      expect(proj.technologies.length).toBeGreaterThan(0)
      expect(proj.difficulty).toBeTruthy()
      expect(proj.completedDate).toMatch(/Completed/i)
      expect(proj.demoUrl).toMatch(/^https?:\/\//)
      expect(proj.repoUrl).toMatch(/^https?:\/\/github\.com/)
      expect(proj.latencyMetrics).toBeTruthy()
    }
  })

  it("verifies Certificates show accredited, cryptographically verifiable credentials", () => {
    const profile = resolveStudentProfile(null)
    expect(profile.certificates.length).toBeGreaterThan(0)

    for (const cert of profile.certificates) {
      expect(cert.certId).toMatch(/^ASCI-/)
      expect(cert.title).toBeTruthy()
      expect(cert.issuer).toBeTruthy()
      expect(cert.issueDate).toBeTruthy()
      expect(cert.verified).toBe(true)
      expect(cert.verificationUrl).toContain("/verify/")
      expect(cert.skillsVerified?.length).toBeGreaterThan(0)
    }
  })

  it("verifies Achievements show meaningful milestones with authentic proof basis rather than vanity gamification", () => {
    const profile = resolveStudentProfile(null)
    expect(profile.achievements.length).toBeGreaterThan(0)

    for (const ach of profile.achievements) {
      expect(ach.title).toBeTruthy()
      expect(ach.description).toBeTruthy()
      expect(ach.category).toBeTruthy()
      expect(ach.date).toBeTruthy()
      expect(ach.proofBasis).toBeTruthy()
      // Strict anti-gamification rule
      expect(ach.title).not.toMatch(/xp|badge|streak|level up/i)
      expect(ach.proofBasis).not.toMatch(/badge collected/i)
    }
  })

  it("verifies Activity covers the 4 required dimensions: Learning, Practice, Projects, Career", () => {
    const profile = resolveStudentProfile(null)
    expect(profile.activity).toBeDefined()
    expect(profile.activity!.length).toBeGreaterThanOrEqual(4)

    const categories = profile.activity!.map((a) => a.category)
    expect(categories).toContain("Learning")
    expect(categories).toContain("Practice")
    expect(categories).toContain("Projects")
    expect(categories).toContain("Career")

    for (const act of profile.activity!) {
      expect(act.title).toBeTruthy()
      expect(act.description).toBeTruthy()
      expect(act.date).toBeTruthy()
      expect(act.evidenceTag).toBeTruthy()
      expect(["Learning", "Practice", "Projects", "Career"]).toContain(act.category)
    }
  })

  it("verifies Public Profile supports ASCI profile URL, shareable skills, projects, certificates, achievements, GitHub, and Portfolio", () => {
    const profile = resolveStudentProfile({
      username: "alexcarter",
      github_url: "https://github.com/alexcarter",
      portfolio_url: "https://alexcarter.dev/portfolio",
      asci_profile_url: "https://asci.academy/u/alexcarter",
    })

    expect(profile.asci_profile_url).toBe("https://asci.academy/u/alexcarter")
    expect(profile.github_url).toBe("https://github.com/alexcarter")
    expect(profile.portfolio_url).toBe("https://alexcarter.dev/portfolio")
    expect(profile.detailedSkills?.length).toBeGreaterThan(0)
    expect(profile.projects.length).toBeGreaterThan(0)
    expect(profile.certificates.length).toBeGreaterThan(0)
    expect(profile.achievements.length).toBeGreaterThan(0)
  })

  it("verifies the core principle: What can this student actually demonstrate? Not simply badges collected", () => {
    const profile = resolveStudentProfile(null)

    // Tangible engineering demonstration checks
    const hasLiveDemos = profile.projects.some((p) => Boolean(p.demoUrl))
    const hasVerifiedCodeRepos = profile.projects.some((p) => Boolean(p.repoUrl))
    const hasAssessedSkills = profile.detailedSkills!.some((s) => s.assessment.includes("%"))
    const hasVerifiedCertificates = profile.certificates.every((c) => c.verified)
    const hasVerifiableProofBases = profile.achievements.every((a) => Boolean(a.proofBasis))

    expect(hasLiveDemos).toBe(true)
    expect(hasVerifiedCodeRepos).toBe(true)
    expect(hasAssessedSkills).toBe(true)
    expect(hasVerifiedCertificates).toBe(true)
    expect(hasVerifiableProofBases).toBe(true)
  })
})
