import {
  StudentProfileData,
  StudentEducationItem,
  StudentExperienceItem,
  StudentResumeItem,
  StudentSocialLinks,
  SkillEvidenceItem,
  ProfileActivityItem,
} from "@/components/profile/student-profile-view"
import { extractFirstName } from "@/lib/user-utils"

// ==========================================
// SHOWCASE / SAMPLE DATA FOR DEMO & TESTING
// ==========================================

const SHOWCASE_COURSES = [
  {
    id: "python",
    title: "Python Programming",
    category: "Programming",
    brand: "python",
    completedDate: "Sep 2026",
    lessonsCount: 24,
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    category: "DSA",
    brand: "algorithm",
    completedDate: "Aug 2026",
    lessonsCount: 32,
  },
]

const SHOWCASE_PROJECTS = [
  {
    id: "proj-job-portal",
    slug: "build-a-job-portal",
    title: "Build a Job Portal",
    description:
      "Engineered a high-performance opportunity discovery platform with full-text search, multi-faceted filtering, and responsive applicant tracking.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    difficulty: "Intermediate",
    estimatedHours: "4–6 hours",
    demoUrl: "https://job-portal-demo.asci.academy",
    repoUrl: "https://github.com/alexcarter/asci-job-portal",
    latencyMetrics: "<90ms p95 query latency",
    completedDate: "Completed Sep 2026",
  },
  {
    id: "proj-rag-knowledge-assistant",
    slug: "proj-rag-knowledge-assistant",
    title: "RAG Knowledge Assistant",
    description:
      "Engineered an enterprise RAG assistant with FastAPI, LangChain, and Qdrant. Handles chunking, dense vector retrieval, and reranking under high concurrency.",
    technologies: ["Python", "FastAPI", "Vector DBs", "Docker", "PyTorch"],
    difficulty: "Advanced",
    estimatedHours: "6–8 hours",
    demoUrl: "https://rag-demo.asci.academy",
    repoUrl: "https://github.com/alexcarter/rag-knowledge-assistant",
    latencyMetrics: "<120ms p95 latency on 50,000 chunks",
    completedDate: "Completed Sep 2026",
  },
  {
    id: "proj-kv-store",
    slug: "distributed-key-value-store",
    title: "Distributed Key-Value Store with Raft",
    description:
      "Built a linearizable, fault-tolerant consensus-backed distributed KV store featuring heartbeats, leader elections, and log compaction.",
    technologies: ["Go", "Docker", "Raft"],
    difficulty: "Advanced",
    estimatedHours: "8–12 hours",
    demoUrl: "https://kv-store-demo.asci.academy",
    repoUrl: "https://github.com/alexcarter/distributed-raft-kv",
    latencyMetrics: "25,000+ RPS throughput with zero split-brain",
    completedDate: "Completed Aug 2026",
  },
  {
    id: "proj-api-gateway",
    slug: "high-throughput-api-gateway",
    title: "High-Throughput API Gateway",
    description:
      "Designed an asynchronous token-bucket rate limiter and reverse proxy handling 25,000+ RPS with sub-millisecond tail latency.",
    technologies: ["Rust", "Redis", "Kafka"],
    difficulty: "Advanced",
    estimatedHours: "10–14 hours",
    demoUrl: "https://api-gateway-demo.asci.academy",
    repoUrl: "https://github.com/alexcarter/rust-api-gateway",
    latencyMetrics: "<2ms tail latency at 25k RPS",
    completedDate: "Completed Jul 2026",
  },
]

const SHOWCASE_CERTIFICATES = [
  {
    id: "cert-python",
    certId: "ASCI-PY-2026-904",
    title: "ASCI Certified Python Specialist",
    issuer: "ASCI Academy",
    issueDate: "September 2026",
    verified: true,
    verificationUrl: "/verify/ASCI-PY-2026-904",
    skillsVerified: ["Python", "AsyncIO", "OOP", "PEP-8"],
  },
  {
    id: "cert-systems",
    certId: "ASCI-SYS-2026-112",
    title: "ASCI Systems Architect Credential",
    issuer: "ASCI Academy & Industry Council",
    issueDate: "August 2026",
    verified: true,
    verificationUrl: "/verify/ASCI-SYS-2026-112",
    skillsVerified: ["Distributed Systems", "Docker", "Concurrency"],
  },
  {
    id: "cert-ai",
    certId: "ASCI-AI-2026-441",
    title: "Neural Architecture & Large Language Models",
    issuer: "ASCI Academy & Cloud Partner",
    issueDate: "September 2026",
    verified: true,
    verificationUrl: "/verify/ASCI-AI-2026-441",
    skillsVerified: ["PyTorch", "Transformers", "Vector Search"],
  },
]

const SHOWCASE_ACHIEVEMENTS = [
  {
    id: "ach-1",
    title: "Deployed First Production Microservice",
    description: "Engineered asynchronous FastAPI service with Docker and verified health checks under concurrent load.",
    category: "Engineering Milestone",
    date: "Sep 2026",
    proofBasis: "Verified live deployment at rag-demo.asci.academy",
  },
  {
    id: "ach-2",
    title: "Published Public Open Source Repository",
    description: "Shipped production RAG Knowledge Assistant with 100+ tests and GitHub Actions CI pipeline.",
    category: "Open Source",
    date: "Sep 2026",
    proofBasis: "47 verified commits and public repo link",
  },
  {
    id: "ach-3",
    title: "Passed Technical System Design Benchmark",
    description: "Scored 94% on Distributed Inference & Memory Optimization in proctored assessment.",
    category: "Academic Rigor",
    date: "Aug 2026",
    proofBasis: "Official assessment report · Top 5% percentile",
  },
  {
    id: "ach-4",
    title: "First Stage-3 Interview Milestone",
    description: "Shortlisted for Acme Labs AI Systems Round 2 following verified technical screen.",
    category: "Career Milestone",
    date: "Aug 2026",
    proofBasis: "Verified application tracker schedule record",
  },
]

const SHOWCASE_COMPETITIONS = [
  {
    id: "comp-1",
    title: "ASCI National Algorithm Sprint",
    host: "Google Developer Groups & ASCI",
    rank: "Rank 42 / 1,200",
    date: "Sep 2026",
    category: "Algorithmic Sprint",
  },
  {
    id: "comp-2",
    title: "Razorpay High-Throughput Sprint",
    host: "Razorpay Engineering",
    rank: "Finalist",
    date: "Aug 2026",
    category: "Systems Hackathon",
  },
]

const SHOWCASE_SKILLS = [
  "Python",
  "FastAPI",
  "Vector Databases",
  "PyTorch",
  "Docker",
  "PostgreSQL",
  "TypeScript",
  "Git",
  "Algorithms",
  "System Design",
]

const SHOWCASE_DETAILED_SKILLS: SkillEvidenceItem[] = [
  {
    skill: "Python",
    evidence: "Built asynchronous FastAPI microservice with streaming responses and pgvector cosine search",
    projects: ["RAG Knowledge Assistant", "Multimodal Agent"],
    practice: "32 DSA & System Drills · 100% test accuracy on LeetCode Medium/Hard",
    assessment: "Score 94% · Top 5% in AI Systems Benchmark",
    confidence: "Mastered",
  },
  {
    skill: "FastAPI",
    evidence: "Designed async REST & WebSocket endpoints handling batch tokenized queries with sub-100ms latency",
    projects: ["RAG Knowledge Assistant"],
    practice: "15 Backend API Scenarios & Middleware Tests",
    assessment: "Score 91% · Advanced Backend Architecture",
    confidence: "Advanced",
  },
  {
    skill: "Vector Databases",
    evidence: "Configured pgvector and Qdrant collections with HNSW indexing and metadata filtering for semantic retrieval",
    projects: ["RAG Knowledge Assistant"],
    practice: "12 Vector Indexing & Search Latency Drills",
    assessment: "Score 89% · Vector Search & Retrieval Systems",
    confidence: "Advanced",
  },
  {
    skill: "PyTorch",
    evidence: "Implemented tensor manipulation, fine-tuning scripts, and inference pipeline optimization",
    projects: ["Multimodal Agent"],
    practice: "18 Deep Learning & Model Evaluation Labs",
    assessment: "Score 88% · Neural Network Fundamentals",
    confidence: "Advanced",
  },
  {
    skill: "Docker",
    evidence: "Multi-stage containerization with non-root user, slim base images, and live health checks",
    projects: ["RAG Knowledge Assistant", "Distributed Key-Value Store with Raft"],
    practice: "10 Container Security & Multi-stage Build Drills",
    assessment: "Score 86% · DevOps & Containerization",
    confidence: "Proficient",
  },
  {
    skill: "PostgreSQL",
    evidence: "Schema design, connection pooling, indexing, and transactional integrity guarantees",
    projects: ["Build a Job Portal", "RAG Knowledge Assistant"],
    practice: "20 Advanced SQL Query & Optimization Drills",
    assessment: "Score 92% · Database Engineering",
    confidence: "Mastered",
  },
  {
    skill: "TypeScript",
    evidence: "Type-safe interfaces, generics, async pipeline error handling, and React 19 hooks",
    projects: ["Build a Job Portal"],
    practice: "25 Modern TypeScript & Type System Exercises",
    assessment: "Score 90% · Advanced TypeScript",
    confidence: "Mastered",
  },
  {
    skill: "Git",
    evidence: "Clean commit discipline, interactive rebase, semantic versioning, and GitHub Actions CI",
    projects: ["RAG Knowledge Assistant", "Build a Job Portal"],
    practice: "47 Verified Commits in last 30 days",
    assessment: "Verified Commit Hygiene",
    confidence: "Mastered",
  },
]

const SHOWCASE_ACTIVITY: ProfileActivityItem[] = [
  {
    id: "act-1",
    category: "Learning",
    title: "Completed Module 4: Vector Retrieval & HNSW Indexing in RAG Course",
    description: "Finished 6 technical lessons on dense vector embeddings and hierarchical navigable small world graphs.",
    date: "Today",
    evidenceTag: "✓ Verified Coursework",
  },
  {
    id: "act-2",
    category: "Practice",
    title: "Solved 'Two Sum' and 'Sliding Window Maximum' in Python",
    description: "Passed all 42 hidden test cases with 0ms runtime overhead and optimal O(N) auxiliary space.",
    date: "Yesterday",
    evidenceTag: "✓ Verified Test Run",
  },
  {
    id: "act-3",
    category: "Projects",
    title: "Merged PR #14: Docker multi-stage build & deployed live demo",
    description: "Added automated container health check and verified live deployment at rag-demo.asci.academy.",
    date: "2 days ago",
    evidenceTag: "✓ Verified Deployment",
  },
  {
    id: "act-4",
    category: "Career",
    title: "Scheduled Round 2 Technical Interview with Acme Labs",
    description: "Confirmed technical panel screen on Systems & ML Architecture for Sep 28 with Staff ML Engineer.",
    date: "3 days ago",
    evidenceTag: "✓ Verified Interview",
  },
  {
    id: "act-5",
    category: "Learning",
    title: "Completed Lesson: KV Cache Memory Management in LLMs",
    description: "Mastered paged attention, token kv-pair allocation, and memory reduction techniques.",
    date: "4 days ago",
    evidenceTag: "✓ Verified Lesson",
  },
  {
    id: "act-6",
    category: "Practice",
    title: "Completed 3 Targeted Drills on Hash Maps and Heaps",
    description: "Achieved 100% first-attempt submission accuracy on Medium difficulty challenges.",
    date: "5 days ago",
    evidenceTag: "✓ 100% Accuracy",
  },
  {
    id: "act-7",
    category: "Projects",
    title: "Committed latency benchmark (<120ms p95 on 50k chunks) to RAG Assistant",
    description: "Documented p95 and p99 query latency benchmarks under 100 concurrent simulated queries.",
    date: "6 days ago",
    evidenceTag: "✓ Verified Benchmark",
  },
  {
    id: "act-8",
    category: "Career",
    title: "Tailored resume alignment for AI Engineer target role",
    description: "Synchronized verified project metrics to generate ATS-aligned resume version 2.4.",
    date: "1 week ago",
    evidenceTag: "✓ Verified ATS Match",
  },
]

const SHOWCASE_EDUCATION: StudentEducationItem[] = [
  {
    id: "edu-1",
    institution: "Indian Institute of Information Technology",
    degree: "B.Tech in Computer Science & Engineering",
    fieldOfStudy: "Distributed Systems & Machine Intelligence",
    startYear: "2023",
    endYear: "2027",
    grade: "9.2 CGPA",
    activities: "ACM Systems Chapter Chair · Lead Architect at ASCI Research Lab",
  },
]

const SHOWCASE_EXPERIENCE: StudentExperienceItem[] = [
  {
    id: "exp-1",
    title: "Systems Engineering Fellow",
    company: "ASCI Open Kernel Lab",
    location: "Bengaluru, India (Remote)",
    type: "Research",
    startDate: "Jun 2026",
    endDate: "Aug 2026",
    current: false,
    description:
      "Engineered an asynchronous token-bucket rate limiter and optimized concurrent Raft heartbeat dispatcher in Go with sub-2ms latency.",
    skills: ["Go", "Raft", "Docker", "Linux"],
  },
  {
    id: "exp-2",
    title: "Backend Engineering Intern",
    company: "Acme Labs",
    location: "Bengaluru, India",
    type: "Internship",
    startDate: "Jan 2026",
    endDate: "May 2026",
    current: false,
    description:
      "Architected high-throughput REST APIs in FastAPI, deployed Qdrant vector retrieval service, and authored 40+ automated integration tests.",
    skills: ["Python", "FastAPI", "PostgreSQL", "Vector DBs"],
  },
]

const SHOWCASE_RESUME = (name: string): StudentResumeItem => ({
  fileName: `${name.replace(/\s+/g, "_")}_Resume_2026.pdf`,
  fileSize: "184 KB",
  lastUpdated: "Sep 2026",
  atsScore: 92,
  url: "/resumes/alex-carter-systems-engineer.pdf",
})

// ==========================================
// PROFILE RESOLUTION LOGIC
// ==========================================

export function resolveStudentProfile(
  profile: any,
  user?: any,
  gamificationStats?: any,
  enrollments?: any[],
  userCertificates?: any[]
): StudentProfileData {
  const isShowcase = !user && (!profile || profile?.username === "alexcarter" || profile?.is_demo === true)

  const username =
    profile?.username ||
    user?.email?.split("@")[0]?.toLowerCase().replace(/[^a-z0-9_]/g, "") ||
    (isShowcase ? "alexcarter" : "scholar")

  const name =
    profile?.name ||
    (isShowcase ? "Alex Carter" : extractFirstName(profile, user?.user_metadata, user?.email) || "Scholar")

  const bio =
    profile?.bio ??
    (isShowcase
      ? "Computer science scholar focused on high-throughput distributed systems, asymptotic algorithms, and modern web architecture."
      : "")

  // Extract headline from bio or explicit headline
  const headline =
    profile?.headline ||
    (bio && bio.includes("—") ? bio.split("—")[0].trim() : bio) ||
    (isShowcase ? "Full-Stack & Systems Engineer · Computer Science Scholar @ ASCI" : "Scholar @ ASCI")

  // Completed courses: strictly derived from verified 100% completions
  const completedFromEnrollments = (enrollments || [])
    .filter((e: any) => e.progressPercent === 100 || e.status === "completed")
    .map((e: any) => ({
      id: e.courseId || e.id || e.slug || "course",
      title: e.title || "Course",
      category: e.category || "Engineering",
      brand: (e.slug || "").toLowerCase().includes("python") ? "python" : "algorithm",
      completedDate:
        e.completedDate ||
        (e.completedAt
          ? new Date(e.completedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
          : "Completed"),
      lessonsCount: e.totalLessons || e.lessonsCount || 24,
    }))

  const completedCourses =
    enrollments !== undefined
      ? completedFromEnrollments
      : isShowcase
      ? SHOWCASE_COURSES
      : completedFromEnrollments

  // In-progress courses: active enrolled courses with progress < 100%
  const inProgressCourses = (enrollments || [])
    .filter((e: any) => e.progressPercent !== 100 && e.status !== "completed")
    .map((e: any) => ({
      id: e.courseId || e.id || e.slug || "course",
      title: e.title || "Course",
      brand: (e.slug || "").toLowerCase().includes("python") ? "python" : "algorithm",
      progressPercent: e.progressPercent || 0,
      lessonInfo: `${e.completedLessons || 0}/${e.totalLessons || 0} lessons`,
    }))

  // Projects
  const projects =
    Array.isArray(profile?.projects) && profile.projects.length > 0
      ? profile.projects
      : isShowcase
      ? SHOWCASE_PROJECTS
      : []

  // Verified Certificates: mapped from real DB credentials
  const mappedUserCertificates = (userCertificates || []).map((c: any) => ({
    id: c.id,
    certId: c.certificate_id || c.id,
    title: c.course_title || "ASCI Accredited Credential",
    issuer: c.issuer_name || "ASCI Academy & Industry Council",
    issueDate: c.issued_at
      ? new Date(c.issued_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })
      : "Issued",
    verified: true,
    verificationUrl: `/verify/${c.certificate_id || c.id}`,
    skillsVerified: Array.isArray(c.skills) && c.skills.length > 0 ? c.skills : ["Software Engineering"],
  }))

  const certificates =
    userCertificates !== undefined
      ? mappedUserCertificates
      : isShowcase
      ? SHOWCASE_CERTIFICATES
      : mappedUserCertificates

  // Achievements
  let achievements = SHOWCASE_ACHIEVEMENTS
  if (!isShowcase) {
    if (Array.isArray(profile?.achievements) && profile.achievements.length > 0) {
      achievements = profile.achievements
    } else {
      const derived: any[] = []
      completedCourses.forEach((c: any, idx: number) => {
        derived.push({
          id: `ach-course-${c.id || idx}`,
          title: `Completed ${c.title}`,
          description: `Finished curriculum coursework with 100% verified mastery.`,
          category: "Academic Rigor",
          date: c.completedDate || "Recent",
          proofBasis: `Verified transcript record in ${c.title}`,
        })
      })
      certificates.forEach((cert: any, idx: number) => {
        derived.push({
          id: `ach-cert-${cert.id || idx}`,
          title: `Earned ${cert.title}`,
          description: `Awarded accredited credential with verification ID ${cert.certId}.`,
          category: "Career Milestone",
          date: cert.issueDate,
          proofBasis: `Cryptographically verified at ${cert.verificationUrl}`,
        })
      })
      achievements = derived
    }
  }

  // Competitions
  const competitions =
    Array.isArray(profile?.competitions) && profile.competitions.length > 0
      ? profile.competitions
      : isShowcase
      ? SHOWCASE_COMPETITIONS
      : []

  // Skills
  const skills =
    Array.isArray(profile?.skills) && profile.skills.length > 0
      ? profile.skills
      : isShowcase
      ? SHOWCASE_SKILLS
      : []

  // Evidence-based detailed skills
  let detailedSkills = SHOWCASE_DETAILED_SKILLS
  if (!isShowcase) {
    if (Array.isArray(profile?.detailedSkills) && profile.detailedSkills.length > 0) {
      detailedSkills = profile.detailedSkills
    } else if (skills.length > 0) {
      detailedSkills = skills.map((skillName: string) => ({
        skill: skillName,
        evidence: `Demonstrated technical capability in ${skillName} through verified ASCI coursework and hands-on practice.`,
        projects: completedCourses.map((c: any) => c.title).slice(0, 2),
        practice: "Verified coursework and practice drills",
        assessment: "Verified Coursework Assessment",
        confidence: "Proficient" as const,
      }))
    } else {
      detailedSkills = []
    }
  }

  // Chronological activity
  let activity = SHOWCASE_ACTIVITY
  if (!isShowcase) {
    if (Array.isArray(profile?.activity) && profile.activity.length > 0) {
      activity = profile.activity
    } else {
      const derived: ProfileActivityItem[] = []
      completedCourses.forEach((c: any, idx: number) => {
        derived.push({
          id: `act-course-${c.id || idx}`,
          category: "Learning",
          title: `Completed Course: ${c.title}`,
          description: `Completed 100% of curriculum coursework with verified mastery.`,
          date: c.completedDate || "Recent",
          evidenceTag: "✓ Verified Transcript",
        })
      })
      certificates.forEach((cert: any, idx: number) => {
        derived.push({
          id: `act-cert-${cert.id || idx}`,
          category: "Career",
          title: `Earned Accredited Credential: ${cert.title}`,
          description: `Issued credential ID ${cert.certId} with cryptographic verification.`,
          date: cert.issueDate,
          evidenceTag: "✓ Accredited Credential",
          actionHref: cert.verificationUrl,
        })
      })
      activity = derived
    }
  }

  // Education & Experience
  const education: StudentEducationItem[] =
    Array.isArray(profile?.education) && profile.education.length > 0
      ? profile.education
      : isShowcase
      ? SHOWCASE_EDUCATION
      : []

  const experience: StudentExperienceItem[] =
    Array.isArray(profile?.experience) && profile.experience.length > 0
      ? profile.experience
      : isShowcase
      ? SHOWCASE_EXPERIENCE
      : []

  // Resume
  const resume: StudentResumeItem | undefined =
    profile?.resume || (isShowcase ? SHOWCASE_RESUME(name) : undefined)

  // Links
  const links: StudentSocialLinks = {
    github: profile?.github_url || (isShowcase ? "https://github.com/alexcarter" : ""),
    portfolio: profile?.portfolio_url || (isShowcase ? "https://alexcarter.dev/portfolio" : ""),
    linkedin: profile?.linkedin_url || (isShowcase ? "https://linkedin.com/in/alexcarter" : ""),
    twitter: profile?.twitter_url || (isShowcase ? "https://x.com/alexcarter_dev" : ""),
    website: profile?.website_url || (isShowcase ? "https://alexcarter.dev" : ""),
  }

  // XP, streak, rank
  const xp =
    typeof gamificationStats?.totalXp === "number"
      ? gamificationStats.totalXp
      : typeof profile?.xp === "number"
      ? profile.xp
      : isShowcase
      ? 2840
      : 0

  const streak_count =
    typeof gamificationStats?.streakDays === "number"
      ? gamificationStats.streakDays
      : typeof gamificationStats?.streakCount === "number"
      ? gamificationStats.streakCount
      : typeof profile?.streak_count === "number"
      ? profile.streak_count
      : typeof profile?.streak === "number"
      ? profile.streak
      : isShowcase
      ? 18
      : 0

  const rank = profile?.rank || gamificationStats?.rank || (isShowcase ? "Senior Scholar" : "Scholar")

  // Profile completion calculation
  let profile_completion = profile?.profile_completion
  if (typeof profile_completion !== "number") {
    if (isShowcase) {
      profile_completion = 85
    } else {
      let score = 20
      if (bio && bio.length > 10) score += 15
      if (links.github) score += 15
      if (skills.length >= 3) score += 15
      if (projects.length >= 1) score += 15
      if (completedCourses.length >= 1 || certificates.length >= 1) score += 10
      if (resume) score += 10
      profile_completion = Math.min(score, 100)
    }
  }

  return {
    id: profile?.id || user?.id,
    username,
    name,
    headline,
    bio,
    avatar_url: profile?.avatar_url || user?.user_metadata?.avatar_url || null,
    rank,
    xp,
    streak_count,
    career_goal: profile?.career_goal || (isShowcase ? "AI Engineer" : "Software Engineer"),
    current_path: profile?.current_path || (isShowcase ? "AI & Systems Engineering Track" : "Engineering Track"),
    profile_completion,
    github_url: links.github,
    portfolio_url: links.portfolio,
    asci_profile_url: profile?.asci_profile_url || `https://asci.academy/u/${username}`,
    skills,
    detailedSkills,
    activity,
    completedCourses,
    inProgressCourses,
    projects,
    certificates,
    achievements,
    competitions,
    education,
    experience,
    resume,
    links,
  }
}
