/**
 * ASCI Resume Recommendation Engine
 * Generates personalized course recommendations, platform credentials,
 * and high-affinity jobs & internships based on the candidate's extracted profile and skill gaps.
 */

import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { CANDIDATE_OPPORTUNITIES } from "@/lib/personalization/engine"
import type {
  StructuredResumeData,
  ResumeQualityReport,
  ResumeRecommendations,
  CourseRecommendation,
  CertificateRecommendation,
  OpportunityRecommendation,
} from "./types"

// Prestige Institutional Certifications (issued jointly by Gravit Systems and ASCI Academy)
const PLATFORM_CERTIFICATIONS: {
  id: string
  title: string
  issuer: string
  trajectory: string
  targetRoles: string[]
  skillsValidated: string[]
  actionHref: string
}[] = [
  {
    id: "cert-ai-agentic",
    title: "ASCI Certified Autonomous AI & Agentic Systems Engineer",
    issuer: "ASCI Academy · Gravit Systems",
    trajectory: "AI & Machine Learning",
    targetRoles: ["AI Engineer", "LLM Systems Architect", "Machine Learning Engineer"],
    skillsValidated: ["PyTorch", "LangChain", "Vector Embeddings", "RAG", "Multi-Agent Workflows"],
    actionHref: "/certificates",
  },
  {
    id: "cert-dist-sys",
    title: "ASCI Certified Distributed Systems Architect",
    issuer: "ASCI Academy · Gravit Systems",
    trajectory: "Distributed Systems & Backend",
    targetRoles: ["Software Engineer", "Backend Developer", "Distributed Systems Engineer"],
    skillsValidated: ["Go", "Distributed Consensus", "Docker", "Kubernetes", "gRPC", "Kafka"],
    actionHref: "/certificates",
  },
  {
    id: "cert-fullstack",
    title: "ASCI Certified Full-Stack Web Architect",
    issuer: "ASCI Academy · Gravit Systems",
    targetRoles: ["Full Stack Developer", "Frontend Engineer", "Web Architect"],
    trajectory: "Full-Stack Web Development",
    skillsValidated: ["TypeScript", "Next.js", "React", "PostgreSQL", "Tailwind CSS", "Server Actions"],
    actionHref: "/certificates",
  },
  {
    id: "cert-cloud-devops",
    title: "ASCI Certified Cloud Infrastructure & DevOps Specialist",
    issuer: "ASCI Academy · Gravit Systems",
    trajectory: "DevOps & Cloud",
    targetRoles: ["DevOps Engineer", "Cloud Architect", "Site Reliability Engineer"],
    skillsValidated: ["Terraform", "AWS", "Kubernetes", "CI/CD Pipelines", "Prometheus", "Linux"],
    actionHref: "/certificates",
  },
  {
    id: "cert-dsa-mastery",
    title: "ASCI Certified Algorithmic Problem Solver & Systems Fellow",
    issuer: "ASCI Academy · Gravit Systems",
    trajectory: "Core Computer Science",
    targetRoles: ["Software Engineer", "Systems Engineer", "Core CS Fellow"],
    skillsValidated: ["Data Structures", "Algorithms", "System Design", "Asymptotic Analysis"],
    actionHref: "/certificates",
  },
]

/**
 * Generates comprehensive personalized recommendations
 */
export function generateResumeRecommendations(
  profile: StructuredResumeData,
  qualityReport: ResumeQualityReport
): ResumeRecommendations {
  // 1. Gather all candidate skills into normalized set
  const allCandidateSkills = new Set<string>([
    ...profile.skills.languages.map((s) => s.toLowerCase()),
    ...profile.skills.frameworks.map((s) => s.toLowerCase()),
    ...profile.skills.databases.map((s) => s.toLowerCase()),
    ...profile.skills.cloud.map((s) => s.toLowerCase()),
    ...profile.skills.devops.map((s) => s.toLowerCase()),
    ...profile.skills.ai_ml.map((s) => s.toLowerCase()),
    ...profile.skills.tools.map((s) => s.toLowerCase()),
    ...profile.skills.soft_skills.map((s) => s.toLowerCase()),
  ])

  const hasSkill = (skill: string): boolean => {
    const lower = skill.toLowerCase()
    if (allCandidateSkills.has(lower)) return true
    for (const s of allCandidateSkills) {
      if (s.includes(lower) || lower.includes(s)) return true
    }
    return false
  }

  // 2. Identify candidate career trajectory
  const aiScore =
    profile.skills.ai_ml.length * 3 +
    (hasSkill("python") ? 2 : 0) +
    (hasSkill("pytorch") ? 3 : 0)

  const systemsScore =
    (hasSkill("go") || hasSkill("golang") ? 3 : 0) +
    (hasSkill("rust") ? 3 : 0) +
    (hasSkill("c++") ? 2 : 0) +
    profile.skills.devops.length * 1.5 +
    profile.skills.databases.length * 1.5

  const webScore =
    (hasSkill("react") ? 2 : 0) +
    (hasSkill("next.js") ? 3 : 0) +
    (hasSkill("typescript") ? 2 : 0) +
    (hasSkill("javascript") ? 2 : 0) +
    (hasSkill("html") || hasSkill("css") ? 1 : 0)

  let trajectory = "Software Systems & Architecture"
  if (aiScore >= systemsScore && aiScore >= webScore && aiScore >= 3) {
    trajectory = "AI & Autonomous Systems Engineering"
  } else if (systemsScore >= aiScore && systemsScore >= webScore && systemsScore >= 3) {
    trajectory = "High-Performance Distributed Systems & Backend"
  } else if (webScore >= 3) {
    trajectory = "Full-Stack Web Architecture & Cloud Applications"
  } else if (profile.personal.headline) {
    trajectory = profile.personal.headline
  }

  // 3. Detect primary skill gaps
  const skillGaps: string[] = []

  if (trajectory.includes("AI")) {
    if (!hasSkill("rag")) skillGaps.push("Enterprise RAG & Vector Embeddings")
    if (!hasSkill("langchain") && !hasSkill("transformers")) skillGaps.push("LangChain & Multi-Agent Orchestration")
    if (!hasSkill("pytorch")) skillGaps.push("Deep Learning & PyTorch Foundations")
    if (!hasSkill("docker")) skillGaps.push("Containerized MLOps & Model Serving")
  } else if (trajectory.includes("Distributed") || trajectory.includes("Backend")) {
    if (!hasSkill("kubernetes") && !hasSkill("k8s")) skillGaps.push("Kubernetes Cluster Orchestration")
    if (!hasSkill("raft") && !hasSkill("grpc")) skillGaps.push("Raft Consensus & High-Throughput gRPC")
    if (!hasSkill("redis") && !hasSkill("kafka")) skillGaps.push("Distributed Caching & Partitioned Streaming")
    if (!hasSkill("terraform")) skillGaps.push("Infrastructure as Code (Terraform)")
  } else if (trajectory.includes("Full-Stack") || trajectory.includes("Web")) {
    if (!hasSkill("next.js")) skillGaps.push("Next.js App Router & Server Actions")
    if (!hasSkill("typescript")) skillGaps.push("Advanced TypeScript Architecture")
    if (!hasSkill("postgresql") && !hasSkill("postgres")) skillGaps.push("Relational Schema Modeling (PostgreSQL)")
    if (!hasSkill("tailwind")) skillGaps.push("Design Tokens & Tailwind CSS")
  } else {
    if (!hasSkill("system design")) skillGaps.push("Large-Scale Distributed System Design")
    if (!hasSkill("docker")) skillGaps.push("Containerization & Microservices")
    if (!hasSkill("algorithms")) skillGaps.push("Asymptotic Problem Solving (DSA)")
  }

  // Always ensure at least 2 clear actionable gaps / cutting-edge growth horizons
  if (skillGaps.length < 2) {
    if (!hasSkill("ebpf")) skillGaps.push("Linux Kernel Telemetry & eBPF Performance")
    if (!hasSkill("crdt")) skillGaps.push("Real-Time Conflict-Free Replicated Data Types (CRDTs)")
    if (!hasSkill("fine-tuning") && !hasSkill("lora")) skillGaps.push("LLM Fine-Tuning & Quantization (LoRA / QLoRA)")
    if (!hasSkill("zero-knowledge")) skillGaps.push("Zero-Knowledge & Decentralized Consensus Architecture")
  }

  if (skillGaps.length === 0) {
    skillGaps.push(
      "Autonomous Multi-Agent Swarms & Tool Execution",
      "Zero-Copy High-Throughput Binary Serialization"
    )
  }

  // 4. Match Curriculum Courses from website
  const recommendedCourses: CourseRecommendation[] = []

  // Check all available CURRICULUM_COURSES
  for (const course of CURRICULUM_COURSES) {
    let matchPriority = 0
    let gapFilled = ""

    const toolsMatch = course.tools.filter((t) => !hasSkill(t))
    const relevantGaps = skillGaps.filter(
      (gap) =>
        gap.toLowerCase().includes(course.category.toLowerCase()) ||
        course.tools.some((t) => gap.toLowerCase().includes(t.toLowerCase())) ||
        course.title.toLowerCase().includes(gap.toLowerCase())
    )

    if (relevantGaps.length > 0) {
      matchPriority += 40
      gapFilled = relevantGaps[0]
    }

    if (toolsMatch.length > 0 && toolsMatch.length < course.tools.length) {
      // Candidate has prerequisites but lacks advanced tools in this course
      matchPriority += 30
      if (!gapFilled) gapFilled = toolsMatch.join(", ")
    }

    if (course.category === "AI & ML" && trajectory.includes("AI")) matchPriority += 25
    if ((course.category === "Backend" || course.category === "Programming") && trajectory.includes("Distributed")) matchPriority += 25
    if (course.category === "Web Development" && trajectory.includes("Full-Stack")) matchPriority += 25

    if (matchPriority >= 25) {
      recommendedCourses.push({
        id: course.id,
        title: course.title,
        slug: course.slug,
        category: course.category,
        level: course.level,
        duration: `${course.weeks} · ${course.duration_hours}h`,
        skillsCovered: course.tools,
        matchReason: gapFilled
          ? `Bridges your detected gap in ${gapFilled} for ${trajectory}`
          : `Expands your technical versatility across ${course.tools.slice(0, 3).join(", ")}`,
        gapFilled: gapFilled || course.tools[0] || "Core Competency",
        actionHref: `/courses/${course.slug}/learn`,
      })
    }
  }

  // Fallback defaults if filter was too restrictive
  if (recommendedCourses.length === 0) {
    const fallbackCourse = CURRICULUM_COURSES[0]
    if (fallbackCourse) {
      recommendedCourses.push({
        id: fallbackCourse.id,
        title: fallbackCourse.title,
        slug: fallbackCourse.slug,
        category: fallbackCourse.category,
        level: fallbackCourse.level,
        duration: `${fallbackCourse.weeks} · ${fallbackCourse.duration_hours}h`,
        skillsCovered: fallbackCourse.tools,
        matchReason: `High-impact foundation for modern engineering`,
        gapFilled: fallbackCourse.tools[0],
        actionHref: `/courses/${fallbackCourse.slug}/learn`,
      })
    }
  }

  // Deduplicate and take top 4 courses
  const uniqueCourses = Array.from(new Map(recommendedCourses.map((c) => [c.slug, c])).values()).slice(0, 4)

  // 5. Match Certifications
  const matchedCertifications: CertificateRecommendation[] = PLATFORM_CERTIFICATIONS.map((cert) => {
    let score = 75
    if (trajectory.toLowerCase().includes(cert.trajectory.toLowerCase())) {
      score = 94
    } else {
      const validatedOverlap = cert.skillsValidated.filter((s) => hasSkill(s)).length
      score = Math.min(92, 70 + validatedOverlap * 6)
    }

    return {
      id: cert.id,
      title: cert.title,
      issuer: cert.issuer,
      targetRoles: cert.targetRoles,
      matchScore: score,
      matchReason: `Validates institutional proficiency across ${cert.skillsValidated.slice(0, 3).join(", ")} on-chain.`,
      skillsValidated: cert.skillsValidated,
      actionHref: cert.actionHref,
    }
  })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3)

  // 6. Match Jobs and Internships from CANDIDATE_OPPORTUNITIES
  const allJobs = CANDIDATE_OPPORTUNITIES.filter((o) => o.category === "jobs")
  const allInternships = CANDIDATE_OPPORTUNITIES.filter((o) => o.category === "internships")

  const scoreOpportunity = (opp: (typeof CANDIDATE_OPPORTUNITIES)[0]): OpportunityRecommendation => {
    const req = opp.requiredSkills || []
    const matched = req.filter((s) => hasSkill(s))
    const missing = req.filter((s) => !hasSkill(s))

    const ratio = req.length > 0 ? matched.length / req.length : 0.6
    let score = Math.round(ratio * 40 + 50)
    if (profile.experience.length > 0) score += 5
    if (profile.projects.length > 0) score += 5
    score = Math.min(96, Math.max(55, score))

    const reason =
      matched.length > 0
        ? `Strong ${score}% match: your proficiency in ${matched.slice(0, 2).join(", ")} aligns directly with ${opp.organization}'s stack.`
        : `Matches your trajectory towards ${opp.title}. Bridges well with recommended coursework.`

    return {
      id: opp.id,
      title: opp.title,
      organization: opp.organization,
      type: opp.category === "internships" ? "Internship" : "Job",
      location: opp.location || "Bengaluru · Remote",
      matchScore: score,
      matchReason: reason,
      requiredSkills: req,
      matchedSkills: matched,
      missingSkills: missing,
      deadline: opp.deadline,
      actionHref: opp.actionHref || `/discover?id=${opp.id}`,
      actionLabel: opp.actionLabel || "Apply via ASCI Fast-Track",
    }
  }

  const scoredJobs = allJobs.map(scoreOpportunity).sort((a, b) => b.matchScore - a.matchScore).slice(0, 4)
  const scoredInternships = allInternships.map(scoreOpportunity).sort((a, b) => b.matchScore - a.matchScore).slice(0, 4)

  return {
    targetCareerTrajectory: trajectory,
    primarySkillGaps: skillGaps,
    courses: uniqueCourses,
    certifications: matchedCertifications,
    jobs: scoredJobs,
    internships: scoredInternships,
  }
}
