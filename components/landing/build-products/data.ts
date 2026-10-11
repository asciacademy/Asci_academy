import { CurriculumProject, EvolutionStep, ProjectCategory } from "./types"

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "websites",
  "SaaS",
  "mobile apps",
  "AI applications",
  "APIs",
  "automations",
  "developer tools",
  "digital products",
]

/**
 * 7-Phase Product Evolution Pipeline (Scroll Story)
 * Idea → Research → Design → Code → Test → Deploy → Portfolio
 */
export const EVOLUTION_STEPS: EvolutionStep[] = [
  {
    phase: "Idea",
    stepNumber: 1,
    headline: "01. Define the Core Problem Hypothesis",
    subhead: "We begin not with random coding, but with a real-world friction point and clear technical scope.",
    artifactType: "Problem Discovery Matrix",
    previewData: {
      badge: "Hypothesis Scoping",
      title: "Problem Statement: High-Latency Multi-Tenant Feature Flags",
      details: [
        "Friction: Traditional remote flag evaluation adds 120ms to every edge HTTP request.",
        "Target Persona: Engineering leads needing sub-5ms localized flag resolution.",
        "Hypothesis: Local SQLite in-memory evaluation with edge WebSocket sync cuts latency by 95%.",
      ],
      codeOrDiagram: `// Product Scope Document (PRD-104)
Target Latency: < 5ms at Edge
Data Model: Key-value boolean flags + JSON rollout strategies
Multi-Tenancy: Strict schema separation via Postgres RLS`,
    },
  },
  {
    phase: "Research",
    stepNumber: 2,
    headline: "02. Technical Feasibility & System Contracts",
    subhead: "Evaluate database architectures, API throughput, and security boundaries before touching code.",
    artifactType: "System Architecture Specification",
    previewData: {
      badge: "Architecture & Data Model",
      title: "Data Contract & Edge Sync Topology",
      details: [
        "Storage: PostgreSQL for relational tenancy + Redis Cluster for pub/sub change broadcasting.",
        "Network: Server-Sent Events (SSE) streaming updates directly to client workers.",
        "Security: Cryptographically signed tenant tokens with 15-minute expirations.",
      ],
      codeOrDiagram: `POSTGRES (Primary) ──> CHANGE STREAM (CDC)
         │
         ▼
     REDIS PUB/SUB ──> EDGE SSE WORKERS ──> CLIENT IN-MEMORY CACHE (< 2ms)`,
    },
  },
  {
    phase: "Design",
    stepNumber: 3,
    headline: "03. Design Tokens & State Transition Trees",
    subhead: "Construct high-fidelity design tokens, accessibility trees, and responsive layout hierarchies.",
    artifactType: "Figma Component & State Matrix",
    previewData: {
      badge: "Design System & UX",
      title: "State Tree: Flag Matrix, Rollout Sliders & Audit Timeline",
      details: [
        "Design Tokens: Editorial typography, hairline borders, and calm amber/sapphire accents.",
        "Accessibility: Strict WCAG 2.2 AA keyboard navigation and screen-reader announcements.",
        "Interaction: Optimistic toggle switches with rollback on network rejection.",
      ],
      codeOrDiagram: `State Machine: [IDLE] ──(Toggle)──> [OPTIMISTIC_ON]
                                      │
                   ┌──────────────────┴──────────────────┐
                   ▼                                     ▼
        [API_CONFIRMED: ACTIVE]               [API_ERROR: ROLLBACK]`,
    },
  },
  {
    phase: "Code",
    stepNumber: 4,
    headline: "04. Production-Hardened Code Implementation",
    subhead: "Write modular TypeScript with Server Actions, strict type safety, and defensive error boundaries.",
    artifactType: "Full-Stack Implementation",
    previewData: {
      badge: "TypeScript & Next.js App Router",
      title: "Synchronized Server Action & Optimistic Mutator",
      details: [
        "Strict Contracts: Zero any types, validated via Zod schemas at runtime.",
        "Data Fetching: Parallel Server Components with Suspense fallbacks.",
        "Concurrency: Atomic database mutations with optimistic UI reconciliation.",
      ],
      codeOrDiagram: `export async function toggleFeatureFlag(flagId: string, enabled: boolean) {
  const session = await auth.verifySession()
  const validated = flagSchema.parse({ flagId, enabled })
  
  const updated = await db.featureFlag.update({
    where: { id: validated.flagId, orgId: session.orgId },
    data: { isEnabled: validated.enabled, updatedAt: new Date() }
  })
  
  await redis.publish(\`org:\${session.orgId}:flags\`, JSON.stringify(updated))
  revalidatePath('/dashboard/flags')
  return { success: true, flag: updated }
}`,
    },
  },
  {
    phase: "Test",
    stepNumber: 5,
    headline: "05. Automated Unit, Integration & Chaos Tests",
    subhead: "Validate critical business invariants with Vitest, mock network failures, and verify edge cases.",
    artifactType: "Vitest Test Suite Output",
    previewData: {
      badge: "100% Invariant Coverage",
      title: "Vitest Execution: Flag Engine & Conflict Resolution",
      details: [
        "Unit Tests: In-memory evaluation speed benchmarked at 1.4ms over 10,000 iterations.",
        "Integration: Simulated network disconnection during flag toggle verifies rollback.",
        "Security: Cross-tenant access attempt returns deterministic 403 Forbidden.",
      ],
      codeOrDiagram: `✓ flags/engine.test.ts (14 tests passed, 0 failed)
  ✓ evaluates boolean flags in under 2ms (1.42ms)
  ✓ resolves percentage rollout hashing deterministically
  ✓ rolls back optimistic state on 500 server error
  ✓ rejects cross-tenant modification requests with 403 Forbidden
Tests: 14 passed (100%), Time: 420ms`,
    },
  },
  {
    phase: "Deploy",
    stepNumber: 6,
    headline: "06. Containerized Deployment & Edge CI/CD",
    subhead: "Automated GitHub Actions workflow, Docker image build, edge CDN deployment, and live health probes.",
    artifactType: "CI/CD Pipeline Telemetry",
    previewData: {
      badge: "Continuous Delivery",
      title: "Edge Distribution & Health Status Probe",
      details: [
        "Pipeline: Lint -> Type-Check -> Unit Tests -> Docker Build -> Edge Deploy.",
        "Edge CDN: Sub-second global propagation across 300+ edge locations.",
        "Health Probe: HTTP 200 OK with automated canary traffic shifting.",
      ],
      codeOrDiagram: `CI/CD Pipeline: GitHub Actions #249 [SUCCESS]
├── [✓] Static Analysis & ESLint (18s)
├── [✓] TypeScript Typecheck (24s)
├── [✓] Vitest Automated Tests (14s)
├── [✓] Docker Multi-Stage Build (42s)
└── [✓] Global Edge Deployment (12s) -> Status: 200 OK (p99 latency: 4.8ms)`,
    },
  },
  {
    phase: "Portfolio",
    stepNumber: 7,
    headline: "07. Verified Proof-of-Work Repository & Showcase",
    subhead: "The project is packaged into a production repository with clean documentation and live deployment links.",
    artifactType: "Engineering Proof-of-Work",
    previewData: {
      badge: "Verified Engineering Asset",
      title: "Open Source Repository + Architecture Teardown",
      details: [
        "Artifact: Public GitHub repo with comprehensive README and Mermaid architecture diagrams.",
        "Proof-of-Work: Live demo URL showcasing real user authentication and latency gauges.",
        "Recruiter Impact: Concrete demonstration of systems engineering over toy coding.",
      ],
      codeOrDiagram: `GitHub Repository: github.com/asci-student/edge-flag-engine
⭐ Architecture: Next.js 15, PostgreSQL, Redis, Vitest, Docker
🌐 Live Edge Demo: edge-flags.asci.dev (Response: 4.2ms)
📄 Engineering Case Study: "Building a Sub-5ms Flag Evaluator"`,
    },
  },
]

/**
 * 8 Realistic Curriculum Projects (Zero fake claims)
 */
export const CURRICULUM_PROJECTS: CurriculumProject[] = [
  {
    id: "proj-web-commerce",
    title: "Headless E-Commerce & Editorial Engine",
    category: "websites",
    objective: "Architect a sub-second e-commerce platform with static product generation, real-time cart mutations, and headless Stripe checkout.",
    difficulty: "Intermediate",
    technologies: ["Next.js 15", "Tailwind CSS v4", "Stripe API", "Algolia", "PostgreSQL"],
    whatYouLearn: [
      "Incremental Static Regeneration (ISR) for 10,000+ SKU catalogs",
      "Optimistic shopping cart state with local storage reconciliation",
      "Stripe payment intents and webhook signature verification",
      "Algolia instant search with faceted filtering and debouncing",
    ],
    architectureType: "Jamstack & Edge SSR",
    estimatedHours: 40,
    blueprintSlug: "headless-ecommerce-engine",
  },
  {
    id: "proj-saas-analytics",
    title: "Multi-Tenant B2B Analytics & Feature Flags",
    category: "SaaS",
    objective: "Build an enterprise SaaS platform with organization workspaces, seat-based billing, row-level security, and audit logs.",
    difficulty: "Advanced",
    technologies: ["Next.js", "Supabase PostgreSQL", "Prisma", "Stripe Billing", "ClickHouse"],
    whatYouLearn: [
      "PostgreSQL Row-Level Security (RLS) for tenant isolation",
      "Stripe customer portal and tiered subscription state webhooks",
      "High-volume event ingestion with clickstream analytics",
      "Role-based access control (Owner, Admin, Member, Viewer)",
    ],
    architectureType: "Multi-Tenant Cloud",
    estimatedHours: 60,
    blueprintSlug: "multi-tenant-saas-platform",
  },
  {
    id: "proj-mobile-collab",
    title: "Offline-First Mobile Audio & Workspace Hub",
    category: "mobile apps",
    objective: "Develop a native mobile app for engineering teams with offline SQLite persistence, background audio, and push notifications.",
    difficulty: "Advanced",
    technologies: ["React Native", "Expo SDK", "WatermelonDB", "WebSockets", "EAS"],
    whatYouLearn: [
      "Offline-first sync engine with CRDT conflict resolution",
      "Native background audio player with lock-screen controls",
      "Biometric device authentication (FaceID & Fingerprint)",
      "Automated EAS build pipelines for App Store and Google Play",
    ],
    architectureType: "Offline-First Mobile",
    estimatedHours: 55,
    blueprintSlug: "offline-mobile-workspace",
  },
  {
    id: "proj-ai-rag-kb",
    title: "Autonomous RAG Knowledge Base & Semantic Search",
    category: "AI applications",
    objective: "Build a production RAG application with document chunking, hybrid vector retrieval, and cited streaming LLM answers.",
    difficulty: "Advanced",
    technologies: ["Python FastAPI", "pgvector", "Claude 3.5 Sonnet", "PyTorch", "Next.js"],
    whatYouLearn: [
      "Document ingestion, semantic chunking, and metadata extraction",
      "Hybrid search combining BM25 keyword matching and vector cosine distance",
      "Streaming token responses with interactive reference citations",
      "Hallucination mitigation via structured JSON evaluation harnesses",
    ],
    architectureType: "RAG & Vector Search",
    estimatedHours: 50,
    blueprintSlug: "autonomous-rag-knowledge-base",
  },
  {
    id: "proj-api-rate-limiter",
    title: "Distributed Rate-Limiter & Reverse Proxy",
    category: "APIs",
    objective: "Engineer a high-throughput API gateway capable of processing 40,000 req/sec with sliding-window rate limiting.",
    difficulty: "Intermediate",
    technologies: ["Go / Rust", "Redis Cluster", "gRPC", "Docker", "Prometheus"],
    whatYouLearn: [
      "Sliding-window counter algorithm with atomic Redis Lua scripts",
      "Reverse proxy routing with TLS termination and health probes",
      "gRPC unary and streaming endpoint implementations",
      "Prometheus metrics instrumentation and Grafana dashboards",
    ],
    architectureType: "Distributed Microservices",
    estimatedHours: 45,
    blueprintSlug: "distributed-rate-limiting-gateway",
  },
  {
    id: "proj-auto-incident",
    title: "Incident Response & Webhook Alert Dispatcher",
    category: "automations",
    objective: "Create an autonomous incident management engine that ingests monitoring webhooks and executes triage runbooks.",
    difficulty: "Intermediate",
    technologies: ["Node.js / TypeScript", "BullMQ", "Redis", "Slack API", "PagerDuty"],
    whatYouLearn: [
      "Reliable webhook ingestion with HMAC signature authentication",
      "Persistent job queues with exponential backoff and dead-letter queues",
      "Two-way Slack bot integration with interactive incident buttons",
      "Automated post-mortem report generation with log extracts",
    ],
    architectureType: "Event-Driven Worker Queue",
    estimatedHours: 35,
    blueprintSlug: "incident-response-dispatcher",
  },
  {
    id: "proj-dev-cli",
    title: "AST Code Health & Dependency Audit CLI",
    category: "developer tools",
    objective: "Build a standalone terminal tool that parses TypeScript ASTs to detect architectural violations, circular imports, and dead code.",
    difficulty: "Beginner",
    technologies: ["TypeScript", "Babel / swc", "Commander.js", "Chalk", "npm Registry"],
    whatYouLearn: [
      "Abstract Syntax Tree (AST) parsing and code traversal",
      "Directed graph cycle detection for circular dependency trees",
      "Terminal UI output with colorized tables and progress indicators",
      "Publishing and versioning scoped npm CLI packages with zero runtime deps",
    ],
    architectureType: "Developer CLI Utility",
    estimatedHours: 25,
    blueprintSlug: "ast-code-health-cli",
  },
  {
    id: "proj-digital-creator",
    title: "Creator Platform with Live Rooms & Billing",
    category: "digital products",
    objective: "Ship a complete digital product business platform featuring paywalled content, live streaming rooms, and automated invoices.",
    difficulty: "Intermediate",
    technologies: ["Next.js 15", "LiveKit WebRTC", "Supabase", "Stripe Connect", "Tailwind CSS"],
    whatYouLearn: [
      "WebRTC audio/video mesh architecture for real-time classrooms",
      "Stripe Connect custom onboarding for multi-party creator payouts",
      "Signed S3 / Supabase storage URLs for secure digital asset downloads",
      "Dynamic PDF invoice generation and transactional email dispatch",
    ],
    architectureType: "Live Media & Creator Commerce",
    estimatedHours: 50,
    blueprintSlug: "creator-platform-live-rooms",
  },
]
