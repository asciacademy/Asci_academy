/**
 * ASCI ATS-Compliant DOCX Exporter
 * Generates clean, single-column, standard Microsoft Word (.docx) files
 * tailored for maximum parsing accuracy in Applicant Tracking Systems.
 */

import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  convertInchesToTwip,
} from "docx"
import type { StructuredResumeData } from "@/lib/resume-analyzer/types"

/**
 * Generates an ATS-optimized DOCX file blob from structured resume data.
 */
export async function generateAtsDocxBlob(
  data: StructuredResumeData,
  roleTitle?: string
): Promise<Blob> {
  const sections: Paragraph[] = []

  // 1. Header: Candidate Name
  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: (data.personal.name || "Alex Varma").toUpperCase(),
          bold: true,
          size: 32, // 16pt
          font: "Calibri",
        }),
      ],
    })
  )

  // Subtitle / Target Headline
  const headline = data.personal.headline || roleTitle
  if (headline) {
    sections.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: headline,
            italics: true,
            size: 22, // 11pt
            color: "333333",
            font: "Calibri",
          }),
        ],
      })
    )
  }

  // Contact Info Line (Pipe separated for ATS)
  const contactParts: string[] = []
  if (data.personal.email) contactParts.push(data.personal.email)
  if (data.personal.phone) contactParts.push(data.personal.phone)
  if (data.personal.location) contactParts.push(data.personal.location)
  if (data.personal.linkedin) contactParts.push(data.personal.linkedin)
  if (data.personal.github) contactParts.push(data.personal.github)
  if (data.personal.portfolio) contactParts.push(data.personal.portfolio)

  if (contactParts.length > 0) {
    sections.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [
          new TextRun({
            text: contactParts.join("  |  "),
            size: 19, // 9.5pt
            color: "555555",
            font: "Calibri",
          }),
        ],
      })
    )
  }

  // Helper for Section Dividers
  function addSectionHeader(title: string) {
    sections.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 240, after: 120 },
        border: {
          bottom: {
            color: "000000",
            space: 4,
            style: BorderStyle.SINGLE,
            size: 8,
          },
        },
        children: [
          new TextRun({
            text: title.toUpperCase(),
            bold: true,
            size: 24, // 12pt
            font: "Calibri",
            color: "000000",
          }),
        ],
      })
    )
  }

  // 2. Technical Skills Section (Placed prominently for ATS keyword indexing)
  if (data.skills) {
    addSectionHeader("Technical Skills")

    const skillCategories: { label: string; items?: string[] }[] = [
      { label: "Languages", items: data.skills.languages },
      { label: "Frameworks & Libraries", items: data.skills.frameworks },
      { label: "Databases & Storage", items: data.skills.databases },
      { label: "Cloud & DevOps", items: [...(data.skills.cloud || []), ...(data.skills.devops || [])] },
      { label: "AI & Machine Learning", items: data.skills.ai_ml },
      { label: "Tools & Platforms", items: data.skills.tools },
    ]

    skillCategories.forEach((cat) => {
      if (cat.items && cat.items.length > 0) {
        sections.push(
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: `${cat.label}: `,
                bold: true,
                size: 21, // 10.5pt
                font: "Calibri",
              }),
              new TextRun({
                text: cat.items.join(", "),
                size: 21,
                font: "Calibri",
              }),
            ],
          })
        )
      }
    })
  }

  // 3. Work Experience Section
  if (Array.isArray(data.experience) && data.experience.length > 0) {
    addSectionHeader("Professional Experience")

    data.experience.forEach((exp) => {
      // Role & Company Line
      sections.push(
        new Paragraph({
          spacing: { before: 100, after: 40 },
          children: [
            new TextRun({
              text: exp.role || "Software Engineer",
              bold: true,
              size: 22, // 11pt
              font: "Calibri",
            }),
            new TextRun({
              text: ` — ${exp.company || ""}`,
              bold: true,
              size: 22,
              font: "Calibri",
            }),
            new TextRun({
              text: exp.dates ? ` (${exp.dates})` : "",
              italics: true,
              size: 20,
              font: "Calibri",
            }),
          ],
        })
      )

      // Bullet points
      const bullets = [...(exp.responsibilities || []), ...(exp.achievements || [])]
      bullets.forEach((bullet) => {
        sections.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 50 },
            children: [
              new TextRun({
                text: bullet,
                size: 21, // 10.5pt
                font: "Calibri",
              }),
            ],
          })
        )
      })
    })
  }

  // 4. Technical Projects Section
  if (Array.isArray(data.projects) && data.projects.length > 0) {
    addSectionHeader("Technical Capstones & Projects")

    data.projects.forEach((proj) => {
      const techStr = proj.technologies?.length ? ` | ${proj.technologies.join(", ")}` : ""
      sections.push(
        new Paragraph({
          spacing: { before: 100, after: 40 },
          children: [
            new TextRun({
              text: proj.name,
              bold: true,
              size: 22, // 11pt
              font: "Calibri",
            }),
            new TextRun({
              text: techStr,
              italics: true,
              size: 20,
              font: "Calibri",
              color: "444444",
            }),
          ],
        })
      )

      if (proj.description) {
        sections.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: proj.description,
                size: 21,
                font: "Calibri",
              }),
            ],
          })
        )
      }

      if (proj.impact) {
        sections.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: `Key Impact: ${proj.impact}`,
                bold: true,
                size: 21,
                font: "Calibri",
              }),
            ],
          })
        )
      }
    })
  }

  // 5. Education Section
  if (Array.isArray(data.education) && data.education.length > 0) {
    addSectionHeader("Education")

    data.education.forEach((edu) => {
      sections.push(
        new Paragraph({
          spacing: { before: 80, after: 40 },
          children: [
            new TextRun({
              text: edu.institution,
              bold: true,
              size: 22,
              font: "Calibri",
            }),
            new TextRun({
              text: edu.graduationYear ? ` (Graduation: ${edu.graduationYear})` : "",
              italics: true,
              size: 20,
              font: "Calibri",
            }),
          ],
        })
      )

      const degreeInfo = [edu.degree, edu.field, edu.gpa ? `GPA: ${edu.gpa}` : null]
        .filter(Boolean)
        .join(" — ")

      if (degreeInfo) {
        sections.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: degreeInfo,
                size: 21,
                font: "Calibri",
              }),
            ],
          })
        )
      }
    })
  }

  // 6. Certifications Section
  if (Array.isArray(data.certifications) && data.certifications.length > 0) {
    addSectionHeader("Certifications & Verified Proof")

    data.certifications.forEach((cert) => {
      sections.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: cert.certification,
              bold: true,
              size: 21,
              font: "Calibri",
            }),
            new TextRun({
              text: cert.issuer ? ` — ${cert.issuer}` : "",
              size: 21,
              font: "Calibri",
            }),
            new TextRun({
              text: cert.date ? ` (${cert.date})` : "",
              italics: true,
              size: 19,
              font: "Calibri",
            }),
          ],
        })
      )
    })
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(0.65),
              bottom: convertInchesToTwip(0.65),
              left: convertInchesToTwip(0.75),
              right: convertInchesToTwip(0.75),
            },
          },
        },
        children: sections,
      },
    ],
  })

  return await Packer.toBlob(doc)
}

/**
 * Triggers a browser download for the generated DOCX file.
 */
export function downloadFile(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
