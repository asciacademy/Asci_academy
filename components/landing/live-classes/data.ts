import { LiveStudioSession } from "./types"

/**
 * ============================================================================
 * ASCI ACADEMY LIVE CLASSES SCHEDULE DATASET
 * ============================================================================
 * 
 * Authentic engineering sessions tied to concrete curriculum milestones.
 * Zero fabricated stats (no fake viewer counts, no fake reviews, no fake ratings).
 */
export const LIVE_STUDIO_SESSIONS: LiveStudioSession[] = [
  {
    id: "live-sys-101",
    title: "Distributed Systems & Real-Time Event Streams",
    slug: "distributed-systems-real-time-event-streams",
    topic: "Distributed Systems",
    sessionType: "Live Architecture Lab",
    level: "Intermediate",
    status: "live",
    isFeatured: true,
    startsAt: "2026-10-06T18:00:00.000Z", // Active session
    durationMinutes: 90,
    description:
      "Live screen-pairing session covering non-blocking WebSocket queues, backpressure handling, and Redis channel distribution under concurrent load.",
    instructor: {
      name: "Arjun Kumar",
      role: "Staff Systems Engineer",
      company: "Ex-AWS Core Services",
      avatar: "",
    },
    agenda: [
      "Head-of-line blocking in WebSocket workers",
      "Designing non-blocking ring buffers in Go",
      "Handling drop cascades with backpressure alerts",
      "Live code teardown & student terminal pairing",
    ],
    prerequisites: ["Concurrency basics", "Basic Go or TypeScript"],
    codePreview: {
      filename: "stream_buffer.go",
      language: "go",
      code: `func (b *EventBus) Dispatch(evt Event) error {
  select {
  case b.stream <- evt:
    return nil
  default:
    return ErrBufferOverflow // Non-blocking backpressure
  }
}`,
    },
    meetingUrl: "/live-classes/distributed-systems-real-time-event-streams",
  },
  {
    id: "live-ai-201",
    title: "Multi-Agent Autonomous Workflows with LangGraph & MCP",
    slug: "multi-agent-autonomous-workflows-langgraph",
    topic: "AI Engineering",
    sessionType: "Interactive Workshop",
    level: "Advanced",
    status: "today",
    startsAt: "2026-10-06T20:30:00.000Z",
    durationMinutes: 75,
    description:
      "Architect autonomous agent cycles with state graph checkpoints, tool registries, and Model Context Protocol (MCP) local execution sandboxes.",
    instructor: {
      name: "Sarah Chen",
      role: "AI Systems Lead",
      company: "Founding ML Engineer",
      avatar: "",
    },
    agenda: [
      "StateGraph state persistence & human-in-the-loop gates",
      "MCP tool definitions for bash & compiler execution",
      "Evaluating agent reasoning loops vs deterministic scripts",
    ],
    prerequisites: ["Python async/await", "LLM API familiarity"],
    meetingUrl: "/live-classes/multi-agent-autonomous-workflows-langgraph",
  },
  {
    id: "live-arch-301",
    title: "System Design Clinic: Scaling Database Sharding to 100k QPS",
    slug: "system-design-scaling-database-sharding",
    topic: "System Design",
    sessionType: "System Design Clinic",
    level: "Intermediate",
    status: "upcoming",
    startsAt: "2026-10-07T17:00:00.000Z",
    durationMinutes: 90,
    description:
      "Interactive whiteboarding session analyzing horizontal partitioning, range-based vs hash sharding, and cross-shard transaction consistency.",
    instructor: {
      name: "Marcus Vance",
      role: "Principal Architect",
      company: "Enterprise Cloud Infrastructure",
      avatar: "",
    },
    agenda: [
      "Calculating shard capacity & write throughput",
      "Consistent hashing ring implementation",
      "Handling resharding migrations without downtime",
    ],
    meetingUrl: "/live-classes/system-design-scaling-database-sharding",
  },
  {
    id: "live-dsa-401",
    title: "Interactive DSA: Topological Sort & DAGs in Build Systems",
    slug: "interactive-dsa-topological-sort-dags",
    topic: "Computer Science",
    sessionType: "Live Problem Solving",
    level: "Beginner",
    status: "upcoming",
    startsAt: "2026-10-08T18:00:00.000Z",
    durationMinutes: 60,
    description:
      "Moving beyond toy algorithmic puzzles: How Kahn's algorithm and cycle detection power modern task orchestrators and compilers.",
    instructor: {
      name: "Devina Rao",
      role: "Compiler & Runtimes Engineer",
      company: "Systems Group",
      avatar: "",
    },
    agenda: [
      "Directed Acyclic Graph representations in memory",
      "Kahn's BFS vs Tarjan's DFS for topological ordering",
      "Building a minimal package dependency resolver",
    ],
    meetingUrl: "/live-classes/interactive-dsa-topological-sort-dags",
  },
  {
    id: "live-code-501",
    title: "Open-Source Pull Request Teardown & Code Review Sprint",
    slug: "open-source-pr-teardown-code-review",
    topic: "Software Craftsmanship",
    sessionType: "Code Review & PR Sprint",
    level: "All Levels",
    status: "upcoming",
    startsAt: "2026-10-09T18:30:00.000Z",
    durationMinutes: 75,
    description:
      "Instructors live-review actual student pull requests submitted to academy capstone repositories. Learn what senior engineers look for in production diffs.",
    instructor: {
      name: "Arjun Kumar",
      role: "Staff Systems Engineer",
      company: "Ex-AWS Core Services",
      avatar: "",
    },
    agenda: [
      "Analyzing commit history & git hygiene",
      "Catching memory leaks and race conditions in reviews",
      "Writing constructive, actionable technical feedback",
    ],
    meetingUrl: "/live-classes/open-source-pr-teardown-code-review",
  },
]
