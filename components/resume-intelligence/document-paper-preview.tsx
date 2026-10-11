"use client"

import React, { useState } from "react"
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Printer,
  FileCheck,
  Sparkles,
  ExternalLink,
  Edit2,
  Plus,
  Trash2,
  Check,
  ChevronRight,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import { RESUME_TEMPLATES } from "@/lib/templates/definitions"

export function DocumentPaperPreview() {
  const {
    document,
    zoomLevel,
    setZoomLevel,
    selectBullet,
    selectedBullet,
    updateSummary,
    updateContact,
    addBullet,
    removeBullet,
    updateBulletText,
    setPreflightOpen,
  } = useResumeIntelligenceStore()

  const [isEditingSummary, setIsEditingSummary] = useState(false)
  const [summaryInput, setSummaryInput] = useState(document.summary)

  const activeTemplate =
    RESUME_TEMPLATES.find((t) => t.id === document.templateId) || RESUME_TEMPLATES[0]

  // Font family determination
  const fontClass =
    activeTemplate.fontFamily === "serif"
      ? "font-serif"
      : activeTemplate.fontFamily === "mono"
      ? "font-mono"
      : "font-sans"

  const zoomScale = zoomLevel / 100

  return (
    <div className="flex-1 flex flex-col h-full bg-neutral-900/40 overflow-hidden select-text relative">
      {/* Top Floating Paper Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/60 bg-background/80 backdrop-blur-xs text-xs">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider">
            A4 / Letter Typeset Preview
          </span>
          <span className="text-muted-foreground">·</span>
          <span className="px-2 py-0.5 rounded-md bg-muted text-[10px] font-medium text-foreground">
            Template: {activeTemplate.name}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-medium">
            ATS Safe
          </span>
        </div>

        {/* Zoom & View Controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setZoomLevel(Math.max(70, zoomLevel - 10))}
            className="p-1.5 hover:bg-muted rounded text-muted-foreground hover:text-foreground transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="size-3.5" />
          </button>
          <span className="font-mono text-[11px] w-12 text-center text-foreground font-medium">
            {zoomLevel}%
          </span>
          <button
            onClick={() => setZoomLevel(Math.min(150, zoomLevel + 10))}
            className="p-1.5 hover:bg-muted rounded text-muted-foreground hover:text-foreground transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="size-3.5" />
          </button>
          <div className="h-3 w-px bg-border/60 mx-1" />
          <button
            onClick={() => setZoomLevel(100)}
            className="px-2 py-1 hover:bg-muted rounded text-[11px] text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Reset
          </button>
          <button
            onClick={() => setPreflightOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-muted/80 hover:bg-muted text-[11px] font-medium text-foreground transition-colors"
          >
            <Printer className="size-3" />
            <span>Print View</span>
          </button>
        </div>
      </div>

      {/* Viewport Canvas with Realistic Paper Sheet */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start">
        <div
          style={{ transform: `scale(${zoomScale})`, transformOrigin: "top center" }}
          className="transition-transform duration-150 ease-out"
        >
          {/* REALISTIC A4/LETTER WHITE RESUME PAPER */}
          <div
            id="printable-resume-paper"
            className={`w-[794px] min-h-[1123px] bg-white text-neutral-900 shadow-2xl rounded-xs p-10 sm:p-12 border border-neutral-200 transition-all ${fontClass}`}
          >
            {/* 1. CONTACT / HEADER SECTION */}
            {document.sectionVisibility.contact && (
              <header className="border-b border-neutral-300 pb-4 mb-4 text-center">
                <h1 className="text-2xl font-bold tracking-tight text-neutral-950 uppercase">
                  {document.contact.fullName}
                </h1>
                <p className="text-xs text-neutral-600 mt-1 font-medium tracking-wide">
                  {document.contact.headline}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] text-neutral-700 mt-2 font-normal">
                  {document.contact.location && <span>{document.contact.location}</span>}
                  <span>•</span>
                  {document.contact.phone && <span>{document.contact.phone}</span>}
                  <span>•</span>
                  {document.contact.email && (
                    <a href={`mailto:${document.contact.email}`} className="text-neutral-900 underline hover:text-primary">
                      {document.contact.email}
                    </a>
                  )}
                  {document.contact.linkedin && (
                    <>
                      <span>•</span>
                      <span className="text-neutral-800">{document.contact.linkedin}</span>
                    </>
                  )}
                  {document.contact.github && (
                    <>
                      <span>•</span>
                      <span className="text-neutral-800">{document.contact.github}</span>
                    </>
                  )}
                </div>
              </header>
            )}

            {/* SECTIONS RENDERED ACCORDING TO DOCUMENT SECTION ORDER */}
            <div className="space-y-4 text-neutral-900">
              {document.sectionOrder.map((sectionKey) => {
                if (!document.sectionVisibility[sectionKey]) return null

                // 2. SUMMARY
                if (sectionKey === "summary" && document.summary) {
                  return (
                    <section key="summary" className="space-y-1">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-0.5">
                        Professional Summary
                      </h2>
                      {isEditingSummary ? (
                        <div className="space-y-1.5 pt-1">
                          <textarea
                            value={summaryInput}
                            onChange={(e) => setSummaryInput(e.target.value)}
                            rows={3}
                            className="w-full text-[12.5px] leading-relaxed p-2 border border-neutral-300 rounded bg-neutral-50 text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-primary"
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => {
                                updateSummary(summaryInput)
                                setIsEditingSummary(false)
                              }}
                              className="px-2.5 py-1 text-xs bg-neutral-900 text-white rounded font-medium"
                            >
                              Save Summary
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p
                          onClick={() => {
                            setSummaryInput(document.summary)
                            setIsEditingSummary(true)
                          }}
                          className="text-[12.5px] leading-relaxed text-neutral-800 cursor-pointer hover:bg-neutral-50 p-1 rounded transition-colors"
                          title="Click to edit summary"
                        >
                          {document.summary}
                        </p>
                      )}
                    </section>
                  )
                }

                // 3. WORK EXPERIENCE
                if (sectionKey === "experience" && document.experience.length > 0) {
                  return (
                    <section key="experience" className="space-y-2.5">
                      <div className="flex items-center justify-between border-b border-neutral-200 pb-0.5">
                        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                          Work Experience
                        </h2>
                      </div>
                      <div className="space-y-3">
                        {document.experience.map((exp) => (
                          <div key={exp.id} className="space-y-1">
                            <div className="flex items-baseline justify-between text-xs">
                              <div>
                                <span className="font-bold text-neutral-950">{exp.company}</span>
                                <span className="text-neutral-500 mx-1.5">|</span>
                                <span className="font-semibold text-neutral-800">{exp.role}</span>
                              </div>
                              <div className="text-[11px] text-neutral-600 font-mono">
                                {exp.startDate} – {exp.endDate}
                              </div>
                            </div>
                            {/* Bullets */}
                            <ul className="list-disc list-outside pl-4 space-y-1 text-[12.5px] leading-relaxed text-neutral-800">
                              {exp.bullets.map((b) => {
                                const isSelected = selectedBullet?.bulletId === b.id
                                return (
                                  <li
                                    key={b.id}
                                    onClick={() =>
                                      selectBullet({
                                        section: "experience",
                                        itemId: exp.id,
                                        bulletId: b.id,
                                        text: b.text,
                                        analysis: b.analysis,
                                      })
                                    }
                                    className={`cursor-pointer rounded px-1 transition-all ${
                                      isSelected
                                        ? "bg-primary/10 text-primary font-medium ring-1 ring-primary/40"
                                        : "hover:bg-neutral-100/90"
                                    }`}
                                    title="Click to inspect intelligence & quantify bullet"
                                  >
                                    <span>{b.text}</span>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                }

                // 4. PROJECTS
                if (sectionKey === "projects" && document.projects.length > 0) {
                  return (
                    <section key="projects" className="space-y-2.5">
                      <div className="flex items-center justify-between border-b border-neutral-200 pb-0.5">
                        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                          Key Engineering Projects
                        </h2>
                      </div>
                      <div className="space-y-3">
                        {document.projects.map((proj) => (
                          <div key={proj.id} className="space-y-1">
                            <div className="flex items-baseline justify-between text-xs">
                              <div className="flex items-baseline gap-1.5 flex-wrap">
                                <span className="font-bold text-neutral-950">{proj.name}</span>
                                {proj.technologies.length > 0 && (
                                  <span className="text-[11px] text-neutral-600 font-mono">
                                    [{proj.technologies.join(", ")}]
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-neutral-600 font-mono">
                                {proj.startDate} – {proj.endDate}
                              </div>
                            </div>
                            <ul className="list-disc list-outside pl-4 space-y-1 text-[12.5px] leading-relaxed text-neutral-800">
                              {proj.bullets.map((b) => {
                                const isSelected = selectedBullet?.bulletId === b.id
                                return (
                                  <li
                                    key={b.id}
                                    onClick={() =>
                                      selectBullet({
                                        section: "projects",
                                        itemId: proj.id,
                                        bulletId: b.id,
                                        text: b.text,
                                        analysis: b.analysis,
                                      })
                                    }
                                    className={`cursor-pointer rounded px-1 transition-all ${
                                      isSelected
                                        ? "bg-primary/10 text-primary font-medium ring-1 ring-primary/40"
                                        : "hover:bg-neutral-100/90"
                                    }`}
                                    title="Click to inspect intelligence & quantify bullet"
                                  >
                                    <span>{b.text}</span>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                }

                // 5. EDUCATION
                if (sectionKey === "education" && document.education.length > 0) {
                  return (
                    <section key="education" className="space-y-2">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-0.5">
                        Education
                      </h2>
                      <div className="space-y-2">
                        {document.education.map((edu) => (
                          <div key={edu.id} className="text-xs">
                            <div className="flex items-baseline justify-between">
                              <span className="font-bold text-neutral-950">{edu.institution}</span>
                              <span className="text-[11px] text-neutral-600 font-mono">
                                Class of {edu.graduationYear}
                              </span>
                            </div>
                            <div className="text-neutral-700 mt-0.5">
                              {edu.degree} · {edu.field}
                              {edu.gpa && <span className="font-semibold text-neutral-900"> (CGPA: {edu.gpa})</span>}
                            </div>
                            {edu.coursework && edu.coursework.length > 0 && (
                              <div className="text-[11.5px] text-neutral-600 mt-0.5">
                                <span className="font-semibold text-neutral-800">Relevant Coursework: </span>
                                {edu.coursework.join(", ")}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                }

                // 6. TECHNICAL SKILLS
                if (sectionKey === "skills" && document.skills.length > 0) {
                  return (
                    <section key="skills" className="space-y-1.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-0.5">
                        Technical Skills
                      </h2>
                      <div className="space-y-1 text-xs">
                        {document.skills.map((cat) => (
                          <div key={cat.id} className="leading-relaxed">
                            <span className="font-bold text-neutral-950">{cat.categoryName}: </span>
                            <span className="text-neutral-800">{cat.skills.join(", ")}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                }

                // 7. CERTIFICATIONS
                if (sectionKey === "certifications" && document.certifications.length > 0) {
                  return (
                    <section key="certifications" className="space-y-1.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-0.5">
                        Certifications &amp; Credentials
                      </h2>
                      <div className="space-y-1 text-xs">
                        {document.certifications.map((cert) => (
                          <div key={cert.id} className="flex items-baseline justify-between">
                            <div>
                              <span className="font-bold text-neutral-950">{cert.name}</span>
                              <span className="text-neutral-600"> — {cert.issuer}</span>
                            </div>
                            <span className="text-[11px] text-neutral-600 font-mono">{cert.issueDate}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                }

                // 8. ACHIEVEMENTS & AWARDS
                if (sectionKey === "achievements" && document.achievements.length > 0) {
                  return (
                    <section key="achievements" className="space-y-1.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-0.5">
                        Honours &amp; Achievements
                      </h2>
                      <div className="space-y-1 text-xs">
                        {document.achievements.map((ach) => (
                          <div key={ach.id} className="flex items-baseline justify-between">
                            <div>
                              <span className="font-bold text-neutral-950">{ach.title}</span>
                              <span className="text-neutral-700"> — {ach.context}</span>
                            </div>
                            <span className="text-[11px] text-neutral-600 font-mono">{ach.year}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                }

                // 9. OPEN SOURCE
                if (sectionKey === "openSource" && document.openSource.length > 0) {
                  return (
                    <section key="openSource" className="space-y-1.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-0.5">
                        Open Source Contributions
                      </h2>
                      <div className="space-y-1 text-xs">
                        {document.openSource.map((os) => (
                          <div key={os.id}>
                            <span className="font-bold text-neutral-950">{os.repo}</span>
                            <span className="text-neutral-500 mx-1">({os.role}):</span>
                            <span className="text-neutral-800"> {os.contributions}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                }

                return null
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
