/**
 * ASCI Canonical Skill Taxonomy & Aliases Engine
 * Hierarchical skill classification with equivalent name mapping,
 * while preserving the candidate's original resume phrasing separately.
 */

import type { CanonicalSkill, SkillMatch } from "./types"

export const CANONICAL_SKILLS: CanonicalSkill[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // 1. PROGRAMMING
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "prog-python",
    name: "Python",
    category: "Programming",
    aliases: ["python", "py", "python3", "python 3", "cpython"],
    description: "Multi-paradigm language for AI, data pipelines, backend, and scripting.",
  },
  {
    id: "prog-java",
    name: "Java",
    category: "Programming",
    aliases: ["java", "core java", "java 8", "java 11", "java 17", "java 21", "jvm"],
    description: "Enterprise, object-oriented language for robust backend and Android systems.",
  },
  {
    id: "prog-javascript",
    name: "JavaScript",
    category: "Programming",
    aliases: ["javascript", "js", "es6", "es2020", "esnext", "ecmascript"],
    description: "Ubiquitous dynamic language for web, frontend, and asynchronous runtimes.",
  },
  {
    id: "prog-typescript",
    name: "TypeScript",
    category: "Programming",
    aliases: ["typescript", "ts"],
    description: "Strict syntactical superset of JavaScript adding static typing.",
  },
  {
    id: "prog-cpp",
    name: "C++",
    category: "Programming",
    aliases: ["c++", "cpp", "c/c++"],
    description: "High-performance systems language with low-level memory control and STL.",
  },
  {
    id: "prog-c",
    name: "C",
    category: "Programming",
    aliases: ["c", "ansi c"],
    description: "Foundational procedural programming language for OS kernels and embedded.",
  },
  {
    id: "prog-go",
    name: "Go",
    category: "Programming",
    aliases: ["go", "golang", "go lang"],
    description: "Concurrent systems programming language designed by Google for scalable cloud services.",
  },
  {
    id: "prog-rust",
    name: "Rust",
    category: "Programming",
    aliases: ["rust", "rustlang"],
    description: "Memory-safe systems programming language without garbage collection.",
  },
  {
    id: "prog-sql",
    name: "SQL",
    category: "Programming",
    aliases: ["sql", "structured query language"],
    description: "Domain-specific language for managing and querying relational databases.",
  },
  {
    id: "prog-bash",
    name: "Bash",
    category: "Programming",
    aliases: ["bash", "shell", "sh", "zsh", "shell scripting"],
    description: "Unix shell command language for workflow automation and CI/CD operations.",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 2. WEB & FRONTEND
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "web-react",
    name: "React",
    category: "Web",
    aliases: ["react", "reactjs", "react.js", "react 18", "react 19"],
    description: "Declarative component-based UI library for modern web applications.",
  },
  {
    id: "web-nextjs",
    name: "Next.js",
    category: "Web",
    aliases: ["nextjs", "next.js", "next", "next 14", "next 15", "next app router"],
    description: "Full-stack React framework featuring SSR, SSG, Server Actions, and Turbopack.",
  },
  {
    id: "web-vue",
    name: "Vue.js",
    category: "Web",
    aliases: ["vue", "vuejs", "vue.js", "vue 3"],
    description: "Progressive JavaScript framework for building reactive user interfaces.",
  },
  {
    id: "web-angular",
    name: "Angular",
    category: "Web",
    aliases: ["angular", "angularjs", "angular 2+"],
    description: "Opinionated enterprise framework for cross-platform desktop and web apps.",
  },
  {
    id: "web-html-css",
    name: "HTML/CSS",
    category: "Web",
    aliases: ["html", "css", "html5", "css3", "semantic html", "flexbox", "css grid"],
    description: "Foundational markup and styling standards of the World Wide Web.",
  },
  {
    id: "web-tailwind",
    name: "Tailwind CSS",
    category: "Web",
    aliases: ["tailwind", "tailwindcss", "tailwind css", "tailwind v4"],
    description: "Utility-first CSS framework for rapid responsive component composition.",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 3. BACKEND & DISTRIBUTED
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "web-nodejs",
    name: "Node.js",
    category: "Web",
    aliases: ["node", "nodejs", "node.js"],
    description: "V8 JavaScript runtime built for event-driven asynchronous network applications.",
  },
  {
    id: "web-express",
    name: "Express",
    category: "Web",
    aliases: ["express", "expressjs", "express.js"],
    description: "Minimalist and flexible web application framework for Node.js.",
  },
  {
    id: "backend-fastapi",
    name: "FastAPI",
    category: "Backend",
    aliases: ["fastapi", "fast-api", "fast api"],
    description: "Modern, high-performance Python web framework for building REST & OpenAPI microservices.",
  },
  {
    id: "backend-django",
    name: "Django",
    category: "Backend",
    aliases: ["django", "django rest framework", "drf"],
    description: "High-level Python web framework with batteries-included ORM and security.",
  },
  {
    id: "backend-flask",
    name: "Flask",
    category: "Backend",
    aliases: ["flask"],
    description: "Lightweight Python WSGI micro-framework.",
  },
  {
    id: "backend-springboot",
    name: "Spring Boot",
    category: "Backend",
    aliases: ["spring boot", "springboot", "spring", "spring framework", "spring cloud"],
    description: "Production-ready enterprise Java framework with auto-configuration and dependency injection.",
  },
  {
    id: "backend-apis",
    name: "APIs",
    category: "Backend",
    aliases: ["api", "apis", "rest", "rest api", "restful api", "restful apis", "api design"],
    description: "Application Programming Interfaces connecting heterogeneous software services.",
  },
  {
    id: "backend-graphql",
    name: "GraphQL",
    category: "Backend",
    aliases: ["graphql", "gql", "apollo graphql"],
    description: "Query language for APIs offering declarative data fetching and schemas.",
  },
  {
    id: "backend-grpc",
    name: "gRPC",
    category: "Backend",
    aliases: ["grpc", "protocol buffers", "protobuf"],
    description: "High-performance, open-source universal RPC framework by Google.",
  },
  {
    id: "backend-system-design",
    name: "System Design",
    category: "Backend",
    aliases: ["system design", "distributed systems", "hld", "lld", "software architecture", "scalability"],
    description: "Architectural disciplines for high-availability, partitioned, fault-tolerant platforms.",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 4. DATABASES & STORAGE
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "db-postgresql",
    name: "PostgreSQL",
    category: "Databases",
    aliases: ["postgresql", "postgres", "psql"],
    description: "Advanced open-source relational database with robust ACID compliance and JSON support.",
  },
  {
    id: "db-redis",
    name: "Redis",
    category: "Databases",
    aliases: ["redis", "redis cache"],
    description: "In-memory data structure store used as a distributed cache, message broker, and queue.",
  },
  {
    id: "db-mongodb",
    name: "MongoDB",
    category: "Databases",
    aliases: ["mongodb", "mongo"],
    description: "Leading document-oriented NoSQL database for flexible JSON schemas.",
  },
  {
    id: "db-kafka",
    name: "Apache Kafka",
    category: "Databases",
    aliases: ["kafka", "apache kafka", "kafka streams"],
    description: "Distributed event streaming platform for high-throughput fault-tolerant pub/sub pipelines.",
  },
  {
    id: "db-mysql",
    name: "MySQL",
    category: "Databases",
    aliases: ["mysql", "mariadb"],
    description: "Popular open-source relational database management system.",
  },
  {
    id: "db-dynamodb",
    name: "DynamoDB",
    category: "Databases",
    aliases: ["dynamodb", "aws dynamodb"],
    description: "Fully managed serverless key-value NoSQL database by AWS.",
  },
  {
    id: "db-supabase",
    name: "Supabase",
    category: "Databases",
    aliases: ["supabase"],
    description: "Open-source Firebase alternative powered by PostgreSQL, Auth, and Storage.",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 5. CLOUD & DEVOPS
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "ops-docker",
    name: "Docker",
    category: "Cloud & DevOps",
    aliases: ["docker", "dockerfile", "containerization", "containers", "docker compose"],
    description: "Containerization platform to package applications with their runtime dependencies.",
  },
  {
    id: "ops-kubernetes",
    name: "Kubernetes",
    category: "Cloud & DevOps",
    aliases: ["kubernetes", "k8s"],
    description: "Open-source container orchestration system for automating deployment and scaling.",
  },
  {
    id: "ops-aws",
    name: "AWS",
    category: "Cloud & DevOps",
    aliases: ["aws", "amazon web services", "aws cloud"],
    description: "Comprehensive cloud computing platform with EC2, S3, Lambda, and IAM services.",
  },
  {
    id: "ops-gcp",
    name: "Google Cloud",
    category: "Cloud & DevOps",
    aliases: ["google cloud", "gcp", "google cloud platform"],
    description: "Suite of cloud computing services running on the same infrastructure as Google.",
  },
  {
    id: "ops-azure",
    name: "Azure",
    category: "Cloud & DevOps",
    aliases: ["azure", "microsoft azure"],
    description: "Microsoft's public cloud platform for computing, networking, and analytics.",
  },
  {
    id: "ops-cicd",
    name: "CI/CD",
    category: "Cloud & DevOps",
    aliases: ["ci/cd", "cicd", "continuous integration", "github actions", "gitlab ci", "jenkins"],
    description: "Automated pipelines for build verification, automated testing, and release delivery.",
  },
  {
    id: "ops-linux",
    name: "Linux",
    category: "Cloud & DevOps",
    aliases: ["linux", "ubuntu", "debian", "rhel", "linux cli", "unix"],
    description: "The standard open-source operating system powering production cloud servers.",
  },
  {
    id: "ops-terraform",
    name: "Terraform",
    category: "Cloud & DevOps",
    aliases: ["terraform", "iac", "infrastructure as code"],
    description: "Declarative infrastructure as code tool to provision and manage cloud resources.",
  },
  {
    id: "ops-prometheus",
    name: "Prometheus",
    category: "Cloud & DevOps",
    aliases: ["prometheus", "metrics", "observability"],
    description: "Monitoring system and time series database for cloud-native metrics alerting.",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 6. AI & MACHINE LEARNING
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "ai-machine-learning",
    name: "Machine Learning",
    category: "AI/ML",
    aliases: ["machine learning", "ml", "statistical learning"],
    description: "Computational algorithms that learn patterns from training data to predict outcomes.",
  },
  {
    id: "ai-deep-learning",
    name: "Deep Learning",
    category: "AI/ML",
    aliases: ["deep learning", "dl", "neural networks", "ann", "cnn", "rnn", "transformers"],
    description: "Multi-layered artificial neural networks capable of learning complex representations.",
  },
  {
    id: "ai-pytorch",
    name: "PyTorch",
    category: "AI/ML",
    aliases: ["pytorch", "torch", "pytorch 2.0"],
    description: "Leading open-source deep learning framework with dynamic computation graphs.",
  },
  {
    id: "ai-tensorflow",
    name: "TensorFlow",
    category: "AI/ML",
    aliases: ["tensorflow", "tf", "keras"],
    description: "End-to-end open-source machine learning platform developed by Google.",
  },
  {
    id: "ai-llms",
    name: "LLMs",
    category: "AI/ML",
    aliases: ["llm", "llms", "large language models", "generative ai", "genai", "foundation models"],
    description: "Transformer-based language models trained on massive text corpora for generative tasks.",
  },
  {
    id: "ai-rag",
    name: "RAG",
    category: "AI/ML",
    aliases: ["rag", "retrieval augmented generation", "retrieval-augmented generation", "vector search"],
    description: "Architectures combining external information retrieval with generative language models.",
  },
  {
    id: "ai-langchain",
    name: "LangChain",
    category: "AI/ML",
    aliases: ["langchain", "langgraph", "llamaindex"],
    description: "Frameworks designed to orchestrate LLMs, retrieval engines, and autonomous tools.",
  },
  {
    id: "ai-model-eval",
    name: "Model evaluation",
    category: "AI/ML",
    aliases: ["model evaluation", "evaluation", "evals", "benchmarking", "model metrics", "perplexity", "f1 score"],
    description: "Rigorous quantitative methodologies to benchmark accuracy, bias, and inference latency.",
  },
  {
    id: "ai-deployment",
    name: "Deployment",
    category: "AI/ML",
    aliases: ["deployment", "model deployment", "serving", "mlops", "triton", "vllm", "ollama"],
    description: "Packaging, serving, and monitoring machine learning models in production infrastructure.",
  },
  {
    id: "ai-llm-apps",
    name: "LLM applications",
    category: "AI/ML",
    aliases: ["llm applications", "ai applications", "agentic workflows", "autonomous agents", "prompt engineering"],
    description: "End-to-end production systems powered by LLM reasoning, memory, and tool execution.",
  },
  {
    id: "ai-scikit",
    name: "Scikit-Learn",
    category: "AI/ML",
    aliases: ["scikit-learn", "scikit", "sklearn"],
    description: "Python library for classical predictive data analysis including regression and clustering.",
  },
  {
    id: "ai-pandas-numpy",
    name: "Pandas & NumPy",
    category: "AI/ML",
    aliases: ["pandas", "numpy", "dataframe"],
    description: "Core Python numerical arrays and relational dataframe manipulation packages.",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 7. TOOLS & METHODS
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "tool-git",
    name: "Git",
    category: "Tools & Methods",
    aliases: ["git", "version control", "vcs"],
    description: "Distributed version control system tracking source code modifications.",
  },
  {
    id: "tool-github",
    name: "GitHub",
    category: "Tools & Methods",
    aliases: ["github", "gitlab"],
    description: "Cloud-based hosting service for software development version control.",
  },
  {
    id: "tool-postman",
    name: "Postman",
    category: "Tools & Methods",
    aliases: ["postman", "insomnia", "api testing"],
    description: "Collaborative API client for designing, testing, and debugging endpoints.",
  },
  {
    id: "tool-agile",
    name: "Agile",
    category: "Tools & Methods",
    aliases: ["agile", "scrum", "sprints", "jira"],
    description: "Iterative project management methodology prioritizing continuous value delivery.",
  },
  {
    id: "tool-dsa",
    name: "Data Structures & Algorithms",
    category: "Core CS",
    aliases: ["dsa", "data structures", "algorithms", "algorithmic analysis", "asymptotic analysis", "dynamic programming"],
    description: "Algorithmic problem-solving paradigms: Trees, Graphs, Monotonic Stacks, DP, and Big-O efficiency.",
  },
]

// Fast lookup map for canonical matching
const ALIAS_LOOKUP = new Map<string, { canonical: CanonicalSkill; matchedAlias: string }>()

for (const skill of CANONICAL_SKILLS) {
  // Map canonical name itself (lowercased)
  ALIAS_LOOKUP.set(skill.name.toLowerCase(), { canonical: skill, matchedAlias: skill.name })

  // Map each alias
  for (const alias of skill.aliases) {
    ALIAS_LOOKUP.set(alias.toLowerCase(), { canonical: skill, matchedAlias: alias })
  }
}

/**
 * Normalizes any raw skill text into a Canonical Skill Match,
 * while preserving the candidate's exact raw wording.
 */
export function normalizeSkillToCanonical(rawInput: string): SkillMatch {
  const clean = rawInput.trim()
  const lower = clean.toLowerCase().replace(/[#]/g, "").trim()

  // Exact or alias match
  const directMatch = ALIAS_LOOKUP.get(lower) || ALIAS_LOOKUP.get(clean.toLowerCase())
  if (directMatch) {
    return {
      raw: clean,
      canonical: directMatch.canonical.name,
      category: directMatch.canonical.category,
      matchedViaAlias: directMatch.matchedAlias !== directMatch.canonical.name ? directMatch.matchedAlias : undefined,
    }
  }

  // Substring or pattern search if not directly indexed
  for (const skill of CANONICAL_SKILLS) {
    for (const alias of skill.aliases) {
      const regex = new RegExp(`(?:^|[^a-zA-Z0-9])${alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:$|[^a-zA-Z0-9])`, "i")
      if (regex.test(clean)) {
        return {
          raw: clean,
          canonical: skill.name,
          category: skill.category,
          matchedViaAlias: alias,
        }
      }
    }
  }

  // Fallback: preserve original text without inventing category
  return {
    raw: clean,
    canonical: clean,
    category: "Other",
  }
}

/**
 * Normalizes an array of raw skills and groups them by canonical representation,
 * preserving original wording as evidence.
 */
export function matchSkillsList(rawSkills: string[]): SkillMatch[] {
  const seenCanonical = new Set<string>()
  const result: SkillMatch[] = []

  for (const raw of rawSkills) {
    if (!raw || raw.trim().length === 0) continue
    const matched = normalizeSkillToCanonical(raw)
    const key = `${matched.canonical.toLowerCase()}__${matched.category}`
    if (!seenCanonical.has(key)) {
      seenCanonical.add(key)
      result.push(matched)
    }
  }

  return result
}

/**
 * Returns the hierarchical taxonomy grouped by primary Category
 */
export function getHierarchicalTaxonomy(): Record<string, string[]> {
  const tree: Record<string, string[]> = {}
  for (const s of CANONICAL_SKILLS) {
    if (!tree[s.category]) {
      tree[s.category] = []
    }
    tree[s.category].push(s.name)
  }
  return tree
}
