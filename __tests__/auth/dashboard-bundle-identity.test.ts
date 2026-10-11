import { beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => ({ getUser: vi.fn(), from: vi.fn(), filters: vi.fn() }))
vi.mock("@/utils/supabase/server", () => ({
  createClient: async () => ({ auth: { getUser: mocks.getUser }, from: mocks.from }),
}))
vi.mock("@/lib/curriculum-data", () => ({ CURRICULUM_COURSES: [] }))
vi.mock("@/lib/gamification", () => ({
  BADGES_REGISTRY: [],
  calculateLevel: () => ({ level: 1, currentLevelXp: 0, progressPercent: 0 }),
  calculateRank: () => ({ title: "Recruit" }),
}))

import { getDashboardBundle } from "@/app/actions/user"

const caller = { id: "verified-caller", email: "caller@example.test", user_metadata: { full_name: "Verified Caller" } }
const spoofed = { id: "another-user", email: "victim@example.test", user_metadata: { full_name: "Victim" } }

beforeEach(() => {
  vi.resetAllMocks()
  mocks.getUser.mockResolvedValue({ data: { user: caller }, error: null })
  mocks.from.mockImplementation((table: string) => {
    const result = { data: table === "profiles" ? null : [], error: null }
    const query: any = {
      select: () => query,
      eq: (column: string, value: unknown) => {
        mocks.filters(table, column, value)
        return query
      },
      order: () => query,
      limit: () => query,
      maybeSingle: async () => result,
      then: (resolve: (value: unknown) => unknown) => Promise.resolve(result).then(resolve),
    }
    return query
  })
})

describe("dashboard bundle caller identity", () => {
  it("ignores a spoofed identity and scopes every private query to the verified caller", async () => {
    const bundle = await getDashboardBundle(spoofed)
    expect(mocks.getUser).toHaveBeenCalledOnce()
    expect(mocks.filters).toHaveBeenCalledWith("profiles", "id", caller.id)
    expect(mocks.filters).toHaveBeenCalledWith("enrollments", "user_id", caller.id)
    expect(mocks.filters).toHaveBeenCalledWith("lesson_progress", "user_id", caller.id)
    expect(mocks.filters.mock.calls.some(([, , value]) => value === spoofed.id)).toBe(false)
    expect(bundle?.profile).toMatchObject({ id: caller.id, email: caller.email, name: "Verified Caller" })
  })

  it("rejects spoofed identity when there is no authenticated caller, before querying data", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
    expect(await getDashboardBundle(spoofed)).toBeNull()
    expect(mocks.getUser).toHaveBeenCalledOnce()
    expect(mocks.from).not.toHaveBeenCalled()
  })

  it("fails closed on authentication errors even with returned user data", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: caller }, error: new Error("Invalid token") })
    expect(await getDashboardBundle(spoofed)).toBeNull()
    expect(mocks.from).not.toHaveBeenCalled()
  })

  it("does not read private data when authentication throws", async () => {
    mocks.getUser.mockRejectedValue(new Error("Authentication unavailable"))
    await expect(getDashboardBundle(spoofed)).rejects.toThrow("Authentication unavailable")
    expect(mocks.from).not.toHaveBeenCalled()
  })

  it("continues supporting callers that omit the legacy argument", async () => {
    expect((await getDashboardBundle())?.profile.id).toBe(caller.id)
    expect(mocks.getUser).toHaveBeenCalledOnce()
  })
})
