import { describe, it, expect } from "vitest"
import {
  PROGRESSIVE_PROFILE_STEPS,
  calculateProfileCompletion,
} from "@/types/career-profile"
import {
  ONBOARDING_INTEREST_OPTIONS,
  ONBOARDING_LOOKING_FOR_OPTIONS,
  ONBOARDING_TARGET_ROLES,
  ONBOARDING_LOCATIONS,
  POPULAR_TARGET_COMPANIES,
} from "@/types/career-profile"
import type { CareerProfile } from "@/types/career-profile"

describe("ASCI Career Intelligence System - Type & Architecture Integrity", () => {
  it("defines the exact progressive profile steps specified in the product principle", () => {
    const stepIds = PROGRESSIVE_PROFILE_STEPS.map((s) => s.id)
    expect(stepIds).toEqual([
      "account",
      "basic_profile",
      "education",
      "skills",
      "career_goal",
      "resume",
      "projects",
      "preferences",
    ])
  })

  it("calculates profile completion accurately for an empty vs progressive profile", () => {
    // 1. Initial minimal profile (only user_id)
    const initialProfile: Partial<CareerProfile> = {
      user_id: "user-123",
    }
    const initialCompletion = calculateProfileCompletion(initialProfile)
    expect(initialCompletion).toBe(10) // 10% for verified account

    // 2. Progressive milestone: Add basic profile headline (+10%)
    initialProfile.headline = "Software Engineering Fellow"
    expect(calculateProfileCompletion(initialProfile)).toBe(20)

    // 3. Progressive milestone: Add education (+15%)
    initialProfile.degree = "B.Tech"
    initialProfile.field_of_study = "Computer Science"
    expect(calculateProfileCompletion(initialProfile)).toBe(35)

    // 4. Progressive milestone: Add skills (+15%)
    initialProfile.skills = ["Go", "React", "Docker"]
    expect(calculateProfileCompletion(initialProfile)).toBe(50)

    // 5. Progressive milestone: Add target roles & career goals (+15%)
    initialProfile.target_roles = ["Backend Developer", "Software Engineer"]
    expect(calculateProfileCompletion(initialProfile)).toBe(65)

    // 6. Progressive milestone: Add resume (+10%)
    initialProfile.resume_filename = "resume.pdf"
    expect(calculateProfileCompletion(initialProfile)).toBe(75)

    // 7. Progressive milestone: Add projects (+10%)
    initialProfile.projects = [
      {
        title: "Distributed KV Store",
        description: "Raft consensus store",
        technologies: ["Go", "Raft"],
      },
    ]
    expect(calculateProfileCompletion(initialProfile)).toBe(85)

    // 8. Progressive milestone: Add preferences (+15%)
    initialProfile.preferred_locations = ["India", "Remote"]
    expect(calculateProfileCompletion(initialProfile)).toBe(100)
  })

  it("provides canonical onboarding options covering all user requirements", () => {
    // Step 1: Interests
    const interestLabels = ONBOARDING_INTEREST_OPTIONS.map((i) => i.label)
    expect(interestLabels).toContain("AI / ML")
    expect(interestLabels).toContain("Software Development")
    expect(interestLabels).toContain("Data Science")
    expect(interestLabels).toContain("Cybersecurity")
    expect(interestLabels).toContain("Cloud")
    expect(interestLabels).toContain("Web Development")
    expect(interestLabels).toContain("Product")
    expect(interestLabels).toContain("Design")

    // Step 2: What are you looking for
    const lookingForLabels = ONBOARDING_LOOKING_FOR_OPTIONS.map((l) => l.label)
    expect(lookingForLabels).toContain("Internship")
    expect(lookingForLabels).toContain("Full-time job")
    expect(lookingForLabels).toContain("Freelance")
    expect(lookingForLabels).toContain("Hackathons")
    expect(lookingForLabels).toContain("Competitive programming")
    expect(lookingForLabels).toContain("Higher studies")

    // Step 3: Target Roles
    const roleLabels = ONBOARDING_TARGET_ROLES.map((r) => r.label)
    expect(roleLabels).toContain("AI Engineer")
    expect(roleLabels).toContain("ML Engineer")
    expect(roleLabels).toContain("Software Engineer")
    expect(roleLabels).toContain("Data Scientist")
    expect(roleLabels).toContain("Backend Developer")
    expect(roleLabels).toContain("Frontend Developer")

    // Step 5: Locations
    const locationIds = ONBOARDING_LOCATIONS.map((loc) => loc.id)
    expect(locationIds).toContain("India")
    expect(locationIds).toContain("Remote")
    expect(locationIds).toContain("Bengaluru")
    expect(locationIds).toContain("Hyderabad")
    expect(locationIds).toContain("Pune")
    expect(locationIds).toContain("Delhi NCR")
    expect(locationIds).toContain("Mumbai")
    expect(locationIds).toContain("International")

    // Target Companies
    expect(POPULAR_TARGET_COMPANIES).toContain("Google")
    expect(POPULAR_TARGET_COMPANIES).toContain("Zerodha")
    expect(POPULAR_TARGET_COMPANIES).toContain("Razorpay")
  })

  it("validates personalized role and location matching heuristics", () => {
    const userTargetRoles = ["Backend Developer", "Software Engineer"]
    const userLocations = ["Bengaluru", "Remote"]

    const job1 = {
      title: "Backend Platform Engineer",
      location: "Bengaluru",
      workMode: "Hybrid",
      skills: ["Go", "Kafka"],
    }

    const job2 = {
      title: "Senior Product Designer",
      location: "Mumbai",
      workMode: "In-Office",
      skills: ["Figma"],
    }

    // Role matching heuristic
    const matchesJob1Role = userTargetRoles.some((r) => {
      const firstWord = r.split(" ")[0].toLowerCase()
      return job1.title.toLowerCase().includes(firstWord)
    })
    expect(matchesJob1Role).toBe(true)

    const matchesJob2Role = userTargetRoles.some((r) => {
      const firstWord = r.split(" ")[0].toLowerCase()
      return job2.title.toLowerCase().includes(firstWord)
    })
    expect(matchesJob2Role).toBe(false)

    // Location matching heuristic
    const matchesJob1Loc = userLocations.some((loc) => {
      if (loc.toLowerCase() === "remote") return job1.workMode.toLowerCase() === "remote"
      return job1.location.toLowerCase().includes(loc.toLowerCase())
    })
    expect(matchesJob1Loc).toBe(true)
  })

  it("understands all 16 student dimensions in normalized career profile model", () => {
    const fullProfile: CareerProfile = {
      id: "profile-canonical-1",
      user_id: "user-123",
      // 1. Education
      education: {
        college: "Indian Institute of Technology Madras",
        degree: "B.Tech",
        field_of_study: "Computer Science & Engineering",
        graduation_year: 2026,
        cgpa: "9.2/10",
      },
      degree: "B.Tech",
      field_of_study: "Computer Science & Engineering",
      graduation_year: 2026,

      // 2. Skills
      skills: ["Python", "TypeScript", "Go", "SQL"],

      // 3. Technical stack
      tools: ["Git", "Docker", "VS Code", "Linux", "Kubernetes"],
      technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "PyTorch"],

      // 4. Experience
      experience_level: "fresher",

      // 5. Projects
      projects: [
        {
          id: "proj-1",
          title: "Distributed KV Store",
          description: "Raft consensus store with snapshotting and gRPC endpoints.",
          technologies: ["Go", "Raft", "gRPC"],
          repo_url: "https://github.com/asci-scholar/kv-raft",
          demo_url: "https://kv-raft.asci.demo",
          highlights: ["Sub-5ms consensus replication", "Fault injection chaos test suite"],
        },
      ],

      // 6. Certifications
      certifications: [
        {
          id: "cert-1",
          title: "AWS Certified Solutions Architect - Associate",
          issuer: "Amazon Web Services",
          issue_date: "2025-11",
          credential_url: "https://aws.amazon.com/verify/123",
          verified: true,
        },
      ],

      // 7. Resume
      resume_id: "resume-ats-1",
      resume_filename: "Alex_Dev_Resume_2026.pdf",
      resume_url: "https://storage.asci.edu/resumes/alex.pdf",

      // 8. Career interests
      career_interests: ["AI / ML", "Software Development", "Cloud"],

      // 9. Target roles
      target_roles: ["AI Engineer", "Software Engineer"],

      // 10. Target companies
      target_companies: ["Google", "Microsoft", "Zerodha", "Razorpay"],

      // 11. Preferred locations
      preferred_locations: ["Bengaluru", "Remote", "Hyderabad"],

      // 12. Work mode
      preferred_work_modes: ["remote", "hybrid"],

      // 13. Salary expectations
      salary_preferences: {
        currency: "INR",
        min_lpa: 14,
        expected_lpa: 24,
        stipend_min: 40000,
      },

      // 14. Internship/job preferences
      job_preferences: ["Internship", "Full-time job", "Hackathons"],

      // 15. Learning goals
      learning_goals: ["Master Transformer Architectures", "High-Throughput Distributed Systems"],

      // 16. Career goals
      career_goals: ["Lead AI Engineer at high-scale tech company"],

      // System Metadata
      headline: "AI & Distributed Systems Scholar · Aspiring AI Engineer",
      target_industries: ["Technology", "FinTech", "AI"],
      profile_completion: 100,
      onboarding_completed: true,
    }

    expect(fullProfile.education?.degree).toBe("B.Tech")
    expect(fullProfile.skills).toContain("Python")
    expect(fullProfile.tools).toContain("Docker")
    expect(fullProfile.technologies).toContain("Next.js")
    expect(fullProfile.experience_level).toBe("fresher")
    expect(fullProfile.projects?.length).toBe(1)
    expect(fullProfile.certifications?.length).toBe(1)
    expect(fullProfile.resume_filename).toBe("Alex_Dev_Resume_2026.pdf")
    expect(fullProfile.career_interests).toContain("AI / ML")
    expect(fullProfile.target_roles).toContain("AI Engineer")
    expect(fullProfile.target_companies).toContain("Zerodha")
    expect(fullProfile.preferred_locations).toContain("Bengaluru")
    expect(fullProfile.preferred_work_modes).toContain("remote")
    expect(fullProfile.salary_preferences?.expected_lpa).toBe(24)
    expect(fullProfile.job_preferences).toContain("Full-time job")
    expect(fullProfile.learning_goals).toContain("Master Transformer Architectures")
    expect(fullProfile.career_goals).toContain("Lead AI Engineer at high-scale tech company")
    expect(calculateProfileCompletion(fullProfile)).toBe(100)
  })

  it("verifies single-milestone progressive disclosure saves without requiring a full giant form", () => {
    // User starts with only account
    const studentData: Partial<CareerProfile> = {
      user_id: "user-progressive-1",
    }
    expect(calculateProfileCompletion(studentData)).toBe(10)

    // User only updates education milestone in isolation
    studentData.degree = "B.S."
    studentData.field_of_study = "Data Science"
    expect(calculateProfileCompletion(studentData)).toBe(25)

    // User only updates skills milestone later
    studentData.skills = ["Python", "SQL", "Scikit-Learn"]
    expect(calculateProfileCompletion(studentData)).toBe(40)

    // User adds career goal when prompted
    studentData.target_roles = ["Data Scientist"]
    expect(calculateProfileCompletion(studentData)).toBe(55)
  })
})

