import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  ChevronDown,
  Code2,
  FileCode2,
  FolderGit2,
  GitBranch,
  Lightbulb,
  ListChecks,
  Play,
  Terminal,
} from "lucide-react"
import { LEARNING_LANGUAGES, getLearningLanguage } from "@/lib/academy/catalog"
import { AcademyPageShell } from "./academy-shell"
import { LandingCourseCards } from "./landing-course-cards"
import { LandingLanguageBrowser } from "./landing-language-browser"
import { CuratedTracksGrid } from "./curated-tracks"
import { ResumeLearningShelf } from "./resume-learning-shelf"

const headingClass = "text-2xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-[2rem] dark:text-white"
const linkClass = "inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#0F172A] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#0D6EFD] hover:decoration-[#0D6EFD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] dark:text-white dark:decoration-[#4B5563] dark:hover:text-[#60A5FA]"
const primaryClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0D6EFD] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:bg-[#0B5ED7] hover:shadow-sm active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD]"
const secondaryClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-all duration-150 hover:border-[#CBD5E1] hover:bg-[#F5F9FF] active:bg-[#F2F2EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white dark:hover:bg-[#171E2A]"

const journey = [
  { title: "Learn", description: "Understand the fundamentals", href: "/learn", icon: BookOpen, color: "bg-[#EFF6FF] text-[#0D6EFD] dark:bg-[#0D6EFD]/20 dark:text-[#60A5FA]" },
  { title: "Practice", description: "Put each idea into code", href: "/practice", icon: Code2, color: "bg-[#F4F4F5] text-[#0F172A] dark:bg-[#27272A] dark:text-[#F4F4F5]" },
  { title: "Build", description: "Create projects of your own", href: "/projects", icon: FolderGit2, color: "bg-[#F5F3FF] text-[#7C3AED] dark:bg-[#7C3AED]/20 dark:text-[#C4B5FD]" },
  { title: "Prove", description: "Show what you can do", href: "/certificates", icon: ListChecks, color: "bg-[#FFFBEB] text-[#D97706] dark:bg-[#D97706]/20 dark:text-[#FCD34D]" },
  { title: "Get Hired", description: "Prepare for your next step", href: "/career", icon: BriefcaseBusiness, color: "bg-[#EFF6FF] text-[#2563EB] dark:bg-[#1E3A8A]/30 dark:text-[#93C5FD]" },
] as const

const steps = [
  { title: "Choose your starting point", description: "Pick a language tutorial for a specific topic, or follow a course for a structured sequence.", icon: BookOpen },
  { title: "Try it, then change it", description: "Read the explanation, work through an example, and practise with a different input.", icon: Terminal },
  { title: "Turn the idea into a project", description: "Use what you have learned in a small project. Keep your code and explain the choices you made.", icon: FolderGit2 },
] as const

const faqs = [
  { question: "I am new to coding. Where should I start?", answer: "Start with a Python tutorial if you want to explore programming, or HTML and CSS if you want to make a web page. Read one topic, try its example, and move on when you can explain what the code does.", href: "/learn", link: "Choose a tutorial" },
  { question: "What is the difference between tutorials and courses?", answer: "Tutorials let you look up a language topic and work through a focused example. Courses group lessons into modules, so you can follow a broader curriculum in order.", href: "/courses", link: "Explore the course catalog" },
  { question: "Is everything free?", answer: "You can browse the tutorials directly. Course access varies: featured cards distinguish free-to-start courses from premium courses using the curriculum catalog. Review the course details and access options before enrolling.", href: "/courses", link: "See course access details" },
  { question: "What should I do after the basics?", answer: "Practise solving small problems, explore data structures and algorithms, and build a project you can describe clearly. The career area brings together tools for preparing your profile and exploring opportunities.", href: "/projects", link: "Find a project to build" },
] as const

function LearningPathPreview() {
  const python = getLearningLanguage("python")!

  return (
    <aside
      aria-labelledby="first-steps-heading"
      className="min-w-0 rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_12px_36px_rgba(23,23,23,0.06)] sm:p-7 asci-card-hover dark:border-[#232D3F] dark:bg-[#111722]"
    >
      <div className="mb-5 flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4 dark:border-[#232D3F]">
        <div>
          <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0952BD] dark:text-[#60A5FA]">
            A place to begin
          </p>
          <h2 id="first-steps-heading" className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            Your first Python steps
          </h2>
        </div>
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] text-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#0B0E14]"
        >
          <Terminal className="size-5" />
        </span>
      </div>
      <ol className="space-y-2.5">
        {[
          { title: "Learn the idea", detail: "Start with a clear explanation", href: python.tutorialHref },
          { title: "Try an example", detail: "See how the language works", href: python.practiceHref },
          { title: "Make it your own", detail: "Apply the idea in a small project", href: "/projects" },
        ].map((step, index) => (
          <li key={step.title}>
            <Link
              href={step.href}
              className="group flex min-h-14 items-center gap-3.5 rounded-xl border border-transparent p-2 transition-all hover:border-[#E2E8F0] hover:bg-[#F5F9FF] active:bg-[#F2F2EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] dark:hover:border-[#232D3F] dark:hover:bg-[#151D2A]"
            >
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white font-mono text-xs font-bold text-[#0F172A] transition-colors group-hover:border-[#0D6EFD] group-hover:text-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white"
              >
                {index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white">
                  {step.title}
                </span>
                <span className="block text-xs leading-5 text-[#667085] dark:text-[#A7B0BF]">{step.detail}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-[#8C95A6] transition-transform group-hover:translate-x-1 group-hover:text-[#0D6EFD]"
              />
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-5 overflow-hidden rounded-xl border border-[#23252A] bg-[#0F1011]">
        <div className="flex items-center justify-between border-b border-[#23252A] bg-[#161718] px-4 py-2.5 text-xs text-[#8C95A6]">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-[#EF4444]/80" />
              <span className="size-2 rounded-full bg-[#F59E0B]/80" />
              <span className="size-2 rounded-full bg-[#3B82F6]/80" />
            </div>
            <span className="ml-2 font-mono text-[11px] text-[#A1A1AA]">intro.py</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
            <FileCode2 aria-hidden="true" className="size-3.5 text-[#0D6EFD]" /> A small Python example
          </span>
        </div>
        <pre className="overflow-x-auto bg-[#0F1011] px-4 py-4 font-mono text-xs leading-6 text-[#E4E4E7] sm:text-sm">
          <code>
            <span className="text-[#38BDF8]">message</span>
            {' = "Hello, ASCI!"\n'}
            <span className="text-[#0D6EFD]">print</span>
            {'(message)'}
          </code>
        </pre>
        <p className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#23252A] bg-[#141516] px-4 py-2.5 font-mono text-xs text-[#8C95A6]">
          <span>Expected output</span>
          <code className="rounded bg-black/50 px-2 py-0.5 text-white">Hello, ASCI!</code>
        </p>
      </div>
    </aside>
  )
}

export function AcademyLanding() {
  return (
    <AcademyPageShell>
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-20 sm:px-6 lg:px-8">
        <section
          aria-labelledby="landing-heading"
          className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-20 asci-reveal"
        >
          <div className="min-w-0">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F5F9FF] px-3.5 py-1.5 font-mono text-xs font-medium text-[#667085] dark:border-[#232D3F] dark:bg-[#111722] dark:text-[#A7B0BF]">
              <BookOpen aria-hidden="true" className="size-3.5 text-[#0D6EFD]" /> A clear path from curious to capable
            </p>
            <h1
              id="landing-heading"
              className="max-w-xl text-[2.5rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0F172A] sm:text-5xl lg:text-[3.5rem] dark:text-white"
            >
              Build the skills companies actually need.<br />
              <span className="text-[#0D6EFD]">Practical engineering craft.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#667085] sm:text-lg sm:leading-8 dark:text-[#A7B0BF]">
              Go from foundational concepts to production-grade systems. Master programming languages, algorithms, and full-stack architecture through verified curriculum and real projects.
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[380px]:flex-row min-[380px]:flex-wrap">
              <Link href="/courses" className={primaryClass}>
                <span>Explore learning paths</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href="/practice" className={secondaryClass}>
                <Code2 aria-hidden="true" className="size-4 text-[#0D6EFD]" />
                <span>Start practicing</span>
              </Link>
            </div>
            <p className="mt-4 font-mono text-xs text-[#8C95A6] dark:text-[#667085]">
              Topic-by-topic tutorials · In-browser practice · Production capstones
            </p>
          </div>
          <LearningPathPreview />
        </section>

        <nav
          aria-label="Your learning journey"
          className="grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-2 lg:grid-cols-5"
        >
          {journey.map(({ title, description, href, icon: Icon, color }) => (
            <Link
              key={title}
              href={href}
              className="asci-card-hover group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]"
            >
              <div className="flex items-start justify-between gap-2">
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-[#8C95A6] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#0D6EFD]"
                />
              </div>
              <div className="mt-4">
                <span className="block text-base font-bold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white">
                  {title}
                </span>
                <span className="mt-1 block text-xs leading-5 text-[#667085] dark:text-[#A7B0BF]">
                  {description}
                </span>
              </div>
            </Link>
          ))}
        </nav>

        {/* Resume Learning Shelf for Authenticated Learners & Clean Onboarding */}
        <div className="mt-8">
          <ResumeLearningShelf />
        </div>

        <section id="languages" aria-labelledby="languages-heading" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0952BD] dark:text-[#60A5FA]">
                Find your starting point
              </p>
              <h2 id="languages-heading" className={headingClass}>
                What do you want to learn?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                Browse a language or technology. Start with its tutorials, then put the concepts into practice.
              </p>
            </div>
            <Link href="/learn" className={linkClass}>
              <span>All tutorials</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <LandingLanguageBrowser
            languages={LEARNING_LANGUAGES.map(({ slug, name, shortLabel, category, tutorialHref, lessonCount }) => ({
              slug,
              name,
              shortLabel,
              category,
              tutorialHref,
              lessonCount,
            }))}
          />
        </section>

        <section id="courses" aria-labelledby="courses-heading" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0952BD] dark:text-[#60A5FA]">
                Structured curriculum
              </p>
              <h2 id="courses-heading" className={headingClass}>
                Pick a course. Follow the ideas.
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                Explore curated engineering tracks and featured curriculum courses with verified lessons.
              </p>
            </div>
            <Link href="/courses" className={linkClass}>
              <span>Browse all courses</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          {/* Curated Career Tracks Grid */}
          <div className="mb-10">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#667085] dark:text-[#A7B0BF]">
              Core career pathways
            </p>
            <CuratedTracksGrid />
          </div>

          <div>
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#667085] dark:text-[#A7B0BF]">
              Featured curriculum courses
            </p>
            <LandingCourseCards />
          </div>
        </section>

        <section id="practice" aria-labelledby="practice-heading" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="grid gap-8 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_36px_rgba(23,23,23,0.04)] sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-10 dark:border-[#232D3F] dark:bg-[#111722]">
            <div className="min-w-0 self-center">
              <span
                aria-hidden="true"
                className="mb-4 inline-flex size-11 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#0D6EFD] dark:border-[#0D6EFD]/30 dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]"
              >
                <Code2 className="size-5" />
              </span>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0952BD] dark:text-[#60A5FA]">
                Practice makes it click
              </p>
              <h2 id="practice-heading" className={headingClass}>
                Knowing the syntax is just the start.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#667085] dark:text-[#A7B0BF]">
                Work through examples in your language, then explore how to organise data and solve problems. Test your solutions with our client-side execution sandbox with zero server setup.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/practice" className={primaryClass}>
                  <span>Explore coding practice</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
            <div className="grid gap-3.5">
              <Link
                href={getLearningLanguage("python")!.practiceHref}
                className="asci-card-hover group flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F5F9FF] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:bg-white hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:hover:border-[#38455B] dark:hover:bg-[#141C2B]"
              >
                <Terminal aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#0D6EFD]" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white">
                    Language examples
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                    Connect a Python concept to a concrete piece of code.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white dark:group-hover:text-[#60A5FA]">
                    <span>Try Python examples</span>
                    <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
              <Link
                href="/dsa"
                className="asci-card-hover group flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F5F9FF] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:bg-white hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:hover:border-[#38455B] dark:hover:bg-[#141C2B]"
              >
                <GitBranch aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#0D6EFD]" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white">
                    Data structures &amp; algorithms
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                    Explore arrays, searching, sorting, and problem-solving patterns.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white dark:group-hover:text-[#60A5FA]">
                    <span>Explore DSA</span>
                    <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
              <Link
                href="/dsa/a2z-sheet"
                className={`${linkClass} w-fit px-1 text-xs`}
              >
                <ListChecks aria-hidden="true" className="size-4 text-[#0D6EFD]" />
                <span>Prefer a sequence? Open the DSA sheet</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </section>

        <section id="build-career" aria-labelledby="build-career-heading" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="mb-6 max-w-2xl">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0952BD] dark:text-[#60A5FA]">
              Production proof-of-work
            </p>
            <h2 id="build-career-heading" className={headingClass}>
              Give your learning somewhere to go.
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
              Use real capstone projects to demonstrate your architecture skills, then connect your proof-of-work to opportunities.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="asci-card-hover group flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.06)] sm:p-8 dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]">
              <div>
                <span
                  aria-hidden="true"
                  className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl border border-violet-100 bg-[#F5F3FF] text-[#7C3AED] dark:border-violet-900/40 dark:bg-violet-950/40 dark:text-violet-300"
                >
                  <FolderGit2 className="size-6" />
                </span>
                <h3 className="text-xl font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white">
                  Build something you can explain.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#A7B0BF]">
                  Explore guided capstone projects like RAG knowledge assistants, high-throughput API gateways, and distributed key-value stores.
                </p>
              </div>
              <div className="mt-6">
                <Link href="/projects" className={`${linkClass} w-fit`}>
                  <span>Explore projects</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </article>
            <article className="asci-card-hover group flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.06)] sm:p-8 dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]">
              <div>
                <span
                  aria-hidden="true"
                  className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl border border-sky-100 bg-[#F0F9FF] text-[#0284C7] dark:border-sky-900/40 dark:bg-sky-950/40 dark:text-sky-300"
                >
                  <BriefcaseBusiness className="size-6" />
                </span>
                <h3 className="text-xl font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white">
                  Prepare for what comes next.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#A7B0BF]">
                  Bring your skills and projects into focus. Leverage ATS resume analysis, target role readiness checks, and verified credentials.
                </p>
              </div>
              <div className="mt-6">
                <Link href="/career" className={`${linkClass} w-fit`}>
                  <span>Explore career tools</span>
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="max-w-2xl">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0952BD] dark:text-[#60A5FA]">
              A simple way to keep going
            </p>
            <h2 id="how-it-works-heading" className={headingClass}>
              One idea. A little practice. Something real.
            </h2>
          </div>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map(({ title, description, icon: Icon }, index) => (
              <li
                key={title}
                className="asci-card-hover min-w-0 rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] dark:border-[#232D3F] dark:bg-[#111722]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-md border border-[#E2E8F0] bg-[#F5F9FF] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F172A] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white">
                    Step {index + 1}
                  </span>
                  <Icon aria-hidden="true" className="size-5 text-[#8C95A6]" />
                </div>
                <h3 className="text-base font-bold text-[#0F172A] dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#667085] dark:text-[#A7B0BF]">{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" aria-labelledby="faq-heading" className="grid scroll-mt-24 gap-8 pt-16 sm:pt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <span
              aria-hidden="true"
              className="mb-4 inline-flex size-11 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#0D6EFD] dark:border-[#0D6EFD]/30 dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]"
            >
              <Lightbulb className="size-5" />
            </span>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0952BD] dark:text-[#60A5FA]">
              Clarity first
            </p>
            <h2 id="faq-heading" className={headingClass}>
              A few things you might be wondering.
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#A7B0BF]">
              You do not need to figure out the whole path today. Just find a good place to start.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="asci-card-hover group rounded-2xl border border-[#E2E8F0] bg-white transition-all hover:border-[#CBD5E1] dark:border-[#232D3F] dark:bg-[#111722]"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 text-sm font-bold text-[#0F172A] hover:text-[#0D6EFD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] dark:text-white dark:hover:text-[#60A5FA] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#8C95A6] transition-transform duration-200 group-open:rotate-180 group-hover:text-[#0D6EFD]"
                  />
                </summary>
                <div className="border-t border-[#E2E8F0] px-5 py-4 dark:border-[#232D3F]">
                  <p className="text-sm leading-7 text-[#667085] dark:text-[#A7B0BF]">{faq.answer}</p>
                  <Link href={faq.href} className={`${linkClass} mt-3`}>
                    <span>{faq.link}</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </AcademyPageShell>
  )
}
