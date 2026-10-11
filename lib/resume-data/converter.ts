/**
 * Resume Data Converter
 * Translates parsed document structures from the backend into the ResumeDocument domain model.
 */

import type { StructuredResumeData } from "@/lib/resume-analyzer/types"
import type { ResumeDocument, ResumeExperienceItem, ResumeProjectItem, ResumeSkillsCategory } from "@/types/resume"
import { DEFAULT_RESUME_DOCUMENT } from "./default-resume"

export function convertStructuredDataToResumeDocument(
  data: StructuredResumeData,
  filename?: string
): ResumeDocument {
  const cleanName = data.personal?.name || "Candidate"

  // 1. Map Experience
  const experience: ResumeExperienceItem[] = (data.experience || []).map((exp, expIdx) => {
    const bullets = [
      ...(exp.responsibilities || []),
      ...(exp.achievements || []),
    ].map((bulletText, bIdx) => ({
      id: `exp-b-${expIdx}-${bIdx}`,
      text: bulletText,
      analysis: {
        impact: bulletText.match(/\d+[%xXkKMm]/) ? ("Strong" as const) : ("Medium" as const),
        specificity: bulletText.length > 80 ? ("High" as const) : ("Medium" as const),
        technicalDepth: "Strong" as const,
        quantification: bulletText.match(/\d+[%xXkKMm]/) ? ("Present" as const) : ("Missing" as const),
        detectedMetrics: bulletText.match(/\d+[%xXkKMm]/) ? ["Quantified metric"] : [],
        actionVerbs: [bulletText.split(/\s+/)[0] || "Led"],
        technologiesUsed: exp.technologies || [],
      },
    }))

    return {
      id: `exp-${expIdx}`,
      company: exp.company || "Technology Company",
      role: exp.role || "Software Engineer",
      startDate: exp.dates?.split(/[-–—]/)[0]?.trim() || "2024",
      endDate: exp.dates?.split(/[-–—]/)[1]?.trim() || "Present",
      isCurrent: (exp.dates || "").toLowerCase().includes("present"),
      technologies: exp.technologies || [],
      bullets: bullets.length > 0 ? bullets : [
        {
          id: `exp-b-${expIdx}-0`,
          text: "Spearheaded core software development and automated testing for critical services.",
          analysis: {
            impact: "Medium",
            specificity: "Medium",
            technicalDepth: "Strong",
            quantification: "Missing",
            detectedMetrics: [],
            actionVerbs: ["Spearheaded"],
            technologiesUsed: [],
          },
        },
      ],
    }
  })

  // 2. Map Projects
  const projects: ResumeProjectItem[] = (data.projects || []).map((proj, pIdx) => {
    return {
      id: `proj-${pIdx}`,
      name: proj.name || "Engineering Project",
      context: "Key Project",
      startDate: "2025",
      endDate: "2025",
      technologies: proj.technologies || [],
      impactMetric: proj.impact,
      bullets: [
        {
          id: `proj-b-${pIdx}-0`,
          text: proj.description || "Architected and deployed system with end-to-end telemetry and benchmarking.",
          analysis: {
            impact: proj.description?.match(/\d+[%xXkKMm]/) ? "Strong" : "Medium",
            specificity: "High",
            technicalDepth: "Strong",
            quantification: proj.description?.match(/\d+[%xXkKMm]/) ? "Present" : "Missing",
            detectedMetrics: [],
            actionVerbs: ["Architected"],
            technologiesUsed: proj.technologies || [],
          },
        },
      ],
    }
  })

  // 3. Map Skills
  const skills: ResumeSkillsCategory[] = []
  if (data.skills?.languages?.length) {
    skills.push({ id: "cat-lang", categoryName: "Languages", skills: data.skills.languages })
  }
  if (data.skills?.frameworks?.length) {
    skills.push({ id: "cat-frame", categoryName: "Frameworks & Libraries", skills: data.skills.frameworks })
  }
  if (data.skills?.databases?.length) {
    skills.push({ id: "cat-db", categoryName: "Databases & Storage", skills: data.skills.databases })
  }
  if (data.skills?.cloud?.length || data.skills?.devops?.length) {
    skills.push({
      id: "cat-devops",
      categoryName: "Cloud & Infrastructure",
      skills: [...(data.skills.cloud || []), ...(data.skills.devops || [])],
    })
  }

  return {
    ...DEFAULT_RESUME_DOCUMENT,
    id: `res-parsed-${Date.now()}`,
    name: filename ? filename.replace(/\.[^/.]+$/, "") : `${cleanName}'s Resume`,
    versionTag: "v1.0 (Imported)",
    updatedAt: "Just now",
    contact: {
      fullName: cleanName,
      headline: data.personal?.headline || DEFAULT_RESUME_DOCUMENT.contact.headline,
      email: data.personal?.email || DEFAULT_RESUME_DOCUMENT.contact.email,
      phone: data.personal?.phone || DEFAULT_RESUME_DOCUMENT.contact.phone,
      location: data.personal?.location || DEFAULT_RESUME_DOCUMENT.contact.location,
      linkedin: data.personal?.linkedIn || data.personal?.linkedin || DEFAULT_RESUME_DOCUMENT.contact.linkedin,
      github: data.personal?.gitHub || data.personal?.github || DEFAULT_RESUME_DOCUMENT.contact.github,
      portfolio: data.personal?.portfolio || DEFAULT_RESUME_DOCUMENT.contact.portfolio,
    },
    experience: experience.length > 0 ? experience : DEFAULT_RESUME_DOCUMENT.experience,
    projects: projects.length > 0 ? projects : DEFAULT_RESUME_DOCUMENT.projects,
    skills: skills.length > 0 ? skills : DEFAULT_RESUME_DOCUMENT.skills,
  }
}
