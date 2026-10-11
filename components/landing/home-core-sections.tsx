"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { LEARNING_PATHS } from "@/lib/learning-paths-data"
import { AppleGlassIcon, AppleGradientVariant, AppleIconName } from "@/components/landing/primitives/apple-glass-icon"

const container = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8"
const sectionBase = "border-b border-[#E6E6E3] py-14 dark:border-[#232D3F] sm:py-16 lg:py-20"
const sectionTitle = "text-3xl font-bold tracking-[-0.025em] text-[#171717] dark:text-white sm:text-4xl"
const sectionCopy = "mt-3 max-w-2xl text-base leading-7 text-[#667085] dark:text-[#A7B0BF]"
const cardBase =
  "group relative flex flex-col justify-between rounded-2xl border border-[#E6E6E3] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#D0D0CB] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]/50 dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]"

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mb-8 max-w-3xl sm:mb-10">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#B74400] dark:text-[#FF9B6A]">{eyebrow}</p>
      <h2 className={sectionTitle}>{title}</h2>
      <p className={sectionCopy}>{description}</p>
    </div>
  )
}

function getPathIconConfig(id: string, title: string): { name: AppleIconName; variant: AppleGradientVariant } {
  const t = (id + " " + title).toLowerCase()
  if (t.includes("ai") || t.includes("machine") || t.includes("intelligence")) {
    return { name: "cpu", variant: "swift-orange" }
  }
  if (t.includes("data") || t.includes("analytics")) {
    return { name: "database", variant: "metal-purple" }
  }
  if (t.includes("cloud") || t.includes("devops")) {
    return { name: "server", variant: "testflight-cyan" }
  }
  if (t.includes("cyber") || t.includes("security")) {
    return { name: "shield", variant: "music-rose" }
  }
  if (t.includes("web") || t.includes("frontend")) {
    return { name: "layout", variant: "safari-teal" }
  }
  return { name: "code", variant: "xcode-blue" }
}

export function LandingLearningPathsSection() {
  const paths = LEARNING_PATHS.slice(0, 6)

  return (
    <section id="learning-paths" className={`${sectionBase} bg-white dark:bg-[#0B0E14]`}>
      <div className={container}>
        <SectionHeading
          eyebrow="Learning paths"
          title="Choose a direction. Build step by step."
          description="Explore structured routes across software, data, AI, cloud, and security. Review the full curriculum before choosing where to begin."
        />
        <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#667085] dark:text-[#A7B0BF]">
          <span>FOUNDATIONS</span>
          <span>·</span>
          <span>ENGINEERING</span>
          <span>·</span>
          <span>SYSTEMS</span>
          <span>·</span>
          <span>INTELLIGENCE</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {paths.map((path) => {
            const { name: iconName, variant: pathVariant } = getPathIconConfig(path.id, path.title)

            return (
              <Link key={path.id} href="/paths" className={`${cardBase} min-h-[174px]`}>
                <div className="flex h-full flex-col">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <AppleGlassIcon name={iconName} variant={pathVariant} size="sm" />
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 text-[#8C95A6] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#B74400] dark:group-hover:text-[#FF9B6A]"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-[#171717] dark:text-white">{path.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">{path.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {path.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#E6E6E3] bg-[#FAFAF8] px-2 py-0.5 text-xs text-[#4B5563] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#D1D5DB]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
        <Link
          href="/paths"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#171717] underline decoration-[#D0D0CB] underline-offset-4 transition-colors hover:text-[#B74400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]/50 dark:text-white dark:decoration-[#4B5563] dark:hover:text-[#FF9B6A]"
        >
          View all learning paths <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}

function getCourseIconConfig(category: string): { name: AppleIconName; variant: AppleGradientVariant } {
  const c = category.toLowerCase()
  if (c.includes("ai") || c.includes("ml")) return { name: "cpu", variant: "swift-orange" }
  if (c.includes("data")) return { name: "database", variant: "metal-purple" }
  if (c.includes("web") || c.includes("frontend")) return { name: "layout", variant: "safari-teal" }
  if (c.includes("cloud") || c.includes("systems") || c.includes("devops")) return { name: "server", variant: "testflight-cyan" }
  return { name: "code", variant: "xcode-blue" }
}

export function LandingFeaturedCoursesSection() {
  const courses = CURRICULUM_COURSES.slice(0, 4)

  return (
    <section id="courses" className={`${sectionBase} bg-[#FAFAF8] dark:bg-[#0D1117]`}>
      <div className={container}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Course discovery"
            title="Start with the subject you need."
            description="Browse course outlines, levels, tools, and lesson content from the ASCI curriculum."
          />
          <Link
            href="/courses"
            className="mb-8 inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-[#171717] underline decoration-[#D0D0CB] underline-offset-4 transition-colors hover:text-[#B74400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]/50 dark:text-white dark:decoration-[#4B5563] dark:hover:text-[#FF9B6A] sm:mb-10"
          >
            Browse all courses <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => {
            const { name: iconName, variant: courseVariant } = getCourseIconConfig(course.category)

            return (
              <article key={course.id} className={`${cardBase} flex min-h-[260px] flex-col`}>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <AppleGlassIcon name={iconName} variant={courseVariant} size="sm" />
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md border border-[#E6E6E3] bg-[#FAFAF8] px-2 py-0.5 text-[11px] font-medium text-[#4B5563] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#D1D5DB]">
                      {course.category}
                    </span>
                    <span className="font-mono text-xs text-[#667085] dark:text-[#A7B0BF]">{course.level}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold leading-6 text-[#171717] dark:text-white">{course.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">{course.description}</p>
                {course.tools?.length > 0 && (
                  <p className="mt-4 line-clamp-1 font-mono text-xs text-[#667085] dark:text-[#A7B0BF]">Tools: {course.tools.slice(0, 3).join(" · ")}</p>
                )}
                <Link
                  href={`/courses/${course.slug}`}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 text-sm font-semibold text-[#171717] transition-colors hover:text-[#B74400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]/50 dark:text-white dark:hover:text-[#FF9B6A]"
                >
                  View course <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const buildDestinations = [
  {
    title: "Practice",
    description: "Work through hands-on learning activities.",
    href: "/practice",
    iconName: "terminal" as AppleIconName,
    variant: "xcode-blue" as AppleGradientVariant,
  },
  {
    title: "Build projects",
    description: "Turn concepts into a portfolio of work.",
    href: "/build",
    iconName: "folder" as AppleIconName,
    variant: "swift-orange" as AppleGradientVariant,
  },
  {
    title: "Take on challenges",
    description: "Apply your skills to focused tasks.",
    href: "/challenges",
    iconName: "shield" as AppleIconName,
    variant: "metal-purple" as AppleGradientVariant,
  },
]

export function LandingBuildSection() {
  return (
    <section id="build" className={`${sectionBase} bg-white dark:bg-[#0B0E14]`}>
      <div className={container}>
        <SectionHeading
          eyebrow="Learn by building"
          title="Move from reading to doing."
          description="You don't learn alone. Use the practice, project, and challenge areas to apply what you are learning—not just collect course completions."
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {buildDestinations.map(({ title, description, href, iconName, variant }) => (
            <Link key={title} href={href} className={`${cardBase} flex min-h-[160px] items-start gap-4`}>
              <AppleGlassIcon name={iconName} variant={variant} size="md" className="shrink-0" />
              <div className="flex flex-1 flex-col">
                <span className="block text-lg font-semibold text-[#171717] dark:text-white">{title}</span>
                <span className="mt-1 block text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">{description}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#B74400] dark:text-[#FF9B6A]">
                  Open <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

const careerDestinations = [
  {
    title: "Resume tools",
    description: "Review and improve your resume.",
    href: "/resume",
    iconName: "file" as AppleIconName,
    variant: "swift-orange" as AppleGradientVariant,
  },
  {
    title: "Jobs",
    description: "Explore roles and career opportunities.",
    href: "/jobs",
    iconName: "briefcase" as AppleIconName,
    variant: "xcode-blue" as AppleGradientVariant,
  },
  {
    title: "Internships",
    description: "Find early-career opportunities.",
    href: "/internships",
    iconName: "graduation" as AppleIconName,
    variant: "testflight-cyan" as AppleGradientVariant,
  },
  {
    title: "Hackathons & competitions",
    description: "Discover events where you can put your skills to work.",
    href: "/opportunities",
    iconName: "trophy" as AppleIconName,
    variant: "notes-amber" as AppleGradientVariant,
  },
]

export function LandingCareerSection() {
  return (
    <section id="career" className={`${sectionBase} bg-[#FAFAF8] dark:bg-[#0D1117]`}>
      <div className={container}>
        <SectionHeading
          eyebrow="Career ecosystem"
          title="Keep your next step in view."
          description="Explore the career tools, Active Opportunity Stream, and opportunity areas available across the ASCI platform."
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {careerDestinations.map(({ title, description, href, iconName, variant }) => (
            <Link key={title} href={href} className={`${cardBase} min-h-[174px]`}>
              <div className="mb-4">
                <AppleGlassIcon name={iconName} variant={variant} size="md" />
              </div>
              <h3 className="text-base font-semibold text-[#171717] dark:text-white">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">{description}</p>
            </Link>
          ))}
        </div>
        <Link
          href="/career"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#171717] underline decoration-[#D0D0CB] underline-offset-4 transition-colors hover:text-[#B74400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]/50 dark:text-white dark:decoration-[#4B5563] dark:hover:text-[#FF9B6A]"
        >
          Visit the career hub <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}

const trustPoints = [
  {
    title: "See the curriculum",
    description: "Review course descriptions, topics, and learning materials before you choose.",
    href: "/courses",
    iconName: "book" as AppleIconName,
    variant: "safari-teal" as AppleGradientVariant,
  },
  {
    title: "Practice as you learn",
    description: "Move into dedicated practice areas to apply course concepts.",
    href: "/practice",
    iconName: "code" as AppleIconName,
    variant: "titanium-slate" as AppleGradientVariant,
  },
  {
    title: "Keep your work together",
    description: "Organize projects and learning artifacts in your portfolio.",
    href: "/portfolio",
    iconName: "folder" as AppleIconName,
    variant: "swift-orange" as AppleGradientVariant,
  },
]

export function LandingTrustSection() {
  return (
    <section id="trust" className={`${sectionBase} bg-white dark:bg-[#0B0E14]`}>
      <div className={container}>
        <SectionHeading
          eyebrow="Trust & proof"
          title="A learning experience you can inspect."
          description="Collective Engineering: 7 Modalities of Active Learning. Learn with engineers who build, not marketers who sell."
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {trustPoints.map(({ title, description, href, iconName, variant }) => (
            <Link key={title} href={href} className={`${cardBase} min-h-[160px]`}>
              <div className="mb-4">
                <AppleGlassIcon name={iconName} variant={variant} size="md" />
              </div>
              <h3 className="text-base font-semibold text-[#171717] dark:text-white">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">{description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

