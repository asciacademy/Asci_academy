/**
 * ASCI Information Extractor
 * Extracts structured personal details, education, experience, projects,
 * categorized skills, and certifications from detected resume sections.
 */

import type {
  CategorizedSkills,
  ParsedCertification,
  ParsedEducation,
  ParsedExperience,
  ParsedPersonalInfo,
  ParsedProject,
  StructuredResumeData,
} from "./types"
import type { DetectedSection } from "./section-detector"

type BaseSkillCategory = "languages" | "frameworks" | "databases" | "cloud" | "devops" | "ai_ml" | "tools" | "soft_skills"

// Comprehensive Skills Categorization Dictionaries
const SKILL_DICTIONARIES: Record<BaseSkillCategory, string[]> = {
  languages: [
    "Python", "JavaScript", "TypeScript", "Go", "Golang", "Rust", "Java", "C++", "C#", "C",
    "Ruby", "PHP", "Swift", "Kotlin", "SQL", "Bash", "Shell", "R", "Scala", "Dart", "HTML", "CSS"
  ],
  frameworks: [
    "React", "React.js", "Next.js", "Node.js", "Express", "Express.js", "FastAPI", "Django",
    "Flask", "Spring Boot", "Spring", "Vue", "Vue.js", "Angular", "Tailwind CSS", "Bootstrap",
    "GraphQL", "REST", "gRPC", "ASP.NET", "Flutter", "React Native", "Pyramid", "Gin", "Echo"
  ],
  databases: [
    "PostgreSQL", "Postgres", "MySQL", "MongoDB", "Redis", "SQLite", "DynamoDB", "Cassandra",
    "Supabase", "Firebase", "Oracle", "Elasticsearch", "Neo4j", "MariaDB", "Prisma", "CockroachDB",
    "Apache Kafka", "Kafka"
  ],
  cloud: [
    "AWS", "Amazon Web Services", "GCP", "Google Cloud", "Google Cloud Platform", "Azure",
    "Microsoft Azure", "Cloudflare", "DigitalOcean", "Vercel", "Netlify", "Heroku", "Lambda",
    "S3", "EC2", "CloudFront"
  ],
  devops: [
    "Docker", "Kubernetes", "K8s", "CI/CD", "GitHub Actions", "GitLab CI", "Terraform",
    "Ansible", "Jenkins", "Linux", "Nginx", "Apache Kafka", "Kafka", "RabbitMQ", "Prometheus",
    "Grafana", "eBPF", "Helm", "ArgoCD"
  ],
  ai_ml: [
    "PyTorch", "TensorFlow", "Keras", "Scikit-Learn", "Pandas", "NumPy", "OpenCV",
    "Hugging Face", "LLMs", "LangChain", "RAG", "Vector Search", "Transformers", "NLP",
    "Computer Vision", "Deep Learning", "Machine Learning", "Fine-tuning", "Embeddings"
  ],
  tools: [
    "Git", "GitHub", "GitLab", "VS Code", "Postman", "Jira", "Figma", "Vite", "Webpack",
    "CodeMirror", "Linux CLI", "npm", "pnpm", "yarn", "Docker Compose", "Wireshark", "Jupyter", "Grafana"
  ],
  soft_skills: [
    "System Design", "Agile", "Scrum", "Problem Solving", "Code Review", "Technical Writing",
    "Leadership", "Team Collaboration", "Mentorship", "Asymptotic Analysis", "Algorithms"
  ],
}

// Regex patterns
const EMAIL_REGEX = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/
const PHONE_REGEX = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,5}\)?[-.\s]?\d{3,5}[-.\s]?\d{3,5}\b/
const LINKEDIN_REGEX = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([a-zA-Z0-9_-]+)/i
const GITHUB_REGEX = /(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9_-]+)/i
const PORTFOLIO_REGEX = /(?:https?:\/\/)?(?:[a-zA-Z0-9_-]+\.)?(?:github\.io|vercel\.app|netlify\.app|[a-zA-Z0-9-]+\.(?:dev|me|io|in|com))\b/i

const POPULAR_LOCATIONS = [
  "Bengaluru", "Bangalore", "Hyderabad", "Pune", "Delhi", "Delhi NCR", "Gurgaon", "Gurugram",
  "Noida", "Mumbai", "Chennai", "Kolkata", "Ahmedabad", "San Francisco", "New York", "Seattle",
  "Austin", "London", "Singapore", "Remote", "India"
]

/**
 * Extracts personal contact info
 */
export function extractPersonalInfo(headerLines: string[], fullText: string): ParsedPersonalInfo {
  let name = ""
  let headline = ""

  // Clean lines: discard any PDF binary artifacts, keywords or non-header lines
  const cleanHeaderLines = headerLines.filter((l) => {
    const t = l.trim()
    if (!t) return false
    if (t.startsWith("%PDF") || t.startsWith("<<") || t.startsWith(">>") || t.startsWith("xref")) return false
    if (/^[0-9\s]+obj$/i.test(t) || /^endobj$/i.test(t) || /^stream$/i.test(t) || /^endstream$/i.test(t) || /^startxref/i.test(t)) return false
    if (/^(obj|endobj|stream|endstream|trailer|xref)$/i.test(t)) return false
    if (/^\/Filter|\/FlateDecode|\/Length/i.test(t)) return false
    return true
  })

  // The first 1-5 clean lines of a resume typically contain the candidate's name
  for (const line of cleanHeaderLines.slice(0, 5)) {
    const clean = line.replace(/[|•,]/g, " ").trim()
    // Skip if line looks like an email, phone, or URL
    if (EMAIL_REGEX.test(clean) || LINKEDIN_REGEX.test(clean) || GITHUB_REGEX.test(clean)) continue
    if (clean.length >= 2 && clean.length <= 45 && /^[a-zA-Z\s.'-]+$/.test(clean)) {
      if (!/^(resume|curriculum\s+vitae|cv|profile|summary|contact|contact\s+info|details|stream|endstream|obj|endobj|xref|trailer)$/i.test(clean)) {
        name = clean
        break
      }
    }
  }

  if (!name && cleanHeaderLines.length > 0) {
    const firstCandidate = cleanHeaderLines[0].split(/[|•,]/)[0].trim()
    if (
      firstCandidate.length >= 2 &&
      firstCandidate.length <= 45 &&
      /^[a-zA-Z\s.'-]+$/.test(firstCandidate) &&
      !firstCandidate.startsWith("%PDF") &&
      !/^(resume|curriculum\s+vitae|cv|stream|endstream|obj|endobj)$/i.test(firstCandidate)
    ) {
      name = firstCandidate
    }
  }

  // Look for a headline / role title
  for (const line of cleanHeaderLines.slice(0, 5)) {
    if (line !== name && /engineer|developer|scientist|architect|student|scholar|designer|fellow|analyst/i.test(line)) {
      headline = line.replace(/[|•]/g, " ").trim()
      break
    }
  }

  const emailMatch = fullText.match(EMAIL_REGEX)
  const phoneMatches = fullText.match(PHONE_REGEX)
  let phone: string | undefined = undefined
  if (phoneMatches) {
    for (const pm of phoneMatches) {
      const digitsOnly = pm.replace(/\D/g, "")
      // Legitimate candidate phone has 10 to 15 digits
      if (digitsOnly.length >= 10 && digitsOnly.length <= 15) {
        phone = pm.trim()
        break
      }
    }
  }

  const linkedinMatch = fullText.match(LINKEDIN_REGEX)
  const githubMatch = fullText.match(GITHUB_REGEX)

  // Portfolio detection: exclude email domains, linkedin, and github
  let portfolio: string | undefined = undefined
  const domainMatches = fullText.slice(0, 1200).match(/(?:https?:\/\/)?(?:[a-zA-Z0-9_-]+\.)+[a-zA-Z]{2,}(?:\/[^\s|•,]*)?/g) || []
  for (const dm of domainMatches) {
    if (/linkedin\.com|github\.com|gmail\.com|yahoo\.com|outlook\.com|alumni\.asci\.edu|example\.com/i.test(dm)) continue
    if (EMAIL_REGEX.test(dm)) continue
    if (/\.(dev|me|io|in|app|site|vercel\.app|netlify\.app|github\.io|org|com)/i.test(dm)) {
      portfolio = dm.replace(/^[|•,\s]+/, "").replace(/[|•,\s]+$/, "").trim()
      break
    }
  }

  // Location detection: check header lines for exact city/region combination
  let location: string | undefined = undefined
  for (const line of cleanHeaderLines.slice(0, 4)) {
    const parts = line.split(/[|•]/).map((p) => p.trim())
    for (const part of parts) {
      if (EMAIL_REGEX.test(part) || (phone && part.includes(phone)) || LINKEDIN_REGEX.test(part) || GITHUB_REGEX.test(part)) continue
      for (const loc of POPULAR_LOCATIONS) {
        if (new RegExp(`\\b${loc}\\b`, "i").test(part)) {
          location = part
          break
        }
      }
      if (location) break
    }
    if (location) break
  }

  if (!location) {
    for (const loc of POPULAR_LOCATIONS) {
      const regex = new RegExp(`\\b${loc}\\b`, "i")
      if (regex.test(fullText.slice(0, 600))) {
        location = loc
        break
      }
    }
  }

  return {
    name: name || "Software Candidate",
    email: emailMatch ? emailMatch[0] : undefined,
    phone,
    location,
    linkedIn: linkedinMatch ? linkedinMatch[0] : undefined,
    linkedin: linkedinMatch ? linkedinMatch[0] : undefined,
    gitHub: githubMatch ? githubMatch[0] : undefined,
    github: githubMatch ? githubMatch[0] : undefined,
    portfolio,
    headline,
  }
}

/**
 * Extracts Education section entries
 */
export function extractEducation(lines: string[]): ParsedEducation[] {
  const entries: ParsedEducation[] = []
  let current: Partial<ParsedEducation> = {}

  const DEGREE_REGEX = /(b\.?tech|b\.?e\.?|b\.?s\.?|bachelor(?:\s+of\s+[a-zA-Z\s&]+)?|m\.?tech|m\.?s\.?|master(?:\s+of\s+[a-zA-Z\s&]+)?|bca|mca|ph\.?d|high school|diploma)/i
  const YEAR_REGEX = /\b(20[12]\d)\b/

  for (const line of lines) {
    const isYear = line.match(YEAR_REGEX)
    const isDegree = line.match(DEGREE_REGEX)
    const isCollege = /university|institute|college|academy|iit|nit|iiit|bits|stanford|harvard|campus/i.test(line)

    if (isCollege) {
      if (current.institution && (current.degree || current.graduationYear)) {
        entries.push(formatEducationEntry(current))
        current = {}
      }
      if (!current.institution) {
        current.institution = line.split(/[|•–—,-]/)[0].trim()
      }
    }

    if (isDegree) {
      if (current.degree && !current.institution) {
        entries.push(formatEducationEntry(current))
        current = {}
      }
      if (!current.degree) {
        const fullDegree = line.match(/(Bachelor\s+of\s+[A-Za-z]+|Master\s+of\s+[A-Za-z]+|Bachelor\s+[A-Za-z]+|B\.?Tech|B\.?E\.?|B\.?S\.?|M\.?Tech|M\.?S\.?|MCA|BCA)/i)
        current.degree = fullDegree ? fullDegree[0] : isDegree[0]
      }
      if (/computer science|information technology|data science|electrical|mechanical|electronics/i.test(line)) {
        const fieldMatch = line.match(/(?:in|of)\s+([A-Za-z\s&]+?)(?:\s*[|•–—,-]|$)/i)
        if (fieldMatch) current.field = fieldMatch[1].trim()
      }
    }

    if (isYear && !current.graduationYear) {
      current.graduationYear = isYear[1]
    }

    // GPA detection (e.g. 9.2/10, 3.8 / 4.0, 88%)
    const gpaMatch = line.match(/(?:cgpa|gpa|percentage|marks)[:\s]*([0-9.]+(?:\s*\/\s*[0-9.]+)?%?)/i)
    if (gpaMatch && !current.gpa) {
      current.gpa = gpaMatch[1].trim()
    }
  }

  if (current.institution || current.degree) {
    entries.push(formatEducationEntry(current))
  }

  // Fallback if structured parsing missed but education lines exist
  if (entries.length === 0 && lines.length > 0) {
    entries.push({
      institution: lines[0].slice(0, 60),
      degree: "B.Tech",
      field: "Computer Science",
      graduationYear: "2026",
    })
  }

  return entries
}

function formatEducationEntry(partial: Partial<ParsedEducation>): ParsedEducation {
  return {
    institution: partial.institution || "Institute of Technology",
    degree: partial.degree || "B.Tech",
    field: partial.field || "Computer Science",
    graduationYear: partial.graduationYear || "2026",
    gpa: partial.gpa,
  }
}

/**
 * Extracts Categorized Skills from resume text and specific skills sections
 */
export function extractSkills(skillsLines: string[], fullText: string): CategorizedSkills {
  const textToScan = skillsLines.join(" ") + " " + fullText

  const result: CategorizedSkills = {
    languages: [],
    frameworks: [],
    databases: [],
    cloud: [],
    devops: [],
    ai_ml: [],
    tools: [],
    soft_skills: [],
  }

  for (const [category, dict] of Object.entries(SKILL_DICTIONARIES) as [keyof typeof SKILL_DICTIONARIES, string[]][]) {
    const found = new Set<string>()
    for (const skill of dict) {
      const isShort = skill.length <= 2
      const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

      if (isShort) {
        // Case-sensitive exact word boundary match for short acronyms like "C", "R", "Go", "S3"
        const regex = new RegExp(`(?:^|[^a-zA-Z0-9+#])${escaped}(?:$|[^a-zA-Z0-9+#])`)
        if (skill === "C") {
          const inSkills = skillsLines.some((l) => regex.test(l))
          const inContext = /(?:C\s*\/\s*C\+\+|C\s+programming|C,\s*C\+\+|language[s]?:\s*.*?\bC\b)/i.test(fullText)
          if (inSkills || inContext) {
            found.add(skill)
          }
        } else if (skill === "R") {
          const inSkills = skillsLines.some((l) => regex.test(l))
          const inContext = /(?:R\s+programming|R\s+language|data\s+analysis\s+in\s+R|Python\s*,\s*R\b)/i.test(fullText)
          if (inSkills || inContext) {
            found.add(skill)
          }
        } else if (skill === "Go") {
          const inSkills = skillsLines.some((l) => regex.test(l))
          const inContext = /(?:Golang|Go\s+language|Go\s*,\s*|Go\s+microservices|\bGo\s+developer|\bGo\s+engineer)/i.test(fullText)
          if (inSkills || inContext) {
            found.add(skill)
          }
        } else if (skill === "S3") {
          const inSkills = skillsLines.some((l) => regex.test(l))
          const inContext = /(?:AWS\s+S3|Amazon\s+S3|S3\s+bucket)/i.test(fullText)
          if (inSkills || inContext) {
            found.add(skill)
          }
        } else if (regex.test(textToScan)) {
          found.add(skill)
        }
      } else {
        // Standard case-insensitive match for normal length skills
        const regex = new RegExp(`(?:^|[^a-zA-Z0-9+#])${escaped}(?:$|[^a-zA-Z0-9+#])`, "i")
        if (regex.test(textToScan)) {
          found.add(skill)
        }
      }
    }
    result[category] = Array.from(found)
  }

  // Populate camelCase aliases
  result.devOps = result.devops
  result.aiMl = result.ai_ml
  result.softSkills = result.soft_skills

  return result
}

/**
 * Extracts Work Experience entries
 */
export function extractExperience(lines: string[]): ParsedExperience[] {
  const entries: ParsedExperience[] = []
  let current: Partial<ParsedExperience> = {
    responsibilities: [],
    achievements: [],
    technologies: [],
  }

  for (const line of lines) {
    const isTechLine = /^Technologies:\s*(.+)$/i.exec(line)
    if (isTechLine) {
      const techs = isTechLine[1].split(/[,/]/).map((t) => t.trim()).filter(Boolean)
      current.technologies = [...(current.technologies || []), ...techs]
      continue
    }

    const isDate = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|20[12]\d|Present)\b/i.test(line)
    const isRole = /engineer|intern|developer|fellow|architect|consultant|analyst|lead/i.test(line)

    const isHeaderLine = (isRole || isDate) && line.length < 160 && !line.startsWith("•") && !line.startsWith("-")
    if (isHeaderLine) {
      if (current.company || current.role) {
        entries.push(formatExperienceEntry(current))
        current = { responsibilities: [], achievements: [], technologies: [] }
      }

      const parts = line.split(/[|•–—]/).map((p) => p.trim())
      if (parts.length >= 3) {
        current.company = parts[0]
        current.role = parts[1]
        current.dates = parts.slice(2).join(" | ")
      } else if (parts.length === 2) {
        if (/engineer|intern|developer|fellow|architect|lead/i.test(parts[0])) {
          current.role = parts[0]
          current.company = parts[1]
        } else {
          current.company = parts[0]
          current.role = parts[1]
        }
      } else {
        if (isRole) current.role = line
        if (isDate) current.dates = line
      }
    } else {
      const cleanLine = line.replace(/^[•\-\*\s]+/, "").trim()
      if (cleanLine.length > 5) {
        current.responsibilities?.push(cleanLine)
        if (/\b(\d+%\b|\d+x\b|\d+\+?\s*(?:req|users|clients|rps|ms|iops|stars|downloads))\b/i.test(cleanLine)) {
          current.achievements?.push(cleanLine)
        }
      }
    }
  }

  if (current.company || current.role || (current.responsibilities && current.responsibilities.length > 0)) {
    entries.push(formatExperienceEntry(current))
  }

  return entries
}

function formatExperienceEntry(partial: Partial<ParsedExperience>): ParsedExperience {
  return {
    company: partial.company || partial.role?.split("at ")[1] || "Engineering Enterprise",
    role: partial.role || "Software Engineer",
    dates: partial.dates,
    responsibilities: partial.responsibilities || [],
    achievements: partial.achievements || [],
    technologies: partial.technologies || [],
  }
}

/**
 * Extracts Projects entries
 */
export function extractProjects(lines: string[]): ParsedProject[] {
  const projects: ParsedProject[] = []
  let current: Partial<ParsedProject> = { technologies: [], links: [] }

  for (const line of lines) {
    // 1. Link line
    const linkMatch = line.match(/(?:Link|URL|Repository|GitHub|Demo):\s*(https?:\/\/[^\s]+|[a-zA-Z0-9-]+\.[a-zA-Z]{2,}[^\s]*)/i)
    if (linkMatch) {
      current.links = [...(current.links || []), linkMatch[1].trim()]
      continue
    }

    // 2. Tech line
    const techMatch = line.match(/(?:Technologies|Tech Stack|Stack|Built with):\s*(.+)$/i)
    if (techMatch) {
      const techs = techMatch[1].split(/[,/]/).map((t) => t.trim()).filter(Boolean)
      current.technologies = [...(current.technologies || []), ...techs]
      continue
    }

    // 3. Impact line
    const impactMatch = line.match(/(?:Impact|Outcome|Result|Metrics):\s*(.+)$/i)
    if (impactMatch) {
      current.impact = impactMatch[1].trim()
      continue
    }

    // 4. Project header line
    const isBullet = line.startsWith("•") || line.startsWith("-") || line.startsWith("*")
    const isProjectHeader = !isBullet && (line.includes("—") || line.includes("|") || line.includes(" - ")) && line.length < 120

    if (isProjectHeader) {
      if (current.name) {
        projects.push(formatProjectEntry(current))
        current = { technologies: [], links: [] }
      }

      const parts = line.split(/[—|]/).map((p) => p.trim())
      current.name = parts[0]
      if (parts[1]) {
        if (parts[1].includes(",")) {
          const techs = parts[1].split(/[,/]/).map((t) => t.trim()).filter(Boolean)
          current.technologies = [...(current.technologies || []), ...techs]
        } else {
          current.description = parts[1]
        }
      }
    } else {
      const clean = line.replace(/^[•\-\*\s]+/, "").trim()
      if (clean) {
        if (!current.description) {
          current.description = clean
        } else {
          current.description += " " + clean
        }
        if (!current.impact && /\b(\d+%\b|\d+x\b|\d+\+?\s*(?:ms|req|stars|users|concurrent))\b/i.test(clean)) {
          current.impact = clean
        }
      }
    }
  }

  if (current.name) {
    projects.push(formatProjectEntry(current))
  }

  return projects
}

function formatProjectEntry(partial: Partial<ParsedProject>): ParsedProject {
  return {
    name: partial.name || "Technical Project",
    description: partial.description || "Production system built with modern engineering patterns.",
    technologies: partial.technologies || ["TypeScript", "React", "PostgreSQL"],
    links: partial.links || [],
    impact: partial.impact,
  }
}

/**
 * Extracts Certifications entries
 */
export function extractCertifications(lines: string[]): ParsedCertification[] {
  const certs: ParsedCertification[] = []

  for (const line of lines) {
    const clean = line.replace(/^[•\-\*\s]+/, "").trim()
    if (!clean || clean.length < 5) continue

    const urlMatch = clean.match(/(https?:\/\/[^\s|]+)/i)
    const dateMatch = clean.match(/\b(20[12]\d)\b/)

    const parts = clean.split(/[|—]/).map((p) => p.trim())
    if (parts.length >= 2) {
      certs.push({
        certification: parts[0],
        issuer: parts[1],
        date: dateMatch ? dateMatch[1] : undefined,
        credentialUrl: urlMatch ? urlMatch[1] : undefined,
      })
      continue
    }

    const issuerMatch = clean.match(/(?:issued by|issuer|by)\s+([A-Za-z\s&]+)/i)
    certs.push({
      certification: clean.split(/[—|,-]/)[0].trim(),
      issuer: issuerMatch ? issuerMatch[1].trim() : "Accredited Provider",
      date: dateMatch ? dateMatch[1] : undefined,
      credentialUrl: urlMatch ? urlMatch[1] : undefined,
    })
  }

  return certs
}

/**
 * Main coordinator that extracts complete structured resume
 */
export function extractStructuredResume(
  sections: DetectedSection[],
  fullText: string
): StructuredResumeData {
  const headerSection = sections.find((s) => s.type === "header")?.lines || []
  const educationSection = sections.find((s) => s.type === "education")?.lines || []
  const experienceSection = sections.find((s) => s.type === "experience")?.lines || []
  const projectsSection = sections.find((s) => s.type === "projects")?.lines || []
  const skillsSection = sections.find((s) => s.type === "skills")?.lines || []
  const certSection = sections.find((s) => s.type === "certifications")?.lines || []

  const personal = extractPersonalInfo(headerSection, fullText)
  const education = extractEducation(educationSection)
  const experience = extractExperience(experienceSection)
  const projects = extractProjects(projectsSection)
  const skills = extractSkills(skillsSection, fullText)
  const certifications = extractCertifications(certSection)

  return {
    personal,
    education,
    experience,
    projects,
    skills,
    certifications,
    rawTextLength: fullText.length,
  }
}

/**
 * Convenience extractor supporting flexible argument ordering
 */
export function extractInformation(
  a: DetectedSection[] | string,
  b?: DetectedSection[] | string
): StructuredResumeData {
  if (Array.isArray(a)) {
    return extractStructuredResume(a, typeof b === "string" ? b : "")
  } else if (Array.isArray(b)) {
    return extractStructuredResume(b, typeof a === "string" ? a : "")
  }
  return extractStructuredResume([], typeof a === "string" ? a : "")
}

