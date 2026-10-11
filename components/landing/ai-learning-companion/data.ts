import { AICapability, WorkflowStep } from "./types"

/**
 * 8 Practical AI Capabilities
 * Concrete, technical, and anti-replacement
 */
export const AI_CAPABILITIES: AICapability[] = [
  {
    id: "ai-tutor",
    title: "AI Tutor",
    role: "Concept Deconstruction",
    shortDescription: "Explains difficult concepts through first-principles mental models, visual diagrams, and Socratic questioning rather than hand-waving.",
    promptExample: "Why does an inverted index make full-text search fast compared to a B-Tree index in PostgreSQL?",
    responseSnippet: {
      lead: "A B-Tree indexes discrete row values in lexicographical order, which requires scanning every token sequentially for substring matches (O(N)).",
      codeOrDetails: `B-Tree:       ["The quick brown fox"] -> row_id: 42
Inverted:     "quick" -> [row_42, row_89]
              "brown" -> [row_42, row_103]
Intersection: [row_42] in O(1) set lookup time`,
      pedagogicalTakeaway: "Forces you to understand memory layout and set intersection complexity instead of memorizing SQL syntax.",
    },
    toolIntegration: "Interactive Canvas & Socratic Dialog",
    impactLabel: "Deep Mental Models",
  },
  {
    id: "ai-reviewer",
    title: "AI Code Reviewer",
    role: "Architectural & AST Review",
    shortDescription: "Reviews code like a staff engineer, flagging unbounded memory allocations, missing error boundaries, and race conditions with before/after diffs.",
    promptExample: "Review my React Server Action for updating user profile avatar URLs.",
    responseSnippet: {
      lead: "Your mutation lacks input sanitization and doesn't verify the CSRF session before updating storage paths.",
      codeOrDetails: `- await db.user.update({ where: { id: userId }, data: { avatar: rawUrl } })
+ const session = await auth.verifySession()
+ const { avatarUrl } = avatarSchema.parse({ avatarUrl: rawUrl })
+ await db.user.update({ where: { id: session.userId }, data: { avatar: avatarUrl } })`,
      pedagogicalTakeaway: "Teaches defensive production practices: schema validation, session scoping, and sanitization before persistence.",
    },
    toolIntegration: "Git Pull Request & IDE Integration",
    impactLabel: "Production Rigor",
  },
  {
    id: "ai-debugger",
    title: "AI Debugger",
    role: "Root Cause Diagnostics",
    shortDescription: "Diagnoses cryptic stack traces and memory leaks. Explains why the error occurred and guides you to implement the fix yourself.",
    promptExample: "FATAL: ConnectionPoolTimeout: Timeout: 10000ms exceeded waiting for connection from pool (size: 10)",
    responseSnippet: {
      lead: "Your connection pool is exhausted because 3 long-running transactions are failing to release client handles inside early return paths.",
      codeOrDetails: `Diagnostic Checklist:
1. Grep for 'db.$transaction' calls missing finally {} release blocks
2. Inspect unclosed cursor iterators in /api/export-csv.ts
3. Implement connection timeout telemetry with Prisma middleware`,
      pedagogicalTakeaway: "Trains systematic debugging discipline: hypothesis formation, connection state inspection, and leak isolation.",
    },
    toolIntegration: "Terminal & Log Telemetry",
    impactLabel: "Systematic Isolation",
  },
  {
    id: "ai-mentor",
    title: "AI Project Mentor",
    role: "Engineering Scoping",
    shortDescription: "Breaks complex full-stack applications into manageable, sequential technical milestones with dependency graphs and risk assessments.",
    promptExample: "How should I structure the build order for an offline-first mobile sync engine?",
    responseSnippet: {
      lead: "Do not build UI first. Build the synchronization state machine and conflict resolution protocol before any views exist.",
      codeOrDetails: `Phase 1: SQLite schema with local revision timestamps (Day 1-3)
Phase 2: Bidirectional HTTP sync worker with change queues (Day 4-6)
Phase 3: Last-Write-Wins and CRDT conflict resolution tests (Day 7-9)
Phase 4: Reactive UI binding with WatermelonDB (Day 10-12)`,
      pedagogicalTakeaway: "Instills software architecture best practices: core invariants and data models before superficial presentation.",
    },
    toolIntegration: "Milestone Planner & Kanban",
    impactLabel: "Structured Delivery",
  },
  {
    id: "ai-planner",
    title: "AI Study Planner",
    role: "Cognitive Pacing",
    shortDescription: "Creates adaptive learning schedules tailored to your weekly hour commitment, existing knowledge gaps, and target completion deadlines.",
    promptExample: "I have 12 hours a week and want to master Distributed Systems and Raft consensus in 8 weeks.",
    responseSnippet: {
      lead: "To succeed in 8 weeks at 12 hrs/wk (96 total hours), we allocate 40% to systems theory and 60% to Go multi-threaded socket coding.",
      codeOrDetails: `Weeks 1-2: RPCs, socket programming, thread safety in Go (24 hrs)
Weeks 3-4: Raft leader election & state machine replication (24 hrs)
Weeks 5-6: Log compaction & persistent snapshotting (24 hrs)
Weeks 7-8: Chaos testing with network partition simulations (24 hrs)`,
      pedagogicalTakeaway: "Prevents tutorial hell by enforcing balanced cognitive pacing and non-negotiable coding ratios.",
    },
    toolIntegration: "Calendar Sync & Spaced Repetition",
    impactLabel: "Targeted Pacing",
  },
  {
    id: "ai-interview",
    title: "AI Interview Coach",
    role: "Bar-Raiser Simulation",
    shortDescription: "Simulates realistic technical interviews: live coding challenges, system design pushbacks, and behavioral follow-up questions.",
    promptExample: "Conduct a system design interview with me for a globally distributed URL shortener.",
    responseSnippet: {
      lead: "Let's establish constraints first. How many daily active write requests are you designing for, and what is your read-to-write ratio?",
      codeOrDetails: `Follow-up challenge:
"You chose Base62 encoding for the 7-character hash. How do you prevent hash collisions across 10 distributed application nodes without a single point of failure?"`,
      pedagogicalTakeaway: "Forces you to articulate trade-offs out loud, defend database choices, and think under realistic interview pressure.",
    },
    toolIntegration: "Live Audio & Whiteboard Lab",
    impactLabel: "Bar-Raiser Prep",
  },
  {
    id: "ai-resume",
    title: "AI Resume Assistant",
    role: "Impact Quantification",
    shortDescription: "Transforms vague task descriptions into quantifiable, metrics-driven engineering achievements aligned with automated ATS parsers.",
    promptExample: "I built the database for our capstone project using Postgres.",
    responseSnippet: {
      lead: "Recruiters and ATS scanners look for quantifiable impact and specific architectural decisions rather than generic responsibilities.",
      codeOrDetails: `- Weak: "Responsible for building database schemas in PostgreSQL."
+ Impact: "Architected a multi-tenant PostgreSQL database with Row-Level Security, indexing queries across 250K records to achieve sub-12ms response times."`,
      pedagogicalTakeaway: "Applies the Google XYZ formula (Accomplished [X], as measured by [Y], by doing [Z]) to prove engineering capability.",
    },
    toolIntegration: "ATS Scanner & PDF Lint",
    impactLabel: "Quantifiable Impact",
  },
  {
    id: "ai-career",
    title: "AI Career Guide",
    role: "Placement Telemetry",
    shortDescription: "Analyzes live job market requirements and maps your verified project repositories directly against open internship and junior roles.",
    promptExample: "What technical gaps should I bridge to qualify for Full Stack Engineer roles at high-growth startups?",
    responseSnippet: {
      lead: "Comparing your verified GitHub proof-of-work against 120+ active Full Stack postings reveals 2 critical gaps:",
      codeOrDetails: `Verified Capabilities:
✓ React 19 / Next.js Server Components
✓ PostgreSQL relational schema modeling
Missing Prerequisites:
✗ Automated End-to-End Testing (Playwright / Vitest)
✗ Containerization & Docker multi-stage build workflows`,
      pedagogicalTakeaway: "Replaces guesswork with empirical market evidence, giving you an exact list of projects needed to become hireable.",
    },
    toolIntegration: "Unstop & Job Board Ingestion",
    impactLabel: "Market Alignment",
  },
]

/**
 * The 7-Step Scroll Experience: Socratic Learning Loop Workflow
 * 1. student asks
 * 2. AI responds
 * 3. student practices
 * 4. AI reviews
 * 5. student fixes
 * 6. challenge completes
 * 7. progress updates
 */
export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: 1,
    title: "Student Asks",
    actor: "student",
    actorLabel: "Student Question",
    description: "The student encounters a real engineering obstacle and formulates an inquiry.",
    artifact: {
      type: "chat",
      label: "Live Editor Query",
      content: `"Why does my WebSocket server crash when 2,000 clients attempt to reconnect simultaneously after a network blip?"`,
      statusBadge: "Diagnostic Request",
    },
  },
  {
    stepNumber: 2,
    title: "AI Responds",
    actor: "ai",
    actorLabel: "Socratic AI Response",
    description: "Rather than regurgitating copy-paste code, the AI diagnoses the foundational bottleneck and poses a targeted question.",
    artifact: {
      type: "explanation",
      label: "Diagnostic Deconstruction",
      content: `Systemic Cause: The OS file descriptor ceiling (ulimit -n) is saturated, and your connection event handler creates an unbounded promise queue.

Question: What happens when 2,000 microtasks execute concurrently in the Node.js libuv event loop without backpressure?`,
      statusBadge: "First-Principles Feedback",
    },
  },
  {
    stepNumber: 3,
    title: "Student Practices",
    actor: "student",
    actorLabel: "Hands-on Practice",
    description: "The student opens the sandboxed workspace to implement a rate-controlled backoff mechanism.",
    artifact: {
      type: "code_diff",
      label: "Workspace Editor (server.ts)",
      content: `// Student Implementation Attempt
const reconnectQueue: Socket[] = []

server.on('connection', (socket) => {
  reconnectQueue.push(socket)
  // Flush all immediately
  reconnectQueue.forEach(s => s.resume())
})`,
      statusBadge: "Draft Implementation",
    },
  },
  {
    stepNumber: 4,
    title: "AI Reviews",
    actor: "ai",
    actorLabel: "Inline Code Review",
    description: "The AI conducts an AST review, pinpointing the exact memory leak before production runtime.",
    artifact: {
      type: "code_diff",
      label: "AST Review Diff",
      content: `Critical Review:
- reconnectQueue.forEach(s => s.resume())
+ Using forEach flushes 2,000 sockets in the same microtask tick.
+ Replace with a token-bucket queue: flush 50 sockets per 100ms.
+ Add a maximum queue capacity check to avoid heap exhaustion.`,
      statusBadge: "Actionable Code Review",
    },
  },
  {
    stepNumber: 5,
    title: "Student Fixes",
    actor: "student",
    actorLabel: "Student Applies Fix",
    description: "The student applies the bounded token-bucket algorithm with exponential jitter.",
    artifact: {
      type: "code_diff",
      label: "Patched server.ts",
      content: `const BATCH_SIZE = 50
const INTERVAL_MS = 100

function drainQueue() {
  const batch = reconnectQueue.splice(0, BATCH_SIZE)
  batch.forEach(socket => socket.resume())
  if (reconnectQueue.length > 0) {
    setTimeout(drainQueue, INTERVAL_MS)
  }
}`,
      statusBadge: "Patched & Verified",
    },
  },
  {
    stepNumber: 6,
    title: "Challenge Completes",
    actor: "system",
    actorLabel: "Automated Test Harness",
    description: "The sandboxed test harness fires 2,500 concurrent synthetic client connections to benchmark stability.",
    artifact: {
      type: "terminal",
      label: "K6 Load Test Terminal",
      content: `✓ [k6] Synthetic Reconnect Benchmark: 2,500 Virtual Users
  ├── Peak Concurrent Connections: 2,500 / 2,500
  ├── Socket Drop Rate: 0.00% (0 dropped)
  ├── Max Event Loop Latency: 4.8ms (Target: < 20ms)
  └── Resident Memory: 42.4 MB (No Leak Detected)
RESULT: PASS — All Invariants Satisfied`,
      statusBadge: "100% Invariant Pass",
    },
  },
  {
    stepNumber: 7,
    title: "Progress Updates",
    actor: "system",
    actorLabel: "Telemetry & Skill Graph",
    description: "The student's verified skill graph records mastery of Network Backpressure & Concurrency.",
    artifact: {
      type: "telemetry",
      label: "Student Proof-of-Work Telemetry",
      content: `Skill Unlocked: High-Concurrency Network Architecture
Verified Capability: Token-Bucket Rate Limiting (O(1) Memory)
Evidence: PR #84 Verified via Automated Vitest / K6 Harness
Portfolio Telemetry: Synced to Student Profile & Recruiter View`,
      statusBadge: "Skill Graph Verified",
    },
  },
]
