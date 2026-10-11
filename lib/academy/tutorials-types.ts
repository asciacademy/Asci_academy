export interface TutorialSelfCheck {
  question: string
  options: { label: string; feedback: string }[]
  correctIndex: number
}

export interface TutorialLesson {
  slug: string
  title: string
  summary: string
  minutes: number
  objectives: string[]
  paragraphs: string[]
  example: {
    title: string
    language: string
    code: string
    expectedOutput: string
    outputLabel?: string
    explanation: string[]
  }
  pitfall: string
  tryIt: string
  selfCheck: TutorialSelfCheck
}

export interface TutorialTrackContent {
  introduction: string
  prerequisites: string
  setup: string
  lessons: TutorialLesson[]
}

export interface SelfCheckResult {
  status: "unanswered" | "correct" | "incorrect"
  message: string
}

/** Feedback is local formative practice, never a stored grade or course credit. */
export function checkTutorialAnswer(check: TutorialSelfCheck, selected: number | null): SelfCheckResult {
  if (selected === null || !Number.isInteger(selected) || selected < 0 || selected >= check.options.length) {
    return { status: "unanswered", message: "Choose an answer before checking." }
  }
  return {
    status: selected === check.correctIndex ? "correct" : "incorrect",
    message: check.options[selected].feedback,
  }
}
