"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  BookOpen,
  Target,
  Code2,
  GraduationCap,
  Briefcase,
  Trophy,
  MapPin,
  Upload,
  FileText,
  X,
  Plus,
  Save,
  ChevronRight,
} from "lucide-react"
import { AsciLogo } from "@/components/asci-logo"

export type OnboardingStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export interface OnboardingData {
  learningTracks: string[]
  targetRole: string
  skills: string[]
  education: {
    institution: string
    degree: string
    gradYear: string
  }
  experience: {
    level: string
    recentTitle?: string
  }
  preferredOpportunities: string[]
  locationPreferences: {
    workModes: string[]
    cities: string[]
  }
  resume: {
    fileName?: string
    fileSize?: string
  } | null
}

const DEFAULT_ONBOARDING_DATA: OnboardingData = {
  learningTracks: ["Full-Stack Web Development", "AI & Machine Learning Systems"],
  targetRole: "AI Engineer",
  skills: ["Python", "TypeScript", "React", "Docker"],
  education: {
    institution: "",
    degree: "B.Tech Computer Science",
    gradYear: "2026",
  },
  experience: {
    level: "Student / Fresh Graduate",
    recentTitle: "",
  },
  preferredOpportunities: ["Full-time Software Engineering Jobs", "Paid Internships"],
  locationPreferences: {
    workModes: ["Remote Only", "Hybrid"],
    cities: ["Bengaluru, India", "Global Remote (Anywhere)"],
  },
  resume: null,
}

const STORAGE_KEY = "asci_onboarding_wizard_v2"

export function OnboardingWizard() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<OnboardingStep>(1)
  const [data, setData] = useState<OnboardingData>(DEFAULT_ONBOARDING_DATA)
  const [skillInput, setSkillInput] = useState("")
  const [isCompleted, setIsCompleted] = useState(false)

  // Load from local storage if previously saved
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        queueMicrotask(() => {
          if (parsed.data) setData(parsed.data)
          if (parsed.step && parsed.step >= 1 && parsed.step <= 8) {
            setCurrentStep(parsed.step as OnboardingStep)
          }
        })
      }
    } catch {
      // ignore
    }
  }, [])

  // Persist state
  const saveState = (newData: OnboardingData, nextStep: OnboardingStep) => {
    setData(newData)
    setCurrentStep(nextStep)
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ data: newData, step: nextStep })
      )
    } catch {
      // ignore
    }
  }

  // Navigation actions: Back, Skip, Save
  const handleBack = () => {
    if (currentStep > 1) {
      const prevStep = (currentStep - 1) as OnboardingStep
      setCurrentStep(prevStep)
    }
  }

  const handleSkip = () => {
    if (currentStep < 8) {
      const nextStep = (currentStep + 1) as OnboardingStep
      setCurrentStep(nextStep)
    } else {
      handleComplete()
    }
  }

  const handleSaveAndContinue = () => {
    if (currentStep < 8) {
      const nextStep = (currentStep + 1) as OnboardingStep
      saveState(data, nextStep)
    } else {
      handleComplete()
    }
  }

  const handleComplete = () => {
    try {
      localStorage.setItem("asci_onboarding_completed", "true")
      localStorage.setItem("asci_user_onboarded_profile", JSON.stringify(data))
    } catch {
      // ignore
    }
    setIsCompleted(true)
    setTimeout(() => {
      router.push("/")
    }, 1500)
  }

  // Toggle helpers
  const toggleArrayItem = (list: string[], item: string): string[] => {
    return list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
  }

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = skillInput.trim()
    if (clean && !data.skills.includes(clean)) {
      setData((prev) => ({ ...prev, skills: [...prev.skills, clean] }))
      setSkillInput("")
    }
  }

  const handleMockResumeUpload = (fileName = "resume_v2.pdf", fileSize = "184 KB") => {
    setData((prev) => ({
      ...prev,
      resume: { fileName, fileSize },
    }))
  }

  const progressPercentage = (currentStep / 8) * 100

  if (isCompleted) {
    return (
      <div
        data-testid="onboarding-completed"
        className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-4 max-w-lg mx-auto"
      >
        <div className="w-16 h-16 rounded-3xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shadow-xs">
          <Check className="w-8 h-8 stroke-[3]" />
        </div>
        <h2 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
          Welcome to ASCI Academy
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Your learning tracks, career goals, and opportunity preferences are saved. Preparing your customized workspace...
        </p>
      </div>
    )
  }

  return (
    <div
      data-testid="onboarding-wizard"
      className="max-w-2xl mx-auto px-4 py-8 sm:py-12 space-y-6"
    >
      {/* ─────────────────────────────────────────────────────────────
          1. HEADER WITH BRAND, STEP INDICATOR & SAVE EXIT
      ───────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between pb-3 border-b border-border/70">
        <Link href="/" className="flex items-center gap-2">
          <AsciLogo size={28} showText={true} />
        </Link>

        {/* Step X of 8 (Explicit Specification Requirement) */}
        <div className="flex items-center gap-3">
          <span
            data-testid="onboarding-step-indicator"
            className="text-xs font-mono font-bold uppercase tracking-wider text-primary"
          >
            Step {currentStep} of 8
          </span>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="text-xs font-mono text-muted-foreground hover:text-foreground cursor-pointer"
          >
            Save &amp; Exit
          </button>
        </div>
      </div>

      {/* Progress Bar Indicator */}
      <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
        <div
          data-testid="onboarding-progress-bar"
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. FOCUSED STEP CONTENT (One Step at a Time - Calm & Clear)
      ───────────────────────────────────────────────────────────── */}
      <div className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-2xl space-y-6">
        {/* ── STEP 1: What are you learning? ── */}
        {currentStep === 1 && (
          <div data-testid="onboarding-step-1" className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Learning Focus
              </span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
                What are you learning?
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Select the core engineering tracks and subjects you want to explore or deepen.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {[
                { title: "Full-Stack Web Development", desc: "React 19, Next.js, Node.js, Systems Architecture" },
                { title: "AI & Machine Learning Systems", desc: "Python, PyTorch, LangChain, RAG Pipelines" },
                { title: "Data Structures & Algorithms", desc: "Striver A2Z, LeetCode Patterns, Optimal Complexity" },
                { title: "Distributed Systems & Cloud", desc: "Go, Raft, Docker, Kubernetes, Microservices" },
                { title: "Low-Latency & Systems", desc: "Rust, C++, Concurrency, Memory Optimization" },
                { title: "Mobile App Development", desc: "React Native, Flutter, Universal Components" },
              ].map((item) => {
                const selected = data.learningTracks.includes(item.title)
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        learningTracks: toggleArrayItem(prev.learningTracks, item.title),
                      }))
                    }
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      selected
                        ? "bg-primary/10 border-primary/50 shadow-xs"
                        : "bg-secondary/30 border-border hover:bg-secondary/60 hover:border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs sm:text-sm font-bold text-foreground">
                        {item.title}
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                          selected
                            ? "bg-primary text-primary-foreground"
                            : "border border-border"
                        }`}
                      >
                        {selected && "✓"}
                      </span>
                    </div>
                    <span className="text-[11px] text-muted-foreground leading-relaxed">
                      {item.desc}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* ── STEP 2: What do you want to become? ── */}
        {currentStep === 2 && (
          <div data-testid="onboarding-step-2" className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Career Goal
              </span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
                What do you want to become?
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Choose your primary target role. We will tailor skill benchmarks and opportunities to this goal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {[
                { role: "AI Engineer", subtitle: "RAG pipelines, model deployment, agent architectures" },
                { role: "Full-Stack Software Engineer", subtitle: "Modern web SaaS, databases, end-to-end features" },
                { role: "Backend Systems Engineer", subtitle: "High-scale APIs, distributed storage, Go/Java" },
                { role: "Frontend Architect", subtitle: "Design systems, performance, micro-frontends" },
                { role: "Cloud & DevOps Infrastructure", subtitle: "Kubernetes, CI/CD, cloud platform reliability" },
                { role: "Data Engineer", subtitle: "Data pipelines, Kafka, ClickHouse, lakehouses" },
              ].map((item) => {
                const isSelected = data.targetRole === item.role
                return (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => setData((prev) => ({ ...prev, targetRole: item.role }))}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-primary/10 border-primary/50 shadow-xs"
                        : "bg-secondary/30 border-border hover:bg-secondary/60 hover:border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs sm:text-sm font-bold text-foreground">
                        {item.role}
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "border border-border"
                        }`}
                      >
                        {isSelected && "✓"}
                      </span>
                    </div>
                    <span className="text-[11px] text-muted-foreground leading-relaxed">
                      {item.subtitle}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* ── STEP 3: Your skills ── */}
        {currentStep === 3 && (
          <div data-testid="onboarding-step-3" className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Technical Toolkit
              </span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
                Your skills
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Select skills you are familiar with or add your own technologies.
              </p>
            </div>

            {/* Popular skill chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "Python",
                "TypeScript",
                "React",
                "Go",
                "Java",
                "C++",
                "Docker",
                "PostgreSQL",
                "Redis",
                "PyTorch",
                "Next.js",
                "Git",
                "Linux",
                "Kubernetes",
                "SQL",
                "FastAPI",
              ].map((skill) => {
                const isSelected = data.skills.includes(skill)
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        skills: toggleArrayItem(prev.skills, skill),
                      }))
                    }
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer shadow-2xs ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                    }`}
                  >
                    {skill} {isSelected && "✓"}
                  </button>
                )
              })}
            </div>

            {/* Custom skill input */}
            <form onSubmit={handleAddCustomSkill} className="flex items-center gap-2 pt-2">
              <label htmlFor="onboarding-custom-skill" className="sr-only">
                Add custom skill
              </label>
              <input
                id="onboarding-custom-skill"
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="Add custom skill (e.g. GraphQL, Kafka, Rust)..."
                className="flex-1 h-10 px-3.5 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary shadow-2xs"
              />
              <button
                type="submit"
                className="px-3.5 h-10 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-xs font-bold text-foreground transition-colors cursor-pointer flex items-center gap-1 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </form>
          </div>
        )}

        {/* ── STEP 4: Education ── */}
        {currentStep === 4 && (
          <div data-testid="onboarding-step-4" className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Academic Background
              </span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
                Education
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Tell us about your university, degree, or self-directed learning credentials.
              </p>
            </div>

            <div className="space-y-3.5 pt-2 text-xs">
              <div className="space-y-1.5">
                <label htmlFor="onboarding-edu-institution" className="font-semibold text-foreground">
                  Institution or University:
                </label>
                <input
                  id="onboarding-edu-institution"
                  type="text"
                  value={data.education.institution}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      education: { ...prev.education, institution: e.target.value },
                    }))
                  }
                  placeholder="e.g. Stanford University, IIT Bombay, or Self-Taught"
                  className="w-full h-11 px-3.5 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary shadow-2xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label htmlFor="onboarding-edu-degree" className="font-semibold text-foreground">
                    Degree or Program:
                  </label>
                  <input
                    id="onboarding-edu-degree"
                    type="text"
                    value={data.education.degree}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        education: { ...prev.education, degree: e.target.value },
                      }))
                    }
                    placeholder="e.g. B.Tech Computer Science"
                    className="w-full h-11 px-3.5 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary shadow-2xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="onboarding-edu-gradyear" className="font-semibold text-foreground">
                    Graduation Year:
                  </label>
                  <select
                    id="onboarding-edu-gradyear"
                    value={data.education.gradYear}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        education: { ...prev.education, gradYear: e.target.value },
                      }))
                    }
                    className="w-full h-11 px-3.5 rounded-xl border border-border bg-card text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary shadow-2xs cursor-pointer"
                  >
                    <option value="2028">2028</option>
                    <option value="2027">2027</option>
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="Graduated">Graduated / Alumni</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 5: Experience ── */}
        {currentStep === 5 && (
          <div data-testid="onboarding-step-5" className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Work Experience
              </span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
                Experience
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Where are you in your engineering journey?
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              {[
                { level: "Student / Fresh Graduate", subtitle: "0–1 years practical experience. Looking for first internship or graduate role." },
                { level: "Early Career Engineer", subtitle: "1–2 years practical experience building software." },
                { level: "Mid-Level Engineer", subtitle: "3–5 years industry experience shipping production systems." },
                { level: "Senior / Lead Specialist", subtitle: "5+ years engineering leadership and architectural ownership." },
              ].map((item) => {
                const isSelected = data.experience.level === item.level
                return (
                  <button
                    key={item.level}
                    type="button"
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        experience: { ...prev.experience, level: item.level },
                      }))
                    }
                    className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-primary/10 border-primary/50 shadow-xs"
                        : "bg-secondary/30 border-border hover:bg-secondary/60 hover:border-border"
                    }`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-foreground">
                        {item.level}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        {item.subtitle}
                      </div>
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "border border-border"
                      }`}
                    >
                      {isSelected && "✓"}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* ── STEP 6: Preferred opportunities ── */}
        {currentStep === 6 && (
          <div data-testid="onboarding-step-6" className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Opportunities
              </span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
                Preferred opportunities
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                What types of programs and openings are you actively seeking?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {[
                "Full-time Software Engineering Jobs",
                "Paid Internships",
                "Hackathons & Sprints",
                "Competitive Programming Contests",
                "Research Fellowships & Grants",
                "Open-Source Capstones & Freelance",
              ].map((opp) => {
                const isSelected = data.preferredOpportunities.includes(opp)
                return (
                  <button
                    key={opp}
                    type="button"
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        preferredOpportunities: toggleArrayItem(
                          prev.preferredOpportunities,
                          opp
                        ),
                      }))
                    }
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? "bg-primary/10 border-primary/50 shadow-xs"
                        : "bg-secondary/30 border-border hover:bg-secondary/60"
                    }`}
                  >
                    <span className="text-xs font-bold text-foreground">{opp}</span>
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "border border-border"
                      }`}
                    >
                      {isSelected && "✓"}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* ── STEP 7: Location preferences ── */}
        {currentStep === 7 && (
          <div data-testid="onboarding-step-7" className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Work Mode &amp; Locations
              </span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
                Location preferences
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Specify your ideal work modes and preferred locations.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Work modes */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-foreground">Work Mode:</span>
                <div className="flex flex-wrap gap-2">
                  {["Remote Only", "Hybrid", "Onsite"].map((mode) => {
                    const isSelected = data.locationPreferences.workModes.includes(mode)
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            locationPreferences: {
                              ...prev.locationPreferences,
                              workModes: toggleArrayItem(
                                prev.locationPreferences.workModes,
                                mode
                              ),
                            },
                          }))
                        }
                        className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                        }`}
                      >
                        {mode} {isSelected && "✓"}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Regions / Cities */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-semibold text-foreground">
                  Preferred Cities / Regions:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Bengaluru, India",
                    "Hyderabad, India",
                    "Delhi NCR / Pune / Mumbai",
                    "United States (SF, NY, Seattle)",
                    "Global Remote (Anywhere)",
                  ].map((city) => {
                    const isSelected = data.locationPreferences.cities.includes(city)
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            locationPreferences: {
                              ...prev.locationPreferences,
                              cities: toggleArrayItem(
                                prev.locationPreferences.cities,
                                city
                              ),
                            },
                          }))
                        }
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between text-xs font-medium ${
                          isSelected
                            ? "bg-primary/10 border-primary/50 text-foreground font-bold shadow-2xs"
                            : "bg-secondary/30 border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <span className="truncate">{city}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-primary" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 8: Resume ── */}
        {currentStep === 8 && (
          <div data-testid="onboarding-step-8" className="space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Career Artifact
              </span>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl font-bold text-foreground">
                Resume
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Upload your resume or CV for automatic ATS scoring and skill extraction. You can always update it later.
              </p>
            </div>

            {/* Upload Box */}
            <div className="p-6 sm:p-8 rounded-2xl border-2 border-dashed border-border hover:border-primary/50 transition-colors bg-secondary/20 text-center space-y-4">
              {data.resume ? (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-foreground block">
                      {data.resume.fileName}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {data.resume.fileSize} · Ready to parse
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setData((prev) => ({ ...prev, resume: null }))}
                    className="text-xs font-mono text-destructive hover:underline cursor-pointer"
                  >
                    Remove File
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center mx-auto">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-foreground block">
                      Drop your resume here, or browse files
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Supports PDF, DOCX (Up to 10MB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleMockResumeUpload()}
                    className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary/90 transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Resume</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            3. PROGRESS CONTROLS (Back, Skip, Save / Continue)
        ───────────────────────────────────────────────────────────── */}
        <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
          {/* Back button */}
          <button
            type="button"
            data-testid="onboarding-back-btn"
            onClick={handleBack}
            disabled={currentStep === 1}
            className="px-4 py-2 rounded-xl border border-border bg-card hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-foreground transition-colors cursor-pointer inline-flex items-center gap-1.5 shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Skip button */}
            <button
              type="button"
              data-testid="onboarding-skip-btn"
              onClick={handleSkip}
              className="px-3.5 py-2 rounded-xl text-xs font-mono text-muted-foreground hover:text-foreground cursor-pointer"
            >
              Skip
            </button>

            {/* Save / Continue button */}
            <button
              type="button"
              data-testid="onboarding-save-btn"
              onClick={handleSaveAndContinue}
              className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary/90 transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>{currentStep === 8 ? "Complete Onboarding" : "Save & Continue"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
