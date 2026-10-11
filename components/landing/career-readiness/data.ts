import { CareerStage, CareerFeature, PreparedCandidateData } from "./types"

/**
 * The 8-Stage Career Journey
 * LEARN → PRACTICE → BUILD → SHOWCASE → PREPARE → APPLY → INTERVIEW → OPPORTUNITY
 */
export const CAREER_STAGES: CareerStage[] = [
  {
    id: "stage-learn",
    stepNumber: 1,
    name: "LEARN",
    headline: "First-Principles Conceptual Understanding",
    explanation: "Master the mental models behind distributed systems, concurrency, memory layout, and modern frameworks rather than passive video consumption.",
    deliverable: "Grounded conceptual foundation across algorithms, systems, and modern web architectures.",
    activationKey: "learning",
  },
  {
    id: "stage-practice",
    stepNumber: 2,
    name: "PRACTICE",
    headline: "Reflexive Problem Solving & Algorithmic Rigor",
    explanation: "Solve curated DSA problems with strict sub-millisecond execution telemetry, time-space invariants, and staff-engineer Socratic feedback.",
    deliverable: "474+ benchmarked algorithmic solutions with optimal O(N) or O(N log N) space-time guarantees.",
    activationKey: "learning",
  },
  {
    id: "stage-build",
    stepNumber: 3,
    name: "BUILD",
    headline: "Production-Grade Engineering Blueprints",
    explanation: "Ditch toy todo apps. Engineer full-stack applications with database migrations, background workers, authentication, and Docker containers.",
    deliverable: "Multi-tenant SaaS, distributed rate-limiters, and autonomous RAG search applications.",
    activationKey: "project",
  },
  {
    id: "stage-showcase",
    stepNumber: 4,
    name: "SHOWCASE",
    headline: "Public Proof-of-Work Repositories & Case Studies",
    explanation: "Publish production GitHub repositories with comprehensive READMEs, Mermaid architectural diagrams, automated CI/CD, and live demo URLs.",
    deliverable: "Personal developer portfolio domain with audited 100/100 Lighthouse performance and architectural teardowns.",
    activationKey: "portfolio",
  },
  {
    id: "stage-prepare",
    stepNumber: 5,
    name: "PREPARE",
    headline: "ATS-Scored Resumes & System Design Defense",
    explanation: "Craft a single-page technical resume using the Google XYZ impact formula, optimize for ATS keyword parsers, and rehearse system design trade-offs.",
    deliverable: "90+ ATS-verified resume, behavioral STAR story bank, and whiteboard system design frameworks.",
    activationKey: "resume",
  },
  {
    id: "stage-apply",
    stepNumber: 6,
    name: "APPLY",
    headline: "Targeted Outbound Outreach & Referral Pipelines",
    explanation: "Bypass resume black holes. Target verified engineering hiring managers, leverage alumni networks, and track application pipelines systematically.",
    deliverable: "Organized 30-company outbound pipeline with personalized technical notes and referral touchpoints.",
    activationKey: "opportunity",
  },
  {
    id: "stage-interview",
    stepNumber: 7,
    name: "INTERVIEW",
    headline: "High-Pressure Live Coding & Bar-Raiser Screens",
    explanation: "Simulate live pair-programming, debug failing production tests under real clock pressure, and articulate architectural trade-offs with confidence.",
    deliverable: "Tested resilience in live coding, behavioral bar-raiser rounds, and technical take-home reviews.",
    activationKey: "interview",
  },
  {
    id: "stage-opportunity",
    stepNumber: 8,
    name: "OPPORTUNITY",
    headline: "Compete for Real Internships & Engineering Roles",
    explanation: "Enter the hiring market with indisputable proof-of-work, clear technical depth, and the calm confidence required to stand out on merit.",
    deliverable: "Competitive positioning for high-growth software engineering internships and associate roles.",
    activationKey: "opportunity",
  },
]

/**
 * 11 Concrete Career Features
 */
export const CAREER_FEATURES: CareerFeature[] = [
  {
    id: "feat-portfolio",
    title: "Project Portfolio",
    category: "evidence",
    description: "Build and deploy public GitHub repositories featuring automated CI/CD, unit tests, and live production endpoints.",
    concreteDeliverable: "Public developer profile with verified proof-of-work repositories and live URLs.",
    iconName: "FolderGit2",
  },
  {
    id: "feat-resume",
    title: "Resume Building",
    category: "resume_ats",
    description: "Format single-page engineering resumes using the Google XYZ impact formula (Accomplished [X], as measured by [Y], by doing [Z]).",
    concreteDeliverable: "Clean LaTeX / Typst source files rendered to PDF with zero column parsing traps.",
    iconName: "FileText",
  },
  {
    id: "feat-ats",
    title: "ATS Preparation",
    category: "resume_ats",
    description: "Scan your resume against 120+ modern ATS parsing algorithms to verify keyword density, typography, and section headers.",
    concreteDeliverable: "Automated lint report scoring keyword relevance against target job descriptions.",
    iconName: "FileCheck",
  },
  {
    id: "feat-interview-practice",
    title: "Interview Practice",
    category: "interview_prep",
    description: "Practice behavioral and cultural rounds using the STAR method (Situation, Task, Action, Result) with recorded feedback.",
    concreteDeliverable: "Bank of 10+ rehearsed engineering leadership and obstacle-resolution stories.",
    iconName: "Mic",
  },
  {
    id: "feat-dsa",
    title: "DSA Preparation",
    category: "interview_prep",
    description: "Master algorithmic patterns across Blind 75, Striver A2Z, and LeetCode Medium/Hard with Big-O space-time benchmarks.",
    concreteDeliverable: "Reflexive mastery of sliding window, dynamic programming, heaps, and graph traversals.",
    iconName: "Terminal",
  },
  {
    id: "feat-sys-design",
    title: "System Design Preparation",
    category: "interview_prep",
    description: "Architect high-scale distributed systems: evaluate caching, database sharding, message queues, and CAP theorem trade-offs.",
    concreteDeliverable: "Standardized 45-minute system design template with capacity estimation formulas.",
    iconName: "Layers",
  },
  {
    id: "feat-tech-interview",
    title: "Technical Interview Prep",
    category: "interview_prep",
    description: "Experience live pair-programming screens with staff engineer mentors challenging your assumptions and code style.",
    concreteDeliverable: "Simulated 60-minute technical bar-raiser sessions with actionable scoring rubrics.",
    iconName: "Code2",
  },
  {
    id: "feat-internships",
    title: "Internship Discovery",
    category: "market_discovery",
    description: "Curated directory of high-signal software engineering internships across top startups, enterprise labs, and tech firms.",
    concreteDeliverable: "Verified internship listings with explicit tech stack requirements and compensation ranges.",
    iconName: "Search",
  },
  {
    id: "feat-jobs",
    title: "Job Discovery",
    category: "market_discovery",
    description: "Aggregated early-career software engineering roles filtered by verified technical prerequisites rather than degree filters.",
    concreteDeliverable: "Direct application links with zero third-party recruiter middleman spam.",
    iconName: "Briefcase",
  },
  {
    id: "feat-app-prep",
    title: "Application Preparation",
    category: "resume_ats",
    description: "Tailor engineering cover notes, prepare GitHub pull request links, and format cold outreach messages to hiring leads.",
    concreteDeliverable: "High-response cold outreach templates backed by specific repository contributions.",
    iconName: "Send",
  },
  {
    id: "feat-resources",
    title: "Career Resources",
    category: "evidence",
    description: "Comprehensive guides covering offer evaluation, salary negotiation rubrics, equity basics, and take-home challenge survival.",
    concreteDeliverable: "Step-by-step career negotiation playbooks and technical take-home checklists.",
    iconName: "BookOpen",
  },
]

/**
 * Opportunity UI: The Prepared Candidate Dossier
 * Shows what a prepared candidate actually possesses in their profile
 */
export const PREPARED_CANDIDATE_DATA: PreparedCandidateData = {
  candidateTitle: "Junior Software Engineer / Full Stack Builder",
  targetRole: "Full Stack & Backend Engineering Roles",
  verifiedSkills: [
    { name: "TypeScript / React 19", benchmark: "94th Percentile", status: "verified" },
    { name: "PostgreSQL & Database Modeling", benchmark: "92nd Percentile", status: "verified" },
    { name: "Concurrency & Event Loops", benchmark: "88th Percentile", status: "verified" },
    { name: "Distributed Rate Limiting", benchmark: "Capstone Pass", status: "proficient" },
  ],
  productionProjects: [
    {
      title: "Distributed Rate-Limiter & Token Bucket",
      stack: ["Go", "Redis Cluster", "gRPC", "Docker"],
      repoUrl: "github.com/asci-student/distributed-rate-limiter",
      ciStatus: "passing",
    },
    {
      title: "Real-Time Collaborative Document Canvas",
      stack: ["Next.js 15", "PostgreSQL RLS", "CRDTs", "Tailwind"],
      repoUrl: "github.com/asci-student/collab-canvas",
      ciStatus: "passing",
    },
  ],
  portfolioDetails: {
    domain: "alex-chen.asci.dev",
    lighthouseScore: 99,
    caseStudiesCount: 3,
  },
  resumeDetails: {
    format: "LaTeX / Typst ATS-Optimized",
    atsMatchRate: 94,
    bulletFormula: "XYZ Metric Backed",
  },
  interviewReadiness: {
    dsaProficiency: "Optimal O(N) patterns across 100+ problems",
    systemDesignMock: "Passed 45-min Distributed Cache Screen",
    behavioralScore: "STAR Framework verified across 6 core competencies",
  },
}
