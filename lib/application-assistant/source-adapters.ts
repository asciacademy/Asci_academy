/**
 * ASCI Source-Specific Application System Adapters
 * 
 * Different applicant tracking systems (Greenhouse, Lever, Workday, Ashby, Unstop)
 * maintain disparate field structures, custom questionnaire keys, and payload schemas.
 * 
 * Keep source-specific mappings strictly isolated from the normalized application model.
 */

import type { NormalizedApplication, ApplicationSourceType } from "./types"

export interface ExportedPayloadSummary {
  sourceSystem: ApplicationSourceType
  sourceDisplayName: string
  payloadSchemaVersion: string
  mappedFieldsCount: number
  endpointFormat: "JSON" | "Multipart-Form" | "GraphQLExternal"
  payload: Record<string, unknown>
}

/**
 * Adapter: Greenhouse Job Board (Harvest / Job Board API v1)
 */
export function mapToGreenhouse(app: NormalizedApplication): ExportedPayloadSummary {
  const payload = {
    first_name: app.candidateInformation.firstName,
    last_name: app.candidateInformation.lastName,
    email: app.candidateInformation.email,
    phone: app.candidateInformation.phone,
    location: app.candidateInformation.location,
    resume_text_or_url: app.resume.selectedVersionName,
    cover_letter_text: app.coverLetter.draftText,
    urls: [
      { type: "LinkedIn", value: app.candidateInformation.linkedinUrl },
      { type: "GitHub", value: app.candidateInformation.githubUrl },
      { type: "Portfolio", value: app.candidateInformation.portfolioUrl },
    ].filter((u) => Boolean(u.value)),
    custom_fields: {
      legally_authorized_to_work: app.declarations.legallyAuthorized ? "Yes" : "No",
      requires_sponsorship: app.declarations.requiresSponsorship ? "Yes" : "No",
      notice_period: app.declarations.noticePeriod,
      earliest_start_date: app.declarations.earliestStartDate,
      work_mode_preference: app.declarations.workModePreference,
    },
    screening_questions: app.screeningAnswers.map((sq) => ({
      question_id: sq.id,
      prompt: sq.question,
      answer: sq.userAnswer || sq.suggestedAnswer,
    })),
    profile_narratives: app.profileQuestions.map((pq) => ({
      prompt: pq.question,
      response: pq.userAnswer || pq.suggestedAnswer,
    })),
  }

  return {
    sourceSystem: "greenhouse",
    sourceDisplayName: "Greenhouse Job Board",
    payloadSchemaVersion: "gh-v1-standard",
    mappedFieldsCount: Object.keys(payload).length,
    endpointFormat: "JSON",
    payload,
  }
}

/**
 * Adapter: Lever Postings API
 */
export function mapToLever(app: NormalizedApplication): ExportedPayloadSummary {
  const payload = {
    name: app.candidateInformation.fullName,
    headline: app.candidateInformation.headline,
    email: app.candidateInformation.email,
    phone: app.candidateInformation.phone,
    location: app.candidateInformation.location,
    urls: {
      LinkedIn: app.candidateInformation.linkedinUrl,
      GitHub: app.candidateInformation.githubUrl,
      Portfolio: app.candidateInformation.portfolioUrl,
    },
    cards: [
      {
        text: "Cover Letter",
        fields: [{ title: "Letter Content", value: app.coverLetter.draftText }],
      },
    ],
    comments: [
      `ASCI Verified Candidate Profile: ${app.resume.selectedVersionName} (Match Score: ${app.resume.matchScore}%)`,
      `Verified Skills: ${app.skills.matched.join(", ")}`,
    ],
    answers: app.screeningAnswers.map((sq) => ({
      question: sq.question,
      response: sq.userAnswer || sq.suggestedAnswer,
    })),
  }

  return {
    sourceSystem: "lever",
    sourceDisplayName: "Lever Postings",
    payloadSchemaVersion: "lever-candidates-v1",
    mappedFieldsCount: Object.keys(payload).length,
    endpointFormat: "JSON",
    payload,
  }
}

/**
 * Adapter: Workday Recruiting
 */
export function mapToWorkday(app: NormalizedApplication): ExportedPayloadSummary {
  const payload = {
    applicant: {
      legalName: {
        firstName: app.candidateInformation.firstName,
        lastName: app.candidateInformation.lastName,
      },
      contactInformation: {
        primaryEmail: app.candidateInformation.email,
        mobilePhone: app.candidateInformation.phone,
        address: {
          cityState: app.candidateInformation.location,
        },
      },
      onlineProfiles: [
        { network: "LinkedIn", uri: app.candidateInformation.linkedinUrl },
        { network: "GitHub", uri: app.candidateInformation.githubUrl },
      ],
    },
    attachedResume: {
      documentTitle: `${app.resume.selectedVersionName}.pdf`,
      documentType: "RESUME",
    },
    coverLetterContent: app.coverLetter.draftText,
    educationHistory: app.education.map((edu) => ({
      school: edu.institution,
      degree: edu.degree,
      major: edu.field,
      graduationYear: edu.graduationYear,
      gpa: edu.gpa,
    })),
    experienceHistory: app.experience.map((exp) => ({
      employer: exp.company,
      title: exp.role,
      dates: exp.dates,
      summary: exp.highlights.join("\n"),
    })),
    questionnaireResponses: [
      ...app.screeningAnswers.map((sq) => ({
        question: sq.question,
        answer: sq.userAnswer || sq.suggestedAnswer,
      })),
      {
        question: "Are you authorized to work in the country of this role?",
        answer: app.declarations.legallyAuthorized ? "Yes" : "No",
      },
      {
        question: "Will you now or in the future require visa sponsorship?",
        answer: app.declarations.requiresSponsorship ? "Yes" : "No",
      },
    ],
  }

  return {
    sourceSystem: "workday",
    sourceDisplayName: "Workday Recruiting Cloud",
    payloadSchemaVersion: "workday-recruit-v34",
    mappedFieldsCount: Object.keys(payload).length,
    endpointFormat: "JSON",
    payload,
  }
}

/**
 * Adapter: Ashby Recruiting
 */
export function mapToAshby(app: NormalizedApplication): ExportedPayloadSummary {
  const payload = {
    name: app.candidateInformation.fullName,
    email: app.candidateInformation.email,
    phoneNumber: app.candidateInformation.phone,
    resumeVersionName: app.resume.selectedVersionName,
    coverLetterMarkdown: app.coverLetter.draftText,
    socialLinks: {
      linkedIn: app.candidateInformation.linkedinUrl,
      github: app.candidateInformation.githubUrl,
      personalWebsite: app.candidateInformation.portfolioUrl,
    },
    applicationFields: {
      noticePeriod: app.declarations.noticePeriod,
      earliestStartDate: app.declarations.earliestStartDate,
      sponsorshipNeeded: app.declarations.requiresSponsorship,
    },
    screeningQuestionResponses: app.screeningAnswers.map((sq) => ({
      questionPrompt: sq.question,
      answerValue: sq.userAnswer || sq.suggestedAnswer,
    })),
  }

  return {
    sourceSystem: "ashby",
    sourceDisplayName: "Ashby HQ",
    payloadSchemaVersion: "ashby-app-v2",
    mappedFieldsCount: Object.keys(payload).length,
    endpointFormat: "JSON",
    payload,
  }
}

/**
 * Adapter: Unstop Opportunities & Challenges
 */
export function mapToUnstop(app: NormalizedApplication): ExportedPayloadSummary {
  const payload = {
    participantName: app.candidateInformation.fullName,
    contactNumber: app.candidateInformation.phone,
    emailAddress: app.candidateInformation.email,
    collegeOrOrg: app.education[0]?.institution || "ASCI Academy Scholar",
    verifiedSkills: app.skills.matched,
    resumeAttached: app.resume.selectedVersionName,
    coverLetterBrief: app.coverLetter.draftText,
    answersToOrganizers: app.screeningAnswers.map((sq) => ({
      questionText: sq.question,
      candidateResponse: sq.userAnswer || sq.suggestedAnswer,
    })),
    declarations: {
      eligible: true,
      agreedToTerms: app.declarations.acknowledgementAgreed,
    },
  }

  return {
    sourceSystem: "unstop",
    sourceDisplayName: "Unstop Campus & Hiring Portal",
    payloadSchemaVersion: "unstop-apply-v2",
    mappedFieldsCount: Object.keys(payload).length,
    endpointFormat: "JSON",
    payload,
  }
}

/**
 * Router: Resolves the appropriate source adapter for an application
 */
export function getSourceAdapterPayload(app: NormalizedApplication): ExportedPayloadSummary {
  switch (app.opportunity.source) {
    case "greenhouse":
      return mapToGreenhouse(app)
    case "lever":
      return mapToLever(app)
    case "workday":
      return mapToWorkday(app)
    case "ashby":
      return mapToAshby(app)
    case "unstop":
      return mapToUnstop(app)
    default:
      return mapToGreenhouse(app)
  }
}
