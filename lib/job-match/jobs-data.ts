/**
 * Curated Premier Engineering Target Jobs
 * Real engineering benchmarks for Google, Microsoft, Amazon, Meta, NVIDIA, Stripe, Razorpay, Zerodha.
 */

import type { JobTarget } from "@/types/job"

export const CURATED_TARGET_JOBS: JobTarget[] = [
  {
    id: "google-swe-intern",
    title: "Software Engineering Intern",
    company: "Google",
    location: "Bengaluru / Hyderabad, India",
    tier: "Tier 1 Tech",
    experienceLevel: "Internship",
    description:
      "Join Google's engineering team to design, build, and deploy high-performance software systems. You will collaborate on core distributed storage, indexing engines, developer tools, or Cloud AI infrastructure.",
    requiredSkills: ["Python", "C++", "Data Structures", "Algorithms", "Git", "Distributed Systems"],
    preferredSkills: ["Go", "Linux", "Testing", "CI/CD", "Docker", "gRPC"],
    domainTerms: ["System Design", "Cloud", "Concurrency", "Throughput", "Latency", "Sub-millisecond"],
    behavioralSignals: ["Collaboration", "Technical Ownership", "Rigorous Problem Solving", "Peer Review"],
    technicalConcepts: ["Distributed Consensus", "B-Trees", "Hash Tables", "Virtual Memory", "Asymptotic Complexity"],
    responsibilities: [
      "Write clean, maintainable, and highly optimized code adhering to Google engineering practices",
      "Benchmark algorithmic bottlenecks and optimize resource consumption across distributed clusters",
      "Participate in design reviews and implement automated unit, integration, and load tests",
    ],
  },
  {
    id: "stripe-platform-eng",
    title: "Software Engineer — Platform & Core Systems",
    company: "Stripe",
    location: "Remote / Bengaluru",
    tier: "Tier 1 Tech",
    experienceLevel: "New Grad",
    description:
      "Stripe builds economic infrastructure for the internet. Platform engineers design the fault-tolerant distributed ledger, idempotent transactional APIs, and observability systems handling hundreds of billions in payment volume.",
    requiredSkills: ["Go", "Distributed Systems", "SQL", "PostgreSQL", "REST APIs", "Idempotency"],
    preferredSkills: ["Redis", "Kafka", "Ruby", "Kubernetes", "Observability", "Rate Limiting"],
    domainTerms: ["ACID Guarantees", "Financial Consistency", "Zero-Downtime Migration", "p99 Latency"],
    behavioralSignals: ["Clear Technical Writing", "Customer Empathy", "Operational Rigor", "Autonomous Execution"],
    technicalConcepts: ["Two-Phase Commit", "Distributed Locking", "Write-Ahead Logging", "Linearizability"],
    responsibilities: [
      "Design and maintain core transaction processing pipelines demanding 99.999% global uptime",
      "Build resilient fallback mechanisms and idempotent webhooks for international payment rails",
      "Improve database connection pooling and query isolation under high concurrent write loads",
    ],
  },
  {
    id: "amazon-sde-intern",
    title: "Software Development Engineer (SDE) Intern",
    company: "Amazon",
    location: "Bengaluru / Chennai, India",
    tier: "Tier 1 Tech",
    experienceLevel: "Internship",
    description:
      "Work with AWS or Amazon Retail teams to build distributed systems that scale to hundreds of millions of customers globally.",
    requiredSkills: ["Java", "Object-Oriented Design", "Data Structures", "Algorithms", "AWS"],
    preferredSkills: ["DynamoDB", "Python", "Linux", "JUnit", "Microservices", "Docker"],
    domainTerms: ["Cloud Architecture", "Event-Driven Systems", "High Availability", "Scalability"],
    behavioralSignals: ["Customer Obsession", "Ownership", "Bias for Action", "Deliver Results"],
    technicalConcepts: ["CAP Theorem", "Sharding", "Consistent Hashing", "Object Modeling"],
    responsibilities: [
      "Develop customer-facing features using modern AWS cloud-native primitives",
      "Implement comprehensive automated regression tests and monitor operational alarms",
      "Analyze latency and operational telemetry to identify software optimization opportunities",
    ],
  },
  {
    id: "nvidia-ai-systems",
    title: "AI Systems Software Engineer",
    company: "NVIDIA",
    location: "Bengaluru / Pune, India",
    tier: "Tier 1 Tech",
    experienceLevel: "New Grad",
    description:
      "Accelerate the future of AI. Build CUDA kernels, distributed tensor parallelism pipelines, and high-performance inference servers powering enterprise deep learning models.",
    requiredSkills: ["C++", "Python", "PyTorch", "CUDA", "Linux", "Computer Architecture"],
    preferredSkills: ["Triton Inference Server", "TensorRT", "Docker", "MPI", "NCCL", "Profiling"],
    domainTerms: ["GPU Memory Bandwidth", "Zero-Copy Transfer", "Kernel Fusion", "FP8 Quantization"],
    behavioralSignals: ["Attention to Detail", "Deep Technical Curiosity", "Pioneering Mindset"],
    technicalConcepts: ["Memory Coalescing", "SIMD/SIMT", "Asynchronous Streams", "Thread Block Scheduling"],
    responsibilities: [
      "Optimize deep neural network inference latency and compute utilization on NVIDIA GPUs",
      "Develop C++ extensions and custom CUDA kernels for state-of-the-art transformer architectures",
      "Profile memory bottlenecks using NVIDIA Nsight Systems and eliminate host-to-device bottlenecks",
    ],
  },
  {
    id: "razorpay-backend-eng",
    title: "Backend Platform Engineer",
    company: "Razorpay",
    location: "Bengaluru, India",
    tier: "Top Fintech",
    experienceLevel: "New Grad",
    description:
      "Power India's financial backbone. Scale high-concurrency payment switching engines, banking partner reconciliations, and payout microservices.",
    requiredSkills: ["Go", "PostgreSQL", "Redis", "Kafka", "Distributed Systems", "Docker"],
    preferredSkills: ["Kubernetes", "gRPC", "Prometheus", "Elasticsearch", "CI/CD"],
    domainTerms: ["Fintech Transactions", "Double-Entry Bookkeeping", "Webhook Queues", "Graceful Degradation"],
    behavioralSignals: ["First-Principles Thinking", "Extreme Accountability", "Speed of Execution"],
    technicalConcepts: ["Partition Rebalancing", "Optimistic Concurrency", "Event Sourcing", "Connection Pooling"],
    responsibilities: [
      "Engineer payment gateway microservices handling 25,000+ financial TPS during festive flash sales",
      "Refactor relational database queries and configure read-replicas to prevent connection pool exhaustion",
      "Implement automated retry mechanisms with exponential backoff and dead-letter queues",
    ],
  },
  {
    id: "zerodha-core-eng",
    title: "Core Systems Engineer",
    company: "Zerodha",
    location: "Bengaluru, India",
    tier: "Top Fintech",
    experienceLevel: "New Grad",
    description:
      "Zerodha builds Kite, India's largest trading platform. We love minimal dependencies, pristine software architecture, self-hosted infrastructure, and low-latency systems.",
    requiredSkills: ["Go", "PostgreSQL", "Linux", "WebSockets", "Data Structures", "Networks"],
    preferredSkills: ["Python", "Redis", "C", "Vanilla JavaScript", "HTTP/2", "Bash"],
    domainTerms: ["Order Matching", "Tick Streaming", "Zero Bloat", "Low Resource Footprint"],
    behavioralSignals: ["Pragmatism", "Self-Sufficiency", "Deep Care for Simplicity", "Open Source Spirit"],
    technicalConcepts: ["Zero-Copy Serialization", "Socket Buffer Tuning", "Single-Threaded Event Loop", "Memory Efficiency"],
    responsibilities: [
      "Build lean, lightweight backend utilities handling massive concurrent WebSocket market-depth subscriptions",
      "Eliminate unnecessary abstractions to minimize memory footprint and binary executable size",
      "Monitor bare-metal Linux servers and optimize TCP/IP stack parameters for tick delivery",
    ],
  },
]
