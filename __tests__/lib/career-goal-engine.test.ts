import { describe, it, expect } from "vitest"
import {
  normalizeSkillToCanonical,
  matchSkillsList,
  getHierarchicalTaxonomy,
  CANONICAL_SKILLS,
} from "@/lib/career-goal-engine/taxonomy"
import {
  getAllTargetRoles,
  getTargetRoleBySlug,
  TARGET_ROLE_DEFINITIONS,
} from "@/lib/career-goal-engine/roles-data"
import {
  analyzeGoalGap,
  extractCandidateProfileSignals,
} from "@/lib/career-goal-engine/gap-analyzer"
import {
  getLearningRecommendationForSkill,
  buildGoalPipelineStep,
  SKILL_TO_PATHWAY_MAP,
} from "@/lib/career-goal-engine/learning-pathways"

describe("ASCI Skills & Career Goal Engine", () => {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. Skill Taxonomy & Alias Normalization
  // ──────────────────────────────────────────────────────────────────────────
  describe("Canonical Skill Taxonomy & Aliases", () => {
    it("normalizes alias names to canonical names and identifies categories", () => {
      // JS -> JavaScript
      const js = normalizeSkillToCanonical("JS")
      expect(js.canonical).toBe("JavaScript")
      expect(js.category).toBe("Programming")
      expect(js.raw).toBe("JS")

      // TS -> TypeScript
      const ts = normalizeSkillToCanonical("TS")
      expect(ts.canonical).toBe("TypeScript")
      expect(ts.category).toBe("Programming")
      expect(ts.raw).toBe("TS")

      // ReactJS -> React
      const react = normalizeSkillToCanonical("ReactJS")
      expect(react.canonical).toBe("React")
      expect(react.category).toBe("Web")
      expect(react.raw).toBe("ReactJS")

      // Node -> Node.js
      const node = normalizeSkillToCanonical("Node")
      expect(node.canonical).toBe("Node.js")
      expect(node.category).toBe("Web")
      expect(node.raw).toBe("Node")
    })

    it("preserves original resume wording separately from canonical entity", () => {
      const originalWording = "ReactJS (Hooks & Server Components)"
      const matched = normalizeSkillToCanonical(originalWording)

      expect(matched.raw).toBe(originalWording)
      expect(matched.canonical).toBe("React")
      expect(matched.category).toBe("Web")
    })

    it("provides hierarchical taxonomy categories", () => {
      const taxonomy = getHierarchicalTaxonomy()
      expect(taxonomy["Programming"]).toBeDefined()
      expect(taxonomy["Web"]).toBeDefined()
      expect(taxonomy["AI/ML"]).toBeDefined()
      expect(taxonomy["Databases"]).toBeDefined()
      expect(taxonomy["Cloud & DevOps"]).toBeDefined()

      expect(taxonomy["Programming"]).toContain("Python")
      expect(taxonomy["Programming"]).toContain("Java")
      expect(taxonomy["Programming"]).toContain("JavaScript")
      expect(taxonomy["Programming"]).toContain("C++")

      expect(taxonomy["Web"]).toContain("React")
      expect(taxonomy["Web"]).toContain("Next.js")
      expect(taxonomy["Web"]).toContain("Node.js")

      expect(taxonomy["AI/ML"]).toContain("Machine Learning")
      expect(taxonomy["AI/ML"]).toContain("Deep Learning")
      expect(taxonomy["AI/ML"]).toContain("PyTorch")
      expect(taxonomy["AI/ML"]).toContain("TensorFlow")
      expect(taxonomy["AI/ML"]).toContain("LLM applications")
    })

    it("deduplicates canonical skills when matching a raw skills list", () => {
      const rawList = ["JS", "JavaScript", "React", "ReactJS", "py", "Python"]
      const matched = matchSkillsList(rawList)

      const canonicals = matched.map((m) => m.canonical)
      expect(canonicals).toContain("JavaScript")
      expect(canonicals).toContain("React")
      expect(canonicals).toContain("Python")

      // No duplicate JavaScript
      const jsCount = canonicals.filter((c) => c === "JavaScript").length
      expect(jsCount).toBe(1)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. Structured Career Goal Roles
  // ──────────────────────────────────────────────────────────────────────────
  describe("Career Goal Definitions", () => {
    it("defines all required role fields according to specifications without inventing requirements", () => {
      const roles = getAllTargetRoles()
      expect(roles.length).toBeGreaterThanOrEqual(6)

      for (const r of roles) {
        expect(r.role).toBeTruthy()
        expect(r.required_skills.length).toBeGreaterThanOrEqual(5)
        expect(r.common_tools.length).toBeGreaterThanOrEqual(3)
        expect(r.common_languages.length).toBeGreaterThanOrEqual(2)
        expect(r.common_frameworks.length).toBeGreaterThanOrEqual(2)
        expect(r.typical_projects.length).toBeGreaterThanOrEqual(2)

        // Project archetypes must have title, description, technologies, and proof artifact
        for (const proj of r.typical_projects) {
          expect(proj.title).toBeTruthy()
          expect(proj.description).toBeTruthy()
          expect(proj.technologies.length).toBeGreaterThanOrEqual(1)
          expect(proj.proofArtifact).toBeTruthy()
        }

        // Experience expectations must cover fresher, intermediate, and senior
        expect(r.experience_expectations.fresher).toBeTruthy()
        expect(r.experience_expectations.intermediate).toBeTruthy()
        expect(r.experience_expectations.senior).toBeTruthy()
      }
    })

    it("contains an explicit AI Engineer role specification", () => {
      const aiRole = getTargetRoleBySlug("ai-engineer")
      expect(aiRole).toBeDefined()
      expect(aiRole?.role).toBe("AI Engineer")
      expect(aiRole?.required_skills).toContain("Python")
      expect(aiRole?.required_skills).toContain("Git")
      expect(aiRole?.required_skills).toContain("APIs")
      expect(aiRole?.required_skills).toContain("Machine Learning")
      expect(aiRole?.required_skills).toContain("PyTorch")
      expect(aiRole?.required_skills).toContain("LLM applications")
      expect(aiRole?.required_skills).toContain("Model evaluation")
      expect(aiRole?.required_skills).toContain("Deployment")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. Goal Gap Evaluation & Non-Judgmental Phrasing
  // ──────────────────────────────────────────────────────────────────────────
  describe("Goal Gap Analysis", () => {
    it("accurately categorizes candidate targeting AI Engineer into Strong, Developing, and Not Demonstrated", () => {
      // Setup candidate profile:
      // Strong: Python, Git, APIs (demonstrated in experience & projects)
      // Developing: Machine Learning, PyTorch (listed in profile without deep project proof)
      // Missing: Deployment, Model evaluation, LLM applications
      const candidateProfile = {
        skills: ["Python", "Git", "REST APIs", "Machine Learning", "PyTorch"],
        tools: ["Git", "Postman"],
        technologies: ["Python", "APIs"],
        projects: [
          {
            title: "Microservice API Gateway",
            description: "Engineered scalable REST APIs with Python and Git.",
            technologies: ["Python", "Git", "APIs"],
            impact: "Handled 10k req/min.",
          },
        ],
        experience: [
          {
            company: "Tech Corp",
            role: "Software Intern",
            responsibilities: ["Developed core Python microservices with Git and REST APIs."],
            technologies: ["Python", "Git", "APIs"],
          },
        ],
      }

      const result = analyzeGoalGap("ai-engineer", candidateProfile)

      // Strong skills
      const strongNames = result.tiers.strong.map((s) => s.canonicalSkill)
      expect(strongNames).toContain("Python")
      expect(strongNames).toContain("Git")
      expect(strongNames).toContain("APIs")

      // Developing skills
      const developingNames = result.tiers.developing.map((s) => s.canonicalSkill)
      expect(developingNames).toContain("Machine Learning")
      expect(developingNames).toContain("PyTorch")

      // Not demonstrated skills
      const notDemonstratedNames = result.tiers.notDemonstrated.map((s) => s.canonicalSkill)
      expect(notDemonstratedNames).toContain("Deployment")
      expect(notDemonstratedNames).toContain("Model evaluation")
      expect(notDemonstratedNames).toContain("LLM applications")
    })

    it("strictly phrases missing skills as 'Not demonstrated in your current profile'", () => {
      const emptyProfile = { skills: [] }
      const result = analyzeGoalGap("ai-engineer", emptyProfile)

      for (const item of result.tiers.notDemonstrated) {
        expect(item.statusLabel).toBe("Not demonstrated in your current profile")
        expect(item.statusLabel).not.toMatch(/failed|lacking|deficient|poor|inadequate/i)
      }

      expect(result.disclaimer).toContain("Not demonstrated in your current profile")
      expect(result.disclaimer).toContain("This does not judge your personal aptitude")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. Learning Recommendations & 5-Stage Pipeline
  // ──────────────────────────────────────────────────────────────────────────
  describe("Learning Recommendations Pipeline (Goal -> Gap -> Learning -> Proof -> Opportunity)", () => {
    it("connects Machine Learning gap to ASCI Machine Learning course", () => {
      const courseRec = getLearningRecommendationForSkill("Machine Learning")
      expect(courseRec).toBeDefined()
      expect(courseRec?.title).toMatch(/Machine Learning/i)
      expect(courseRec?.enrollUrl).toContain("/courses/")
    })

    it("generates the complete 5-stage pipeline for a gap", () => {
      const step = buildGoalPipelineStep("AI Engineer", "Machine Learning")

      // 1. Goal
      expect(step.careerGoal).toBe("AI Engineer")
      // 2. Gap
      expect(step.skillGap).toBe("Machine Learning")
      // 3. Learning
      expect(step.asciRecommendation).toBeTruthy()
      expect(step.courseSlug).toBeTruthy()
      // 4. Proof
      expect(step.proofProject).toBeTruthy()
      // 5. Opportunity
      expect(step.targetOpportunity).toBeTruthy()
    })

    it("attaches learning pathways to non-demonstrated and developing skills in gap analysis", () => {
      const partialProfile = {
        skills: ["Python", "Git", "APIs"],
      }
      const result = analyzeGoalGap("ai-engineer", partialProfile)

      expect(result.learningPathways.length).toBeGreaterThan(0)

      const mlStep = result.learningPathways.find((p) => p.skillGap === "Machine Learning")
      expect(mlStep).toBeDefined()
      expect(mlStep?.careerGoal).toBe("AI Engineer")
      expect(mlStep?.courseSlug).toBe("deep-learning-specialization")
    })
  })
})
