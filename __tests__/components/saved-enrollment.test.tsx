import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

// The project uses a Node test environment. Drive real component event handlers
// with a small hook-state harness, without requiring a DOM/testing dependency.
const mocks = vi.hoisted(() => ({
  active: null as null | { values: any[]; index: number },
  persist: vi.fn(), enroll: vi.fn(), push: vi.fn(), close: vi.fn(), onSaved: vi.fn(),
  course: {
    id: "python", slug: "python", title: "Python", category: "Programming", level: "Beginner",
    description: "Learn Python", weeks: "6 Weeks", modules: 4, duration_hours: 40,
    thumbnail: "/python.png", rating: 4.5, skills: ["Python"],
    courseraData: { thumbnail: "/python.png", rating: 4.5, partner: "ASCI", skills: ["Python"], credentialType: "Course" },
  },
}))
vi.mock("react", async importOriginal => {
  const actual = await importOriginal<typeof import("react")>()
  return {
    ...actual,
    default: { ...actual.default, useEffect: () => {} },
    useState: (initial: any) => {
      const state = mocks.active!
      const index = state.index++
      if (!(index in state.values)) state.values[index] = typeof initial === "function" ? initial() : initial
      return [state.values[index], (next: any) => { state.values[index] = typeof next === "function" ? next(state.values[index]) : next }]
    },
    useRef: (initial: any) => {
      const state = mocks.active!
      const index = state.index++
      return state.values[index] ??= { current: initial }
    },
    useMemo: (factory: () => unknown) => factory(),
    useCallback: (callback: unknown) => callback,
    useEffect: () => {},
    useTransition: () => [false, (callback: () => void) => callback()],
  }
})
vi.mock("@/app/actions/courses", () => ({ enrollInCourse: mocks.persist }))
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }))
vi.mock("@/context/auth-context", () => ({ useAuth: () => ({ profile: null }) }))
vi.mock("@/context/admin-context", () => ({ useAdmin: () => ({ isAdmin: false }) }))
vi.mock("@/lib/courses-store", () => ({ useCoursesStore: () => ({ courses: [mocks.course], isLoaded: true }) }))
vi.mock("@/lib/user-learning-store", () => ({
  enrollCourse: mocks.enroll,
  useEnrollments: () => ({ enroll: mocks.enroll, isEnrolled: () => false, getEnrollment: () => null, enrollments: [], count: 0 }),
  useWishlist: () => ({ isSaved: () => false, count: 0 }),
}))
vi.mock("@/components/courses/course-editor-modal", () => ({ CourseEditorModal: () => null }))
vi.mock("@/components/axel/axel-stage", () => ({ AxelStage: () => null }))

import { EnrollModal } from "@/components/enroll-modal"
import { Courses } from "@/components/courses"
import { CareerRoleShelf } from "@/components/courses/career-role-shelf"
import { DashboardCurriculum } from "@/components/dashboard/dashboard-curriculum"

function mount(render: () => any) {
  const state = { values: [] as any[], index: 0 }
  return () => {
    state.index = 0
    mocks.active = state
    try { return render() } finally { mocks.active = null }
  }
}
function nodes(tree: any): any[] {
  if (Array.isArray(tree)) return tree.flatMap(nodes)
  if (!tree || typeof tree !== "object") return []
  return [tree, ...nodes(tree.props?.children)]
}
function text(tree: any): string {
  if (Array.isArray(tree)) return tree.map(text).join("")
  if (tree == null || typeof tree === "boolean") return ""
  return typeof tree === "object" ? text(tree.props?.children) : String(tree)
}
function button(tree: any, label: string) {
  const result = nodes(tree).find(node => node.type === "button" && text(node).includes(label))
  expect(result, `Button containing ${label}`).toBeDefined()
  return result
}
const event = { preventDefault() {}, stopPropagation() {} }

function entryPoint(kind: string) {
  if (kind === "modal") return mount(() => EnrollModal({ isOpen: true, onClose: mocks.close, courseTitle: "Python", courseSlug: "python", partnerName: "ASCI", firstLessonHref: "/courses/python/learn" }))
  if (kind === "dashboard") {
    const render = mount(() => DashboardCurriculum({ enrollments: [], onEnrollTrack: mocks.onSaved }))
    button(render(), "Browse Catalog").props.onClick()
    return render
  }
  let card: any
  if (kind === "shelf") {
    const render = mount(() => CareerRoleShelf({ track: { id: "python", title: "Python", courses: [mocks.course] } as any, onQuickEnroll: mocks.onSaved }))
    card = nodes(render()).find(node => node.type?.name === "CareerCourseCard")
  } else {
    const render = mount(() => Courses())
    nodes(render()).find(node => node.props?.title === (kind === "grid" ? "Curated Grid" : "Detailed List"))!.props.onClick()
    card = nodes(render()).find(node => node.type?.name === (kind === "grid" ? "CourseGridCard" : "CourseListCard"))
  }
  expect(card).toBeDefined()
  return mount(() => card.type({ ...card.props, onQuickEnroll: mocks.onSaved }))
}

describe.each(["modal", "grid", "list", "shelf", "dashboard"])("Saved enrollment: %s", kind => {
  beforeEach(() => { vi.clearAllMocks(); vi.useFakeTimers() })
  afterEach(() => vi.useRealTimers())

  it("waits for persistence, blocks duplicate clicks, and allows retry after rejection", async () => {
    let resolve!: (result: any) => void
    mocks.persist.mockImplementationOnce(() => new Promise(done => { resolve = done }))
    const render = entryPoint(kind)
    const trigger = button(render(), kind === "modal" ? "Start Free" : "Enroll")
    const pending = trigger.props.onClick(event)
    await trigger.props.onClick(event)
    expect(mocks.persist).toHaveBeenCalledTimes(1)
    expect(mocks.enroll).not.toHaveBeenCalled()
    expect(mocks.onSaved).not.toHaveBeenCalled()
    expect(mocks.push).not.toHaveBeenCalled()
    const saving = button(render(), "Saving")
    expect(saving.props.disabled).toBe(true)
    expect(saving.props["aria-busy"]).toBe(true)

    resolve({ success: false, dbSynced: false, error: "Please sign in to enroll." })
    await pending
    expect(mocks.enroll).not.toHaveBeenCalled()
    expect(mocks.close).not.toHaveBeenCalled()
    expect(mocks.push).not.toHaveBeenCalled()
    expect(mocks.onSaved).not.toHaveBeenCalled()
    expect(nodes(render()).some(node => node.props?.role === "alert" && text(node).includes("Please sign in"))).toBe(true)
    expect(text(render())).not.toContain("Successfully enrolled")
    expect(button(render(), "Retry enrollment").props.disabled).toBe(false)

    mocks.persist.mockResolvedValueOnce({ success: true, dbSynced: true })
    await button(render(), "Retry enrollment").props.onClick(event)
    expect(mocks.enroll).toHaveBeenCalledTimes(1)
    expect(nodes(render()).some(node => node.props?.role === "alert")).toBe(false)
    if (kind === "modal") {
      expect(mocks.push).toHaveBeenCalledWith("/courses/python/learn")
      expect(mocks.close).toHaveBeenCalledTimes(1)
    } else expect(mocks.onSaved).toHaveBeenCalledTimes(1)
  })

  it("keeps local enrollment unchanged on network errors and unsynced success responses", async () => {
    mocks.persist.mockRejectedValueOnce(new Error("network offline"))
    const render = entryPoint(kind)
    await button(render(), kind === "modal" ? "Start Free" : "Enroll").props.onClick(event)
    expect(text(render())).toContain("Check your connection and try again")
    mocks.persist.mockResolvedValueOnce({ success: true, dbSynced: false })
    await button(render(), "Retry enrollment").props.onClick(event)
    expect(mocks.enroll).not.toHaveBeenCalled()
    expect(mocks.push).not.toHaveBeenCalled()
    expect(mocks.onSaved).not.toHaveBeenCalled()
    expect(button(render(), "Retry enrollment").props.disabled).toBe(false)
  })
})
