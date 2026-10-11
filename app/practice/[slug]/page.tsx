import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { PracticeWorkbench } from "@/components/academy/practice-workbench"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { getPracticeExercise, type CodeExercise } from "@/lib/academy/practice"
import { getProblemById } from "@/lib/dsa/problem-catalog"

interface PracticeSlugProps { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PracticeSlugProps): Promise<Metadata> {
  const exercise = getPracticeExercise((await params).slug)
  if (!exercise) return { title: "Exercise not found | ASCI Academy", robots: { index: false } }
  return { title: `${exercise.title} | ASCI Practice`, description: exercise.description }
}

export default async function PracticeChallengePage({ params }: PracticeSlugProps) {
  const exercise = getPracticeExercise((await params).slug)
  if (!exercise) notFound()
  const language = LEARNING_LANGUAGES.find(item => item.slug === exercise.language)
  if (!language) notFound()
  let resolved = exercise.mode === "catalog" ? null : exercise
  if (exercise.mode === "catalog") {
    const problem = getProblemById(exercise.catalogId)
    if (!problem) notFound()
    resolved = {
      ...exercise, mode: "code", functionName: problem.functionName,
      starterCode: problem.starterCode.javascript, testCases: problem.testCases,
      constraints: problem.constraints.join(" "), hint: problem.hints[0] ?? "Work through the examples one input at a time.",
    } satisfies CodeExercise
  }
  if (!resolved) notFound()
  return <AcademyPageShell><PracticeWorkbench key={exercise.slug} exercise={resolved} languageName={language.name} tutorialHref={language.tutorialHref} courseHref={language.courseHref} /></AcademyPageShell>
}
