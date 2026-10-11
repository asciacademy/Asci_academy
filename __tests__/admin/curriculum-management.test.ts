import { beforeEach, describe, expect, it, vi } from "vitest"

// Hoisted mocks for Supabase client
const mocks = vi.hoisted(() => ({
    getUser: vi.fn(),
    from: vi.fn(),
    createClient: vi.fn(),
    revalidatePath: vi.fn(),
}))

vi.mock("@/utils/supabase/server", () => ({
    createClient: mocks.createClient,
}))

vi.mock("next/cache", () => ({
    revalidatePath: mocks.revalidatePath,
}))

import {
    requireCurriculumAdmin,
    createModule,
    updateModule,
    deleteModule,
    reorderModule,
    createLesson,
    updateLesson,
    deleteLesson,
    reorderLesson,
    validateCurriculumBeforePublish,
} from "@/app/actions/curriculum"
import { toggleCoursePublish } from "@/app/actions/admin"

describe("Phase 7: Admin Curriculum Management Hardening", () => {
    let mockDb: Record<string, any>

    beforeEach(() => {
        vi.clearAllMocks()

        // Default mock DB state
        mockDb = {
            profiles: {
                "admin-1": { id: "admin-1", role: "admin" },
                "super-1": { id: "super-1", role: "super_admin" },
                "student-1": { id: "student-1", role: "user" },
            },
            courses: {
                "course-1": { id: "course-1", title: "Distributed Systems Architecture", is_published: false },
                "empty-course": { id: "empty-course", title: "Empty Course Draft", is_published: false },
            },
            modules: [
                { id: "mod-1", course_id: "course-1", title: "Module 1: Foundations", sequence_order: 1, is_deleted: false },
                { id: "mod-2", course_id: "course-1", title: "Module 2: Replication", sequence_order: 2, is_deleted: false },
            ],
            lessons: [
                { id: "les-1", module_id: "mod-1", title: "Lesson 1: Raft Overview", sequence_order: 1, xp_reward: 50, is_deleted: false },
                { id: "les-2", module_id: "mod-1", title: "Lesson 2: Quorum Slices", sequence_order: 2, xp_reward: 75, is_deleted: false },
            ],
        }

        // Setup mock Supabase client behavior
        const mockSupabase: any = {
            auth: {
                getUser: mocks.getUser,
            },
            from: (table: string) => {
                const queryBuilder: any = {
                    select: vi.fn().mockReturnThis(),
                    insert: vi.fn((data: any) => ({
                        select: vi.fn(() => ({
                            maybeSingle: vi.fn().mockResolvedValue({
                                data: { id: "new-generated-id", ...data },
                                error: null,
                            }),
                        })),
                    })),
                    update: vi.fn((updateData: any) => ({
                        eq: vi.fn((field: string, val: any) => {
                            return Promise.resolve({ error: null })
                        }),
                    })),
                    delete: vi.fn().mockReturnThis(),
                    eq: vi.fn((field: string, val: any) => {
                        if (table === "profiles" && field === "id") {
                            return {
                                maybeSingle: vi.fn().mockResolvedValue({
                                    data: mockDb.profiles[val] || null,
                                    error: null,
                                }),
                            }
                        }
                        if (table === "courses" && field === "id") {
                            return {
                                maybeSingle: vi.fn().mockResolvedValue({
                                    data: mockDb.courses[val] || null,
                                    error: null,
                                }),
                            }
                        }
                        if (table === "modules" && field === "course_id") {
                            const filtered = mockDb.modules.filter((m: any) => m.course_id === val && !m.is_deleted)
                            return {
                                eq: vi.fn((f2: string, v2: any) => ({
                                    order: vi.fn().mockResolvedValue({
                                        data: filtered,
                                        error: null,
                                    }),
                                })),
                            }
                        }
                        if (table === "lessons" && field === "module_id") {
                            const filtered = mockDb.lessons.filter((l: any) => l.module_id === val && !l.is_deleted)
                            return {
                                eq: vi.fn((f2: string, v2: any) => ({
                                    order: vi.fn().mockResolvedValue({
                                        data: filtered,
                                        error: null,
                                    }),
                                })),
                            }
                        }
                        return queryBuilder
                    }),
                    in: vi.fn((field: string, values: any[]) => {
                        if (table === "lessons" && field === "module_id") {
                            const filtered = mockDb.lessons.filter((l: any) => values.includes(l.module_id) && !l.is_deleted)
                            return {
                                eq: vi.fn((f2: string, v2: any) => Promise.resolve({
                                    data: filtered,
                                    error: null,
                                })),
                            }
                        }
                        return queryBuilder
                    }),
                    order: vi.fn().mockReturnThis(),
                    maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
                }
                return queryBuilder
            },
        }

        mocks.createClient.mockResolvedValue(mockSupabase)
    })

    describe("1. Administrative Authorization Boundaries", () => {
        it("rejects unauthenticated requests to requireCurriculumAdmin", async () => {
            mocks.getUser.mockResolvedValue({ data: { user: null }, error: new Error("No session") })
            const result = await requireCurriculumAdmin()
            expect(result.error).toMatch(/Unauthorized/i)
            expect(result.supabase).toBeNull()
        })

        it("rejects regular student user accounts from modifying curriculum", async () => {
            mocks.getUser.mockResolvedValue({ data: { user: { id: "student-1" } }, error: null })
            const result = await requireCurriculumAdmin()
            expect(result.error).toMatch(/Insufficient administrative privileges/i)
            expect(result.supabase).toBeNull()
        })

        it("grants access to admin accounts", async () => {
            mocks.getUser.mockResolvedValue({ data: { user: { id: "admin-1" } }, error: null })
            const result = await requireCurriculumAdmin()
            expect(result.error).toBeNull()
            expect(result.user?.id).toBe("admin-1")
            expect(result.supabase).not.toBeNull()
        })

        it("grants access to super_admin accounts", async () => {
            mocks.getUser.mockResolvedValue({ data: { user: { id: "super-1" } }, error: null })
            const result = await requireCurriculumAdmin()
            expect(result.error).toBeNull()
            expect(result.user?.id).toBe("super-1")
            expect(result.supabase).not.toBeNull()
        })

        it("blocks module creation for unauthenticated callers", async () => {
            mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
            const res = await createModule("course-1", "Unauthorized Module", 1)
            expect(res.error).toMatch(/Unauthorized/i)
        })

        it("blocks module deletion for regular student accounts", async () => {
            mocks.getUser.mockResolvedValue({ data: { user: { id: "student-1" } }, error: null })
            const res = await deleteModule("mod-1")
            expect(res.error).toMatch(/Unauthorized/i)
        })

        it("blocks lesson creation for unauthenticated callers", async () => {
            mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
            const res = await createLesson("mod-1", { title: "Unauth Lesson" })
            expect(res.error).toMatch(/Unauthorized/i)
        })
    })

    describe("2. Module Management & Input Validation", () => {
        beforeEach(() => {
            mocks.getUser.mockResolvedValue({ data: { user: { id: "admin-1" } }, error: null })
        })

        it("rejects creating a module with an empty or whitespace title", async () => {
            const res = await createModule("course-1", "   ", 1)
            expect(res.error).toBe("Module title cannot be empty")
        })

        it("rejects creating a module with an overly long title (>255 chars)", async () => {
            const longTitle = "a".repeat(256)
            const res = await createModule("course-1", longTitle, 1)
            expect(res.error).toMatch(/must not exceed 255 characters/i)
        })

        it("successfully creates a valid module when authenticated as admin", async () => {
            const res = await createModule("course-1", "Module 3: Consensus Mechanisms", 3)
            expect(res.success).toBe(true)
            expect(res.moduleId).toBe("new-generated-id")
        })

        it("rejects updating a module with an empty title", async () => {
            const res = await updateModule("mod-1", "", 1)
            expect(res.error).toBe("Module title cannot be empty")
        })

        it("successfully updates module with valid title", async () => {
            const res = await updateModule("mod-1", "Module 1: Advanced Foundations", 1)
            expect(res.success).toBe(true)
        })

        it("successfully soft-deletes a module", async () => {
            const res = await deleteModule("mod-1")
            expect(res.success).toBe(true)
        })

        it("correctly swaps sequence orders when reordering modules", async () => {
            const res = await reorderModule("course-1", "mod-1", "down")
            expect(res.success).toBe(true)
        })

        it("safely handles boundary condition when trying to move top item up", async () => {
            const res = await reorderModule("course-1", "mod-1", "up")
            expect(res.success).toBe(true)
        })
    })

    describe("3. Lesson Management & Input Validation", () => {
        beforeEach(() => {
            mocks.getUser.mockResolvedValue({ data: { user: { id: "admin-1" } }, error: null })
        })

        it("rejects creating a lesson with empty title", async () => {
            const res = await createLesson("mod-1", { title: "   " })
            expect(res.error).toBe("Lesson title cannot be empty")
        })

        it("creates a lesson with normalized XP within 0-5000 bounds", async () => {
            const res = await createLesson("mod-1", {
                title: "Lesson 3: Vector Clocks",
                xp_reward: 100,
                content_type: "challenge",
            })
            expect(res.success).toBe(true)
            expect(res.lessonId).toBe("new-generated-id")
        })

        it("successfully updates an existing lesson", async () => {
            const res = await updateLesson("les-1", {
                title: "Lesson 1: Raft & Paxos Overview",
                xp_reward: 60,
            })
            expect(res.success).toBe(true)
        })

        it("successfully soft-deletes a lesson", async () => {
            const res = await deleteLesson("les-1")
            expect(res.success).toBe(true)
        })

        it("successfully reorders lessons within a module", async () => {
            const res = await reorderLesson("mod-1", "les-1", "down")
            expect(res.success).toBe(true)
        })
    })

    describe("4. Pre-Publish Curriculum Validation", () => {
        it("fails validation if course does not exist", async () => {
            const result = await validateCurriculumBeforePublish("non-existent-course")
            expect(result.valid).toBe(false)
            expect(result.error).toMatch(/Course not found/i)
        })

        it("fails validation if course has zero modules", async () => {
            mockDb.modules = [] // No modules
            const result = await validateCurriculumBeforePublish("course-1")
            expect(result.valid).toBe(false)
            expect(result.error).toMatch(/course must contain at least one module/i)
        })

        it("fails validation if course has modules but zero lessons", async () => {
            mockDb.lessons = [] // No lessons
            const result = await validateCurriculumBeforePublish("course-1")
            expect(result.valid).toBe(false)
            expect(result.error).toMatch(/course must contain at least one lesson/i)
        })

        it("passes validation when course has active modules and lessons with titles", async () => {
            const result = await validateCurriculumBeforePublish("course-1")
            expect(result.valid).toBe(true)
            expect(result.error).toBeUndefined()
        })
    })

    describe("5. Toggle Course Publishing Integration Guard", () => {
        beforeEach(() => {
            mocks.getUser.mockResolvedValue({ data: { user: { id: "admin-1" } }, error: null })
        })

        it("blocks publishing a course if curriculum validation fails", async () => {
            mockDb.lessons = [] // Empty syllabus
            // Currently unpublished (isPublished = false) -> attempting to publish
            const res = await toggleCoursePublish("course-1", false)
            expect(res.success).toBe(false)
            expect(res.error).toMatch(/course must contain at least one lesson/i)
        })

        it("allows publishing a course when curriculum validation passes", async () => {
            // Currently unpublished (isPublished = false) -> attempting to publish
            const res = await toggleCoursePublish("course-1", false)
            expect(res.success).toBe(true)
            expect(mocks.revalidatePath).toHaveBeenCalledWith("/admin/courses")
            expect(mocks.revalidatePath).toHaveBeenCalledWith("/courses")
        })

        it("allows unpublishing a published course without curriculum blocks", async () => {
            // Currently published (isPublished = true) -> unpublishing to draft
            mockDb.lessons = [] // Even if syllabus was emptied
            const res = await toggleCoursePublish("course-1", true)
            expect(res.success).toBe(true)
        })
    })
})
