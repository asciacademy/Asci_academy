"use client"

import React, { useState } from "react"
import {
  FileText,
  CheckCircle2,
  ShieldCheck,
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import { RESUME_TEMPLATES } from "@/lib/templates/definitions"

export function TemplateLibraryView() {
  const { document, setTemplate, setActiveView } = useResumeIntelligenceStore()
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const categories = ["All", "Traditional", "Modern Tech", "Executive", "Research"]

  const filteredTemplates =
    selectedCategory === "All"
      ? RESUME_TEMPLATES
      : RESUME_TEMPLATES.filter((t) => t.category === selectedCategory)

  return (
    <div className="flex-1 overflow-y-auto bg-background p-4 sm:p-8 max-w-6xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="size-3.5" />
            <span>100% ATS Verified Presets</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Professional ATS-Safe Template Library
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mt-1">
            Engineered exclusively with clean typography and single-column hierarchies. Zero skill bars, zero decorative icons, and zero parser risks.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-1.5 bg-muted/50 p-1 rounded-xl border border-border/60 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* TEMPLATES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTemplates.map((template) => {
          const isActive = document.templateId === template.id
          return (
            <div
              key={template.id}
              className={`p-5 rounded-2xl border text-xs flex flex-col justify-between space-y-4 transition-all ${
                isActive
                  ? "bg-card border-primary ring-1 ring-primary/40 shadow-sm"
                  : "bg-card/70 border-border hover:border-border hover:bg-muted/20"
              }`}
            >
              <div className="space-y-3">
                {/* Template Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase text-muted-foreground">
                      {template.category}
                    </span>
                    <h3 className="text-base font-bold text-foreground mt-0.5">
                      {template.name}
                    </h3>
                  </div>
                  {isActive && (
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono font-semibold">
                      Active
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {template.description}
                </p>

                {/* Typography metadata */}
                <div className="p-2.5 rounded-lg bg-muted/40 border border-border/40 font-mono text-[11px] text-muted-foreground space-y-1">
                  <div>Font: <strong className="text-foreground">{template.fontName}</strong></div>
                  <div>Hierarchy: <strong className="text-foreground">{template.margins} margins</strong></div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {template.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-[10px] font-mono"
                    >
                      ✓ {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                <button
                  onClick={() => {
                    setTemplate(template.id)
                    setActiveView("workspace")
                  }}
                  className={`w-full py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-primary hover:text-primary-foreground text-foreground"
                  }`}
                >
                  {isActive ? (
                    <>
                      <Check className="size-3.5" />
                      <span>Current Active Template</span>
                    </>
                  ) : (
                    <>
                      <span>Apply &amp; Preview</span>
                      <ArrowRight className="size-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
