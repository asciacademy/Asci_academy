/**
 * ASCI Learning Recommendations Engine
 * Connects identified skill gaps directly to ASCI's curriculum courses,
 * creating the complete pipeline:
 * Goal -> Gap -> Learning -> Proof -> Opportunity
 */

import { getCurriculumCourseBySlug } from "@/lib/curriculum-data"
import type { GoalPipelineStep, LearningRecommendation } from "./types"

export interface SkillPathwayMapping {
  canonicalSkill: string
  courseSlug: string
  courseFallbackTitle: string
  proofProject: string
  targetOpportunity: string
}

export const SKILL_TO_PATHWAY_MAP: Record<string, SkillPathwayMapping> = {
  "Machine Learning": {
    canonicalSkill: "Machine Learning",
    courseSlug: "deep-learning-specialization",
    courseFallbackTitle: "Machine Learning Foundations",
    proofProject: "Train and evaluate a supervised learning model with cross-validation, ROC curves, and error analysis.",
    targetOpportunity: "Direct interview fast-track for Junior AI Engineer / ML Associate at Google, Razorpay, or AI Cohorts.",
  },
  "Deep Learning": {
    canonicalSkill: "Deep Learning",
    courseSlug: "deep-learning-specialization",
    courseFallbackTitle: "Deep Learning Neural Architectures",
    proofProject: "Implement a multi-layer transformer network with custom self-attention from scratch.",
    targetOpportunity: "AI Research & Systems Fellow roles at top frontier AI labs.",
  },
  "PyTorch": {
    canonicalSkill: "PyTorch",
    courseSlug: "meta-pytorch-llama3",
    courseFallbackTitle: "PyTorch 2.0 & LLM Architecture Mastery",
    proofProject: "Implement dynamic autograd backwards operations, custom loss functions, and multi-GPU DDP training.",
    targetOpportunity: "PyTorch Deep Learning Engineer interviews at AI frontier startups.",
  },
  "LLM applications": {
    canonicalSkill: "LLM applications",
    courseSlug: "agentic-ai",
    courseFallbackTitle: "Production Agentic AI & Generative Architectures",
    proofProject: "Build an autonomous agent with ReAct reasoning, dynamic tool selection, and persistent conversation memory.",
    targetOpportunity: "Senior AI Engineer & GenAI Systems Developer pipelines.",
  },
  "RAG": {
    canonicalSkill: "RAG",
    courseSlug: "generative-ai-rag",
    courseFallbackTitle: "Generative AI & Enterprise RAG Architectures",
    proofProject: "Deploy an end-to-end vector search retrieval pipeline with semantic re-ranking and sub-200ms latency.",
    targetOpportunity: "Applied AI Engineer positions across enterprise SaaS teams.",
  },
  "Model evaluation": {
    canonicalSkill: "Model evaluation",
    courseSlug: "deepseek-r1-reasoning-models",
    courseFallbackTitle: "Model Evaluation, Reasoning & Benchmark Rigor",
    proofProject: "Construct an automated benchmarking test suite computing accuracy, latency percentiles, and hallucination rates.",
    targetOpportunity: "AI Evaluation & Model Safety Engineering pipelines.",
  },
  "Deployment": {
    canonicalSkill: "Deployment",
    courseSlug: "docker-kubernetes-devops",
    courseFallbackTitle: "Containerized Model Deployment & DevOps Fleet",
    proofProject: "Package a model into a multi-stage Docker container served via FastAPI with health probes and autoscaling.",
    targetOpportunity: "MLOps & Cloud Infrastructure Associate hiring sprints.",
  },
  "Python": {
    canonicalSkill: "Python",
    courseSlug: "python",
    courseFallbackTitle: "Python Core Internals & Production Scripting",
    proofProject: "Solve 25+ algorithmic and system scripting challenges with clean CPython idiomatic patterns.",
    targetOpportunity: "Core Software Engineering Internship & SDE-1 opportunities.",
  },
  "Go": {
    canonicalSkill: "Go",
    courseSlug: "golang-microservices",
    courseFallbackTitle: "Go (Golang) High-Throughput Microservices",
    proofProject: "Build an asynchronous event worker pool processing 25,000 requests/sec with minimal heap allocations.",
    targetOpportunity: "Distributed Systems & Cloud Platform Engineer roles.",
  },
  "Java": {
    canonicalSkill: "Java",
    courseSlug: "java-advanced",
    courseFallbackTitle: "Enterprise Java & Spring Architecture",
    proofProject: "Architect a resilient multi-tier microservice with Spring Boot, connection pooling, and JUnit tests.",
    targetOpportunity: "Fintech & Enterprise Cloud SDE pipelines.",
  },
  "React": {
    canonicalSkill: "React",
    courseSlug: "react",
    courseFallbackTitle: "React 19 & Modern Web Architecture",
    proofProject: "Build a responsive web application utilizing React 19 hooks, optimistic mutations, and custom context.",
    targetOpportunity: "Frontend Engineer positions at high-growth tech companies.",
  },
  "Next.js": {
    canonicalSkill: "Next.js",
    courseSlug: "fullstack-typescript-react",
    courseFallbackTitle: "Full-Stack TypeScript & Next.js Mastery",
    proofProject: "Deploy a production Next.js 15 App Router application with Server Actions, ISR, and dynamic metadata.",
    targetOpportunity: "Full-Stack Developer hiring pipelines.",
  },
  "TypeScript": {
    canonicalSkill: "TypeScript",
    courseSlug: "typescript",
    courseFallbackTitle: "TypeScript Advanced Static Typing & Generics",
    proofProject: "Refactor dynamic codebase into strict generic type definitions, utility types, and discriminated unions.",
    targetOpportunity: "Senior Frontend & Full-Stack engineering cohorts.",
  },
  "PostgreSQL": {
    canonicalSkill: "PostgreSQL",
    courseSlug: "sql",
    courseFallbackTitle: "PostgreSQL Optimization & Database Architecture",
    proofProject: "Design 3NF relational schema, optimize complex queries with EXPLAIN ANALYZE, and establish index strategies.",
    targetOpportunity: "Backend & Database Engineering opportunities.",
  },
  "SQL": {
    canonicalSkill: "SQL",
    courseSlug: "sql",
    courseFallbackTitle: "SQL Relational Modeling & Query Performance",
    proofProject: "Execute multi-table joins, window functions, and CTEs to produce verified business intelligence reports.",
    targetOpportunity: "Data Analyst and Backend Engineer hiring tracks.",
  },
  "Docker": {
    canonicalSkill: "Docker",
    courseSlug: "docker-kubernetes-devops",
    courseFallbackTitle: "Docker & Container Architecture",
    proofProject: "Write optimized multi-stage Dockerfiles achieving sub-100MB production images with rootless security.",
    targetOpportunity: "DevOps & Cloud Engineer hiring sprints.",
  },
  "Kubernetes": {
    canonicalSkill: "Kubernetes",
    courseSlug: "docker-kubernetes-devops",
    courseFallbackTitle: "Kubernetes Container Orchestration",
    proofProject: "Deploy a high-availability cluster with Ingress controllers, ConfigMaps, Secrets, and rolling updates.",
    targetOpportunity: "Site Reliability & Cloud Infrastructure Engineering.",
  },
  "AWS": {
    canonicalSkill: "AWS",
    courseSlug: "aws-cloud-solutions",
    courseFallbackTitle: "AWS Cloud Solutions & Architecture",
    proofProject: "Provision serverless architectures with Lambda, S3 event triggers, DynamoDB, and CloudFront CDN.",
    targetOpportunity: "AWS Certified Cloud Solutions Engineer pipelines.",
  },
  "CI/CD": {
    canonicalSkill: "CI/CD",
    courseSlug: "ultimate-github",
    courseFallbackTitle: "Enterprise GitHub Actions & GitOps",
    proofProject: "Configure an automated GitHub Actions pipeline running linting, test suites, and preview branch deployments.",
    targetOpportunity: "Modern DevOps & Software Engineering roles.",
  },
  "Git": {
    canonicalSkill: "Git",
    courseSlug: "modern-git-academy",
    courseFallbackTitle: "Modern Git Academy & Version Control",
    proofProject: "Master interactive rebasing, bisect regression hunting, cherry-picking, and multi-branch merge hygiene.",
    targetOpportunity: "ASCI Verified Git Practitioner Badge.",
  },
  "System Design": {
    canonicalSkill: "System Design",
    courseSlug: "system-design-distributed",
    courseFallbackTitle: "Distributed Systems & Scalable Architecture",
    proofProject: "Draft an end-to-end Technical RFC for an URL shortener or distributed rate-limiter handling 100k QPS.",
    targetOpportunity: "FAANG & Tier-1 SDE-2 Interview Acceleration.",
  },
  "APIs": {
    canonicalSkill: "APIs",
    courseSlug: "webdev",
    courseFallbackTitle: "RESTful API Design & OpenAPI Architecture",
    proofProject: "Design and implement a clean REST API with status codes, token auth, rate limiting, and OpenAPI Swagger docs.",
    targetOpportunity: "Backend & API Engineering roles.",
  },
}

/**
 * Returns learning recommendation for a canonical skill
 */
export function getLearningRecommendationForSkill(canonicalSkill: string): LearningRecommendation {
  const pathway = SKILL_TO_PATHWAY_MAP[canonicalSkill]
  const courseSlug = pathway?.courseSlug || "webdev"
  const curriculumCourse = getCurriculumCourseBySlug(courseSlug)

  return {
    courseId: curriculumCourse?.id || courseSlug,
    slug: courseSlug,
    title: pathway?.courseFallbackTitle || curriculumCourse?.title || `${canonicalSkill} Foundations`,
    category: curriculumCourse?.category || "Engineering",
    duration: curriculumCourse?.weeks || (curriculumCourse?.duration_hours ? `${curriculumCourse.duration_hours}h` : "40h"),
    badge: curriculumCourse?.is_premium ? "Industry Standard" : "ASCI Recommended",
    enrollUrl: `/courses/${courseSlug}`,
  }
}

/**
 * Constructs a single pipeline step:
 * Goal -> Gap -> Learning -> Proof -> Opportunity
 */
export function buildGoalPipelineStep(
  careerGoal: string,
  skillGap: string
): GoalPipelineStep {
  const pathway = SKILL_TO_PATHWAY_MAP[skillGap]
  const courseSlug = pathway?.courseSlug || "webdev"
  const curriculumCourse = getCurriculumCourseBySlug(courseSlug)

  const courseTitle = pathway?.courseFallbackTitle || curriculumCourse?.title || `${skillGap} Foundations`
  const proofProject = pathway?.proofProject || `Build and ship a verified capstone project demonstrating ${skillGap} in production.`
  const targetOpportunity = pathway?.targetOpportunity || `Direct referral to companies actively hiring for ${careerGoal} candidates.`

  return {
    careerGoal,
    skillGap,
    asciRecommendation: courseTitle,
    courseSlug,
    proofProject,
    targetOpportunity,
  }
}
