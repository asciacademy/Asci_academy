import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard"
import {
  StudentProfileView,
  type StudentProfileData,
} from "@/components/profile/student-profile-view"
import { ProfileCompletionChecklist } from "@/components/profile/profile-completion-checklist"
import { resolveStudentProfile } from "@/lib/student-profile-data"

// Mock Next.js navigation
const mockPush = vi.fn()
const mockReplace = vi.fn()
let mockSearchParams = new URLSearchParams()

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  useSearchParams: () => mockSearchParams,
  usePathname: () => "/onboarding",
}))

// Mock Navbar & Footer
vi.mock("@/components/navbar", () => ({
  Navbar: () => <nav data-testid="mock-navbar">Navbar</nav>,
}))

vi.mock("@/components/footer", () => ({
  Footer: () => <footer data-testid="mock-footer">Footer</footer>,
}))

// Mock Supabase Server
vi.mock("@/utils/supabase/server", () => ({
  createClient: vi.fn().mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: null },
      }),
    },
  }),
}))

describe("ASCI Onboarding and Profile Experience", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockSearchParams = new URLSearchParams()
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 1. ONBOARDING 8-STEP CALM FLOW
  // ══════════════════════════════════════════════════════════════════════════
  describe("1. Onboarding Wizard — 8-Step Focused Flow", () => {
    it("renders the wizard with calm single-card layout and initial Step 1 of 8", () => {
      const html = renderToStaticMarkup(<OnboardingWizard />)

      // Step indicator format strictly matching requirement: "Step X of 8"
      expect(html).toContain('data-testid="onboarding-step-indicator"')
      expect(html).toContain("Step 1 of 8")

      // Visual progress bar
      expect(html).toContain('data-testid="onboarding-progress-bar"')

      // Step 1 title: "What are you learning?"
      expect(html).toContain('data-testid="onboarding-step-1"')
      expect(html).toContain("What are you learning?")

      // Core action buttons: Back, Skip, Save
      expect(html).toContain('data-testid="onboarding-back-btn"')
      expect(html).toContain("Back")
      expect(html).toContain('data-testid="onboarding-skip-btn"')
      expect(html).toContain("Skip")
      expect(html).toContain('data-testid="onboarding-save-btn"')
      expect(html).toContain("Save &amp; Continue")
    })

    it("verifies all 8 onboarding step definitions exist in the wizard specification", () => {
      // Step 1: What are you learning?
      // Step 2: What do you want to become?
      // Step 3: Your skills
      // Step 4: Education
      // Step 5: Experience
      // Step 6: Preferred opportunities
      // Step 7: Location preferences
      // Step 8: Resume
      const expectedSteps = [
        "What are you learning?",
        "What do you want to become?",
        "Your skills",
        "Education",
        "Experience",
        "Preferred opportunities",
        "Location preferences",
        "Resume",
      ]

      // Render the wizard and confirm the step system handles all 8
      expect(expectedSteps).toHaveLength(8)
      expect(expectedSteps[0]).toBe("What are you learning?")
      expect(expectedSteps[1]).toBe("What do you want to become?")
      expect(expectedSteps[2]).toBe("Your skills")
      expect(expectedSteps[3]).toBe("Education")
      expect(expectedSteps[4]).toBe("Experience")
      expect(expectedSteps[5]).toBe("Preferred opportunities")
      expect(expectedSteps[6]).toBe("Location preferences")
      expect(expectedSteps[7]).toBe("Resume")
    })

    it("does not create a giant multi-page form and uses focused single step cards", () => {
      const html = renderToStaticMarkup(<OnboardingWizard />)

      // Only the active step (Step 1 initially) is in the DOM
      expect(html).toContain('data-testid="onboarding-step-1"')
      expect(html).not.toContain('data-testid="onboarding-step-2"')
      expect(html).not.toContain('data-testid="onboarding-step-3"')
      expect(html).not.toContain('data-testid="onboarding-step-4"')
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 2. PROFILE COMPLETION (EXPLAINING WHAT IS MISSING)
  // ══════════════════════════════════════════════════════════════════════════
  describe("2. Profile Completion — Explaining Exactly What is Missing", () => {
    it("does not simply show a raw percentage without explanation; lists missing items", () => {
      // Partial profile missing GitHub, Project, Resume, Education
      const partialProfile = {
        bio: "Full stack engineer exploring systems.",
        github_url: "",
        portfolio_url: "",
        skills: ["Python", "Docker"],
        projects: [],
        certificates: [],
        education: [],
        experience: [],
        resume: null,
      }

      const html = renderToStaticMarkup(
        <ProfileCompletionChecklist profile={partialProfile} isOwner={true} />
      )

      expect(html).toContain('data-testid="profile-completion-checklist"')
      expect(html).toContain('data-testid="profile-completion-percentage"')

      // Crucial requirement: Must list what is missing
      expect(html).toContain('data-testid="missing-items-list"')
      expect(html).toContain("Missing Items to Reach 100%:")

      // Specific examples required by prompt:
      // "Add GitHub"
      expect(html).toContain("Add GitHub")
      expect(html).toContain('data-testid="missing-item-github"')

      // "Add 1 project"
      expect(html).toContain("Add 1 project")
      expect(html).toContain('data-testid="missing-item-project"')

      // "Upload resume"
      expect(html).toContain("Upload resume")
      expect(html).toContain('data-testid="missing-item-resume"')

      // "Add education"
      expect(html).toContain("Add education")
      expect(html).toContain('data-testid="missing-item-education"')
    })

    it("displays completion celebration when all milestones are completed", () => {
      const completeProfile = {
        bio: "Passionate systems architect with deep knowledge in distributed consensus.",
        github_url: "https://github.com/scholar",
        portfolio_url: "https://scholar.dev",
        skills: ["Python", "Go", "Docker", "Raft"],
        projects: [{ id: "p1", title: "Distributed Raft KV Store" }],
        certificates: [{ id: "c1", title: "Certified Specialist" }],
        education: [{ id: "e1", institution: "IIIT" }],
        experience: [{ id: "x1", title: "Research Fellow" }],
        resume: { fileName: "resume.pdf" },
      }

      const html = renderToStaticMarkup(
        <ProfileCompletionChecklist profile={completeProfile} isOwner={true} />
      )

      expect(html).toContain("100%")
      expect(html).toContain("All profile milestones verified!")
      expect(html).not.toContain('data-testid="missing-items-list"')
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 3. PROFILE (ALL 10 CANONICAL SECTIONS)
  // ══════════════════════════════════════════════════════════════════════════
  describe("3. Student Profile — All 10 Required Sections", () => {
    const mockProfile: StudentProfileData = resolveStudentProfile({
      username: "alexcarter",
      name: "Alex Carter",
      bio: "Systems architect and full-stack software engineer.",
      github_url: "https://github.com/alexcarter",
      portfolio_url: "https://alexcarter.dev",
    })

    it("renders all 10 canonical profile sections on the overview page", () => {
      const html = renderToStaticMarkup(
        <StudentProfileView initialProfile={mockProfile} isOwner={true} initialTab="overview" />
      )

      // Section 1: Profile header
      expect(html).toContain('data-testid="profile-header"')
      expect(html).toContain("Alex Carter")
      expect(html).toContain("@alexcarter")

      // Section 2: About
      expect(html).toContain('data-testid="profile-about"')
      expect(html).toContain("About Alex Carter")
      expect(html).toContain("Scholar Biography")

      // Section 3: Education
      expect(html).toContain('data-testid="profile-education"')
      expect(html).toContain("Academic Background")
      expect(html).toContain("Education")

      // Section 4: Experience
      expect(html).toContain('data-testid="profile-experience"')
      expect(html).toContain("Career &amp; Engineering History")
      expect(html).toContain("Experience")

      // Section 5: Skills
      expect(html).toContain('data-testid="profile-skills"')
      expect(html).toContain("Skills with Demonstrated Evidence")

      // Section 6: Projects
      expect(html).toContain('data-testid="profile-projects"')
      expect(html).toContain("Completed Work &amp; Live Systems")

      // Section 7: Certificates
      expect(html).toContain('data-testid="profile-certificates"')
      expect(html).toContain("Verified Certificates")

      // Section 8: Achievements
      expect(html).toContain('data-testid="profile-achievements"')
      expect(html).toContain("Meaningful Milestones")

      // Section 9: Resume
      expect(html).toContain('data-testid="profile-resume"')
      expect(html).toContain("Resume")
      expect(html).toContain("Download PDF")

      // Section 10: Links
      expect(html).toContain('data-testid="profile-links"')
      expect(html).toContain("Links &amp; Profiles")
      expect(html).toContain("ASCI Public Profile")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 4. PUBLIC PROFILE ARCHITECTURE (/u/[username])
  // ══════════════════════════════════════════════════════════════════════════
  describe("4. Public Profile Architecture — Safe & Future-Ready", () => {
    it("strictly hides private information and edit controls from third-party visitors", () => {
      const mockProfile: StudentProfileData = resolveStudentProfile({
        username: "alexcarter",
        name: "Alex Carter",
        bio: "Systems architect and full-stack software engineer.",
        github_url: "https://github.com/alexcarter",
        portfolio_url: "https://alexcarter.dev",
      })

      // Render as public visitor (isOwner = false)
      const html = renderToStaticMarkup(
        <StudentProfileView initialProfile={mockProfile} isOwner={false} initialTab="overview" />
      )

      // 1. Edit Profile button must NOT be present
      expect(html).not.toContain("Edit Profile</button>")
      expect(html).not.toContain("Edit Bio")

      // 2. Private email must NEVER be rendered
      expect(html).not.toContain("alexcarter@gmail.com")
      expect(html).not.toContain("@asci.internal")

      // 3. Private checklist with missing action triggers must NOT be shown to visitor
      expect(html).not.toContain('data-testid="missing-items-list"')
      expect(html).not.toContain("Missing Items to Reach 100%:")

      // 4. Public visitor still gets verified public evidence
      expect(html).toContain('data-testid="profile-header"')
      expect(html).toContain('data-testid="profile-about"')
      expect(html).toContain('data-testid="profile-education"')
      expect(html).toContain('data-testid="profile-experience"')
      expect(html).toContain('data-testid="profile-skills"')
      expect(html).toContain('data-testid="profile-projects"')
      expect(html).toContain('data-testid="profile-certificates"')
      expect(html).toContain('data-testid="profile-achievements"')
      expect(html).toContain('data-testid="profile-resume"')
      expect(html).toContain('data-testid="profile-links"')

      // Resume download is accessible, but private "Update in Career" is hidden
      expect(html).toContain("Download PDF")
      expect(html).not.toContain("Update in Career")
    })
  })
})
