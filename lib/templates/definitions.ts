/**
 * ATS-Safe Resume Template Definitions
 * Real typeset presets designed for 100% machine-readability.
 * Zero skill bars, zero decorative graphics, zero tables that break parsers.
 */

export interface ResumeTemplatePreset {
  id: string
  name: string
  category: "Traditional" | "Modern Tech" | "Executive" | "Research"
  description: string
  tags: string[]
  fontFamily: "sans" | "serif" | "mono"
  fontName: string
  headingFont: string
  bodyFont: string
  fontSizeClass: string
  lineHeightClass: string
  sectionSpacingClass: string
  dividerStyle: "subtle-line" | "minimal" | "caps-clean" | "solid-rule"
  margins: "compact" | "standard" | "relaxed"
  isATSSafe: boolean
  isRecruiterFriendly: boolean
  is1PageOptimized: boolean
}

export const RESUME_TEMPLATES: ResumeTemplatePreset[] = [
  {
    id: "engineering",
    name: "Modern Engineering",
    category: "Modern Tech",
    description: "The gold standard for software, systems, and cloud engineers. High information density with crisp typography.",
    tags: ["ATS SAFE", "Recruiter Friendly", "1 Page", "Engineering Optimized"],
    fontFamily: "sans",
    fontName: "Inter / Geist Sans",
    headingFont: "font-sans font-semibold tracking-tight",
    bodyFont: "font-sans text-[13px] leading-[1.45]",
    fontSizeClass: "text-[13px]",
    lineHeightClass: "leading-[1.45]",
    sectionSpacingClass: "space-y-4",
    dividerStyle: "subtle-line",
    margins: "compact",
    isATSSafe: true,
    isRecruiterFriendly: true,
    is1PageOptimized: true,
  },
  {
    id: "harvard",
    name: "Harvard Classic",
    category: "Traditional",
    description: "Centuries of Ivy League career office refinement. Conservative Georgia/Times serif, timeless and authoritative.",
    tags: ["ATS SAFE", "Recruiter Friendly", "Ivy League Standard", "Top Finance & Tech"],
    fontFamily: "serif",
    fontName: "Georgia / Times New Roman",
    headingFont: "font-serif font-bold tracking-normal uppercase text-xs",
    bodyFont: "font-serif text-[13px] leading-[1.5]",
    fontSizeClass: "text-[13px]",
    lineHeightClass: "leading-[1.5]",
    sectionSpacingClass: "space-y-4",
    dividerStyle: "solid-rule",
    margins: "standard",
    isATSSafe: true,
    isRecruiterFriendly: true,
    is1PageOptimized: true,
  },
  {
    id: "stanford",
    name: "Stanford Tech",
    category: "Traditional",
    description: "Silicon Valley venture & tech standard. Clean serif body with subtle geometric sans headers.",
    tags: ["ATS SAFE", "Silicon Valley", "1 Page", "High Density"],
    fontFamily: "serif",
    fontName: "Merriweather & Inter",
    headingFont: "font-sans font-semibold uppercase text-xs tracking-wider",
    bodyFont: "font-serif text-[12.5px] leading-[1.5]",
    fontSizeClass: "text-[12.5px]",
    lineHeightClass: "leading-[1.5]",
    sectionSpacingClass: "space-y-3.5",
    dividerStyle: "subtle-line",
    margins: "compact",
    isATSSafe: true,
    isRecruiterFriendly: true,
    is1PageOptimized: true,
  },
  {
    id: "princeton",
    name: "Princeton Formal",
    category: "Traditional",
    description: "Formal academic & corporate styling with distinguished center-aligned header and subtle double rules.",
    tags: ["ATS SAFE", "Classic Corporate", "Consulting & Tech"],
    fontFamily: "serif",
    fontName: "Garamond / Times",
    headingFont: "font-serif font-bold text-xs uppercase tracking-widest",
    bodyFont: "font-serif text-[13px] leading-[1.55]",
    fontSizeClass: "text-[13px]",
    lineHeightClass: "leading-[1.55]",
    sectionSpacingClass: "space-y-4",
    dividerStyle: "solid-rule",
    margins: "standard",
    isATSSafe: true,
    isRecruiterFriendly: true,
    is1PageOptimized: true,
  },
  {
    id: "software",
    name: "Software Architect",
    category: "Modern Tech",
    description: "Balanced for Senior / Staff engineers showcasing system design, throughput scale, and cross-team leadership.",
    tags: ["ATS SAFE", "Staff+ Friendly", "Architecture Focus"],
    fontFamily: "sans",
    fontName: "IBM Plex Sans",
    headingFont: "font-sans font-bold tracking-tight text-sm",
    bodyFont: "font-sans text-[13px] leading-[1.45]",
    fontSizeClass: "text-[13px]",
    lineHeightClass: "leading-[1.45]",
    sectionSpacingClass: "space-y-4",
    dividerStyle: "caps-clean",
    margins: "standard",
    isATSSafe: true,
    isRecruiterFriendly: true,
    is1PageOptimized: true,
  },
  {
    id: "ai-ml",
    name: "AI & Systems Specialist",
    category: "Modern Tech",
    description: "Optimized for LLM systems, computer vision, and distributed inference roles. Highlights models, frameworks, and latency gains.",
    tags: ["ATS SAFE", "AI / ML Focused", "Model Benchmarks"],
    fontFamily: "sans",
    fontName: "Inter & JetBrains Mono",
    headingFont: "font-sans font-bold tracking-tight text-sm",
    bodyFont: "font-sans text-[13px] leading-[1.45]",
    fontSizeClass: "text-[13px]",
    lineHeightClass: "leading-[1.45]",
    sectionSpacingClass: "space-y-3.5",
    dividerStyle: "subtle-line",
    margins: "compact",
    isATSSafe: true,
    isRecruiterFriendly: true,
    is1PageOptimized: true,
  },
  {
    id: "executive",
    name: "Technical Executive",
    category: "Executive",
    description: "Designed for VP Engineering, Director of Infrastructure, and CTO candidates. Highlights P&L, team scale, and enterprise strategy.",
    tags: ["ATS SAFE", "Executive", "Strategic Impact"],
    fontFamily: "serif",
    fontName: "Georgia & Inter",
    headingFont: "font-serif font-bold text-sm tracking-normal",
    bodyFont: "font-sans text-[13.5px] leading-[1.5]",
    fontSizeClass: "text-[13.5px]",
    lineHeightClass: "leading-[1.5]",
    sectionSpacingClass: "space-y-4.5",
    dividerStyle: "solid-rule",
    margins: "relaxed",
    isATSSafe: true,
    isRecruiterFriendly: true,
    is1PageOptimized: false,
  },
  {
    id: "research-cv",
    name: "Research & Academic CV",
    category: "Research",
    description: "Formatted for PhD candidates, research scientists, and publications-heavy roles across industry research labs.",
    tags: ["ATS SAFE", "Academic CV", "Publications First"],
    fontFamily: "serif",
    fontName: "Computer Modern / Times",
    headingFont: "font-serif font-semibold text-sm tracking-normal",
    bodyFont: "font-serif text-[13px] leading-[1.55]",
    fontSizeClass: "text-[13px]",
    lineHeightClass: "leading-[1.55]",
    sectionSpacingClass: "space-y-4",
    dividerStyle: "subtle-line",
    margins: "standard",
    isATSSafe: true,
    isRecruiterFriendly: true,
    is1PageOptimized: false,
  },
]
