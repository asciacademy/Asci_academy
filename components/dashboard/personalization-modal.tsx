"use client"

import React, { useState } from "react"
import {
  X,
  SlidersHorizontal,
  Target,
  Sparkles,
  MapPin,
  Briefcase,
  Plus,
  Check,
  RotateCcw,
} from "lucide-react"
import { UserProfileSignals, OpportunityCategory } from "@/lib/personalization/types"
import { savePersonalizationSignals } from "@/lib/personalization/storage"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export interface PersonalizationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  signals: UserProfileSignals
  onSaved?: (updated: UserProfileSignals) => void
}

const COMMON_CAREER_GOALS = [
  "AI Engineer",
  "Software Engineer",
  "Data Scientist",
  "Backend Developer",
  "Full Stack Developer",
  "Product Designer",
]

const COMMON_SKILLS = [
  "Python",
  "PyTorch",
  "TypeScript",
  "React",
  "Next.js",
  "Go",
  "Docker",
  "SQL",
  "Deep Learning",
  "System Design",
  "FastAPI",
  "Algorithms",
]

const COMMON_INTERESTS = [
  "Artificial Intelligence",
  "Generative AI",
  "Distributed Systems",
  "FinTech",
  "Cloud Computing",
  "Competitive Programming",
  "Web Development",
]

const COMMON_LOCATIONS = [
  "Bengaluru",
  "Remote",
  "Hyderabad",
  "Delhi NCR",
  "Mumbai",
  "Pune",
]

const OPPORTUNITY_TYPES: { id: OpportunityCategory; label: string }[] = [
  { id: "courses", label: "Courses & Curricula" },
  { id: "jobs", label: "Full-Time Jobs" },
  { id: "internships", label: "Internships" },
  { id: "hackathons", label: "Hackathons" },
  { id: "competitions", label: "Coding Competitions" },
  { id: "events", label: "Masterclasses & Events" },
]

export function PersonalizationModal({
  open,
  onOpenChange,
  signals,
  onSaved,
}: PersonalizationModalProps) {
  const [careerGoal, setCareerGoal] = useState(signals.careerGoal || "AI Engineer")
  const [skills, setSkills] = useState<string[]>(signals.skills || ["Python", "PyTorch"])
  const [newSkillInput, setNewSkillInput] = useState("")
  const [interests, setInterests] = useState<string[]>(signals.interests || ["Generative AI", "FinTech"])
  const [newInterestInput, setNewInterestInput] = useState("")
  const [locations, setLocations] = useState<string[]>(signals.preferredLocations || ["Bengaluru", "Remote"])
  const [opportunityTypes, setOpportunityTypes] = useState<OpportunityCategory[]>(
    signals.preferredOpportunityTypes || ["internships", "jobs", "hackathons", "competitions", "events"]
  )

  React.useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onOpenChange])

  if (!open) return null

  const handleAddSkill = () => {
    const val = newSkillInput.trim()
    if (val && !skills.includes(val)) {
      setSkills((prev) => [...prev, val])
      setNewSkillInput("")
    }
  }

  const handleRemoveSkill = (skill: string) => {
    setSkills((prev) => prev.filter((s) => s !== skill))
  }

  const handleAddInterest = () => {
    const val = newInterestInput.trim()
    if (val && !interests.includes(val)) {
      setInterests((prev) => [...prev, val])
      setNewInterestInput("")
    }
  }

  const handleRemoveInterest = (interest: string) => {
    setInterests((prev) => prev.filter((i) => i !== interest))
  }

  const toggleLocation = (loc: string) => {
    setLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    )
  }

  const toggleOpportunityType = (type: OpportunityCategory) => {
    setOpportunityTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    )
  }

  const handleSave = () => {
    const updated = savePersonalizationSignals({
      careerGoal,
      skills,
      interests,
      preferredLocations: locations,
      preferredOpportunityTypes: opportunityTypes,
    })
    if (onSaved) onSaved(updated)
    onOpenChange(false)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalize Your Recommendations"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        className="fixed inset-0"
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
      />
      <div
        className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-1.5 pb-3 border-b border-border/70">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-primary" />
              <h2 className="text-lg font-bold text-foreground">
                Personalize Your Recommendations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-secondary cursor-pointer transition-colors"
              aria-label="Close dialog"
            >
              <X className="size-4" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Directly adjust the signals that guide your personalized dashboard. ASCI will immediately update your recommended courses, opportunities, and deadlines.
          </p>
        </div>

        <div className="space-y-6 text-xs">
          {/* 1. Career Goal */}
          <div className="space-y-2">
            <label className="font-semibold text-foreground flex items-center gap-1.5">
              <Target className="size-3.5 text-primary" />
              <span>Target Career Role</span>
            </label>
            <input
              type="text"
              value={careerGoal}
              onChange={(e) => setCareerGoal(e.target.value)}
              placeholder="e.g. AI Engineer, Software Engineer..."
              className="w-full h-9 px-3 rounded-lg border border-border bg-card text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[10px] text-muted-foreground">Popular targets:</span>
              {COMMON_CAREER_GOALS.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setCareerGoal(goal)}
                  className={`text-[10px] px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                    careerGoal === goal
                      ? "bg-primary/10 border-primary text-primary font-semibold"
                      : "border-border/70 hover:bg-secondary text-muted-foreground"
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Core Skills */}
          <div className="space-y-2">
            <label className="font-semibold text-foreground flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-primary" />
                <span>Your Core Skills</span>
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">{skills.length} selected</span>
            </label>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    handleAddSkill()
                  }
                }}
                placeholder="Type a skill and press Enter (e.g. PyTorch, Docker)..."
                className="flex-1 h-8 px-3 rounded-lg border border-border bg-card text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <Button size="xs" variant="secondary" onClick={handleAddSkill} className="cursor-pointer">
                <Plus className="size-3 mr-1" />
                <span>Add</span>
              </Button>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary text-foreground text-xs font-medium border border-border/60"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-muted-foreground hover:text-foreground cursor-pointer"
                    aria-label={`Remove skill ${skill}`}
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* Quick add popular skills */}
            <div className="pt-1 flex flex-wrap gap-1 items-center">
              <span className="text-[10px] text-muted-foreground mr-1">Suggestions:</span>
              {COMMON_SKILLS.filter((s) => !skills.includes(s)).slice(0, 6).map((suggested) => (
                <button
                  key={suggested}
                  type="button"
                  onClick={() => setSkills((prev) => [...prev, suggested])}
                  className="text-[10px] px-2 py-0.5 rounded border border-border/70 text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
                >
                  + {suggested}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Interests */}
          <div className="space-y-2">
            <label className="font-semibold text-foreground">Domains of Interest</label>
            <div className="flex flex-wrap gap-1.5">
              {COMMON_INTERESTS.map((interest) => {
                const isSelected = interests.includes(interest)
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        setInterests((prev) => prev.filter((i) => i !== interest))
                      } else {
                        setInterests((prev) => [...prev, interest])
                      }
                    }}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-primary/10 border-primary text-primary font-semibold"
                        : "border-border/70 bg-card hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    {isSelected && <Check className="size-3 inline mr-1" />}
                    {interest}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 4. Preferred Locations */}
          <div className="space-y-2">
            <label className="font-semibold text-foreground flex items-center gap-1.5">
              <MapPin className="size-3.5 text-primary" />
              <span>Preferred Locations</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {COMMON_LOCATIONS.map((loc) => {
                const isSelected = locations.includes(loc)
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => toggleLocation(loc)}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-primary/10 border-primary text-primary font-semibold"
                        : "border-border/70 bg-card hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    {isSelected && <Check className="size-3 inline mr-1" />}
                    {loc}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 5. Opportunity Types */}
          <div className="space-y-2">
            <label className="font-semibold text-foreground flex items-center gap-1.5">
              <Briefcase className="size-3.5 text-primary" />
              <span>Preferred Opportunity Types</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {OPPORTUNITY_TYPES.map((type) => {
                const isSelected = opportunityTypes.includes(type.id)
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => toggleOpportunityType(type.id)}
                    className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-primary/5 border-primary text-foreground font-semibold"
                        : "border-border/70 bg-card hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs">{type.label}</span>
                      {isSelected && <Check className="size-3 text-primary shrink-0" />}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border/70">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setCareerGoal("AI Engineer")
              setSkills(["Python", "PyTorch", "SQL"])
              setInterests(["Artificial Intelligence", "Generative AI"])
              setLocations(["Bengaluru", "Remote"])
              setOpportunityTypes(["internships", "jobs", "hackathons", "competitions", "events"])
            }}
            className="text-xs text-muted-foreground cursor-pointer gap-1"
          >
            <RotateCcw className="size-3" />
            <span>Reset Defaults</span>
          </Button>

          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => onOpenChange(false)} className="cursor-pointer">
              Cancel
            </Button>
            <Button size="sm" variant="primary" onClick={handleSave} className="cursor-pointer">
              Save &amp; Update Recommendations
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
