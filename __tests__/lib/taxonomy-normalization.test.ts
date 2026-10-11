import { describe, it, expect } from "vitest"
import {
  normalizeSkill,
  normalizeSkills,
  normalizeTechnology,
  normalizeTechnologies,
  normalizeCategory,
  normalizeCategories,
  normalizeOpportunityType,
  normalizeMode,
  normalizeLocation,
  normalizeCurrency,
} from "@/lib/intelligence/normalization/taxonomy"

describe("Opportunity Intelligence Taxonomy Normalization", () => {
  // ============================================================================
  // 1. SKILLS NORMALIZATION
  // ============================================================================
  describe("1. Skills Normalization", () => {
    it("normalizes case and version variations of programming languages to canonical form", () => {
      // Python variations requested in prompt: Python, python, PYTHON, Python 3
      expect(normalizeSkill("python")).toBe("Python")
      expect(normalizeSkill("PYTHON")).toBe("Python")
      expect(normalizeSkill("Python 3")).toBe("Python")
      expect(normalizeSkill("python3")).toBe("Python")
      expect(normalizeSkill("py")).toBe("Python")

      // JavaScript variations
      expect(normalizeSkill("javascript")).toBe("JavaScript")
      expect(normalizeSkill("js")).toBe("JavaScript")
      expect(normalizeSkill("JAVASCRIPT")).toBe("JavaScript")
      expect(normalizeSkill("es6")).toBe("JavaScript")

      // TypeScript variations
      expect(normalizeSkill("typescript")).toBe("TypeScript")
      expect(normalizeSkill("ts")).toBe("TypeScript")
      expect(normalizeSkill("TYPESCRIPT")).toBe("TypeScript")

      // Other languages
      expect(normalizeSkill("c++")).toBe("C++")
      expect(normalizeSkill("cpp")).toBe("C++")
      expect(normalizeSkill("golang")).toBe("Go")
      expect(normalizeSkill("rustlang")).toBe("Rust")
      expect(normalizeSkill("core java")).toBe("Java")
    })

    it("normalizes CS foundations, AI/ML, and domain concepts", () => {
      expect(normalizeSkill("dsa")).toBe("Data Structures & Algorithms")
      expect(normalizeSkill("data structures and algorithms")).toBe("Data Structures & Algorithms")
      expect(normalizeSkill("system design")).toBe("System Design")
      expect(normalizeSkill("ml")).toBe("Machine Learning")
      expect(normalizeSkill("machine learning")).toBe("Machine Learning")
      expect(normalizeSkill("ai")).toBe("Artificial Intelligence")
      expect(normalizeSkill("genai")).toBe("Generative AI")
      expect(normalizeSkill("llms")).toBe("Generative AI")
      expect(normalizeSkill("nlp")).toBe("Natural Language Processing")
      expect(normalizeSkill("cv")).toBe("Computer Vision")
      expect(normalizeSkill("fullstack")).toBe("Full Stack Development")
      expect(normalizeSkill("devops")).toBe("DevOps")
      expect(normalizeSkill("cybersecurity")).toBe("Cybersecurity")
    })

    it("deduplicates skill arrays into clean canonical arrays", () => {
      const raw = ["python", "PYTHON", "Python 3", "react", "React.js", "ts", "TypeScript", ""]
      const normalized = normalizeSkills(raw)

      expect(normalized).toContain("Python")
      expect(normalized).toContain("TypeScript")
      expect(normalized.filter((s) => s === "Python").length).toBe(1)
      expect(normalized.filter((s) => s === "TypeScript").length).toBe(1)
    })
  })

  // ============================================================================
  // 2. TECHNOLOGIES NORMALIZATION
  // ============================================================================
  describe("2. Technologies Normalization", () => {
    it("standardizes frameworks, libraries, and cloud providers", () => {
      expect(normalizeTechnology("reactjs")).toBe("React")
      expect(normalizeTechnology("react.js")).toBe("React")
      expect(normalizeTechnology("nextjs")).toBe("Next.js")
      expect(normalizeTechnology("next.js")).toBe("Next.js")
      expect(normalizeTechnology("nodejs")).toBe("Node.js")
      expect(normalizeTechnology("node.js")).toBe("Node.js")
      expect(normalizeTechnology("fastapi")).toBe("FastAPI")
      expect(normalizeTechnology("springboot")).toBe("Spring Boot")
      expect(normalizeTechnology("tailwindcss")).toBe("Tailwind CSS")
      expect(normalizeTechnology("docker")).toBe("Docker")
      expect(normalizeTechnology("k8s")).toBe("Kubernetes")
      expect(normalizeTechnology("amazon web services")).toBe("AWS")
      expect(normalizeTechnology("gcp")).toBe("Google Cloud")
      expect(normalizeTechnology("microsoft azure")).toBe("Microsoft Azure")
    })

    it("deduplicates technology arrays", () => {
      const raw = ["reactjs", "React", "Docker", "docker", "k8s"]
      const normalized = normalizeTechnologies(raw)

      expect(normalized).toEqual(["React", "Docker", "Kubernetes"])
    })
  })

  // ============================================================================
  // 3. CATEGORIES NORMALIZATION
  // ============================================================================
  describe("3. Categories Normalization", () => {
    it("standardizes opportunity domain categories", () => {
      expect(normalizeCategory("web dev")).toBe("Web Development")
      expect(normalizeCategory("frontend")).toBe("Web Development")
      expect(normalizeCategory("mobile app")).toBe("Mobile Development")
      expect(normalizeCategory("ai/ml")).toBe("AI / Machine Learning")
      expect(normalizeCategory("infosec")).toBe("Cybersecurity")
      expect(normalizeCategory("web3")).toBe("Blockchain & Web3")
      expect(normalizeCategory("oss")).toBe("Open Source")
      expect(normalizeCategory("game dev")).toBe("Game Development")
      expect(normalizeCategory("competitive programming")).toBe("Competitive Programming")
      expect(normalizeCategory("ui/ux")).toBe("UI/UX Design")
    })

    it("cleans and deduplicates categories array", () => {
      const raw = ["web dev", "web development", "ai", "AI / Machine Learning"]
      const result = normalizeCategories(raw)
      expect(result).toEqual(["Web Development", "AI / Machine Learning"])
    })
  })

  // ============================================================================
  // 4. OPPORTUNITY TYPES, MODES & LOCATIONS
  // ============================================================================
  describe("4. Opportunity Types, Modes & Locations", () => {
    it("normalizes opportunity types correctly", () => {
      expect(normalizeOpportunityType("hackathon 2026")).toBe("hackathon")
      expect(normalizeOpportunityType("buildathon")).toBe("hackathon")
      expect(normalizeOpportunityType("coding contest")).toBe("competition")
      expect(normalizeOpportunityType("summer internship 2026")).toBe("internship")
      expect(normalizeOpportunityType("full-time software engineer")).toBe("job")
      expect(normalizeOpportunityType("technical webinar")).toBe("event")
      expect(normalizeOpportunityType("merit scholarship")).toBe("scholarship")
      expect(normalizeOpportunityType("research fellowship")).toBe("fellowship")
    })

    it("normalizes work and participation modes", () => {
      expect(normalizeMode("online")).toBe("online")
      expect(normalizeMode("virtual event")).toBe("online")
      expect(normalizeMode("remote work from home")).toBe("online")
      expect(normalizeMode("hybrid")).toBe("hybrid")
      expect(normalizeMode("offline / in-person")).toBe("in-person")
      expect(normalizeMode("on-site at campus")).toBe("in-person")
    })

    it("normalizes locations to Indian tech hubs and international cities", () => {
      const blr = normalizeLocation("Bangalore, Karnataka")
      expect(blr.city).toBe("Bengaluru")
      expect(blr.country).toBe("India")

      const gurgaon = normalizeLocation("gurgaon")
      expect(gurgaon.city).toBe("Gurugram")

      const remote = normalizeLocation("Remote (WFH)", "online")
      expect(remote.formattedLocation).toBe("Remote")

      const sf = normalizeLocation("San Francisco, CA")
      expect(sf.city).toBe("San Francisco")
      expect(sf.country).toBe("United States")
    })

    it("normalizes currency symbols and codes", () => {
      expect(normalizeCurrency("INR")).toBe("INR")
      expect(normalizeCurrency("₹")).toBe("INR")
      expect(normalizeCurrency("Rs.")).toBe("INR")
      expect(normalizeCurrency("USD")).toBe("USD")
      expect(normalizeCurrency("$")).toBe("USD")
      expect(normalizeCurrency("€")).toBe("EUR")
    })
  })
})
