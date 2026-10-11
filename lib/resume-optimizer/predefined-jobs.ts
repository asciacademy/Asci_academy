/**
 * ASCI Predefined Target Jobs for Resume Optimization
 * Covers AI Engineering, Backend, Frontend, and General SWE tracks.
 */

import type { TargetJobDefinition } from "./types"

export const PREDEFINED_TARGET_JOBS: TargetJobDefinition[] = [
  {
    id: "job-google-ai",
    title: "AI Systems & Inference Engineer",
    company: "Google",
    location: "Bengaluru / Hybrid",
    workMode: "hybrid",
    roleCategory: "ai",
    requiredSkills: ["Python", "PyTorch", "LLMs", "RAG", "FastAPI", "Docker", "Vector Databases"],
    preferredSkills: ["Transformers", "vLLM", "Qdrant", "LangChain", "C++", "CUDA"],
    experienceLevel: "Entry-Level",
    keyResponsibilities: [
      "Architect and scale low-latency LLM inference pipelines with sub-100ms response times",
      "Deploy hybrid search RAG pipelines integrating dense vector embeddings and BM25 reranking",
      "Evaluate reasoning models on domain-specific benchmarks and automate AST code review pipelines",
    ],
    description:
      "Join the Google Cloud AI research and systems team building production-scale generative inference engines, autonomous tool-calling agents, and real-time retrieval architectures.",
  },
  {
    id: "job-amazon-ai-intern",
    title: "Applied AI Research Intern",
    company: "Amazon",
    location: "Hyderabad / Remote",
    workMode: "remote",
    roleCategory: "ai",
    requiredSkills: ["Python", "Machine Learning", "Transformers", "Data Structures", "PyTorch"],
    preferredSkills: ["Whisper", "WebSockets", "Hugging Face", "AWS Bedrock", "ChromaDB"],
    experienceLevel: "Internship",
    keyResponsibilities: [
      "Prototype multimodal vision and audio streaming pipelines for interactive AI assistants",
      "Benchmark transformer model checkpoints across latency, memory footprint, and perplexity",
      "Collaborate with senior scientists on multi-agent execution workflows",
    ],
    description:
      "Work alongside Amazon AI scientists developing next-generation multimodal assistants, acoustic models, and automated customer experience intelligence.",
  },
  {
    id: "job-razorpay-backend",
    title: "Backend Platform Engineer",
    company: "Razorpay",
    location: "Bengaluru",
    workMode: "hybrid",
    roleCategory: "backend",
    requiredSkills: ["Go", "PostgreSQL", "Distributed Systems", "Docker", "RESTful APIs", "Redis"],
    preferredSkills: ["Kafka", "Kubernetes", "gRPC", "Concurrency", "Raft", "High Availability"],
    experienceLevel: "Entry-Level",
    keyResponsibilities: [
      "Build fault-tolerant payment gateway microservices handling 20,000+ financial transactions/sec",
      "Optimize relational query execution plans, PostgreSQL indexes, and connection pooling",
      "Implement distributed sliding-window rate limiters with token-bucket Redis backends",
    ],
    description:
      "Design mission-critical financial backend infrastructure demanding 99.999% uptime, strict ACID consistency, and sub-millisecond network service latency.",
  },
  {
    id: "job-microsoft-sys-intern",
    title: "Backend Systems Intern",
    company: "Microsoft",
    location: "Bengaluru",
    workMode: "hybrid",
    roleCategory: "backend",
    requiredSkills: ["Go", "C++", "Linux", "Data Structures & Algorithms", "Docker"],
    preferredSkills: ["Kubernetes", "Distributed Storage", "Network Protocols", "Azure", "gRPC"],
    experienceLevel: "Internship",
    keyResponsibilities: [
      "Contribute to distributed key-value storage nodes running Paxos/Raft consensus",
      "Profile Linux kernel network socket buffers and asynchronous I/O performance",
      "Write comprehensive end-to-end regression suites and benchmark concurrency race conditions",
    ],
    description:
      "Join Microsoft Azure Core Systems engineering teams building global distributed cloud storage primitives and hyper-scale container orchestrators.",
  },
  {
    id: "job-adobe-fullstack",
    title: "Full-Stack Software Engineer",
    company: "Adobe",
    location: "Noida / Hybrid",
    workMode: "hybrid",
    roleCategory: "frontend",
    requiredSkills: ["React", "TypeScript", "Next.js", "Node.js", "HTML5/CSS3", "REST APIs"],
    preferredSkills: ["WebSockets", "CRDTs", "Tailwind CSS", "Jest", "GraphQL", "Accessibility"],
    experienceLevel: "Entry-Level",
    keyResponsibilities: [
      "Engineer collaborative web canvas interfaces with real-time multi-cursor synchronization",
      "Develop accessible, WCAG AAA compliant design system components in React and TypeScript",
      "Optimize frontend bundle sizes, tree-shaking, and server-side rendering performance",
    ],
    description:
      "Build next-generation creative cloud web applications, rich interactive design canvases, and real-time collaboration engines used by millions of global designers.",
  },
  {
    id: "job-zerodha-swe",
    title: "Core Software Engineer",
    company: "Zerodha",
    location: "Bengaluru",
    workMode: "onsite",
    roleCategory: "general",
    requiredSkills: ["Data Structures & Algorithms", "Python", "Go", "PostgreSQL", "Linux"],
    preferredSkills: ["WebSockets", "ClickHouse", "Systems Performance", "C", "Docker"],
    experienceLevel: "Entry-Level",
    keyResponsibilities: [
      "Build zero-bloat order execution and market data streaming systems with high efficiency",
      "Solve deep algorithmic throughput bottlenecks in event routing and ledger reconciliation",
      "Maintain clean, minimal dependency codebases with strict architectural discipline",
    ],
    description:
      "Engineering at Zerodha means building lean, reliable, and blazingly fast financial software that powers India's largest retail brokerage platform.",
  },
]
