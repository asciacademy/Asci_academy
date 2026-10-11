import type { Metadata } from "next"
import { BookOpen, Code2, Compass } from "lucide-react"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { AcademyPageHeader, AcademyCardMeta } from "@/components/academy/academy-primitives"
import { TutorialCatalog } from "@/components/academy/tutorial-catalog"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"

export const metadata: Metadata = {
  title: "Programming Tutorials",
  description: "Original introductory tutorials for Python, C, C++, Java, JavaScript, TypeScript, HTML, CSS, React, SQL, Go, Rust, C#, and PHP. Learn with explained examples and self-checks.",
  alternates: { canonical: "/tutorials" },
}

export default function TutorialsPage() {
  const lessonCount = LEARNING_LANGUAGES.reduce((sum, language) => sum + language.lessonCount, 0)
  const exampleCount = LEARNING_LANGUAGES.reduce((sum, language) => sum + language.exampleCount, 0)

  return (
    <AcademyPageShell>
      <div className="mx-auto w-full max-w-[1240px] space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <AcademyPageHeader
          eyebrow={<><Compass aria-hidden="true" className="mr-2 inline-block h-4 w-4 align-[-0.15em]" />The tutorial library</>}
          title="Build understanding, one concept at a time."
          description="Pick a language. Read a focused lesson, trace an explained example, and check what you learned. Start from the beginning or jump to the concept you need."
        >
          <AcademyCardMeta>
            <span className="flex items-center gap-2"><Compass aria-hidden="true" className="h-4 w-4 text-[#0073E6]" />{LEARNING_LANGUAGES.length} language &amp; technology tracks</span>
            <span className="flex items-center gap-2"><BookOpen aria-hidden="true" className="h-4 w-4 text-[#0073E6]" />{lessonCount} introductory lessons</span>
            <span className="flex items-center gap-2"><Code2 aria-hidden="true" className="h-4 w-4 text-[#0073E6]" />{exampleCount} explained examples</span>
          </AcademyCardMeta>
        </AcademyPageHeader>
        <TutorialCatalog languages={LEARNING_LANGUAGES} />
        <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">This is a growing introductory library. Lesson counts reflect the material available now. Example outputs are reference expectations; code is not executed in the tutorial reader.</p>
      </div>
    </AcademyPageShell>
  )
}
