import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Code2,
  ArrowRight,
  BookOpen,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Play,
  Layers,
} from "lucide-react"
import { TYPESCRIPT_COURSE_PARTS } from "@/lib/curriculum/typescript-course-data"
import { TechLogo } from "@/components/tech-logo"

export const metadata = {
  title: "TypeScript Course - Learn TypeScript Simply | ASCI",
  description: "Master modern TypeScript with static types, interfaces, generics, and utility types. Interactive browser lessons with zero setup required.",
}

export default function TypeScriptLandingPage() {
  const totalLessons = TYPESCRIPT_COURSE_PARTS.reduce(
    (acc, part) => acc + part.chapters.reduce((cAcc, ch) => cAcc + ch.lessons.length, 0),
    0
  )

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-16 border-b border-border/80 bg-card">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-6 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono font-medium shadow-2xs">
            <TechLogo slug="typescript" className="h-4 w-4" />
            <span>Modern Web Stack • {totalLessons} Lessons</span>
          </div>

          <h1 className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground leading-[1.15]">
            Learn TypeScript,{" "}
            <span className="italic font-sans font-bold text-primary">the simple way</span>.
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed">
            Eliminate runtime bugs and ship scalable code with confidence. Master static typing, interfaces, generics, and utility types through step-by-step interactive lessons.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/programs/typescript/course"
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-active text-primary-foreground px-7 py-3 text-sm font-semibold transition-all shadow-sm cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Learning Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 hover:bg-card px-6 py-3 text-sm font-medium transition-all text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>All Courses</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Curriculum Breakdown */}
      <section className="py-10 sm:py-14 lg:py-16 border-b border-border">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
          <h2 className="font-sans font-bold text-2xl sm:text-3xl text-foreground font-medium">
            Course Curriculum
          </h2>
          <p className="text-muted-foreground text-sm mt-2">
            Structured step-by-step from fundamental types to advanced conditional type gymnastics.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TYPESCRIPT_COURSE_PARTS.map((part, pIdx) => (
            <div
              key={part.id}
              className="rounded-2xl border border-border bg-card/40 p-6 flex flex-col justify-between hover:border-primary/40 transition-all shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {part.badge}
                  </span>
                  <span className="text-xs text-muted-foreground">Part 0{pIdx + 1}</span>
                </div>
                <h3 className="font-semibold text-foreground text-base mb-2">{part.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-4">
                  {part.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60">
                <div className="text-xs text-muted-foreground mb-3 font-medium">
                  {part.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0)} interactive lessons
                </div>
                <Link
                  href="/programs/typescript/course"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <span>Explore Lessons</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
