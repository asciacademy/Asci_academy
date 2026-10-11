/**
 * ASCI Canonical Skill Taxonomy
 * Single source of truth for canonical engineering skills, difficulty,
 * prerequisites, and cross-discipline relationships.
 */

import type { CanonicalSkillDefinition } from "./types"

export const CANONICAL_SKILL_CATALOG: CanonicalSkillDefinition[] = [
  // ── 1. PROGRAMMING ──
  {
    skill_id: "skill-python",
    name: "Python",
    category: "Programming",
    description: "Foundational programming language for AI, data pipelines, backend, and numerical computing.",
    prerequisites: [],
    related_skills: ["SQL", "FastAPI", "Machine Learning"],
    difficulty: "Beginner",
  },
  {
    skill_id: "skill-javascript",
    name: "JavaScript",
    category: "Programming",
    description: "Dynamic language for web development, asynchronous browser interfaces, and Node runtimes.",
    prerequisites: [],
    related_skills: ["TypeScript", "React", "Node.js"],
    difficulty: "Beginner",
  },
  {
    skill_id: "skill-typescript",
    name: "TypeScript",
    category: "Programming",
    description: "Statically typed JavaScript superset enabling scalable application architecture.",
    prerequisites: ["JavaScript"],
    related_skills: ["React", "Next.js", "Node.js"],
    difficulty: "Intermediate",
  },
  {
    skill_id: "skill-go",
    name: "Go",
    category: "Programming",
    description: "Concurrent systems programming language designed for low-latency network services and APIs.",
    prerequisites: [],
    related_skills: ["Docker", "Kubernetes", "System Design"],
    difficulty: "Intermediate",
  },
  {
    skill_id: "skill-rust",
    name: "Rust",
    category: "Programming",
    description: "Memory-safe systems programming language without garbage collection.",
    prerequisites: [],
    related_skills: ["C++", "System Design"],
    difficulty: "Advanced",
  },

  // ── 2. CORE CS & DSA ──
  {
    skill_id: "skill-math-foundations",
    name: "Math Foundations",
    category: "Core CS",
    description: "Linear algebra, multivariable calculus, probability, and discrete mathematics for computation.",
    prerequisites: [],
    related_skills: ["DSA", "Machine Learning"],
    difficulty: "Beginner",
  },
  {
    skill_id: "skill-dsa",
    name: "DSA",
    category: "Core CS",
    description: "Data Structures & Algorithms: trees, graphs, heaps, dynamic programming, and complexity analysis.",
    prerequisites: ["Python"],
    related_skills: ["System Design", "SQL"],
    difficulty: "Intermediate",
  },
  {
    skill_id: "skill-system-design",
    name: "System Design",
    category: "Core CS",
    description: "High-level distributed systems architecture: partitioning, replication, caching, and rate limiters.",
    prerequisites: ["DSA", "SQL", "Docker"],
    related_skills: ["Cloud & DevOps", "Backend"],
    difficulty: "Advanced",
  },

  // ── 3. DATABASES & STORAGE ──
  {
    skill_id: "skill-sql",
    name: "SQL",
    category: "Databases",
    description: "Relational database querying, schema indexing, transactions, and normalization.",
    prerequisites: [],
    related_skills: ["PostgreSQL", "Python", "Backend"],
    difficulty: "Beginner",
  },

  // ── 4. AI & MACHINE LEARNING ──
  {
    skill_id: "skill-ml",
    name: "Machine Learning",
    category: "AI/ML",
    description: "Supervised and unsupervised learning, loss functions, regression, classification, and validation.",
    prerequisites: ["Python"],
    related_skills: ["Deep Learning", "SQL"],
    difficulty: "Intermediate",
  },
  {
    skill_id: "skill-deep-learning",
    name: "Deep Learning",
    category: "AI/ML",
    description: "Neural network architectures: backpropagation, CNNs, transformers, and tensor computation.",
    prerequisites: ["Machine Learning", "Python"],
    related_skills: ["LLM Engineering", "PyTorch"],
    difficulty: "Advanced",
  },
  {
    skill_id: "skill-llm-engineering",
    name: "LLM Engineering",
    category: "AI/ML",
    description: "Prompt engineering, tokenization, fine-tuning, context windows, and model inference optimization.",
    prerequisites: ["Python", "Deep Learning"],
    related_skills: ["RAG", "AI Agents"],
    difficulty: "Advanced",
  },
  {
    skill_id: "skill-rag",
    name: "RAG",
    category: "AI/ML",
    description: "Retrieval-Augmented Generation: embeddings, vector databases, chunking, reranking, and hybrid search.",
    prerequisites: ["Python", "LLM Engineering"],
    related_skills: ["AI Agents", "SQL"],
    difficulty: "Advanced",
  },
  {
    skill_id: "skill-ai-agents",
    name: "AI Agents",
    category: "AI/ML",
    description: "Autonomous reasoning loops, multi-agent coordination, tool use, memory systems, and goal evaluation.",
    prerequisites: ["RAG", "Python"],
    related_skills: ["LLM Engineering", "System Design"],
    difficulty: "Advanced",
  },

  // ── 5. CLOUD, DEVOPS & TOOLS ──
  {
    skill_id: "skill-git",
    name: "Git",
    category: "Tools & Methods",
    description: "Distributed version control, branching strategies, rebase workflows, and pull request hygiene.",
    prerequisites: [],
    related_skills: ["Docker", "Linux"],
    difficulty: "Beginner",
  },
  {
    skill_id: "skill-linux",
    name: "Linux",
    category: "Tools & Methods",
    description: "POSIX command line, shell scripting, process management, file permissions, and system administration.",
    prerequisites: [],
    related_skills: ["Git", "Docker", "Cybersecurity"],
    difficulty: "Beginner",
  },
  {
    skill_id: "skill-docker",
    name: "Docker",
    category: "Cloud & DevOps",
    description: "Containerization, multi-stage Dockerfiles, image layers, and local development environments.",
    prerequisites: ["Git"],
    related_skills: ["Cloud", "System Design"],
    difficulty: "Intermediate",
  },
  {
    skill_id: "skill-kubernetes",
    name: "Kubernetes",
    category: "Cloud & DevOps",
    description: "Container orchestration, pods, deployments, services, ingress, and cluster scalability.",
    prerequisites: ["Docker", "Linux"],
    related_skills: ["Docker", "Cloud", "System Design"],
    difficulty: "Advanced",
  },
  {
    skill_id: "skill-cloud",
    name: "Cloud",
    category: "Cloud & DevOps",
    description: "Cloud compute, object storage, serverless functions, IAM, and production deployment.",
    prerequisites: ["Docker"],
    related_skills: ["Docker", "System Design"],
    difficulty: "Intermediate",
  },
  {
    skill_id: "skill-cybersecurity",
    name: "Cybersecurity",
    category: "Tools & Methods",
    description: "Application security, network defense, threat modeling, authentication protocols, and cryptography.",
    prerequisites: ["Linux"],
    related_skills: ["Linux", "Cloud", "System Design"],
    difficulty: "Intermediate",
  },

  // ── 6. WEB & FULL-STACK ──
  {
    skill_id: "skill-react",
    name: "React",
    category: "Web",
    description: "Component lifecycle, state management, hooks, and modern frontend application development.",
    prerequisites: ["JavaScript"],
    related_skills: ["TypeScript", "Next.js"],
    difficulty: "Intermediate",
  },
  {
    skill_id: "skill-nextjs",
    name: "Next.js",
    category: "Web",
    description: "React framework with Server Components, Server Actions, streaming SSR, and edge deployment.",
    prerequisites: ["React", "TypeScript"],
    related_skills: ["React", "TypeScript", "Node.js"],
    difficulty: "Advanced",
  },
  {
    skill_id: "skill-fastapi",
    name: "FastAPI",
    category: "Backend",
    description: "High-performance Python asynchronous web framework with automatic OpenAPI documentation.",
    prerequisites: ["Python"],
    related_skills: ["Python", "Docker", "SQL"],
    difficulty: "Intermediate",
  },
]

export function getSkillByName(name: string): CanonicalSkillDefinition | undefined {
  const norm = name.trim().toLowerCase()
  return CANONICAL_SKILL_CATALOG.find((s) => s.name.toLowerCase() === norm)
}

export function getAllCanonicalSkills(): CanonicalSkillDefinition[] {
  return CANONICAL_SKILL_CATALOG
}
