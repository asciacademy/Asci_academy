import type {
  OpportunityType,
  OpportunityMode,
  SalaryPeriod,
  StipendPeriod,
} from "@/types/opportunities"

// ==============================================================================
// 1. SKILLS TAXONOMY DICTIONARY
// ==============================================================================

const SKILL_CANONICAL_MAP: Record<string, string> = {
  // Programming Languages
  python: "Python",
  python3: "Python",
  "python 3": "Python",
  py: "Python",
  javascript: "JavaScript",
  js: "JavaScript",
  es6: "JavaScript",
  ecmascript: "JavaScript",
  typescript: "TypeScript",
  ts: "TypeScript",
  java: "Java",
  "core java": "Java",
  "java 8": "Java",
  "java 17": "Java",
  "java 21": "Java",
  "c++": "C++",
  cpp: "C++",
  "c/c++": "C++",
  "c#": "C#",
  csharp: "C#",
  "c sharp": "C#",
  golang: "Go",
  go: "Go",
  "go lang": "Go",
  rust: "Rust",
  rustlang: "Rust",
  kotlin: "Kotlin",
  swift: "Swift",
  php: "PHP",
  ruby: "Ruby",
  scala: "Scala",
  sql: "SQL",
  postgresql: "PostgreSQL",
  postgres: "PostgreSQL",
  mysql: "MySQL",

  // Core CS & Foundations
  dsa: "Data Structures & Algorithms",
  "data structures": "Data Structures & Algorithms",
  "data structures & algorithms": "Data Structures & Algorithms",
  "data structures and algorithms": "Data Structures & Algorithms",
  algorithms: "Data Structures & Algorithms",
  "system design": "System Design",
  "distributed systems": "System Design",
  oop: "Object-Oriented Programming",
  "object oriented programming": "Object-Oriented Programming",
  "operating systems": "Operating Systems",
  networking: "Computer Networks",
  "computer networks": "Computer Networks",
  dbms: "Database Management Systems",

  // AI / ML / Data
  "machine learning": "Machine Learning",
  ml: "Machine Learning",
  "deep learning": "Deep Learning",
  dl: "Deep Learning",
  "artificial intelligence": "Artificial Intelligence",
  ai: "Artificial Intelligence",
  genai: "Generative AI",
  "generative ai": "Generative AI",
  llm: "Generative AI",
  llms: "Generative AI",
  rag: "RAG (Retrieval-Augmented Generation)",
  nlp: "Natural Language Processing",
  "natural language processing": "Natural Language Processing",
  cv: "Computer Vision",
  "computer vision": "Computer Vision",
  "data science": "Data Science",
  "data analysis": "Data Analysis",
  "data engineering": "Data Engineering",

  // Web & Mobile Domains
  "full stack": "Full Stack Development",
  fullstack: "Full Stack Development",
  "full stack development": "Full Stack Development",
  frontend: "Frontend Development",
  "frontend development": "Frontend Development",
  backend: "Backend Development",
  "backend development": "Backend Development",
  "mobile development": "Mobile Development",
  "android development": "Android Development",
  "ios development": "iOS Development",
  "api design": "API Design",
  rest: "RESTful APIs",
  "rest api": "RESTful APIs",
  "restful apis": "RESTful APIs",

  // DevOps & Cloud
  cloud: "Cloud Computing",
  "cloud computing": "Cloud Computing",
  devops: "DevOps",
  "ci/cd": "CI/CD",
  sre: "Site Reliability Engineering",
  "site reliability engineering": "Site Reliability Engineering",

  // Security & Web3
  cybersecurity: "Cybersecurity",
  infosec: "Cybersecurity",
  "ethical hacking": "Ethical Hacking",
  blockchain: "Blockchain",
  web3: "Web3",
  "smart contracts": "Smart Contracts",
}

// ==============================================================================
// 2. TECHNOLOGIES TAXONOMY DICTIONARY
// ==============================================================================

const TECH_CANONICAL_MAP: Record<string, string> = {
  // Web Frameworks & Libraries
  react: "React",
  reactjs: "React",
  "react.js": "React",
  nextjs: "Next.js",
  "next.js": "Next.js",
  next: "Next.js",
  vue: "Vue.js",
  vuejs: "Vue.js",
  "vue.js": "Vue.js",
  angular: "Angular",
  angularjs: "Angular",
  node: "Node.js",
  nodejs: "Node.js",
  "node.js": "Node.js",
  express: "Express.js",
  expressjs: "Express.js",
  "express.js": "Express.js",
  fastapi: "FastAPI",
  django: "Django",
  flask: "Flask",
  springboot: "Spring Boot",
  "spring boot": "Spring Boot",
  spring: "Spring Boot",
  tailwindcss: "Tailwind CSS",
  "tailwind css": "Tailwind CSS",
  tailwind: "Tailwind CSS",
  bootstrap: "Bootstrap",
  html: "HTML5",
  html5: "HTML5",
  css: "CSS3",
  css3: "CSS3",

  // Databases & Storage
  supabase: "Supabase",
  firebase: "Firebase",
  mongodb: "MongoDB",
  mongo: "MongoDB",
  redis: "Redis",
  prisma: "Prisma",
  drizzle: "Drizzle ORM",
  sqlite: "SQLite",

  // AI & ML Frameworks
  pytorch: "PyTorch",
  torch: "PyTorch",
  tensorflow: "TensorFlow",
  tf: "TensorFlow",
  keras: "Keras",
  scikit: "Scikit-Learn",
  "scikit-learn": "Scikit-Learn",
  pandas: "Pandas",
  numpy: "NumPy",
  huggingface: "Hugging Face",
  "hugging face": "Hugging Face",
  langchain: "LangChain",
  langgraph: "LangGraph",
  llamaindex: "LlamaIndex",
  gemini: "Google Gemini",
  openai: "OpenAI",

  // Cloud & Containers
  docker: "Docker",
  kubernetes: "Kubernetes",
  k8s: "Kubernetes",
  aws: "AWS",
  "amazon web services": "AWS",
  gcp: "Google Cloud",
  "google cloud": "Google Cloud",
  "google cloud platform": "Google Cloud",
  azure: "Microsoft Azure",
  "microsoft azure": "Microsoft Azure",
  cloudflare: "Cloudflare",
  vercel: "Vercel",
  kafka: "Apache Kafka",
  "apache kafka": "Apache Kafka",
  git: "Git",
  github: "GitHub",
  gitlab: "GitLab",
  linux: "Linux",
}

// ==============================================================================
// 3. CATEGORIES TAXONOMY DICTIONARY
// ==============================================================================

const CATEGORY_CANONICAL_MAP: Record<string, string> = {
  "web dev": "Web Development",
  "web development": "Web Development",
  web: "Web Development",
  frontend: "Web Development",
  backend: "Web Development",
  "full stack": "Web Development",
  "mobile dev": "Mobile Development",
  "mobile app": "Mobile Development",
  "mobile development": "Mobile Development",
  mobile: "Mobile Development",
  android: "Mobile Development",
  ios: "Mobile Development",
  "ai/ml": "AI / Machine Learning",
  ai: "AI / Machine Learning",
  ml: "AI / Machine Learning",
  "machine learning": "AI / Machine Learning",
  "data science": "AI / Machine Learning",
  "artificial intelligence": "AI / Machine Learning",
  genai: "AI / Machine Learning",
  cybersecurity: "Cybersecurity",
  security: "Cybersecurity",
  infosec: "Cybersecurity",
  blockchain: "Blockchain & Web3",
  web3: "Blockchain & Web3",
  crypto: "Blockchain & Web3",
  defi: "Blockchain & Web3",
  cloud: "Cloud & DevOps",
  devops: "Cloud & DevOps",
  infrastructure: "Cloud & DevOps",
  "open source": "Open Source",
  oss: "Open Source",
  "game dev": "Game Development",
  gaming: "Game Development",
  "game development": "Game Development",
  iot: "IoT & Hardware",
  hardware: "IoT & Hardware",
  robotics: "Robotics & Hardware",
  "competitive programming": "Competitive Programming",
  coding: "Competitive Programming",
  dsa: "Competitive Programming",
  "ui/ux": "UI/UX Design",
  design: "UI/UX Design",
  "product design": "UI/UX Design",
  fintech: "Fintech",
  edtech: "Edtech",
  healthtech: "Healthtech",
  cleantech: "Sustainability & Cleantech",
}

// ==============================================================================
// 4. TAXONOMY NORMALIZATION FUNCTIONS
// ==============================================================================

/**
 * Standardize skill variations into clean ASCI taxonomy.
 * e.g. "python", "Python 3", "PYTHON" -> "Python"
 */
export function normalizeSkill(raw: string): string {
  if (!raw || typeof raw !== "string") return ""
  const trimmed = raw.trim()
  const lower = trimmed.toLowerCase()

  if (SKILL_CANONICAL_MAP[lower]) {
    return SKILL_CANONICAL_MAP[lower]
  }

  // Fallback: title-case words without destroying punctuation like C++
  return formatCanonicalTitle(trimmed)
}

/**
 * Standardize an array of raw skill tags, removing duplicates and empty values.
 */
export function normalizeSkills(rawList?: (string | null | undefined)[]): string[] {
  if (!Array.isArray(rawList)) return []
  const set = new Set<string>()

  for (const item of rawList) {
    if (!item) continue
    const norm = normalizeSkill(item)
    if (norm) set.add(norm)
  }

  return Array.from(set)
}

/**
 * Standardize technology variations into clean ASCI taxonomy.
 * e.g. "reactjs", "React.js" -> "React", "nextjs" -> "Next.js"
 */
export function normalizeTechnology(raw: string): string {
  if (!raw || typeof raw !== "string") return ""
  const trimmed = raw.trim()
  const lower = trimmed.toLowerCase()

  if (TECH_CANONICAL_MAP[lower]) {
    return TECH_CANONICAL_MAP[lower]
  }

  return formatCanonicalTitle(trimmed)
}

export function normalizeTechnologies(rawList?: (string | null | undefined)[]): string[] {
  if (!Array.isArray(rawList)) return []
  const set = new Set<string>()

  for (const item of rawList) {
    if (!item) continue
    const norm = normalizeTechnology(item)
    if (norm) set.add(norm)
  }

  return Array.from(set)
}

/**
 * Standardize category variations into clean ASCI taxonomy.
 */
export function normalizeCategory(raw: string): string {
  if (!raw || typeof raw !== "string") return ""
  const trimmed = raw.trim()
  const lower = trimmed.toLowerCase()

  if (CATEGORY_CANONICAL_MAP[lower]) {
    return CATEGORY_CANONICAL_MAP[lower]
  }

  return formatCanonicalTitle(trimmed)
}

export function normalizeCategories(rawList?: (string | null | undefined)[]): string[] {
  if (!Array.isArray(rawList)) return []
  const set = new Set<string>()

  for (const item of rawList) {
    if (!item) continue
    const norm = normalizeCategory(item)
    if (norm) set.add(norm)
  }

  return Array.from(set)
}

/**
 * Standardize Opportunity Types.
 * Maps: 'hackathon', 'competition', 'internship', 'job', 'event', 'scholarship', 'fellowship', 'grant'
 */
export function normalizeOpportunityType(raw?: string | null): OpportunityType {
  if (!raw || typeof raw !== "string") return "hackathon"
  const lower = raw.trim().toLowerCase()

  if (lower.includes("hack") || lower.includes("buildathon") || lower.includes("ideathon")) {
    return "hackathon"
  }
  if (
    lower.includes("contest") ||
    lower.includes("compete") ||
    lower.includes("competition") ||
    lower.includes("challenge") ||
    lower.includes("quiz") ||
    lower.includes("bounty")
  ) {
    return "competition"
  }
  if (lower.includes("intern") || lower.includes("trainee") || lower.includes("apprentice")) {
    return "internship"
  }
  if (lower.includes("scholarship")) {
    return "scholarship"
  }
  if (lower.includes("fellowship") || lower.includes("fellow")) {
    return "fellowship"
  }
  if (
    lower.includes("mentor") ||
    lower.includes("mentorship") ||
    lower.includes("mentee") ||
    lower.includes("office hours") ||
    lower.includes("coaching")
  ) {
    return "mentorship"
  }
  if (
    lower.includes("open source") ||
    lower.includes("open-source") ||
    lower.includes("gsoc") ||
    lower.includes("outreachy") ||
    lower.includes("lfx") ||
    lower.includes("oss program")
  ) {
    return "open_source"
  }
  if (
    lower.includes("research") ||
    lower.includes("postdoc") ||
    lower.includes("lab") ||
    lower.includes("academic") ||
    lower.includes("scientific")
  ) {
    return "research"
  }
  if (
    lower.includes("job") ||
    lower.includes("hiring") ||
    lower.includes("full-time") ||
    lower.includes("full time") ||
    lower.includes("engineer") ||
    lower.includes("developer") ||
    lower.includes("role")
  ) {
    return "job"
  }
  if (
    lower.includes("event") ||
    lower.includes("webinar") ||
    lower.includes("workshop") ||
    lower.includes("conference") ||
    lower.includes("summit") ||
    lower.includes("meetup")
  ) {
    return "event"
  }
  if (lower.includes("grant")) {
    return "grant"
  }

  return "hackathon"
}

/**
 * Standardize Opportunity Work / Attendance Mode.
 */
export function normalizeMode(
  rawMode?: string | null,
  location?: string | null
): OpportunityMode {
  const combined = `${rawMode || ""} ${location || ""}`.toLowerCase()

  if (combined.includes("hybrid") || combined.includes("blended") || combined.includes("flexible")) {
    return "hybrid"
  }
  if (
    combined.includes("online") ||
    combined.includes("virtual") ||
    combined.includes("remote") ||
    combined.includes("wfh") ||
    combined.includes("work from home")
  ) {
    return "online"
  }
  if (
    combined.includes("in-person") ||
    combined.includes("in person") ||
    combined.includes("on-site") ||
    combined.includes("onsite") ||
    combined.includes("offline") ||
    combined.includes("physical") ||
    combined.includes("campus")
  ) {
    return "in-person"
  }

  return "online"
}

/**
 * Standardize Location (Indian metro centers & international).
 */
export function normalizeLocation(
  rawLocation?: string | null,
  mode?: OpportunityMode
): {
  city: string | null
  country: string
  formattedLocation: string | null
} {
  if (!rawLocation || rawLocation.trim() === "") {
    if (mode === "online") {
      return { city: null, country: "India", formattedLocation: "Remote (Online)" }
    }
    return { city: null, country: "India", formattedLocation: null }
  }

  const lower = rawLocation.trim().toLowerCase()

  if (
    lower.includes("remote") ||
    lower.includes("online") ||
    lower.includes("virtual") ||
    lower.includes("wfh")
  ) {
    return { city: null, country: "India", formattedLocation: "Remote" }
  }

  // City mappings
  let city: string | null = null
  let country = "India"

  if (lower.includes("bangalore") || lower.includes("bengaluru") || lower.includes("blr")) {
    city = "Bengaluru"
  } else if (lower.includes("gurgaon") || lower.includes("gurugram")) {
    city = "Gurugram"
  } else if (lower.includes("delhi") || lower.includes("new delhi") || lower.includes("ncr")) {
    city = "Delhi NCR"
  } else if (lower.includes("mumbai") || lower.includes("bombay")) {
    city = "Mumbai"
  } else if (lower.includes("hyderabad") || lower.includes("hyd")) {
    city = "Hyderabad"
  } else if (lower.includes("pune")) {
    city = "Pune"
  } else if (lower.includes("chennai") || lower.includes("madras")) {
    city = "Chennai"
  } else if (lower.includes("kolkata") || lower.includes("calcutta")) {
    city = "Kolkata"
  } else if (lower.includes("noida")) {
    city = "Noida"
  } else if (lower.includes("ahmedabad")) {
    city = "Ahmedabad"
  } else if (lower.includes("san francisco") || lower.includes("sf") || lower.includes("california")) {
    city = "San Francisco"
    country = "United States"
  } else if (lower.includes("new york") || lower.includes("nyc")) {
    city = "New York"
    country = "United States"
  } else if (lower.includes("london")) {
    city = "London"
    country = "United Kingdom"
  } else if (lower.includes("singapore")) {
    city = "Singapore"
    country = "Singapore"
  } else {
    // Retain clean city name if unrecognized
    city = formatCanonicalTitle(rawLocation.split(",")[0].trim())
  }

  const formattedLocation = city ? `${city}, ${country}` : country
  return { city, country, formattedLocation }
}

/**
 * Standardize Currency codes.
 */
export function normalizeCurrency(rawCurrency?: string | null): string {
  if (!rawCurrency || typeof rawCurrency !== "string") return "INR"
  const lower = rawCurrency.trim().toLowerCase()

  if (lower.includes("inr") || lower.includes("rs") || lower.includes("₹") || lower.includes("rupee")) {
    return "INR"
  }
  if (lower.includes("usd") || lower.includes("$") || lower.includes("dollar")) {
    return "USD"
  }
  if (lower.includes("eur") || lower.includes("€") || lower.includes("euro")) {
    return "EUR"
  }
  if (lower.includes("gbp") || lower.includes("£") || lower.includes("pound")) {
    return "GBP"
  }

  return rawCurrency.trim().toUpperCase()
}

/**
 * Helper to title-case words nicely while preserving special acronyms.
 */
function formatCanonicalTitle(input: string): string {
  if (!input) return ""
  // Preserve special short codes like C++, C#, AWS, API, DSA, etc.
  const upper = input.toUpperCase()
  if (["C++", "C#", "AWS", "GCP", "SQL", "API", "DSA", "ML", "AI", "NLP", "CV", "HTML", "CSS", "UI", "UX"].includes(upper)) {
    return upper
  }

  return input
    .split(/\s+/)
    .map((word) => {
      if (word.length <= 2 && word.toUpperCase() === word) return word
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(" ")
}
