import React, { type ReactElement } from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import type { CurriculumCourse } from "@/lib/curriculum-data"

interface HookState {
  values: unknown[]
  index: number
  effects: Array<() => void | (() => void)>
}

// Exercise the real component and useSavedEnrollment handlers in the repo's Node
// environment. Keep hook state across renders without installing a DOM dependency.
const mocks = vi.hoisted(() => ({
  active: null as HookState | null,
  persist: vi.fn(), enroll: vi.fn(), push: vi.fn(), readStorage: vi.fn(), copy: vi.fn(),
}))
vi.mock("react", async importOriginal => {
  const actual = await importOriginal<typeof import("react")>()
  return {
    ...actual,
    useState: (initial: unknown) => {
      const state = mocks.active!
      const index = state.index++
      if (!(index in state.values)) state.values[index] = typeof initial === "function" ? initial() : initial
      return [state.values[index], (next: unknown) => { state.values[index] = typeof next === "function" ? next(state.values[index]) : next }]
    },
    useRef: (initial: unknown) => {
      const state = mocks.active!
      const index = state.index++
      return state.values[index] ??= { current: initial }
    },
    useEffect: (effect: () => void | (() => void)) => {
      const state = mocks.active!
      const index = state.index++
      if (!(index in state.values)) {
        state.values[index] = true
        state.effects.push(effect)
      }
    },
  }
})
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }))
vi.mock("@/app/actions/courses", () => ({ enrollInCourse: mocks.persist }))
vi.mock("@/lib/user-learning-store", () => ({
  enrollCourse: mocks.enroll,
  // A browser enrollment from an older session must not bypass server confirmation.
  useEnrollments: () => ({ enroll: mocks.enroll, enrollments: [{ id: "python", slug: "python" }] }),
}))
vi.mock("@/components/cards/course-card", () => ({ detectTechIcon: () => "python" }))
vi.mock("@/components/ui/brand-icon", () => ({ BrandIcon: () => null }))
vi.mock("@/components/learn/curriculum-section", () => ({ CurriculumSection: () => null }))
vi.mock("@/components/learn/career-connection", () => ({ CareerConnection: () => null }))

import { CourseDetailView } from "@/components/learn/course-detail-view"

const course: CurriculumCourse = {
  id: "python", slug: "python", title: "Python foundations", category: "Programming", level: "Beginner",
  description: "Learn Python basics.", weeks: "Self-paced", duration_hours: 0, lessons: 999,
  projects: 0, certificate: "", is_premium: false, tools: ["Python"],
  modules: [{
    id: "basics", title: "Python basics", sequence_order: 1,
    lessons: ["one", "two", "three"].map((id, index) => ({ id, title: `Lesson ${id}`, sequence_order: index, content_type: "text", content: "Read the lesson.", description: "A lesson", xp_reward: 0 })),
  }],
}

function mount(value = course) {
  const state: HookState = { values: [], index: 0, effects: [] }
  function render(): ReactElement {
    state.index = 0
    mocks.active = state
    let tree: ReactElement
    try { tree = CourseDetailView({ course: value }) } finally { mocks.active = null }
    if (state.effects.length) {
      const pendingEffects = state.effects.splice(0)
      pendingEffects.forEach(effect => effect())
      return render()
    }
    return tree
  }
  return render
}

function nodes(tree: unknown): ReactElement<Record<string, unknown>>[] {
  if (Array.isArray(tree)) return tree.flatMap(nodes)
  if (!React.isValidElement<Record<string, unknown>>(tree)) return []
  return [tree, ...nodes(tree.props.children)]
}

function text(tree: unknown): string {
  if (Array.isArray(tree)) return tree.map(text).join("")
  if (tree === null || tree === undefined || typeof tree === "boolean") return ""
  if (React.isValidElement<Record<string, unknown>>(tree)) return text(tree.props.children)
  return typeof tree === "object" ? "" : String(tree)
}

function button(tree: unknown, label: string) {
  const target = nodes(tree).find(node => node.type === "button" && (text(node).includes(label) || node.props["aria-label"] === label))
  expect(target, `button ${label}`).toBeDefined()
  return target!
}
async function click(target: ReactElement<Record<string, unknown>>) {
  const handler = target.props.onClick as () => void | Promise<void>
  await handler()
}

beforeEach(() => {
  vi.resetAllMocks()
  mocks.readStorage.mockReturnValue(null)
  mocks.enroll.mockReturnValue({ success: true })
  vi.stubGlobal("window", {
    localStorage: { getItem: mocks.readStorage },
    addEventListener: vi.fn(), removeEventListener: vi.fn(),
    location: { href: "https://academy.test/courses/python" },
  })
  vi.stubGlobal("navigator", { clipboard: { writeText: mocks.copy } })
})
afterEach(() => vi.unstubAllGlobals())

describe("course enrollment persistence", () => {
  it("waits for confirmation, blocks duplicate clicks, and succeeds after a rejected enrollment is retried", async () => {
    let resolve!: (value: { success: boolean; dbSynced: boolean; error?: string }) => void
    mocks.persist.mockImplementationOnce(() => new Promise(done => { resolve = done }))
    const render = mount()
    const trigger = button(render(), "Enroll in course")
    const pending = click(trigger)
    await click(trigger)
    expect(mocks.persist).toHaveBeenCalledExactlyOnceWith("python")
    expect(mocks.enroll).not.toHaveBeenCalled()
    expect(mocks.push).not.toHaveBeenCalled()
    expect(button(render(), "Saving enrollment").props).toMatchObject({ disabled: true, "aria-busy": true })

    resolve({ success: false, dbSynced: false, error: "Please sign in to enroll." })
    await pending
    expect(mocks.enroll).not.toHaveBeenCalled()
    expect(mocks.push).not.toHaveBeenCalled()
    expect(nodes(render()).some(node => node.props.role === "alert" && text(node).includes("Please sign in"))).toBe(true)
    expect(text(render())).not.toContain("Enrollment saved to your account")
    expect(button(render(), "Retry enrollment").props.disabled).toBe(false)
    expect(nodes(render()).some(node => node.props.href === "/courses/python/learn/basics/one" && text(node).includes("without enrolling"))).toBe(true)

    mocks.persist.mockResolvedValueOnce({ success: true, dbSynced: true })
    await click(button(render(), "Retry enrollment"))
    expect(mocks.enroll).toHaveBeenCalledOnce()
    expect(mocks.enroll.mock.calls[0][0]).toMatchObject({ totalLessons: 3, modules: 1, progressPercent: 0 })
    expect(mocks.push).toHaveBeenCalledExactlyOnceWith("/courses/python/learn/basics/one")
    expect(text(render())).toContain("Enrollment saved to your account")
    expect(nodes(render()).some(node => node.props.role === "alert")).toBe(false)
  })

  it.each(["network", "unsynced"])("does not save locally or navigate after %s failure", async failure => {
    if (failure === "network") mocks.persist.mockRejectedValueOnce(new Error("offline"))
    else mocks.persist.mockResolvedValueOnce({ success: true, dbSynced: false })
    const render = mount()
    await click(button(render(), "Enroll in course"))
    expect(mocks.enroll).not.toHaveBeenCalled()
    expect(mocks.push).not.toHaveBeenCalled()
    expect(button(render(), "Retry enrollment").props.disabled).toBe(false)
  })

  it("resumes the first genuinely unchecked browser lesson without treating browser records as account verification", async () => {
    mocks.readStorage.mockReturnValue(JSON.stringify(["ONE", "one", "unrelated"]))
    mocks.persist.mockResolvedValueOnce({ success: true, dbSynced: true })
    const render = mount()
    expect(text(render())).toContain("Browser-only progress")
    expect(text(render())).toContain("1 of 3 lessons marked complete")
    expect(text(render())).toContain("Not verified account completion")
    expect(text(render())).not.toContain("Enrollment saved to your account")
    await click(button(render(), "Enroll & continue"))
    expect(mocks.persist).toHaveBeenCalledExactlyOnceWith("python")
    expect(mocks.push).toHaveBeenCalledExactlyOnceWith("/courses/python/learn/basics/two")
    expect(mocks.enroll.mock.calls[0][0]).toMatchObject({ totalLessons: 3, lessonsCompleted: 1, progressPercent: 33 })
  })

  it("allows reviewing all-complete browser lessons while clearly qualifying completion", () => {
    mocks.readStorage.mockReturnValue(JSON.stringify(["one", "two", "three"]))
    const html = text(mount()())
    expect(html).toContain("Completed in this browser")
    expect(html).toContain("Review lessons without enrolling")
    expect(html).not.toContain("Enrollment saved to your account")
  })

  it.each([null, "invalid json", '{"lesson":"one"}'])("does not seed completions when storage is %s", storage => {
    mocks.readStorage.mockReturnValue(storage)
    const tree = mount()()
    expect(text(tree)).toContain("0 of 3 lessons marked complete")
    expect(nodes(tree).find(node => node.props.role === "progressbar")?.props["aria-valuenow"]).toBe(0)
  })

  it("derives counts from published lessons, handles empty catalogs, and does not invent projects or faculty", async () => {
    const emptyCourse = { ...course, modules: [], projects: undefined } as unknown as CurriculumCourse
    const render = mount(emptyCourse)
    expect(text(render())).toContain("0 published lessons")
    expect(text(render())).toContain("Not specified")
    expect(text(render())).toContain("ASCI curriculum team")
    expect(text(render())).not.toMatch(/999|12 Lessons|2 Projects|Marcus Vance|Industry Accredited|Verified Certificate on Completion/)
    expect(button(render(), "No lessons published").props.disabled).toBe(true)
    await click(button(render(), "No lessons published"))
    expect(mocks.persist).not.toHaveBeenCalled()
    expect(mocks.enroll).not.toHaveBeenCalled()
    expect(nodes(render()).some(node => node.props.href === "/tutorials")).toBe(true)
    expect(text(mount()())).toContain("0 Projects")
  })
})

describe("course link clipboard feedback", () => {
  it("announces success only after the clipboard write resolves, with a retry after failure", async () => {
    let reject!: (error: Error) => void
    mocks.copy.mockImplementationOnce(() => new Promise((_resolve, fail) => { reject = fail }))
    const render = mount()
    const pending = click(button(render(), "Copy course link"))
    expect(text(render())).toContain("Copying link")
    expect(text(render())).not.toContain("Link copied.")
    expect(button(render(), "Copy course link").props.disabled).toBe(true)
    reject(new Error("Clipboard permission denied"))
    await pending
    expect(text(render())).toContain("Couldn’t copy the link")
    expect(text(render())).not.toContain("Link copied.")

    mocks.copy.mockResolvedValueOnce(undefined)
    await click(button(render(), "Copy course link"))
    expect(mocks.copy).toHaveBeenLastCalledWith("https://academy.test/courses/python")
    expect(text(render())).toContain("Link copied.")
    expect(text(render())).not.toContain("Couldn’t copy the link")
  })

  it("reports unavailable clipboard support without claiming a copy", async () => {
    vi.stubGlobal("navigator", {})
    const render = mount()
    await click(button(render(), "Copy course link"))
    expect(text(render())).toContain("Couldn’t copy the link")
    expect(text(render())).not.toContain("Link copied.")
  })
})
