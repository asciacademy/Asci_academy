/**
 * ASCI Academy - Genuine Personalization & Scoring Engine
 * 
 * Computes deterministic relevance scores across 8 dimensions:
 * - Skill match
 * - Career match
 * - Interest match
 * - Education match
 * - Experience match
 * - Location match
 * - Behavior match (Search / Saved)
 * - Recency
 * 
 * Never exposes raw algorithmic numbers to students; instead converts them into
 * natural, human-understandable context ("Because you're learning Python",
 * "Matches your AI/ML interests", "Based on your recent search for PyTorch").
 */

import {
  UserProfileSignals,
  CandidateItem,
  ScoredRecommendation,
  RelevanceWeights,
  DEFAULT_RELEVANCE_WEIGHTS,
  OpportunityCategory,
  DashboardWidget,
} from "./types"

/**
 * Canonical Candidate Database for Recommendation Generation
 */
export const CANDIDATE_OPPORTUNITIES: CandidateItem[] = [
  // 1. Recommended Courses
  {
    id: "c-py-foundations",
    category: "courses",
    title: "Python Programming & System Foundations",
    subtitle: "Core Python, Memory Management, and OOP Architecture",
    organization: "ASCI Academy",
    type: "Course",
    location: "Online · Self-Paced",
    requiredSkills: ["Python", "Data Structures", "Algorithms"],
    targetRoles: ["AI Engineer", "Software Engineer", "Backend Developer"],
    interests: ["Artificial Intelligence", "System Programming"],
    experienceLevel: "entry-level",
    actionHref: "/courses/python/learn",
    actionLabel: "Continue Course",
    tags: ["python", "foundations", "core-cs"],
    featured: true,
  },
  {
    id: "c-pytorch-deep-learning",
    category: "courses",
    title: "Deep Learning & Neural Networks with PyTorch",
    subtitle: "Tensors, Backpropagation, CUDA Acceleration, and Transformers",
    organization: "ASCI Academy",
    type: "Course",
    location: "Online · Self-Paced",
    requiredSkills: ["Python", "PyTorch", "Deep Learning", "Linear Algebra"],
    targetRoles: ["AI Engineer", "Machine Learning Engineer", "Data Scientist"],
    interests: ["Generative AI", "Neural Networks", "Deep Learning"],
    experienceLevel: "entry-level",
    actionHref: "/courses/deep-learning/learn",
    actionLabel: "Start Learning",
    tags: ["pytorch", "deep-learning", "ai-ml"],
    featured: true,
  },
  {
    id: "c-distributed-systems",
    category: "courses",
    title: "Distributed Systems & Cloud Microservices",
    subtitle: "Raft Consensus, Docker, Kubernetes, and High-Throughput APIs",
    organization: "ASCI Academy",
    type: "Course",
    location: "Online",
    requiredSkills: ["Go", "Docker", "Kubernetes", "System Design"],
    targetRoles: ["Software Engineer", "Backend Developer", "DevOps Engineer"],
    interests: ["Cloud Computing", "Distributed Systems", "Backend"],
    experienceLevel: "entry-level",
    actionHref: "/courses/system-design/learn",
    actionLabel: "Explore Syllabus",
    tags: ["system-design", "cloud", "backend"],
  },
  {
    id: "c-nextjs-fullstack",
    category: "courses",
    title: "Full-Stack Web Architecture with React & Next.js",
    subtitle: "Server Actions, Turbopack, Tailwind CSS, and Edge Runtimes",
    organization: "ASCI Academy",
    type: "Course",
    location: "Online",
    requiredSkills: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    targetRoles: ["Full Stack Developer", "Frontend Engineer", "Product Designer"],
    interests: ["Web Development", "UI/UX Design", "Full Stack"],
    experienceLevel: "entry-level",
    actionHref: "/courses/webdev/learn",
    actionLabel: "Start Course",
    tags: ["react", "nextjs", "frontend"],
  },

  // 2. Recommended Jobs
  {
    id: "job-phonepe-mle",
    category: "jobs",
    title: "Associate Machine Learning Engineer",
    subtitle: "Build fraud detection & transaction intelligence models",
    organization: "PhonePe",
    type: "Full-Time Job",
    location: "Bengaluru · Hybrid",
    requiredSkills: ["Python", "PyTorch", "SQL", "Machine Learning"],
    targetRoles: ["AI Engineer", "Machine Learning Engineer", "Data Scientist"],
    interests: ["FinTech", "Machine Learning", "Artificial Intelligence"],
    experienceLevel: "entry-level",
    deadline: "Closing in 6 days",
    dueDays: 6,
    actionHref: "/discover?id=job-phonepe-mle",
    actionLabel: "Apply Now",
    tags: ["python", "pytorch", "fintech"],
    featured: true,
  },
  {
    id: "job-postman-systems",
    category: "jobs",
    title: "Junior Backend & Systems Engineer",
    subtitle: "High-performance API infrastructure handling millions of daily requests",
    organization: "Postman",
    type: "Full-Time Job",
    location: "Remote · India",
    requiredSkills: ["Go", "Node.js", "Docker", "Distributed Systems"],
    targetRoles: ["Software Engineer", "Backend Developer"],
    interests: ["Developer Tools", "Cloud Computing", "APIs"],
    experienceLevel: "entry-level",
    deadline: "Closing in 10 days",
    dueDays: 10,
    actionHref: "/discover?id=job-postman-systems",
    actionLabel: "Apply Now",
    tags: ["go", "docker", "api"],
  },
  {
    id: "job-deepmind-ai",
    category: "jobs",
    title: "AI Research Systems Engineer",
    subtitle: "Scale training infrastructure for next-generation reasoning models",
    organization: "Google DeepMind",
    type: "Full-Time Job",
    location: "Bengaluru",
    requiredSkills: ["Python", "PyTorch", "C++", "Distributed Systems"],
    targetRoles: ["AI Engineer", "Machine Learning Engineer"],
    interests: ["Generative AI", "Deep Learning", "LLMs"],
    experienceLevel: "experienced",
    deadline: "In 2 weeks",
    dueDays: 14,
    actionHref: "/discover?id=job-deepmind-ai",
    actionLabel: "View Details",
    tags: ["pytorch", "ai", "deepmind"],
  },

  // 3. Recommended Internships
  {
    id: "intern-razorpay-ai",
    category: "internships",
    title: "AI & ML Engineering Summer Intern",
    subtitle: "Build LLM-powered dispute resolution & risk scoring agents",
    organization: "Razorpay",
    type: "Internship",
    location: "Bengaluru · Hybrid",
    requiredSkills: ["Python", "PyTorch", "FastAPI", "SQL"],
    targetRoles: ["AI Engineer", "Machine Learning Engineer", "Software Engineer"],
    interests: ["Artificial Intelligence", "Generative AI", "FinTech"],
    experienceLevel: "internship",
    deadline: "Deadline in 2 days",
    dueDays: 2,
    actionHref: "/discover?id=intern-razorpay-ai",
    actionLabel: "Apply Immediately",
    tags: ["python", "ml", "internship"],
    featured: true,
  },
  {
    id: "intern-cred-backend",
    category: "internships",
    title: "Software Engineering Intern — Core Systems",
    subtitle: "Develop reactive event pipelines & reward calculation engines",
    organization: "CRED",
    type: "Internship",
    location: "Bengaluru",
    requiredSkills: ["Go", "Java", "Docker", "Algorithms"],
    targetRoles: ["Software Engineer", "Backend Developer"],
    interests: ["FinTech", "High Scale Systems"],
    experienceLevel: "internship",
    deadline: "Closing in 5 days",
    dueDays: 5,
    actionHref: "/discover?id=intern-cred-backend",
    actionLabel: "Apply Now",
    tags: ["backend", "go", "internship"],
  },
  {
    id: "intern-microsoft-research",
    category: "internships",
    title: "Machine Learning Research Intern",
    subtitle: "Conduct research in multi-modal vision-language foundations",
    organization: "Microsoft Research India",
    type: "Internship",
    location: "Bengaluru · Hybrid",
    requiredSkills: ["Python", "Deep Learning", "Transformers", "PyTorch"],
    targetRoles: ["AI Engineer", "Data Scientist"],
    interests: ["Generative AI", "Computer Vision", "NLP"],
    experienceLevel: "internship",
    deadline: "In 1 week",
    dueDays: 7,
    actionHref: "/discover?id=intern-microsoft-research",
    actionLabel: "Submit Proposal",
    tags: ["research", "pytorch", "transformers"],
  },

  // 4. Recommended Hackathons
  {
    id: "hack-agentic-ai",
    category: "hackathons",
    title: "NextGen Autonomous Agent AI Hackathon 2026",
    subtitle: "$25,000 in prizes for multi-agent workflows, code interpreters & tools",
    organization: "Google Cloud & ASCI",
    type: "Hackathon",
    location: "Global · Online",
    requiredSkills: ["Python", "Generative AI", "Agents", "LangChain"],
    targetRoles: ["AI Engineer", "Software Engineer", "Full Stack Developer"],
    interests: ["Generative AI", "LLMs", "Hackathons"],
    experienceLevel: "any",
    deadline: "Submissions close tomorrow at 11:59 PM",
    dueDays: 1,
    actionHref: "/discover?tab=hackathons",
    actionLabel: "Submit Project",
    tags: ["hackathon", "agents", "urgent"],
    featured: true,
  },
  {
    id: "hack-fintech-npci",
    category: "hackathons",
    title: "FinTech LLM Innovation Challenge",
    subtitle: "Build offline UPI assistants and voice-based banking interfaces",
    organization: "NPCI & ASCI",
    type: "Hackathon",
    location: "Hybrid · Bengaluru / Online",
    requiredSkills: ["Python", "React", "FastAPI", "AI/ML"],
    targetRoles: ["AI Engineer", "Full Stack Developer"],
    interests: ["FinTech", "Voice AI", "Hackathons"],
    experienceLevel: "any",
    deadline: "In 12 days",
    dueDays: 12,
    actionHref: "/discover?tab=hackathons",
    actionLabel: "Register Team",
    tags: ["fintech", "hackathon"],
  },

  // 5. Recommended Competitions
  {
    id: "comp-algorithmic-cup",
    category: "competitions",
    title: "National Algorithmic Coding Cup — Winter 2026",
    subtitle: "4-hour competitive programming sprint with direct interview referrals",
    organization: "ASCI Academy",
    type: "Competition",
    location: "Online",
    requiredSkills: ["C++", "Java", "Python", "Algorithms", "DSA"],
    targetRoles: ["Software Engineer", "AI Engineer"],
    interests: ["Competitive Programming", "Algorithms"],
    experienceLevel: "any",
    deadline: "In 4 days",
    dueDays: 4,
    actionHref: "/discover?tab=competitions",
    actionLabel: "Enter Arena",
    tags: ["dsa", "competition", "algorithms"],
    featured: true,
  },
  {
    id: "comp-kaggle-genai",
    category: "competitions",
    title: "Kaggle Benchmark: Low-Resource Reasoning Optimization",
    subtitle: "Quantization, speculative decoding & benchmark performance",
    organization: "Kaggle Community & ASCI",
    type: "Competition",
    location: "Online",
    requiredSkills: ["Python", "PyTorch", "Transformers"],
    targetRoles: ["AI Engineer", "Data Scientist"],
    interests: ["Generative AI", "Machine Learning"],
    experienceLevel: "any",
    deadline: "In 8 days",
    dueDays: 8,
    actionHref: "/discover?tab=competitions",
    actionLabel: "Join Contest",
    tags: ["kaggle", "ai-ml"],
  },

  // 6. Recommended Events
  {
    id: "event-pytorch-scaling",
    category: "events",
    title: "Live Masterclass: Scaling PyTorch on Multi-GPU Clusters",
    subtitle: "Interactive deep-dive with Senior Staff ML Engineer at Meta",
    organization: "Meta AI & ASCI",
    type: "Live Masterclass",
    location: "Live Stream · Q&A",
    requiredSkills: ["Python", "PyTorch", "Distributed Systems"],
    targetRoles: ["AI Engineer", "Machine Learning Engineer"],
    interests: ["Artificial Intelligence", "Cloud Computing"],
    experienceLevel: "any",
    deadline: "Tomorrow at 6:00 PM",
    dueDays: 1,
    actionHref: "/discover?tab=events",
    actionLabel: "Reserve Seat",
    tags: ["event", "pytorch", "masterclass"],
    featured: true,
  },
  {
    id: "event-system-design-ama",
    category: "events",
    title: "Architecting 100k RPS Payment Gateways — Tech Teardown",
    subtitle: "System design breakdown & resume AMA with Razorpay engineering leads",
    organization: "Razorpay Tech Team",
    type: "Workshop",
    location: "Interactive Webinar",
    requiredSkills: ["System Design", "Backend", "Databases"],
    targetRoles: ["Software Engineer", "Backend Developer"],
    interests: ["Distributed Systems", "FinTech"],
    experienceLevel: "any",
    deadline: "This Saturday at 11:00 AM",
    dueDays: 5,
    actionHref: "/discover?tab=events",
    actionLabel: "Add to Calendar",
    tags: ["event", "system-design"],
  },
]

/**
 * Main Personalization Engine Class
 */
export class GenuinePersonalizationEngine {
  /**
   * 1. Conceptual Scoring Algorithm (0-100) with Configurable Weights
   */
  public static calculateRelevance(
    signals: UserProfileSignals,
    candidate: CandidateItem,
    weights: RelevanceWeights = DEFAULT_RELEVANCE_WEIGHTS
  ): { score: number; reason: string; breakdown: ScoredRecommendation["breakdown"] } {
    const userSkillsLower = (signals.skills || []).map((s) => s.toLowerCase())
    const userInterestsLower = (signals.interests || []).map((i) => i.toLowerCase())
    const userGoalLower = (signals.careerGoal || "").toLowerCase()
    const userLocationsLower = (signals.preferredLocations || []).map((l) => l.toLowerCase())

    // 1. Skill Match: How many candidate skills does user possess or is actively learning?
    let matchedSkillsCount = 0
    const matchedSkillNames: string[] = []
    for (const req of candidate.requiredSkills) {
      if (userSkillsLower.some((s) => s.includes(req.toLowerCase()) || req.toLowerCase().includes(s))) {
        matchedSkillsCount++
        matchedSkillNames.push(req)
      }
    }
    const skillScore = candidate.requiredSkills.length > 0
      ? Math.min(100, Math.round((matchedSkillsCount / candidate.requiredSkills.length) * 100))
      : 70

    // 2. Career Match: Does candidate target role align with user's careerGoal?
    const careerScore = candidate.targetRoles.some((r) =>
      userGoalLower.includes(r.toLowerCase()) || r.toLowerCase().includes(userGoalLower)
    ) ? 100 : candidate.targetRoles.length === 0 ? 70 : 40

    // 3. Interest Match: Alignment with user's explicitly chosen interests
    let matchedInterestsCount = 0
    const matchedInterestNames: string[] = []
    for (const interest of candidate.interests) {
      if (userInterestsLower.some((ui) => ui.includes(interest.toLowerCase()) || interest.toLowerCase().includes(ui))) {
        matchedInterestsCount++
        matchedInterestNames.push(interest)
      }
    }
    const interestScore = candidate.interests.length > 0
      ? Math.min(100, Math.round((matchedInterestsCount / candidate.interests.length) * 100))
      : 60

    // 4. Education Match: Alignment with user's degree/field
    let educationScore = 75
    if (signals.education) {
      const fieldLower = signals.education.field.toLowerCase()
      if (fieldLower.includes("computer") || fieldLower.includes("data") || fieldLower.includes("ai")) {
        educationScore = 95
      }
    }

    // 5. Experience Match
    const experienceScore =
      candidate.experienceLevel === "any" || candidate.experienceLevel === signals.experience
        ? 100
        : signals.experience === "entry-level" && candidate.experienceLevel === "internship"
        ? 85
        : 50

    // 6. Location Match: Preferred locations or Remote
    const candidateLocLower = candidate.location.toLowerCase()
    const isRemote = candidateLocLower.includes("remote") || candidateLocLower.includes("online")
    const locationScore = isRemote
      ? 100
      : userLocationsLower.some((l) => candidateLocLower.includes(l))
      ? 95
      : 50

    // 7. Behavior Match: Search History & Saved Items
    let behaviorScore = 50
    let matchedSearchQuery = ""
    for (const search of signals.searchHistory || []) {
      const q = search.query.toLowerCase()
      if (
        candidate.tags.some((t) => t.includes(q) || q.includes(t)) ||
        candidate.title.toLowerCase().includes(q) ||
        candidate.requiredSkills.some((s) => s.toLowerCase().includes(q))
      ) {
        behaviorScore = 95
        matchedSearchQuery = search.query
        break
      }
    }
    if (signals.savedItems?.some((si) => si.id === candidate.id)) {
      behaviorScore = 100
    }

    // 8. Recency Boost: Approaching deadlines (< 3 days) or featured items
    let recencyScore = 50
    if (candidate.dueDays !== undefined && candidate.dueDays <= 2) {
      recencyScore = 100
    } else if (candidate.dueDays !== undefined && candidate.dueDays <= 7) {
      recencyScore = 80
    }
    if (candidate.featured) {
      recencyScore = Math.max(recencyScore, 85)
    }

    // Weighted Composite Score
    const composite =
      skillScore * weights.skillMatch +
      careerScore * weights.careerMatch +
      interestScore * weights.interestMatch +
      educationScore * weights.educationMatch +
      experienceScore * weights.experienceMatch +
      locationScore * weights.locationMatch +
      behaviorScore * weights.behaviorMatch +
      recencyScore * weights.recency

    const finalScore = Math.min(99, Math.max(60, Math.round(composite)))

    // Generate Natural Language Reason
    const reason = this.generateNaturalReason({
      signals,
      candidate,
      matchedSkillNames,
      matchedInterestNames,
      matchedSearchQuery,
      isDeadlineUrgent: Boolean(candidate.dueDays !== undefined && candidate.dueDays <= 2),
      isCareerMatch: careerScore === 100,
    })

    return {
      score: finalScore,
      reason,
      breakdown: {
        skillScore,
        careerScore,
        interestScore,
        educationScore,
        experienceScore,
        locationScore,
        behaviorScore,
        recencyScore,
      },
    }
  }

  /**
   * 2. Natural Language Reason Formulator
   * Never shows "Algorithm: 84.2%".
   * Communicates naturally: "Because you're learning Python", "Matches your AI/ML interests", etc.
   */
  private static generateNaturalReason({
    signals,
    candidate,
    matchedSkillNames,
    matchedInterestNames,
    matchedSearchQuery,
    isDeadlineUrgent,
    isCareerMatch,
  }: {
    signals: UserProfileSignals
    candidate: CandidateItem
    matchedSkillNames: string[]
    matchedInterestNames: string[]
    matchedSearchQuery: string
    isDeadlineUrgent: boolean
    isCareerMatch: boolean
  }): string {
    // 1. Urgent deadline priority
    if (isDeadlineUrgent) {
      return "Application deadline closes tomorrow"
    }

    // 2. Behavioral search / saved match
    if (matchedSearchQuery) {
      return `Based on your recent search for "${matchedSearchQuery}"`
    }

    // 3. Active skill learning match
    if (matchedSkillNames.length > 0) {
      const topSkill = matchedSkillNames[0]
      const isLearning = signals.learningHistory?.some((lh) =>
        lh.courseTitle.toLowerCase().includes(topSkill.toLowerCase())
      )
      if (isLearning) {
        return `Because you're learning ${topSkill}`
      }
      return `Because you're learning ${matchedSkillNames.slice(0, 2).join(" & ")}`
    }

    // 4. Interest match
    if (matchedInterestNames.length > 0) {
      return `Matches your ${matchedInterestNames[0]} interests`
    }

    // 5. Career match
    if (isCareerMatch && signals.careerGoal) {
      return `Matches your path toward ${signals.careerGoal}`
    }

    // 6. Location / activity fallback
    return "Recommended based on your recent activity"
  }

  /**
   * 3. Generate Recommendations for a specific category
   */
  public static generateCategoryRecommendations(
    signals: UserProfileSignals,
    category: OpportunityCategory,
    limit = 3,
    weights = DEFAULT_RELEVANCE_WEIGHTS
  ): ScoredRecommendation[] {
    const candidates = CANDIDATE_OPPORTUNITIES.filter((c) => c.category === category)
    const scored = candidates.map((candidate) => {
      const { score, reason, breakdown } = this.calculateRelevance(signals, candidate, weights)
      return {
        ...candidate,
        matchScore: score,
        reason,
        breakdown,
      }
    })

    // Sort by matchScore descending
    scored.sort((a, b) => b.matchScore - a.matchScore)
    return scored.slice(0, limit)
  }

  /**
   * 4. Generate All 6 Canonical Recommendation Categories
   */
  public static generateAllRecommendations(
    signals: UserProfileSignals,
    weights = DEFAULT_RELEVANCE_WEIGHTS
  ): Record<OpportunityCategory, ScoredRecommendation[]> {
    return {
      courses: this.generateCategoryRecommendations(signals, "courses", 4, weights),
      jobs: this.generateCategoryRecommendations(signals, "jobs", 4, weights),
      internships: this.generateCategoryRecommendations(signals, "internships", 4, weights),
      hackathons: this.generateCategoryRecommendations(signals, "hackathons", 4, weights),
      competitions: this.generateCategoryRecommendations(signals, "competitions", 4, weights),
      events: this.generateCategoryRecommendations(signals, "events", 4, weights),
    }
  }

  /**
   * 5. Dynamic Dashboard Widget Prioritization System
   * 
   * Dynamic rules:
   * - If application deadline is tomorrow (< 24h): `application-deadline` becomes prominent (priority 100+).
   * - If course is nearly complete (> 75%): `continue-learning` becomes prominent (priority 95).
   * - If profile is incomplete (no career goal, empty skills): `profile-completion` becomes prominent (priority 92).
   * - Otherwise, balanced layout with predictable coherence.
   */
  public static computeDynamicWidgets(signals: UserProfileSignals): DashboardWidget[] {
    const hasGoal = Boolean(signals.careerGoal && signals.careerGoal.trim().length > 0)
    const hasSkills = Boolean(signals.skills && signals.skills.length > 0)
    const isProfileIncomplete = !hasGoal || !hasSkills

    // Check for urgent deadline in next 24 hours
    const urgentApplication = (signals.applicationHistory || []).find((app) =>
      app.deadline?.toLowerCase().includes("tomorrow") ||
      app.deadline?.toLowerCase().includes("24h") ||
      app.deadline?.toLowerCase().includes("today")
    )
    const hasUrgentDeadline = Boolean(urgentApplication)

    // Check if active course is nearly complete (> 75%)
    const activeCourse = signals.learningHistory?.[0]
    const isCourseNearlyComplete = Boolean(activeCourse && activeCourse.progress >= 75)

    // Base widget priorities
    const widgets: DashboardWidget[] = [
      {
        id: "widget-greeting",
        type: "greeting",
        priority: 110, // Always top greeting
        visibility: true,
        data: {
          userName: signals.userName || "Student",
          careerGoal: signals.careerGoal || "Technology Career",
        },
      },
      {
        id: "widget-next-action",
        type: "next-action",
        priority: 90,
        visibility: true,
        data: {
          isUrgent: hasUrgentDeadline,
        },
      },
      {
        id: "widget-continue-learning",
        type: "continue-learning",
        priority: isCourseNearlyComplete ? 95 : 85,
        visibility: true,
        data: {
          courses: signals.learningHistory || [],
          isNearlyComplete: isCourseNearlyComplete,
        },
      },
      {
        id: "widget-application-deadline",
        type: "application-deadline",
        priority: hasUrgentDeadline ? 100 : 70,
        visibility: true,
        data: {
          urgentApplication,
        },
      },
      {
        id: "widget-relevant-opportunities",
        type: "relevant-opportunities",
        priority: 80,
        visibility: true,
        data: {},
      },
      {
        id: "widget-recent-applications",
        type: "recent-applications",
        priority: 75,
        visibility: true,
        data: {
          applications: signals.applicationHistory || [],
        },
      },
      {
        id: "widget-career-progress",
        type: "career-progress",
        priority: 70,
        visibility: true,
        data: {
          goal: signals.careerGoal,
        },
      },
      {
        id: "widget-skills",
        type: "skills",
        priority: 65,
        visibility: true,
        data: {
          skills: signals.skills,
        },
      },
      {
        id: "widget-resume",
        type: "resume",
        priority: 60,
        visibility: true,
        data: {},
      },
      {
        id: "widget-community",
        type: "community",
        priority: 50,
        visibility: true,
        data: {},
      },
    ]

    // If profile is incomplete, inject prominent profile completion module
    if (isProfileIncomplete) {
      widgets.push({
        id: "widget-profile-completion",
        type: "profile-completion",
        priority: 92,
        visibility: true,
        data: {
          missing: [!hasGoal && "Career Goal", !hasSkills && "Core Skills"].filter(Boolean),
        },
      })
    }

    // Sort widgets by priority descending
    return widgets.sort((a, b) => b.priority - a.priority)
  }

  /**
   * 6. Fallback Profile Signals for New & Active Users
   */
  public static getFallbackSignals(userName = "Theja", email = "student@asci.edu"): UserProfileSignals {
    const isNew = userName === "NewStudent" || userName === "New User"
    return {
      userId: isNew ? "user-new" : "user-1",
      userName,
      careerGoal: isNew ? "" : "AI Engineer",
      skills: isNew ? [] : ["Python", "PyTorch", "SQL", "Deep Learning"],
      experience: "entry-level",
      education: isNew
        ? undefined
        : {
            degree: "B.Tech",
            field: "Computer Science and AI",
            institution: "ASCI Academy Partner Institute",
            graduationYear: 2026,
          },
      interests: isNew ? [] : ["Artificial Intelligence", "Generative AI", "FinTech", "Distributed Systems"],
      preferredLocations: isNew ? [] : ["Bengaluru", "Remote", "Hyderabad"],
      preferredOpportunityTypes: isNew ? [] : ["internships", "jobs", "hackathons", "competitions", "events"],
      learningHistory: isNew
        ? []
        : [
            {
              courseId: "c-py",
              courseTitle: "Python Programming",
              slug: "python",
              progress: 65,
              lastLessonTitle: "Backpropagation & Optimization",
              lastActiveAt: new Date(Date.now() - 3600000).toISOString(),
              completedLessons: 8,
              totalLessons: 24,
            },
          ],
      savedItems: isNew
        ? []
        : [
            {
              id: "opp-1",
              title: "AI Engineer Intern at Razorpay",
              type: "opportunity",
              savedAt: new Date(Date.now() - 86400000).toISOString(),
            },
          ],
      applicationHistory: isNew
        ? []
        : [
            {
              id: "app-1",
              org: "Razorpay",
              role: "AI Engineer Intern",
              status: "Technical Assessment",
              deadline: "Tomorrow at 11:59 PM",
              lastUpdate: "Updated 2h ago",
              nextAction: "Complete code assessment by Oct 2",
            },
            {
              id: "app-2",
              org: "Postman",
              role: "Associate Backend Developer",
              status: "In Review",
              lastUpdate: "Updated yesterday",
              nextAction: "Recruiter reviewing submission",
            },
          ],
      searchHistory: isNew
        ? []
        : [
            {
              query: "PyTorch",
              category: "skills",
              searchedAt: new Date(Date.now() - 7200000).toISOString(),
            },
            {
              query: "Distributed Systems",
              category: "courses",
              searchedAt: new Date(Date.now() - 14400000).toISOString(),
            },
          ],
      updatedAt: new Date().toISOString(),
    }
  }
}

