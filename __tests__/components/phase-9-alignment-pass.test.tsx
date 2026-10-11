import React from "react"
import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}))
import { P1Container, P1Section, P1Button, P1SectionHeader } from "@/components/landing/phase1/shared"
import { Phase1LandingPage } from "@/components/landing/phase1/phase1-landing"
import { P1LearningPaths } from "@/components/landing/phase1/learning-paths"
import { P1Projects } from "@/components/landing/phase1/projects"
import { P1Instructors, P1Testimonials } from "@/components/landing/phase1/community-instructors-testimonials"
import { P1CourseDiscovery } from "@/components/landing/phase1/course-discovery"

describe("ASCI Academy — Phase 9: Pixel-Precision Alignment Pass", () => {
  it("P1Container enforces unified master container max-width and monotonic horizontal padding", () => {
    const html = renderToStaticMarkup(<P1Container><div>Content</div></P1Container>)
    expect(html).toContain("max-w-[1280px]")
    expect(html).toContain("xl:max-w-[1360px]")
    expect(html).toContain("px-5")
    expect(html).toContain("sm:px-6")
    expect(html).toContain("md:px-8")
    expect(html).toContain("lg:px-8")
  })

  it("Phase1LandingPage enforces overflow-x-hidden on the root viewport wrapper", () => {
    const html = renderToStaticMarkup(<Phase1LandingPage />)
    expect(html).toContain("overflow-x-hidden")
  })

  it("All grid systems across courses, projects, paths, categories, and testimonials enforce items-stretch for equal card height", () => {
    const coursesHtml = renderToStaticMarkup(<P1CourseDiscovery />)
    expect(coursesHtml).toContain("items-stretch")

    const projectsHtml = renderToStaticMarkup(<P1Projects />)
    expect(projectsHtml).toContain("items-stretch")

    const pathsHtml = renderToStaticMarkup(<P1LearningPaths />)
    expect(pathsHtml).toContain("items-stretch")

    const instructorsHtml = renderToStaticMarkup(<P1Instructors />)
    expect(instructorsHtml).toContain("items-stretch")

    const testimonialsHtml = renderToStaticMarkup(<P1Testimonials />)
    expect(testimonialsHtml).toContain("items-stretch")
  })

  it("Projects and Courses share 16:9 media ratio and line-clamp title/description slots", () => {
    const coursesHtml = renderToStaticMarkup(<P1CourseDiscovery />)
    expect(coursesHtml).toContain("aspect-[16/9]")
    expect(coursesHtml).toContain("line-clamp-2 min-h-[44px] h-[44px]")
    expect(coursesHtml).toContain("line-clamp-2 min-h-[36px] h-[36px]")

    const projectsHtml = renderToStaticMarkup(<P1Projects />)
    expect(projectsHtml).toContain("aspect-[16/9]")
    expect(projectsHtml).toContain("line-clamp-2 min-h-[44px] h-[44px]")
    expect(projectsHtml).toContain("line-clamp-2 min-h-[36px] h-[36px]")
  })

  it("P1Button enforces standardized touch target minimums (>= 36px sm, >= 44px md, >= 48px lg)", () => {
    const smBtn = renderToStaticMarkup(<P1Button size="sm">Small</P1Button>)
    expect(smBtn).toContain("min-h-[36px]")

    const mdBtn = renderToStaticMarkup(<P1Button size="md">Medium</P1Button>)
    expect(mdBtn).toContain("min-h-[44px]")

    const lgBtn = renderToStaticMarkup(<P1Button size="lg">Large</P1Button>)
    expect(lgBtn).toContain("min-h-[48px]")
  })
})
