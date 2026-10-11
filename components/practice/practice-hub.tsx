"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  Search,
  Flame,
  Terminal,
  Code2,
  CheckCircle2,
  ChevronRight,
  X,
  ArrowRight,
  Zap,
  Target,
  Cpu,
  Layers,
  Activity,
  ArrowRightLeft,
  Play,
  RotateCcw,
  Sparkles,
  Clock,
  Compass,
  BookOpen,
  TrendingUp,
  AlertTriangle,
  Check,
  Award,
  FileText,
  CheckCheck,
  BarChart3,
  Brain,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { ChallengeCard, ChallengeCardProps } from "@/components/cards/challenge-card"
import { BrandIcon } from "@/components/ui/brand-icon"
import { ContextualAxelButton } from "@/components/axel/contextual-axel-button"

// Exact 7 Practice Categories specified in Phase 5
export const PRACTICE_CATEGORIES = [
  "DSA",
  "Coding",
  "Quizzes",
  "Assessments",
  "System Design",
  "AI/ML",
  "Interview Prep",
] as const

export type PracticeCategory = (typeof PRACTICE_CATEGORIES)[number]

export interface SkillProfile {
  id: string
  name: string
  category: string
  description: string
  problemsSolved: number
  totalProblems: number
  accuracyRate: number
  masteryLevel: string
  difficultyProgression: {
    easy: { solved: number; total: number }
    medium: { solved: number; total: number }
    hard: { solved: number; total: number }
  }
  recentActivity: Array<{
    action: string
    problemTitle: string
    timestamp: string
    status: "solved" | "attempted" | "reviewed"
  }>
  weakAreas: string[]
}

const SKILL_PROFILES: Record<string, SkillProfile> = {
  "hash-maps": {
    id: "hash-maps",
    name: "Hash Maps",
    category: "Data Structures & Algorithms",
    description: "Constant-time associative lookup, frequency counters, and complement pair matching.",
    problemsSolved: 14,
    totalProblems: 18,
    accuracyRate: 82,
    masteryLevel: "Level 2 · Working Knowledge",
    difficultyProgression: {
      easy: { solved: 6, total: 6 },
      medium: { solved: 6, total: 8 },
      hard: { solved: 2, total: 4 },
    },
    recentActivity: [
      { action: "Solved", problemTitle: "Two Sum — Optimal Hash Map", timestamp: "15 min ago", status: "solved" },
      { action: "Passed 4/4 testcases", problemTitle: "Subarray Sum Equals K", timestamp: "Yesterday", status: "solved" },
      { action: "Reviewed editorial", problemTitle: "Group Anagrams", timestamp: "3 days ago", status: "reviewed" },
    ],
    weakAreas: [
      "Handling collision chaining and high-load hash resize edge cases",
      "Combining hash tables with two-pointer frequency windows",
      "Prefix sum boundary conditions with negative target integers",
    ],
  },
  "sliding-window": {
    id: "sliding-window",
    name: "Sliding Window",
    category: "Algorithmic Patterns",
    description: "Subarray/substring window optimization with expanding right and contracting left pointers.",
    problemsSolved: 8,
    totalProblems: 15,
    accuracyRate: 64,
    masteryLevel: "Level 1 · Developing",
    difficultyProgression: {
      easy: { solved: 4, total: 4 },
      medium: { solved: 3, total: 7 },
      hard: { solved: 1, total: 4 },
    },
    recentActivity: [
      { action: "Attempted", problemTitle: "Longest Substring Without Repeating Characters", timestamp: "2 hours ago", status: "attempted" },
      { action: "Solved", problemTitle: "Maximum Sum Subarray of Size K", timestamp: "3 days ago", status: "solved" },
      { action: "Failed edge testcase", problemTitle: "Minimum Window Substring", timestamp: "5 days ago", status: "attempted" },
    ],
    weakAreas: [
      "Premature left-pointer contraction when shrinking conditions are unmet",
      "Window state preservation across dynamic character frequency maps",
      "Monotonic deque maintenance for sliding window maximums",
    ],
  },
  "two-pointers": {
    id: "two-pointers",
    name: "Two Pointers",
    category: "Algorithmic Patterns",
    description: "Inward converging and fast/slow pointer traversals for sorted arrays and linked lists.",
    problemsSolved: 12,
    totalProblems: 16,
    accuracyRate: 79,
    masteryLevel: "Level 2 · Working Knowledge",
    difficultyProgression: {
      easy: { solved: 5, total: 5 },
      medium: { solved: 5, total: 7 },
      hard: { solved: 2, total: 4 },
    },
    recentActivity: [
      { action: "Solved", problemTitle: "Trapping Rainwater", timestamp: "Yesterday", status: "solved" },
      { action: "Solved", problemTitle: "3Sum with duplicate deduplication", timestamp: "4 days ago", status: "solved" },
      { action: "Reviewed", problemTitle: "Linked List Cycle Detection", timestamp: "Last week", status: "reviewed" },
    ],
    weakAreas: [
      "Skip-logic for duplicate elements in multi-pointer k-sum problems",
      "Pointer convergence when array contains negative numbers",
    ],
  },
  "binary-trees": {
    id: "binary-trees",
    name: "Binary Trees",
    category: "Hierarchical Data Structures",
    description: "DFS and BFS traversals, recursion unwinding, and tree topology invariants.",
    problemsSolved: 10,
    totalProblems: 20,
    accuracyRate: 71,
    masteryLevel: "Level 2 · Working Knowledge",
    difficultyProgression: {
      easy: { solved: 5, total: 6 },
      medium: { solved: 4, total: 9 },
      hard: { solved: 1, total: 5 },
    },
    recentActivity: [
      { action: "Solved", problemTitle: "Binary Tree Level Order Traversal", timestamp: "2 days ago", status: "solved" },
      { action: "Attempted", problemTitle: "Lowest Common Ancestor", timestamp: "4 days ago", status: "attempted" },
      { action: "Reviewed", problemTitle: "Invert Binary Tree", timestamp: "1 week ago", status: "reviewed" },
    ],
    weakAreas: [
      "Bottom-up recursion return types in diameter and max path sum",
      "Iterative post-order traversal using single-stack peek",
    ],
  },
  "dynamic-programming": {
    id: "dynamic-programming",
    name: "Dynamic Programming",
    category: "Optimization Algorithms",
    description: "Optimal substructure, overlapping subproblems, memoization vs bottom-up tabulation.",
    problemsSolved: 9,
    totalProblems: 24,
    accuracyRate: 58,
    masteryLevel: "Level 1 · Developing",
    difficultyProgression: {
      easy: { solved: 4, total: 5 },
      medium: { solved: 4, total: 12 },
      hard: { solved: 1, total: 7 },
    },
    recentActivity: [
      { action: "Solved", problemTitle: "Coin Change (Fewest Coins)", timestamp: "3 days ago", status: "solved" },
      { action: "Attempted", problemTitle: "Longest Increasing Subsequence", timestamp: "5 days ago", status: "attempted" },
      { action: "Reviewed", problemTitle: "0/1 Knapsack Space Optimization", timestamp: "1 week ago", status: "reviewed" },
    ],
    weakAreas: [
      "State compression from 2D DP matrix to 1D rolling array",
      "Formulating base cases in game-theory and interval DP problems",
    ],
  },
  "system-design": {
    id: "system-design",
    name: "System Design",
    category: "Distributed Systems Architecture",
    description: "Rate limiting, consistent hashing, caching layers, idempotency, and message queuing.",
    problemsSolved: 6,
    totalProblems: 12,
    accuracyRate: 85,
    masteryLevel: "Level 2 · Working Knowledge",
    difficultyProgression: {
      easy: { solved: 2, total: 2 },
      medium: { solved: 3, total: 6 },
      hard: { solved: 1, total: 4 },
    },
    recentActivity: [
      { action: "Completed", problemTitle: "Distributed Token-Bucket Rate Limiter", timestamp: "Yesterday", status: "solved" },
      { action: "Reviewed", problemTitle: "Base62 Hash ID Generator with Murmur3", timestamp: "4 days ago", status: "reviewed" },
      { action: "Designed", problemTitle: "Idempotent Payment Webhook Processor", timestamp: "Last week", status: "solved" },
    ],
    weakAreas: [
      "Redis distributed lock lease renewal and fence token validation",
      "Dead-letter queue retry mechanisms with exponential jitter",
    ],
  },
}

export interface PracticeChallengeItem extends ChallengeCardProps {
  category: PracticeCategory
  skill: string
  description?: string
  actionLabel?: string
}

export const PRACTICE_CHALLENGES: PracticeChallengeItem[] = [
  // 1. DSA
  {
    id: "dsa-two-sum",
    slug: "two-sum",
    title: "Two Sum",
    category: "DSA",
    skill: "Hash Maps",
    difficulty: "Medium",
    topic: "ARRAYS",
    estimatedMinutes: 20,
    solvedCount: 14200,
    acceptanceRate: "68.5%",
    status: "attempted",
    isDaily: true,
    description: "Find two indices that sum up to target in O(n) time using an optimal single-pass hash map.",
  },
  {
    id: "dsa-sliding-window-max",
    slug: "sliding-window-maximum",
    title: "Sliding Window Maximum",
    category: "DSA",
    skill: "Sliding Window",
    difficulty: "Hard",
    topic: "Monotonic Deque",
    estimatedMinutes: 30,
    solvedCount: 3240,
    acceptanceRate: "42.8%",
    description: "Find the maximum elements in all sliding windows of size k using a monotonic deque.",
  },
  {
    id: "dsa-longest-substring",
    slug: "longest-substring-without-repeating-characters",
    title: "Longest Substring Without Repeating Characters",
    category: "DSA",
    skill: "Sliding Window",
    difficulty: "Medium",
    topic: "Sliding Window",
    estimatedMinutes: 20,
    solvedCount: 9120,
    acceptanceRate: "54.2%",
    status: "attempted",
    description: "Determine the length of the longest substring without repeating characters using variable window sliding.",
  },
  {
    id: "dsa-trapping-rain-water",
    slug: "trapping-rainwater",
    title: "Trapping Rainwater",
    category: "DSA",
    skill: "Two Pointers",
    difficulty: "Hard",
    topic: "Two Pointers",
    estimatedMinutes: 35,
    solvedCount: 4890,
    acceptanceRate: "48.1%",
    description: "Compute total volume of trapped water across an elevation map using convergent two pointers.",
  },
  {
    id: "dsa-reverse-linked-list",
    slug: "reverse-linked-list",
    title: "Reverse a Singly Linked List",
    category: "DSA",
    skill: "Linked Lists",
    difficulty: "Easy",
    topic: "Linked List",
    estimatedMinutes: 15,
    solvedCount: 16800,
    acceptanceRate: "74.1%",
    status: "solved",
    description: "Reverse a singly linked list iteratively in O(n) time and O(1) auxiliary memory.",
  },
  {
    id: "dsa-binary-tree-level-order",
    slug: "binary-tree-level-order-traversal",
    title: "Binary Tree Level Order Traversal",
    category: "DSA",
    skill: "Binary Trees",
    difficulty: "Medium",
    topic: "BFS Queue",
    estimatedMinutes: 20,
    solvedCount: 7890,
    acceptanceRate: "58.4%",
    description: "Return the level order traversal of binary tree node values using an iterative BFS queue.",
  },
  {
    id: "dsa-coin-change",
    slug: "coin-change",
    title: "Coin Change (Fewest Coins)",
    category: "DSA",
    skill: "Dynamic Programming",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    estimatedMinutes: 25,
    solvedCount: 8200,
    acceptanceRate: "45.9%",
    description: "Find the fewest number of coins needed to make up a given amount using bottom-up 1D DP tabulation.",
  },
  {
    id: "dsa-lru-cache",
    slug: "lru-cache",
    title: "LRU Cache Architecture",
    category: "DSA",
    skill: "Hash Maps",
    difficulty: "Medium",
    topic: "Doubly Linked List",
    estimatedMinutes: 30,
    solvedCount: 6540,
    acceptanceRate: "41.8%",
    description: "Implement Least Recently Used (LRU) cache with O(1) get and put using a hash map and doubly linked list.",
  },

  // 2. Coding
  {
    id: "py-custom-iterator",
    slug: "python-custom-iterator-generator",
    title: "Implement Infinite Memory-Safe Generator",
    category: "Coding",
    skill: "Python Runtime",
    difficulty: "Medium",
    topic: "Generators & Yield",
    estimatedMinutes: 20,
    solvedCount: 1820,
    acceptanceRate: "52.1%",
    description: "Build a memory-bounded streaming generator that produces infinite non-repeating primes without OOM.",
  },
  {
    id: "py-async-pool",
    slug: "python-asyncio-concurrency-pool",
    title: "Asyncio Semaphore Task Throttler",
    category: "Coding",
    skill: "Async Concurrency",
    difficulty: "Hard",
    topic: "Asyncio & Tasks",
    estimatedMinutes: 35,
    solvedCount: 940,
    acceptanceRate: "39.4%",
    description: "Construct a concurrent task throttling pool with rate limiting and timeout backoff using Python asyncio.",
  },
  {
    id: "java-reentrant-lock",
    slug: "java-custom-thread-pool-executor",
    title: "Bounded Blocking Queue with ReentrantLock",
    category: "Coding",
    skill: "Java Concurrency",
    difficulty: "Hard",
    topic: "Locks & Conditions",
    estimatedMinutes: 35,
    solvedCount: 1120,
    acceptanceRate: "38.6%",
    description: "Implement a thread-safe circular blocking queue using Java ReentrantLock and explicit Condition variables.",
  },
  {
    id: "java-stream-collector",
    slug: "java-custom-stream-collector",
    title: "Custom Stream Collector for Grouping",
    category: "Coding",
    skill: "Java Streams",
    difficulty: "Medium",
    topic: "Java 21 Streams",
    estimatedMinutes: 20,
    solvedCount: 2450,
    acceptanceRate: "51.8%",
    description: "Create an immutable multi-level grouping Collector that accumulates metrics into a thread-safe ConcurrentMap.",
  },
  {
    id: "js-custom-promise-all",
    slug: "javascript-custom-promise-all-settled",
    title: "Implement Promise.allSettled from Scratch",
    category: "Coding",
    skill: "JavaScript Internals",
    difficulty: "Medium",
    topic: "Async & Microtasks",
    estimatedMinutes: 25,
    solvedCount: 3890,
    acceptanceRate: "47.2%",
    description: "Write Promise.allSettled from ground principles using only primitive Promises, maintaining resolution order.",
  },
  {
    id: "js-event-emitter",
    slug: "javascript-custom-event-emitter",
    title: "Custom Event Emitter with Once & Wildcard",
    category: "Coding",
    skill: "JavaScript Internals",
    difficulty: "Medium",
    topic: "Events & Prototypes",
    estimatedMinutes: 20,
    solvedCount: 4210,
    acceptanceRate: "58.0%",
    description: "Implement a robust event subscriber bus with .on(), .once(), .off(), and namespaced wildcard matchers.",
  },
  {
    id: "sql-nth-highest-salary",
    slug: "sql-nth-highest-salary",
    title: "Nth Highest Employee Compensation",
    category: "Coding",
    skill: "SQL Querying",
    difficulty: "Medium",
    topic: "DENSE_RANK() Window",
    estimatedMinutes: 15,
    solvedCount: 5410,
    acceptanceRate: "61.3%",
    description: "Formulate an optimal PostgreSQL query utilizing DENSE_RANK() window functions with null fallbacks.",
  },

  // 3. Quizzes
  {
    id: "quiz-memory-heap-stack",
    slug: "quiz-memory-heap-stack",
    title: "Memory Management & Heap vs Stack",
    category: "Quizzes",
    skill: "Systems Memory",
    difficulty: "Easy",
    topic: "Memory Architecture",
    estimatedMinutes: 15,
    solvedCount: 4120,
    acceptanceRate: "78.2%",
    actionLabel: "Start Quiz",
    description: "Test your mental model of stack frames, heap allocation, pointer lifetime, and garbage collection pauses.",
  },
  {
    id: "quiz-time-complexity-master",
    slug: "quiz-time-complexity-master",
    title: "Asymptotic Notation & Master Theorem",
    category: "Quizzes",
    skill: "Algorithm Analysis",
    difficulty: "Medium",
    topic: "Time Complexity",
    estimatedMinutes: 12,
    solvedCount: 3890,
    acceptanceRate: "62.4%",
    actionLabel: "Start Quiz",
    description: "8 rapid-fire algorithmic questions analyzing divide-and-conquer recurrence relations and Big-O bounds.",
  },
  {
    id: "quiz-python-gil-internals",
    slug: "quiz-python-gil-internals",
    title: "Python GIL & Concurrency Internals",
    category: "Quizzes",
    skill: "Python Runtime",
    difficulty: "Medium",
    topic: "Python Runtime",
    estimatedMinutes: 15,
    solvedCount: 2980,
    acceptanceRate: "55.1%",
    actionLabel: "Start Quiz",
    description: "10 diagnostic questions probing thread switching, GIL contention, multi-processing, and CPython bytecode.",
  },
  {
    id: "quiz-sql-indexing-btrees",
    slug: "quiz-sql-indexing-btrees",
    title: "SQL Indexing, B-Trees & Query Plans",
    category: "Quizzes",
    skill: "Database Internals",
    difficulty: "Hard",
    topic: "Database Systems",
    estimatedMinutes: 15,
    solvedCount: 2110,
    acceptanceRate: "49.0%",
    actionLabel: "Start Quiz",
    description: "Test your understanding of composite indexes, covering queries, index scan vs seq scan, and vacuuming.",
  },

  // 4. Assessments
  {
    id: "assessment-core-dsa-benchmark",
    slug: "assessment-core-dsa-benchmark",
    title: "Core DSA Engineering Benchmark",
    category: "Assessments",
    skill: "Data Structures",
    difficulty: "Medium",
    topic: "Timed Benchmark",
    estimatedMinutes: 60,
    solvedCount: 1850,
    acceptanceRate: "52.0%",
    actionLabel: "Begin Assessment",
    description: "3 timed algorithmic problems spanning sliding windows, binary search, and dynamic programming.",
  },
  {
    id: "assessment-backend-systems",
    slug: "assessment-backend-systems",
    title: "Backend Systems & Concurrency Assessment",
    category: "Assessments",
    skill: "Systems Engineering",
    difficulty: "Hard",
    topic: "Timed Benchmark",
    estimatedMinutes: 90,
    solvedCount: 820,
    acceptanceRate: "41.5%",
    actionLabel: "Begin Assessment",
    description: "4 real-world coding challenges covering distributed locks, deadlocks, streaming pipelines, and RPCs.",
  },
  {
    id: "assessment-frontend-dom-perf",
    slug: "assessment-frontend-dom-perf",
    title: "Frontend Performance & React DOM Benchmark",
    category: "Assessments",
    skill: "Web Architecture",
    difficulty: "Medium",
    topic: "Timed Benchmark",
    estimatedMinutes: 60,
    solvedCount: 1430,
    acceptanceRate: "58.2%",
    actionLabel: "Begin Assessment",
    description: "3 hands-on tasks optimizing reconciliation cycles, virtualized lists, and custom hooks memory leaks.",
  },

  // 5. System Design
  {
    id: "backend-token-bucket",
    slug: "system-design-token-bucket-rate-limiter",
    title: "Distributed Token-Bucket Rate Limiter",
    category: "System Design",
    skill: "System Design",
    difficulty: "Hard",
    topic: "Redis & Concurrency",
    estimatedMinutes: 35,
    solvedCount: 1450,
    acceptanceRate: "41.0%",
    actionLabel: "Review Architecture",
    description: "Design a high-throughput distributed rate limiter with sliding window tokens in Redis with atomic Lua scripts.",
  },
  {
    id: "sys-design-url-shortener",
    slug: "system-design-tinyurl-hashing",
    title: "Base62 Hash ID Generator with Murmur3",
    category: "System Design",
    skill: "System Design",
    difficulty: "Medium",
    topic: "Hashing & Base62",
    estimatedMinutes: 25,
    solvedCount: 2890,
    acceptanceRate: "53.2%",
    actionLabel: "Review Architecture",
    description: "Architect a collision-resistant 7-character URL key generator handling 100M writes per day with bi-directional decoders.",
  },
  {
    id: "sys-design-idempotent-webhooks",
    slug: "system-design-idempotent-webhooks",
    title: "Idempotent Payment Webhook Processor",
    category: "System Design",
    skill: "System Design",
    difficulty: "Hard",
    topic: "Distributed Locks",
    estimatedMinutes: 40,
    solvedCount: 910,
    acceptanceRate: "44.6%",
    actionLabel: "Review Architecture",
    description: "Construct an exactly-once event ingestion pipeline using database deduplication keys and transactional outbox.",
  },

  // 6. AI/ML
  {
    id: "ai-vector-cosine-similarity",
    slug: "ai-vector-cosine-similarity-engine",
    title: "Vector Cosine Similarity & Matrix Dot-Product",
    category: "AI/ML",
    skill: "NumPy & Embeddings",
    difficulty: "Medium",
    topic: "NumPy & Embeddings",
    estimatedMinutes: 25,
    solvedCount: 1780,
    acceptanceRate: "55.8%",
    description: "Implement high-throughput cosine similarity matching across batched high-dimensional vector embeddings.",
  },
  {
    id: "ai-token-chunking-sliding",
    slug: "ai-token-chunking-rag-pipeline",
    title: "Semantic Text Chunking with Token Overlap",
    category: "AI/ML",
    skill: "RAG & Tokenization",
    difficulty: "Medium",
    topic: "RAG & Tokenization",
    estimatedMinutes: 25,
    solvedCount: 1340,
    acceptanceRate: "50.4%",
    description: "Construct a deterministic text chunker with sliding token windows and sentence boundary preservation for RAG.",
  },
  {
    id: "ai-self-attention-scaled-dot",
    slug: "ai-self-attention-scaled-dot",
    title: "Scaled Dot-Product Self-Attention Engine",
    category: "AI/ML",
    skill: "PyTorch & Transformers",
    difficulty: "Hard",
    topic: "Transformers & Attention",
    estimatedMinutes: 35,
    solvedCount: 890,
    acceptanceRate: "37.2%",
    description: "Code multi-head attention from scratch: Q, K, V projections, causal masking, softmax scaling, and dropout.",
  },

  // 7. Interview Prep
  {
    id: "interview-prep-blind75-core",
    slug: "interview-prep-blind75-core",
    title: "Blind 75 High-Frequency Core Patterns",
    category: "Interview Prep",
    skill: "Interview Readiness",
    difficulty: "Medium",
    topic: "Curated 75 Problems",
    estimatedMinutes: 45,
    solvedCount: 5210,
    acceptanceRate: "63.0%",
    actionLabel: "Start Interview Track",
    description: "Master the 75 essential algorithmic interview challenges asked by FAANG and tier-1 engineering companies.",
  },
  {
    id: "interview-prep-system-design-mock",
    slug: "interview-prep-system-design-mock",
    title: "System Design Mock: Design WhatsApp / Slack",
    category: "Interview Prep",
    skill: "Interview Readiness",
    difficulty: "Hard",
    topic: "Real-Time Chat",
    estimatedMinutes: 45,
    solvedCount: 1720,
    acceptanceRate: "46.5%",
    actionLabel: "Start Mock Interview",
    description: "End-to-end architectural interview breakdown: connection pools, WebSocket gateways, and offline message storage.",
  },
  {
    id: "interview-prep-dp-top20",
    slug: "interview-prep-dp-top20",
    title: "Dynamic Programming Top 20 Tabulation",
    category: "Interview Prep",
    skill: "Interview Readiness",
    difficulty: "Hard",
    topic: "DP Patterns",
    estimatedMinutes: 40,
    solvedCount: 2340,
    acceptanceRate: "43.1%",
    actionLabel: "Start Interview Track",
    description: "The 20 most frequent DP patterns in technical interviews: knapsack, LIS, edit distance, and tree DP.",
  },
]

export function PracticeHub() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeSkillId, setActiveSkillId] = useState<string>("hash-maps")
  const [showVisualizerInfo, setShowVisualizerInfo] = useState(false)

  const activeSkill = SKILL_PROFILES[activeSkillId] || SKILL_PROFILES["hash-maps"]

  // Filtered challenges by Category, Difficulty, Search
  const filteredChallenges = useMemo(() => {
    return PRACTICE_CHALLENGES.filter((c) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchTitle = c.title.toLowerCase().includes(q)
        const matchTopic = c.topic?.toLowerCase().includes(q)
        const matchSkill = c.skill?.toLowerCase().includes(q)
        if (!matchTitle && !matchTopic && !matchSkill) return false
      }

      if (selectedCategory !== "All" && c.category !== selectedCategory) {
        return false
      }

      if (selectedDifficulty !== "All" && c.difficulty !== selectedDifficulty) {
        return false
      }

      return true
    })
  }, [searchQuery, selectedCategory, selectedDifficulty])

  // Daily Challenge (ARRAYS / Two Sum / Medium / 20 min / Skill: Hash Maps)
  const dailyChallenge = useMemo(() => {
    return PRACTICE_CHALLENGES.find((c) => c.isDaily) || PRACTICE_CHALLENGES[0]
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground py-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-semibold">Practice</span>
        </nav>

        {/* Header with Title and Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-secondary text-primary border border-border">
              <Code2 className="h-3.5 w-3.5" />
              <span>SKILL-BUILDING WORKSPACE</span>
            </div>
            <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-foreground">
              Practice
            </h1>
            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
              Targeted engineering challenges, multi-language sandbox compiler, real-time assertions, and diagnostic weakness remediation.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search challenges, skills..."
                className="w-full h-11 pl-10 pr-9 rounded-xl border border-border bg-card text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary shadow-2xs transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <Link
              href="/dsa/a2z-sheet"
              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-xs font-semibold text-foreground transition-colors font-mono shrink-0 shadow-2xs"
            >
              <Terminal className="h-4 w-4 text-primary" />
              <span className="hidden sm:inline">A2Z Sheet</span>
              <span>(474)</span>
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TOP: Today's Challenge | Current Skill | Practice Progress                 */}
        {/* ========================================================================= */}
        <section aria-labelledby="top-overview-heading" className="space-y-3">
          <h2 id="top-overview-heading" className="sr-only">
            Practice Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Today's Challenge Preview Card */}
            <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5 flex flex-col justify-between space-y-3 shadow-2xs relative overflow-hidden">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                    <Flame className="h-3.5 w-3.5 fill-current" />
                    Today&apos;s Challenge
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">
                    Daily
                  </span>
                </div>

                <div>
                  <div className="text-[11px] font-mono text-muted-foreground font-semibold">
                    {dailyChallenge.topic}
                  </div>
                  <h3 className="font-sans font-bold text-xl font-bold text-foreground">
                    {dailyChallenge.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground pt-0.5">
                  <span className="text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded font-semibold">
                    {dailyChallenge.difficulty}
                  </span>
                  <span>•</span>
                  <span>{dailyChallenge.estimatedMinutes} min</span>
                  <span>•</span>
                  <span className="text-foreground font-semibold">Skill: {dailyChallenge.skill}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-primary/10">
                <Link
                  href={`/practice/${dailyChallenge.slug}`}
                  className="inline-flex items-center justify-between w-full px-3.5 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover font-semibold text-xs transition-all shadow-2xs cursor-pointer"
                >
                  <span>Start Challenge</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* 2. Current Skill Focus Card */}
            <div className="p-5 rounded-2xl border border-border bg-card flex flex-col justify-between space-y-3 shadow-2xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Target className="h-3.5 w-3.5 text-primary" />
                    Current Skill
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-foreground font-semibold">
                    {activeSkill.masteryLevel.split("·")[0].trim()}
                  </span>
                </div>

                <div>
                  <h3 className="font-sans font-bold text-xl font-bold text-foreground">
                    {activeSkill.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                    {activeSkill.description}
                  </p>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-muted-foreground">Problems Solved</span>
                    <span className="text-foreground font-semibold">
                      {activeSkill.problemsSolved} / {activeSkill.totalProblems}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.round((activeSkill.problemsSolved / activeSkill.totalProblems) * 100)}%`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pt-0.5">
                    <span>Accuracy: {activeSkill.accuracyRate}%</span>
                    <span>3 to mastery</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border/60">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("skill-view-section")
                    el?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="inline-flex items-center justify-between w-full px-3.5 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-xs transition-all shadow-2xs cursor-pointer"
                >
                  <span>Inspect Skill Diagnostics</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* 3. Practice Progress & Subtle Gamification Card */}
            <div className="p-5 rounded-2xl border border-border bg-card flex flex-col justify-between space-y-3 shadow-2xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-primary" />
                    Practice Progress
                  </span>
                  {/* Subtle Streak Badge (prompt: use subtle streak, avoid giant XP) */}
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-bold flex items-center gap-1">
                    <Flame className="h-3 w-3 fill-current text-amber-500" />
                    5-day streak
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-sans font-bold text-3xl font-bold text-foreground">42</span>
                    <span className="text-xs font-mono text-muted-foreground">/ 120 Solved (35%)</span>
                  </div>
                  {/* Subtle Milestone indicator */}
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                    <Award className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="text-[11px] font-mono truncate">
                      Milestone: 3 problems to Level 2
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: "35%" }} />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span>Weekly Target: 4/5 days</span>
                    <span className="text-primary font-semibold">On Track</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border/60">
                <Link
                  href="/practice?filter=in-progress"
                  className="inline-flex items-center justify-between w-full px-3.5 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-xs transition-all shadow-2xs cursor-pointer"
                >
                  <span>Resume In-Progress (1)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* DAILY CHALLENGE: ARRAYS · Two Sum · Medium · 20 min · Skill: Hash Maps    */}
        {/* ========================================================================= */}
        <section
          aria-labelledby="daily-challenge-heading"
          className="p-6 sm:p-7 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card space-y-4 shadow-sm relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground flex items-center gap-1 shadow-2xs">
                <Flame className="h-3 w-3 fill-current" />
                DAILY CHALLENGE
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-secondary text-primary border border-border">
                ARRAYS
              </span>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-secondary text-foreground border border-border font-semibold">
                Skill: Hash Maps
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <span className="text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded font-semibold">
                Medium
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> 20 min
              </span>
              <span>•</span>
              <span>14,200 solved</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 id="daily-challenge-heading" className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
              Two Sum
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
              Given an array of integers <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground font-mono text-[11px]">nums</code> and an integer <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground font-mono text-[11px]">target</code>, return indices of the two numbers such that they add up to target. Optimize key-value lookup using a single-pass hash map for <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground font-mono text-[11px]">O(n)</code> time and <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground font-mono text-[11px]">O(n)</code> space.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/practice/two-sum"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover font-semibold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
            >
              <span>Start Challenge</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <ContextualAxelButton context="dsa" topicTitle="Two Sum" />

            <div className="text-[11px] font-mono text-muted-foreground sm:ml-auto">
              Refreshes in 11h 22m · Streak protected
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* RECOMMENDED PRACTICE & SKILL VIEW (Side-by-side Diagnostic Workspace)    */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* RECOMMENDED PRACTICE (Left 5 cols): Diagnostic Weakness Remediation */}
          <section
            aria-labelledby="recommended-practice-heading"
            className="lg:col-span-5 p-6 rounded-2xl border border-border bg-card space-y-5 shadow-2xs"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <Brain className="h-3.5 w-3.5" />
                  RECOMMENDED PRACTICE
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20">
                  Diagnostic Alert
                </span>
              </div>
              <h2 id="recommended-practice-heading" className="text-lg font-sans font-bold text-foreground">
                Targeted Remediation
              </h2>
            </div>

            {/* Diagnostic Alert Box */}
            <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-2">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-foreground">
                    You struggled with: <span className="text-amber-600 dark:text-amber-400">Sliding Window</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    Recent accuracy fell to 42% on variable-size window problems due to premature left-pointer shrinking. Targeted repetition will reinforce shrinking invariants.
                  </p>
                </div>
              </div>
            </div>

            {/* Recommended Problem List */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended: 3 targeted problems</span>
                <span>~75 min total</span>
              </div>

              <div className="space-y-2">
                {/* Problem 1 */}
                <Link
                  href="/practice/longest-substring-without-repeating-characters"
                  className="p-3 rounded-xl border border-border bg-secondary/30 hover:border-primary/50 hover:bg-secondary/60 flex items-center justify-between gap-3 transition-all text-left group"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                      1. Longest Substring Without Repeating Characters
                    </div>
                    <div className="text-[10px] font-mono text-muted-foreground flex items-center gap-1.5">
                      <span className="text-amber-600 dark:text-amber-400">Medium</span>
                      <span>•</span>
                      <span>20 min</span>
                      <span>•</span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">In Progress</span>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </Link>

                {/* Problem 2 */}
                <Link
                  href="/practice/two-sum"
                  className="p-3 rounded-xl border border-border bg-secondary/30 hover:border-primary/50 hover:bg-secondary/60 flex items-center justify-between gap-3 transition-all text-left group"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                      2. Minimum Size Subarray Sum
                    </div>
                    <div className="text-[10px] font-mono text-muted-foreground flex items-center gap-1.5">
                      <span className="text-amber-600 dark:text-amber-400">Medium</span>
                      <span>•</span>
                      <span>25 min</span>
                      <span>•</span>
                      <span className="text-foreground">Variable Window</span>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </Link>

                {/* Problem 3 */}
                <Link
                  href="/practice/sliding-window-maximum"
                  className="p-3 rounded-xl border border-border bg-secondary/30 hover:border-primary/50 hover:bg-secondary/60 flex items-center justify-between gap-3 transition-all text-left group"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                      3. Sliding Window Maximum
                    </div>
                    <div className="text-[10px] font-mono text-muted-foreground flex items-center gap-1.5">
                      <span className="text-rose-600 dark:text-rose-400">Hard</span>
                      <span>•</span>
                      <span>30 min</span>
                      <span>•</span>
                      <span className="text-foreground">Monotonic Deque</span>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </Link>
              </div>
            </div>

            <div className="pt-2 border-t border-border/60">
              <Link
                href="/practice/longest-substring-without-repeating-characters"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold transition-all shadow-2xs cursor-pointer"
              >
                <span>Practice</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          {/* SKILL VIEW (Right 7 cols): Detailed Skill Workspace */}
          <section
            id="skill-view-section"
            aria-labelledby="skill-view-heading"
            className="lg:col-span-7 p-6 rounded-2xl border border-border bg-card space-y-5 shadow-2xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5" />
                  <span>SKILL VIEW</span>
                </div>
                <h2 id="skill-view-heading" className="text-lg font-sans font-bold text-foreground">
                  Skill Mastery Profile
                </h2>
              </div>

              {/* Skill Switcher Tabs */}
              <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                {Object.values(SKILL_PROFILES).map((sk) => (
                  <button
                    key={sk.id}
                    type="button"
                    onClick={() => setActiveSkillId(sk.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      activeSkill.id === sk.id
                        ? "bg-secondary text-primary border border-primary/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }`}
                  >
                    {sk.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Skill Telemetry Grid */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-base text-foreground flex items-center gap-2">
                    <span>{activeSkill.name}</span>
                    <span className="text-[10px] font-mono font-normal text-muted-foreground px-2 py-0.5 rounded bg-secondary">
                      {activeSkill.category}
                    </span>
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{activeSkill.description}</p>
                </div>
                <div className="text-xs font-mono font-bold text-primary px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
                  {activeSkill.masteryLevel}
                </div>
              </div>

              {/* Problems Solved & Accuracy Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl border border-border bg-secondary/20">
                  <div className="text-[10px] font-mono text-muted-foreground uppercase">Problems Solved</div>
                  <div className="text-lg font-bold text-foreground mt-0.5">
                    {activeSkill.problemsSolved} <span className="text-xs text-muted-foreground font-normal">/ {activeSkill.totalProblems}</span>
                  </div>
                  <div className="text-[10px] font-mono text-primary font-semibold mt-0.5">
                    {Math.round((activeSkill.problemsSolved / activeSkill.totalProblems) * 100)}% completed
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-border bg-secondary/20">
                  <div className="text-[10px] font-mono text-muted-foreground uppercase">Accuracy Rate</div>
                  <div className="text-lg font-bold text-foreground mt-0.5">
                    {activeSkill.accuracyRate}%
                  </div>
                  <div className="text-[10px] font-mono text-primary dark:text-sky-400 font-semibold mt-0.5">
                    First-try pass rate
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-border bg-secondary/20 col-span-2 sm:col-span-1">
                  <div className="text-[10px] font-mono text-muted-foreground uppercase">Difficulty Progression</div>
                  <div className="text-xs font-mono text-foreground font-semibold mt-1">
                    E: {activeSkill.difficultyProgression.easy.solved}/{activeSkill.difficultyProgression.easy.total} · M: {activeSkill.difficultyProgression.medium.solved}/{activeSkill.difficultyProgression.medium.total} · H: {activeSkill.difficultyProgression.hard.solved}/{activeSkill.difficultyProgression.hard.total}
                  </div>
                  {/* Segmented progression bar */}
                  <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden flex gap-0.5 mt-1.5">
                    <div
                      className="bg-primary rounded-l-full h-full"
                      style={{
                        width: `${(activeSkill.difficultyProgression.easy.solved / activeSkill.totalProblems) * 100}%`,
                      }}
                      title="Easy solved"
                    />
                    <div
                      className="bg-amber-500 h-full"
                      style={{
                        width: `${(activeSkill.difficultyProgression.medium.solved / activeSkill.totalProblems) * 100}%`,
                      }}
                      title="Medium solved"
                    />
                    <div
                      className="bg-rose-500 rounded-r-full h-full"
                      style={{
                        width: `${(activeSkill.difficultyProgression.hard.solved / activeSkill.totalProblems) * 100}%`,
                      }}
                      title="Hard solved"
                    />
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold text-muted-foreground uppercase">
                  Recent Activity
                </div>
                <div className="space-y-1.5">
                  {activeSkill.recentActivity.map((act, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 rounded-lg bg-secondary/20 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            act.status === "solved"
                              ? "text-primary"
                              : act.status === "attempted"
                              ? "text-amber-500"
                              : "text-muted-foreground"
                          }`}
                        />
                        <span className="font-semibold text-foreground truncate">{act.problemTitle}</span>
                        <span className="text-[10px] font-mono text-muted-foreground">({act.action})</span>
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground shrink-0 ml-2">
                        {act.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weak Areas */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold text-muted-foreground uppercase flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  <span>Weak Areas</span>
                </div>
                <ul className="space-y-1.5">
                  {activeSkill.weakAreas.map((area, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-muted-foreground flex items-start gap-2 bg-secondary/20 p-2 rounded-lg"
                    >
                      <span className="text-amber-500 font-bold shrink-0">•</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action to Practice Active Skill */}
              <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                <span className="text-xs font-mono text-muted-foreground">
                  Ready to level up {activeSkill.name}?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery(activeSkill.name)
                    const el = document.getElementById("challenges-grid-section")
                    el?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-xs transition-colors"
                >
                  <span>Filter Problems by {activeSkill.name}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* ========================================================================= */}
        {/* VISUALIZERS: Accessible but not dominant (RAM, Array, Stack, Big-O)        */}
        {/* ========================================================================= */}
        <section
          aria-labelledby="visualizers-heading"
          className="p-5 rounded-2xl border border-border bg-secondary/30 space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 id="visualizers-heading" className="text-sm font-bold text-foreground flex items-center gap-2">
                  <span>Interactive Algorithm Visualizers</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">
                    Accessible On Demand
                  </span>
                </h2>
                <p className="text-xs text-muted-foreground">
                  Keep visualizers accessible when they improve conceptual understanding: memory layout, pointer movement, call stacks, and growth curves.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowVisualizerInfo(!showVisualizerInfo)}
              className="text-xs font-mono text-muted-foreground hover:text-foreground inline-flex items-center gap-1 self-start sm:self-center"
            >
              <span>{showVisualizerInfo ? "Hide Visualizer Guide" : "How to Use"}</span>
              {showVisualizerInfo ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>

          {showVisualizerInfo && (
            <div className="p-3.5 rounded-xl border border-border bg-card text-xs text-muted-foreground space-y-1">
              <div className="font-semibold text-foreground">Visualizer Best Practices:</div>
              <p>
                Visualizers are integrated directly into the problem-solving environment (under the &ldquo;Visualizer&rdquo; tab in the code editor). Open them when an algorithm requires step-by-step visual proof without interrupting your editor flow.
              </p>
            </div>
          )}

          {/* Clean Launcher Tiles (Accessible without dominating) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <Link
              href="/dashboard?tab=visualizers&engine=ram-inspector"
              className="p-3 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/40 text-left transition-all shadow-2xs group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-foreground group-hover:text-primary">
                <span>RAM Inspector</span>
                <Cpu className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary" />
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                Stack vs heap memory & pointer layouts
              </p>
            </Link>

            <Link
              href="/dashboard?tab=visualizers&engine=array-shifter"
              className="p-3 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/40 text-left transition-all shadow-2xs group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-foreground group-hover:text-primary">
                <span>Array Shifter</span>
                <ArrowRightLeft className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary" />
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                Sliding windows & two pointer motions
              </p>
            </Link>

            <Link
              href="/dashboard?tab=visualizers&engine=call-stack"
              className="p-3 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/40 text-left transition-all shadow-2xs group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-foreground group-hover:text-primary">
                <span>Call Stack</span>
                <Layers className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary" />
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                Recursion depth & return unwinding
              </p>
            </Link>

            <Link
              href="/dashboard?tab=visualizers&engine=big-o"
              className="p-3 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/40 text-left transition-all shadow-2xs group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-foreground group-hover:text-primary">
                <span>Big-O Racer</span>
                <Activity className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary" />
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                Empirical growth curve benchmarks
              </p>
            </Link>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* PRACTICE CATEGORIES: DSA, Coding, Quizzes, Assessments, System Design...   */}
        {/* ========================================================================= */}
        <div id="challenges-grid-section" className="space-y-4 pt-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                PRACTICE CATEGORIES
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                Showing {filteredChallenges.length} challenges
              </div>
            </div>

            {/* Exact 7 Categories Specified in Phase 5 */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === "All"
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/40"
                }`}
              >
                All Categories
              </button>
              {PRACTICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground shadow-2xs"
                      : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty and View Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">
                {selectedCategory === "All" ? "All Practice Challenges" : `${selectedCategory} Challenges`}
              </h2>
              <span className="text-xs font-mono text-muted-foreground">
                ({filteredChallenges.length})
              </span>
            </div>

            {/* Difficulty Filter */}
            <div className="flex items-center gap-1.5">
              {["All", "Easy", "Medium", "Hard"].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    selectedDifficulty === diff
                      ? "bg-secondary text-foreground font-bold border border-primary/40"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Challenge Cards Grid */}
          {filteredChallenges.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredChallenges.map((challenge) => (
                <ChallengeCard
                  key={challenge.id}
                  id={challenge.id}
                  slug={challenge.slug}
                  title={challenge.title}
                  difficulty={challenge.difficulty}
                  topic={challenge.topic}
                  estimatedMinutes={challenge.estimatedMinutes}
                  solvedCount={challenge.solvedCount}
                  acceptanceRate={challenge.acceptanceRate}
                  status={challenge.status}
                  isDaily={challenge.isDaily}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center space-y-3">
              <Terminal className="h-10 w-10 text-muted-foreground mx-auto opacity-60" />
              <h3 className="font-semibold text-foreground text-base">
                No practice problems found
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                No challenges match your active topic, category, or difficulty filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All")
                  setSelectedDifficulty("All")
                  setSearchQuery("")
                }}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary-hover cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
