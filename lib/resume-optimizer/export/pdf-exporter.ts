/**
 * ASCI ATS-Compliant PDF Exporter
 * Formats structured resume data into an exact, single-column, ATS-readable printable document.
 */

import type { StructuredResumeData } from "@/lib/resume-analyzer/types"

/**
 * Triggers an ATS-optimized print/PDF generation dialog.
 */
export function exportResumeToPdfPrint(data: StructuredResumeData, roleTitle?: string): void {
  if (typeof window === "undefined") return

  const printWindow = window.open("", "_blank", "width=850,height=1100")
  if (!printWindow) {
    alert("Please allow pop-ups to export your ATS-readable PDF.")
    return
  }

  const headline = data.personal.headline || roleTitle || ""
  const contactParts = [
    data.personal.email,
    data.personal.phone,
    data.personal.location,
    data.personal.linkedin,
    data.personal.github,
    data.personal.portfolio,
  ].filter(Boolean)

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(data.personal.name || "Resume")} - ATS Resume</title>
  <style>
    @page {
      size: letter;
      margin: 0.65in 0.75in;
    }
    body {
      font-family: Calibri, 'Segoe UI', Arial, sans-serif;
      color: #111111;
      background: #ffffff;
      line-height: 1.35;
      font-size: 10.5pt;
      margin: 0;
      padding: 0;
    }
    .header {
      text-align: center;
      margin-bottom: 12pt;
    }
    .name {
      font-size: 20pt;
      font-weight: bold;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin-bottom: 2pt;
    }
    .headline {
      font-size: 11pt;
      font-style: italic;
      color: #333333;
      margin-bottom: 4pt;
    }
    .contacts {
      font-size: 9.5pt;
      color: #444444;
    }
    .section-title {
      font-size: 11.5pt;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 1px solid #111111;
      padding-bottom: 2pt;
      margin-top: 10pt;
      margin-bottom: 6pt;
    }
    .item-header {
      display: flex;
      justify-content: space-between;
      font-weight: bold;
      font-size: 10.5pt;
      margin-top: 5pt;
      margin-bottom: 2pt;
    }
    .item-sub {
      font-style: italic;
      color: #333333;
      font-size: 10pt;
      margin-bottom: 3pt;
    }
    ul {
      margin: 0 0 6pt 0;
      padding-left: 18pt;
    }
    li {
      margin-bottom: 2.5pt;
    }
    .skills-row {
      margin-bottom: 3pt;
      font-size: 10pt;
    }
    .skills-label {
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="name">${escapeHtml(data.personal.name || "Alex Varma")}</div>
    ${headline ? `<div class="headline">${escapeHtml(headline)}</div>` : ""}
    <div class="contacts">${escapeHtml(contactParts.join("  |  "))}</div>
  </div>

  <!-- Technical Skills -->
  ${
    data.skills
      ? `
  <div class="section-title">Technical Skills</div>
  ${data.skills.languages?.length ? `<div class="skills-row"><span class="skills-label">Languages:</span> ${escapeHtml(data.skills.languages.join(", "))}</div>` : ""}
  ${data.skills.frameworks?.length ? `<div class="skills-row"><span class="skills-label">Frameworks & Libraries:</span> ${escapeHtml(data.skills.frameworks.join(", "))}</div>` : ""}
  ${data.skills.databases?.length ? `<div class="skills-row"><span class="skills-label">Databases:</span> ${escapeHtml(data.skills.databases.join(", "))}</div>` : ""}
  ${data.skills.cloud?.length || data.skills.devops?.length ? `<div class="skills-row"><span class="skills-label">Cloud & DevOps:</span> ${escapeHtml([...(data.skills.cloud || []), ...(data.skills.devops || [])].join(", "))}</div>` : ""}
  ${data.skills.ai_ml?.length ? `<div class="skills-row"><span class="skills-label">AI & Machine Learning:</span> ${escapeHtml(data.skills.ai_ml.join(", "))}</div>` : ""}
  ${data.skills.tools?.length ? `<div class="skills-row"><span class="skills-label">Tools & Platforms:</span> ${escapeHtml(data.skills.tools.join(", "))}</div>` : ""}
  `
      : ""
  }

  <!-- Work Experience -->
  ${
    Array.isArray(data.experience) && data.experience.length > 0
      ? `
  <div class="section-title">Professional Experience</div>
  ${data.experience
    .map(
      (exp) => `
    <div class="item-header">
      <span>${escapeHtml(exp.role || "Software Engineer")} — ${escapeHtml(exp.company || "")}</span>
      <span>${escapeHtml(exp.dates || "")}</span>
    </div>
    <ul>
      ${[...(exp.responsibilities || []), ...(exp.achievements || [])]
        .map((b) => `<li>${escapeHtml(b)}</li>`)
        .join("")}
    </ul>
  `
    )
    .join("")}
  `
      : ""
  }

  <!-- Projects -->
  ${
    Array.isArray(data.projects) && data.projects.length > 0
      ? `
  <div class="section-title">Technical Projects & Capstones</div>
  ${data.projects
    .map(
      (proj) => `
    <div class="item-header">
      <span>${escapeHtml(proj.name)} ${proj.technologies?.length ? `| <em>${escapeHtml(proj.technologies.join(", "))}</em>` : ""}</span>
      <span>${escapeHtml(proj.links?.[0] || "")}</span>
    </div>
    <ul>
      ${proj.description ? `<li>${escapeHtml(proj.description)}</li>` : ""}
      ${proj.impact ? `<li><strong>Impact:</strong> ${escapeHtml(proj.impact)}</li>` : ""}
    </ul>
  `
    )
    .join("")}
  `
      : ""
  }

  <!-- Education -->
  ${
    Array.isArray(data.education) && data.education.length > 0
      ? `
  <div class="section-title">Education</div>
  ${data.education
    .map(
      (edu) => `
    <div class="item-header">
      <span>${escapeHtml(edu.institution)}</span>
      <span>${escapeHtml(edu.graduationYear ? `Graduation: ${edu.graduationYear}` : "")}</span>
    </div>
    <div className="item-sub">
      ${[edu.degree, edu.field, edu.gpa ? `GPA: ${edu.gpa}` : null].filter((x): x is string => Boolean(x)).map((v) => escapeHtml(v)).join(" — ")}
    </div>
  `
    )
    .join("")}
  `
      : ""
  }

  <!-- Certifications -->
  ${
    Array.isArray(data.certifications) && data.certifications.length > 0
      ? `
  <div class="section-title">Certifications & Verified Proof</div>
  <ul>
    ${data.certifications
      .map(
        (cert) =>
          `<li><strong>${escapeHtml(cert.certification)}</strong>${cert.issuer ? ` — ${escapeHtml(cert.issuer)}` : ""}${cert.date ? ` (${escapeHtml(cert.date)})` : ""}</li>`
      )
      .join("")}
  </ul>
  `
      : ""
  }

  <script>
    window.onload = function() {
      window.print();
    };
  </script>
</body>
</html>
  `

  printWindow.document.open()
  printWindow.document.write(html)
  printWindow.document.close()
}

function escapeHtml(text?: string | null): string {
  if (!text) return ""
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}
