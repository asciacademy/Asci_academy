/**
 * ASCI Career Goal -> Skill Graph System
 * Maps every primary career goal to structured sequential skill pathways.
 * Never hard-codes the UI to one career.
 */

import type { GoalSkillGraphNode } from "./types"

export const CAREER_GOAL_SKILL_GRAPHS: Record<string, GoalSkillGraphNode> = {
  "AI Engineer": {
    goal: "AI Engineer",
    pathway: [
      {
        stage: 1,
        skill: "Python",
        category: "Programming",
        whyRequired: "Fundamental runtime for tensor libraries, orchestration, and model inference.",
        learningSlug: "python",
        practiceTopic: "Python Syntax & Memory",
      },
      {
        stage: 2,
        skill: "Math Foundations",
        category: "Core CS",
        whyRequired: "Linear algebra, matrix operations, and gradient calculus underpinning neural nets.",
        prerequisite: "Python",
        learningSlug: "python",
        practiceTopic: "Matrix Transformations",
      },
      {
        stage: 3,
        skill: "Machine Learning",
        category: "AI/ML",
        whyRequired: "Supervised training, evaluation metrics, overfitting management, and data preparation.",
        prerequisite: "Math Foundations",
        learningSlug: "python",
        practiceTopic: "Feature Engineering & Models",
      },
      {
        stage: 4,
        skill: "Deep Learning",
        category: "AI/ML",
        whyRequired: "PyTorch transformer architectures, multi-head attention, and backpropagation.",
        prerequisite: "Machine Learning",
        learningSlug: "deep-learning-specialization",
        practiceTopic: "Neural Net Feedforward & Loss",
      },
      {
        stage: 5,
        skill: "LLM Engineering",
        category: "AI/ML",
        whyRequired: "Tokenization, prompt techniques, context windows, and model temperature calibration.",
        prerequisite: "Deep Learning",
        learningSlug: "deep-learning-specialization",
        practiceTopic: "Token Sampling & Prompting",
      },
      {
        stage: 6,
        skill: "RAG",
        category: "AI/ML",
        whyRequired: "Vector embedding retrieval, chunking algorithms, semantic search, and reranking pipelines.",
        prerequisite: "LLM Engineering",
        learningSlug: "deep-learning-specialization",
        practiceTopic: "Vector Similarity & Chunking",
      },
      {
        stage: 7,
        skill: "AI Agents",
        category: "AI/ML",
        whyRequired: "Autonomous action spaces, tool-calling interfaces, multi-step planning, and reflection loops.",
        prerequisite: "RAG",
        learningSlug: "deep-learning-specialization",
        practiceTopic: "Autonomous Tool Dispatch",
      },
      {
        stage: 8,
        skill: "Docker",
        category: "Cloud & DevOps",
        whyRequired: "Containerizing model serving services, GPU driver runtimes, and reproducible deployment.",
        prerequisite: "AI Agents",
        learningSlug: "docker-essentials",
        practiceTopic: "Container Optimization",
      },
      {
        stage: 9,
        skill: "System Design",
        category: "Core CS",
        whyRequired: "High-throughput inference clustering, KV-cache management, and low-latency API serving.",
        prerequisite: "Docker",
        learningSlug: "dsa",
        practiceTopic: "Distributed Cache & Load Balancing",
      },
    ],
  },

  "Software Engineer": {
    goal: "Software Engineer",
    pathway: [
      {
        stage: 1,
        skill: "Python",
        category: "Programming",
        whyRequired: "Core language to master programming fundamentals and algorithmic scripting.",
        learningSlug: "python",
      },
      {
        stage: 2,
        skill: "Git",
        category: "Tools & Methods",
        whyRequired: "Professional version control, branching models, and code collaboration.",
        learningSlug: "python",
      },
      {
        stage: 3,
        skill: "DSA",
        category: "Core CS",
        whyRequired: "450+ core coding patterns required by top product engineering companies.",
        prerequisite: "Python",
        learningSlug: "dsa",
        practiceTopic: "Arrays & Two-Pointers",
      },
      {
        stage: 4,
        skill: "SQL",
        category: "Databases",
        whyRequired: "Relational persistence, ACID constraints, indexing, and high-performance querying.",
        prerequisite: "Python",
        learningSlug: "python",
      },
      {
        stage: 5,
        skill: "Docker",
        category: "Cloud & DevOps",
        whyRequired: "Isolated environments and standardized microservice delivery.",
        prerequisite: "Git",
        learningSlug: "docker-essentials",
      },
      {
        stage: 6,
        skill: "System Design",
        category: "Core CS",
        whyRequired: "Architecting reliable, scalable distributed architectures handling millions of users.",
        prerequisite: "DSA",
        learningSlug: "dsa",
      },
    ],
  },

  "Backend Developer": {
    goal: "Backend Developer",
    pathway: [
      {
        stage: 1,
        skill: "Go",
        category: "Programming",
        whyRequired: "High-throughput, concurrent server runtime engineered for cloud-native microservices.",
        learningSlug: "golang",
      },
      {
        stage: 2,
        skill: "SQL",
        category: "Databases",
        whyRequired: "PostgreSQL relational schemas, indexing strategies, transactions, and migration safely.",
        learningSlug: "golang",
      },
      {
        stage: 3,
        skill: "FastAPI",
        category: "Backend",
        whyRequired: "RESTful endpoints, request validation, middleware, and OpenAPI contract documentation.",
        learningSlug: "python",
      },
      {
        stage: 4,
        skill: "Docker",
        category: "Cloud & DevOps",
        whyRequired: "Containerizing microservices and local multi-container development.",
        learningSlug: "docker-essentials",
      },
      {
        stage: 5,
        skill: "System Design",
        category: "Core CS",
        whyRequired: "Rate-limiting algorithms, asynchronous event buses, and caching tiers.",
        learningSlug: "dsa",
      },
    ],
  },

  "Frontend Developer": {
    goal: "Frontend Developer",
    pathway: [
      {
        stage: 1,
        skill: "JavaScript",
        category: "Programming",
        whyRequired: "Core language of the web, DOM interaction, closures, and async events.",
        learningSlug: "react",
      },
      {
        stage: 2,
        skill: "TypeScript",
        category: "Programming",
        whyRequired: "Strict type safety preventing runtime null pointer and schema errors.",
        prerequisite: "JavaScript",
        learningSlug: "react",
      },
      {
        stage: 3,
        skill: "React",
        category: "Web",
        whyRequired: "Declarative component hierarchy, virtual DOM, custom hooks, and state management.",
        prerequisite: "TypeScript",
        learningSlug: "react",
      },
      {
        stage: 4,
        skill: "Next.js",
        category: "Web",
        whyRequired: "Server Components, Server Actions, streaming SSR, and edge production routing.",
        prerequisite: "React",
        learningSlug: "react",
      },
      {
        stage: 5,
        skill: "Docker",
        category: "Cloud & DevOps",
        whyRequired: "Standardized CI/CD build environments and preview deployments.",
        learningSlug: "docker-essentials",
      },
    ],
  },

  "ML Engineer": {
    goal: "ML Engineer",
    pathway: [
      {
        stage: 1,
        skill: "Python",
        category: "Programming",
        whyRequired: "Primary language for data manipulation, numerical computing, and machine learning models.",
        learningSlug: "python",
      },
      {
        stage: 2,
        skill: "Math Foundations",
        category: "Core CS",
        whyRequired: "Linear algebra, probability, and optimization algorithms for training estimators.",
        prerequisite: "Python",
        learningSlug: "python",
      },
      {
        stage: 3,
        skill: "Machine Learning",
        category: "AI/ML",
        whyRequired: "Model selection, hyperparameter tuning, cross-validation, and performance metrics.",
        prerequisite: "Math Foundations",
        learningSlug: "python",
      },
      {
        stage: 4,
        skill: "Deep Learning",
        category: "AI/ML",
        whyRequired: "PyTorch, CNNs, transformers, and model architecture design.",
        prerequisite: "Machine Learning",
        learningSlug: "deep-learning-specialization",
      },
      {
        stage: 5,
        skill: "Docker",
        category: "Cloud & DevOps",
        whyRequired: "Containerized model runtimes and reproducible training environments.",
        prerequisite: "Deep Learning",
        learningSlug: "docker-essentials",
      },
      {
        stage: 6,
        skill: "System Design",
        category: "Core CS",
        whyRequired: "Distributed inference pipelines, batch processing, and low-latency feature serving.",
        prerequisite: "Docker",
        learningSlug: "dsa",
      },
    ],
  },

  "Data Scientist": {
    goal: "Data Scientist",
    pathway: [
      {
        stage: 1,
        skill: "Python",
        category: "Programming",
        whyRequired: "Core language for exploratory data analysis, statistics, and modeling.",
        learningSlug: "python",
      },
      {
        stage: 2,
        skill: "SQL",
        category: "Databases",
        whyRequired: "Complex queries, window functions, aggregations, and data warehouse analytics.",
        learningSlug: "python",
      },
      {
        stage: 3,
        skill: "Math Foundations",
        category: "Core CS",
        whyRequired: "Statistical hypothesis testing, probability distributions, and A/B testing methodology.",
        learningSlug: "python",
      },
      {
        stage: 4,
        skill: "Machine Learning",
        category: "AI/ML",
        whyRequired: "Predictive modeling, regression, clustering, and feature importance.",
        prerequisite: "Math Foundations",
        learningSlug: "python",
      },
      {
        stage: 5,
        skill: "Deep Learning",
        category: "AI/ML",
        whyRequired: "Advanced neural networks for unstructured text, tabular embeddings, and time series.",
        prerequisite: "Machine Learning",
        learningSlug: "deep-learning-specialization",
      },
    ],
  },

  "DevOps Engineer": {
    goal: "DevOps Engineer",
    pathway: [
      {
        stage: 1,
        skill: "Linux",
        category: "Tools & Methods",
        whyRequired: "Core operating system environment for cloud compute, shell scripting, and server admin.",
        learningSlug: "python",
      },
      {
        stage: 2,
        skill: "Git",
        category: "Tools & Methods",
        whyRequired: "Branching workflows, GitOps automation, and code integration.",
        learningSlug: "python",
      },
      {
        stage: 3,
        skill: "Docker",
        category: "Cloud & DevOps",
        whyRequired: "Containerization, image security, multi-stage builds, and compose environments.",
        learningSlug: "docker-essentials",
      },
      {
        stage: 4,
        skill: "Kubernetes",
        category: "Cloud & DevOps",
        whyRequired: "Cluster orchestration, autoscaling, ingress controllers, and config management.",
        prerequisite: "Docker",
        learningSlug: "docker-essentials",
      },
      {
        stage: 5,
        skill: "Cloud",
        category: "Cloud & DevOps",
        whyRequired: "VPC architecture, IAM policies, object storage, and serverless infrastructure.",
        prerequisite: "Kubernetes",
        learningSlug: "docker-essentials",
      },
      {
        stage: 6,
        skill: "System Design",
        category: "Core CS",
        whyRequired: "High availability, failover mechanisms, monitoring, and disaster recovery.",
        prerequisite: "Cloud",
        learningSlug: "dsa",
      },
    ],
  },

  "Cybersecurity Engineer": {
    goal: "Cybersecurity Engineer",
    pathway: [
      {
        stage: 1,
        skill: "Linux",
        category: "Tools & Methods",
        whyRequired: "Operating system internals, permissions, process auditing, and log analysis.",
        learningSlug: "python",
      },
      {
        stage: 2,
        skill: "Python",
        category: "Programming",
        whyRequired: "Scripting security audits, exploit analysis, and automated vulnerability scanning.",
        learningSlug: "python",
      },
      {
        stage: 3,
        skill: "Cybersecurity",
        category: "Tools & Methods",
        whyRequired: "Threat modeling, OWASP Top 10, penetration testing, and cryptographic protocols.",
        prerequisite: "Linux",
        learningSlug: "python",
      },
      {
        stage: 4,
        skill: "Cloud",
        category: "Cloud & DevOps",
        whyRequired: "Cloud security posture, IAM least privilege, secret management, and compliance.",
        prerequisite: "Cybersecurity",
        learningSlug: "docker-essentials",
      },
      {
        stage: 5,
        skill: "System Design",
        category: "Core CS",
        whyRequired: "Zero-trust network architecture, defense-in-depth, and secure distributed topologies.",
        prerequisite: "Cloud",
        learningSlug: "dsa",
      },
    ],
  },
}

export function getGoalSkillGraph(careerGoal: string): GoalSkillGraphNode {
  // Normalize lookup
  const cleanGoal = careerGoal.trim()
  if (CAREER_GOAL_SKILL_GRAPHS[cleanGoal]) {
    return CAREER_GOAL_SKILL_GRAPHS[cleanGoal]
  }

  // Fallback matching by keyword
  const lower = cleanGoal.toLowerCase()
  if (lower === "ml engineer" || lower.includes("machine learning engineer")) {
    return CAREER_GOAL_SKILL_GRAPHS["ML Engineer"]
  }
  if (lower.includes("ai") || lower.includes("llm")) {
    return CAREER_GOAL_SKILL_GRAPHS["AI Engineer"]
  }
  if (lower.includes("data scientist") || lower.includes("data science")) {
    return CAREER_GOAL_SKILL_GRAPHS["Data Scientist"]
  }
  if (lower.includes("devops") || lower.includes("sre") || lower.includes("cloud engineer")) {
    return CAREER_GOAL_SKILL_GRAPHS["DevOps Engineer"]
  }
  if (lower.includes("cyber") || lower.includes("security")) {
    return CAREER_GOAL_SKILL_GRAPHS["Cybersecurity Engineer"]
  }
  if (lower.includes("backend") || lower.includes("systems")) {
    return CAREER_GOAL_SKILL_GRAPHS["Backend Developer"]
  }
  if (lower.includes("frontend") || lower.includes("web") || lower.includes("react")) {
    return CAREER_GOAL_SKILL_GRAPHS["Frontend Developer"]
  }

  return CAREER_GOAL_SKILL_GRAPHS["Software Engineer"]
}
