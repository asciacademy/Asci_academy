"use client"

import React, { useState } from "react"
import {
  GripVertical,
  Eye,
  EyeOff,
  Plus,
  ChevronDown,
  ChevronUp,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Wrench,
  Award,
  BookOpen,
  Users,
  GitBranch,
  FileText,
  UserCheck,
  Check,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import type { ResumeSectionKey } from "@/types/resume"

interface SectionItemMeta {
  key: ResumeSectionKey
  label: string
  icon: React.ComponentType<{ className?: string }>
  countExtractor: (doc: any) => number | string
}

const SECTION_METAS: SectionItemMeta[] = [
  {
    key: "contact",
    label: "Contact Information",
    icon: UserCheck,
    countExtractor: () => "Header",
  },
  {
    key: "summary",
    label: "Professional Summary",
    icon: FileText,
    countExtractor: (d) => (d.summary ? "Active" : "Empty"),
  },
  {
    key: "experience",
    label: "Work Experience",
    icon: Briefcase,
    countExtractor: (d) => d.experience.length,
  },
  {
    key: "projects",
    label: "Engineering Projects",
    icon: FolderGit2,
    countExtractor: (d) => d.projects.length,
  },
  {
    key: "education",
    label: "Education",
    icon: GraduationCap,
    countExtractor: (d) => d.education.length,
  },
  {
    key: "skills",
    label: "Technical Skills",
    icon: Wrench,
    countExtractor: (d) => d.skills.reduce((acc: number, c: any) => acc + c.skills.length, 0),
  },
  {
    key: "certifications",
    label: "Certifications",
    icon: Award,
    countExtractor: (d) => d.certifications.length,
  },
  {
    key: "achievements",
    label: "Honours & Awards",
    icon: Award,
    countExtractor: (d) => d.achievements.length,
  },
  {
    key: "openSource",
    label: "Open Source",
    icon: GitBranch,
    countExtractor: (d) => d.openSource.length,
  },
  {
    key: "leadership",
    label: "Leadership",
    icon: Users,
    countExtractor: (d) => d.leadership.length,
  },
  {
    key: "publications",
    label: "Publications",
    icon: BookOpen,
    countExtractor: (d) => d.publications.length,
  },
]

export function SectionNavigator() {
  const {
    document,
    reorderSections,
    toggleSectionVisibility,
    addBullet,
  } = useResumeIntelligenceStore()

  const [activeHoverKey, setActiveHoverKey] = useState<string | null>(null)

  // Move section up or down
  const moveSection = (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= document.sectionOrder.length) return

    const newOrder = [...document.sectionOrder]
    const temp = newOrder[index]
    newOrder[index] = newOrder[newIndex]
    newOrder[newIndex] = temp
    reorderSections(newOrder)
  }

  return (
    <aside className="w-full flex flex-col h-full bg-card/60 border-r border-border/80 select-none">
      {/* Header */}
      <div className="p-3.5 border-b border-border/80 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-foreground">
            RESUME STRUCTURE
          </h2>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            Block ordering &amp; visibility
          </p>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-muted text-muted-foreground">
          {document.sectionOrder.filter((k) => document.sectionVisibility[k]).length} active
        </span>
      </div>

      {/* Reorderable Section Items List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
        {document.sectionOrder.map((sectionKey, index) => {
          const meta = SECTION_METAS.find((m) => m.key === sectionKey)
          if (!meta) return null

          const isVisible = document.sectionVisibility[sectionKey]
          const count = meta.countExtractor(document)
          const Icon = meta.icon

          return (
            <div
              key={sectionKey}
              onMouseEnter={() => setActiveHoverKey(sectionKey)}
              onMouseLeave={() => setActiveHoverKey(null)}
              className={`group flex items-center justify-between p-2 rounded-lg text-xs transition-all border ${
                isVisible
                  ? "bg-card hover:bg-muted/50 border-border/60 hover:border-border text-foreground"
                  : "bg-muted/20 border-dashed border-border/40 text-muted-foreground opacity-60"
              }`}
            >
              {/* Left drag handle and title */}
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex flex-col text-muted-foreground/60 group-hover:text-muted-foreground transition-colors cursor-grab">
                  <GripVertical className="size-3.5" />
                </div>
                <div className="p-1 rounded bg-muted/60 text-muted-foreground group-hover:text-foreground">
                  <Icon className="size-3.5" />
                </div>
                <span className="font-medium truncate text-xs">{meta.label}</span>
              </div>

              {/* Right: Count Badge & Subtle Controls on hover */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-muted text-muted-foreground">
                  {count}
                </span>

                {/* Subtle Hover Controls */}
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  {index > 0 && (
                    <button
                      onClick={() => moveSection(index, "up")}
                      className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground"
                      title="Move Up"
                    >
                      <ChevronUp className="size-3" />
                    </button>
                  )}
                  {index < document.sectionOrder.length - 1 && (
                    <button
                      onClick={() => moveSection(index, "down")}
                      className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground"
                      title="Move Down"
                    >
                      <ChevronDown className="size-3" />
                    </button>
                  )}
                  <button
                    onClick={() => toggleSectionVisibility(sectionKey)}
                    className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground"
                    title={isVisible ? "Hide Section" : "Show Section"}
                  >
                    {isVisible ? <Eye className="size-3" /> : <EyeOff className="size-3" />}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Add Block Bar */}
      <div className="p-3 border-t border-border/80 bg-muted/20 space-y-2">
        <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
          Quick Insert
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => {
              if (document.experience[0]) {
                addBullet("experience", document.experience[0].id)
              }
            }}
            className="flex items-center justify-center gap-1 px-2 py-1.5 rounded-md border border-border/70 bg-card hover:bg-muted text-[11px] font-medium transition-colors"
          >
            <Plus className="size-3 text-primary" />
            <span>Add Work Bullet</span>
          </button>
          <button
            onClick={() => {
              if (document.projects[0]) {
                addBullet("projects", document.projects[0].id)
              }
            }}
            className="flex items-center justify-center gap-1 px-2 py-1.5 rounded-md border border-border/70 bg-card hover:bg-muted text-[11px] font-medium transition-colors"
          >
            <Plus className="size-3 text-primary" />
            <span>Add Project Bullet</span>
          </button>
        </div>
      </div>
    </aside>
  )
}
