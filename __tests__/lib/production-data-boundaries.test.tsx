import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const { createClient, memoryPosts } = vi.hoisted(() => ({ createClient: vi.fn(), memoryPosts: vi.fn() }))
vi.mock("@/utils/supabase/server", () => ({ createClient }))
vi.mock("@/lib/intelligence/posts/post-generator", () => ({ getInMemoryOpportunityPosts: memoryPosts }))
import { createOpportunityPost, getOpportunityBySlug, getOpportunityPosts } from "@/lib/intelligence/db"
import { enrollInCourse, getAllCourses } from "@/app/actions/courses"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"

function clientWith(result: unknown) {
  const query: any = { then: (resolve: (value: unknown) => unknown) => Promise.resolve(result).then(resolve) }
  for (const method of ["select", "eq", "order", "range", "maybeSingle", "insert"]) query[method] = vi.fn(() => query)
  createClient.mockResolvedValue({ from: vi.fn(() => query), auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "student" } } }) } })
  return query
}

describe("Production data boundaries", () => {
  beforeEach(() => { vi.clearAllMocks(); vi.spyOn(console, "error").mockImplementation(() => {}) })
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs() })

  it("starts with no invented career evidence and renders an honest empty state", async () => {
    vi.stubEnv("NEXT_PUBLIC_CAREER_DEMO_DATA", undefined)
    vi.resetModules()
    const { useCareerIntelligenceStore } = await import("@/lib/career-intelligence/system-store")
    const { CareerIntelligenceSystemView } = await import("@/components/career-intelligence/career-intelligence-system-view")
    const state = useCareerIntelligenceStore.getState()
    expect(state.dataMode).toBe("empty")
    for (const value of [state.jobs, state.internships, state.skills, state.resumeTimeline, state.progressHistory, state.companies]) expect(value).toEqual([])
    state.applyCourseSkillsToResume("crs-sys-design")
    expect(useCareerIntelligenceStore.getState().resumeTimeline).toEqual([])
    const html = renderToStaticMarkup(<CareerIntelligenceSystemView />)
    expect(html).toContain("Your career insights are not available yet")
    expect(html).not.toContain("82/100")
    expect(html).not.toContain("Google India")
  })

  it.each([{ data: null, error: { message: "offline" } }, { data: null, error: null }])("does not substitute marketplace fixtures for missing database opportunities", async result => {
    clientWith(result)
    expect(await getOpportunityBySlug("acme-labs-ai-engineer-intern")).toBeNull()
  })

  it.each([{ data: [], count: 0, error: null }, { data: null, error: { message: "offline" } }])("never fills an empty or failed post query from process memory", async result => {
    clientWith(result)
    expect(await getOpportunityPosts()).toEqual({ posts: [], total: 0 })
    expect(memoryPosts).not.toHaveBeenCalled()
  })

  const post = { opportunity_id: "opportunity", author_id: null, post_type: "new_opportunity" as const, title: "New opening", content: "Details", is_pinned: false, likes_count: 0 }
  it("reports a rejected insert as failure without returning an unsaved post", async () => {
    clientWith({ error: { message: "insert denied" } })
    expect(await createOpportunityPost(post)).toEqual({ success: false, error: "insert denied" })
  })
  it("reports connection exceptions as write failures", async () => {
    createClient.mockRejectedValue(new Error("offline"))
    expect(await createOpportunityPost(post)).toMatchObject({ success: false })
  })
  it("returns success after an accepted insert", async () => {
    clientWith({ error: null })
    expect(await createOpportunityPost(post)).toMatchObject({ success: true, post: { title: post.title } })
  })
  it("preserves actual bundled learning content when the course database is unavailable", async () => {
    clientWith({ data: null, error: { message: "offline" } })
    const courses = await getAllCourses()
    expect(courses).toHaveLength(CURRICULUM_COURSES.length)
    expect(courses[0].slug).toBe(CURRICULUM_COURSES[0].slug)
  })
  it("does not claim enrollment was saved after insert failure", async () => {
    clientWith({ error: { message: "insert denied" } })
    expect(await enrollInCourse("12345678-1234-1234-1234-123456789abc")).toMatchObject({ success: false, dbSynced: false })
  })
  it("does not claim enrollment was saved when the course cannot be resolved", async () => {
    clientWith({ data: null, error: null })
    expect(await enrollInCourse("missing-course")).toMatchObject({ success: false, dbSynced: false })
  })
})
