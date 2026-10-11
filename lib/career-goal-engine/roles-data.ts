/**
 * ASCI Target Career Roles Data
 * Structured role definitions grounded in ASCI's curriculum and verified
 * hiring specifications from top engineering companies.
 */

import type { TargetRoleDefinition } from "./types"

export const TARGET_ROLE_DEFINITIONS: TargetRoleDefinition[] = [
  // =========================================================================
  // 1. AI ENGINEER
  // =========================================================================
  {
    id: "role-ai-engineer",
    slug: "ai-engineer",
    role: "AI Engineer",
    headline: "Architect, evaluate, and deploy production foundation model pipelines, RAG systems, and autonomous agent loops",
    description:
      "AI Engineers bridge the gap between cutting-edge foundation models and production software. They build scalable retrieval-augmented generation (RAG) pipelines, optimize model inference, benchmark accuracy with rigorous evaluation harnesses, and integrate autonomous agent tool loops.",
    marketDemand: "Highest Growth Discipline in 2026",
    salaryBenchmark: "₹25L – ₹48L / yr ($130k – $210k)",
    required_skills: [
      "Python",
      "Git",
      "APIs",
      "Machine Learning",
      "PyTorch",
      "LLM applications",
      "Model evaluation",
      "Deployment",
      "RAG",
    ],
    common_tools: [
      "Git",
      "Docker",
      "Hugging Face",
      "Postman",
      "VS Code",
      "Linux",
      "Weights & Biases",
    ],
    common_languages: ["Python", "SQL", "C++", "Bash"],
    common_frameworks: [
      "PyTorch",
      "FastAPI",
      "LangChain",
      "TensorFlow",
      "LlamaIndex",
      "Scikit-Learn",
    ],
    typical_projects: [
      {
        title: "Production RAG Pipeline with Hybrid Retrieval",
        description: "Vector database indexing with BM25 keyword fusion, semantic re-ranking, and token streaming.",
        technologies: ["Python", "FastAPI", "PostgreSQL", "Docker", "PyTorch"],
        proofArtifact: "GitHub repository with live demo, benchmarking test suite, and latency profiles under 200ms p95.",
      },
      {
        title: "Autonomous Agent Tool-Orchestration System",
        description: "ReAct reasoning loop with dynamic tool discovery, persistent conversation state, and automated unit test generation.",
        technologies: ["Python", "LangChain", "APIs", "Docker"],
        proofArtifact: "Self-contained evaluation harness verifying >90% tool-invocation accuracy across 50 test tasks.",
      },
      {
        title: "Parameter-Efficient LLM Fine-Tuning & Quantization",
        description: "Fine-tuned open-weight model with LoRA on domain data, benchmarked on perplexity and deployed with vLLM.",
        technologies: ["PyTorch", "Hugging Face", "Python", "Linux"],
        proofArtifact: "Weights & Biases evaluation report comparing base vs. fine-tuned accuracy on proprietary domain benchmarks.",
      },
    ],
    experience_expectations: {
      fresher: "Strong portfolio demonstrating 2+ production AI projects (e.g. evaluated RAG pipeline, fine-tuned model adapter), deep Python fluency, and basic containerized deployment.",
      intermediate: "1-3 years deploying AI models to production, optimizing token economics and latency, implementing CI/CD model benchmarking, and vector database management.",
      senior: "3+ years architecting distributed inference clusters, custom attention optimizations (e.g., vLLM / TensorRT), RLHF / DPO fine-tuning, and enterprise AI safety.",
    },
  },

  // =========================================================================
  // 2. BACKEND ENGINEER
  // =========================================================================
  {
    id: "role-backend-engineer",
    slug: "backend-engineer",
    role: "Backend Engineer",
    headline: "Build high-throughput distributed microservices, transactional databases, and resilient APIs",
    description:
      "Backend Engineers design, scale, and maintain the server-side infrastructure powering digital applications. They master distributed transaction isolation, database partitioning, REST & gRPC endpoint performance, caching architectures, and fault tolerance.",
    marketDemand: "Core Foundational Need",
    salaryBenchmark: "₹20L – ₹42L / yr ($115k – $180k)",
    required_skills: [
      "Go",
      "Python",
      "Java",
      "SQL",
      "PostgreSQL",
      "Redis",
      "APIs",
      "System Design",
      "Docker",
      "Git",
    ],
    common_tools: [
      "Docker",
      "Git",
      "Postman",
      "Linux",
      "Prometheus",
      "Grafana",
      "Jira",
    ],
    common_languages: ["Go", "Python", "Java", "SQL", "TypeScript", "Rust"],
    common_frameworks: ["FastAPI", "Spring Boot", "Express", "Node.js", "gRPC"],
    typical_projects: [
      {
        title: "Distributed In-Memory Key-Value Store",
        description: "Engineered with Raft consensus, consistent hashing, virtual node distribution, and custom binary serialization.",
        technologies: ["Go", "Docker", "Prometheus", "Linux"],
        proofArtifact: "Jepsen partition testing proof with zero data loss under simulated network splits, sustaining 30k+ IOPS.",
      },
      {
        title: "High-Throughput Financial Ledger Pipeline",
        description: "Idempotent event-driven settlement ledger with Kafka partitioned streams and PostgreSQL ACID isolation.",
        technologies: ["PostgreSQL", "Apache Kafka", "Java", "Docker"],
        proofArtifact: "Stress-tested benchmark processing 15,000 transactions/second with zero ledger discrepancies.",
      },
    ],
    experience_expectations: {
      fresher: "Deep understanding of relational database schemas (3NF, B-Trees, indexing), asynchronous REST/gRPC endpoints, and DSA algorithmic complexity.",
      intermediate: "1-3 years operating cloud databases, implementing distributed transactions (Saga / 2PC), and optimizing p99 service latency.",
      senior: "3+ years designing fault-tolerant multi-region architectures, disaster recovery pipelines, and enterprise data mesh schemas.",
    },
  },

  // =========================================================================
  // 3. FRONTEND ENGINEER
  // =========================================================================
  {
    id: "role-frontend-engineer",
    slug: "frontend-engineer",
    role: "Frontend Engineer",
    headline: "Craft ultra-responsive, accessible, and performant web interfaces with modern React, Next.js, and TypeScript",
    description:
      "Frontend Engineers build the user experience of modern web applications. They master client-side rendering paradigms (SSR, SSG, Server Actions), strict static typing, UI state machines, Core Web Vitals optimization, and design system engineering.",
    marketDemand: "High Ongoing Demand",
    salaryBenchmark: "₹18L – ₹36L / yr ($100k – $165k)",
    required_skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "HTML/CSS",
      "Tailwind CSS",
      "APIs",
      "Git",
    ],
    common_tools: [
      "Git",
      "Figma",
      "VS Code",
      "Chrome DevTools",
      "npm/pnpm",
      "Postman",
    ],
    common_languages: ["TypeScript", "JavaScript", "HTML/CSS"],
    common_frameworks: ["React", "Next.js", "Tailwind CSS", "Vue.js"],
    typical_projects: [
      {
        title: "Real-Time Collaborative Multi-User Canvas",
        description: "Peer-to-peer conflict-free replicated data type (CRDT) canvas allowing 50+ concurrent users with deterministic visual sync.",
        technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
        proofArtifact: "Lighthouse 100/100 performance score, 120 FPS render loop under 150ms synthetic latency.",
      },
      {
        title: "Enterprise Component Design System",
        description: "Accessible, token-driven component library with strict TypeScript props, theme switching, and WCAG AAA compliance.",
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        proofArtifact: "Storybook documentation with 100% automated interaction test coverage across all form controls.",
      },
    ],
    experience_expectations: {
      fresher: "Strong command of React hooks, state management, semantic HTML, Flexbox/Grid CSS, and strict TypeScript types.",
      intermediate: "1-3 years optimizing Core Web Vitals, architecting Next.js App Router applications, and implementing end-to-end component testing.",
      senior: "3+ years leading design systems, client-side caching strategies, micro-frontends, and web performance profiling.",
    },
  },

  // =========================================================================
  // 4. FULL-STACK SOFTWARE ENGINEER
  // =========================================================================
  {
    id: "role-full-stack-engineer",
    slug: "full-stack-engineer",
    role: "Full-Stack Software Engineer",
    headline: "End-to-end product development spanning interactive web frontends, scalable server APIs, and relational schemas",
    description:
      "Full-Stack Engineers own entire features from the database schema to the UI pixel. They excel in rapidly turning product specifications into production software, choosing the right tool for each layer of the technical stack.",
    marketDemand: "Universal Startup & Enterprise Demand",
    salaryBenchmark: "₹20L – ₹40L / yr ($110k – $175k)",
    required_skills: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "APIs",
      "Docker",
      "Git",
      "SQL",
    ],
    common_tools: [
      "Git",
      "Docker",
      "Postman",
      "VS Code",
      "Linux",
      "Figma",
    ],
    common_languages: ["TypeScript", "JavaScript", "Python", "SQL"],
    common_frameworks: ["Next.js", "React", "Express", "FastAPI", "Tailwind CSS"],
    typical_projects: [
      {
        title: "SaaS Multi-Tenant Analytics Platform",
        description: "End-to-end application featuring role-based auth, subscription billing, asynchronous export workers, and real-time dashboard charts.",
        technologies: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Tailwind CSS"],
        proofArtifact: "Production deployment with automated CI/CD pipeline, database migration scripts, and test suite.",
      },
      {
        title: "Real-Time Collaborative Workspace",
        description: "Full-stack real-time collaboration engine featuring WebSockets, presence tracking, PostgreSQL operational transform, and responsive Tailwind UI.",
        technologies: ["Next.js", "Node.js", "PostgreSQL", "Docker", "TypeScript"],
        proofArtifact: "Live deployed instance with automated GitHub Actions CI, unit & integration test suite with 95%+ coverage.",
      },
    ],
    experience_expectations: {
      fresher: "Demonstrated capability to ship and deploy a full-stack CRUD application with authentication, database migrations, and responsive UI.",
      intermediate: "1-3 years shipping production features independently across the stack, writing automated tests, and managing cloud deployments.",
      senior: "3+ years owning entire product lifecycles, technical RFCs, observability, and scaling database and frontend architectures.",
    },
  },

  // =========================================================================
  // 5. CLOUD & DEVOPS ENGINEER
  // =========================================================================
  {
    id: "role-cloud-devops-engineer",
    slug: "cloud-devops-engineer",
    role: "Cloud & DevOps Engineer",
    headline: "Automate infrastructure provisioning, container orchestration, and continuous delivery reliability",
    description:
      "Cloud & DevOps Engineers engineer the foundation that software runs upon. They write infrastructure-as-code, manage Kubernetes clusters, configure automated build/deploy pipelines, and implement production telemetry and alerting.",
    marketDemand: "Mission-Critical Enterprise Need",
    salaryBenchmark: "₹22L – ₹45L / yr ($120k – $190k)",
    required_skills: [
      "Docker",
      "Kubernetes",
      "AWS",
      "CI/CD",
      "Linux",
      "Terraform",
      "Git",
      "Bash",
      "Prometheus",
    ],
    common_tools: [
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "Linux",
    ],
    common_languages: ["Bash", "Python", "Go", "SQL"],
    common_frameworks: ["Terraform", "Docker", "Kubernetes"],
    typical_projects: [
      {
        title: "Zero-Downtime GitOps Kubernetes Fleet",
        description: "Automated declarative Kubernetes cluster with ArgoCD, sealed secrets, and automated canary rollouts.",
        technologies: ["Kubernetes", "Docker", "CI/CD", "Linux", "Prometheus"],
        proofArtifact: "Infrastructure repo with working Terraform scripts, Helm charts, and Prometheus alert configurations.",
      },
      {
        title: "Multi-Region Terraform Infrastructure as Code",
        description: "Provisioned multi-environment VPC, EKS cluster, IAM roles, and automated disaster recovery replication.",
        technologies: ["Terraform", "AWS", "Kubernetes", "CI/CD", "Linux"],
        proofArtifact: "Reusable Terraform module library with automated linting, security scanning (trivy), and Terratest harness.",
      },
    ],
    experience_expectations: {
      fresher: "Solid Linux command-line mastery, multi-stage Dockerfile packaging, and GitHub Actions workflow authoring.",
      intermediate: "1-3 years managing production Kubernetes workloads, writing modular Terraform, and managing zero-downtime releases.",
      senior: "3+ years architecting multi-region cloud security, disaster recovery runbooks, and site reliability engineering (SRE) SLOs.",
    },
  },

  // =========================================================================
  // 6. DATA SCIENTIST
  // =========================================================================
  {
    id: "role-data-scientist",
    slug: "data-scientist",
    role: "Data Scientist",
    headline: "Uncover empirical insights, statistical anomalies, and predictive models from complex enterprise datasets",
    description:
      "Data Scientists turn unstructured, noisy data into statistical confidence and predictive intelligence. They master statistical hypothesis testing, feature engineering, machine learning pipelines, and executive data storytelling.",
    marketDemand: "Strong Analytics Growth",
    salaryBenchmark: "₹20L – ₹40L / yr ($110k – $170k)",
    required_skills: [
      "Python",
      "SQL",
      "Pandas & NumPy",
      "Machine Learning",
      "Scikit-Learn",
      "Git",
      "Model evaluation",
    ],
    common_tools: [
      "Git",
      "PostgreSQL",
      "Linux",
      "VS Code",
    ],
    common_languages: ["Python", "SQL"],
    common_frameworks: ["Scikit-Learn", "Pandas", "PyTorch", "TensorFlow"],
    typical_projects: [
      {
        title: "Customer Churn Prediction & Attribution Pipeline",
        description: "End-to-end data pipeline cleaning 1M+ rows, training gradient boosting models, and computing SHAP feature attribution.",
        technologies: ["Python", "SQL", "Scikit-Learn", "Git"],
        proofArtifact: "Jupyter notebook with cross-validation proof, ROC-AUC > 0.88, and executive summary dashboard.",
      },
      {
        title: "E-Commerce Market Basket & Recommendation Engine",
        description: "Collaborative filtering and association rule mining on 5M+ transaction logs, generating personalized item recommendations.",
        technologies: ["Python", "Pandas", "Scikit-Learn", "SQL"],
        proofArtifact: "Evaluated model notebook with NDCG@10 metrics, A/B testing statistical power analysis, and interactive Streamlit UI.",
      },
    ],
    experience_expectations: {
      fresher: "Strong grasp of hypothesis testing, probability, exploratory data analysis with Pandas, and predictive classification.",
      intermediate: "1-3 years managing feature stores, building automated inference pipelines, and presenting findings to business stakeholders.",
      senior: "3+ years defining data architecture, causal inference modeling, and guiding machine learning product strategy.",
    },
  },
]

/**
 * Retrieves a target role by its slug or id
 */
export function getTargetRoleBySlug(slug: string): TargetRoleDefinition | undefined {
  if (!slug) return undefined
  const s = slug.toLowerCase().trim().replace(/_/g, "-")
  return TARGET_ROLE_DEFINITIONS.find(
    (r) => r.slug === s || r.id === s || r.role.toLowerCase() === s
  )
}

/**
 * Returns all predefined target roles
 */
export function getAllTargetRoles(): TargetRoleDefinition[] {
  return TARGET_ROLE_DEFINITIONS
}
