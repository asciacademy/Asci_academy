"use server"

import { createClient } from "@/utils/supabase/server"

// ==========================================
// ADMIN AUTHORIZATION GUARD
// ==========================================

export async function requireCurriculumAdmin() {
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
        return { error: "Unauthorized: Not authenticated", user: null, supabase: null }
    }

    const { data: profile, error: profileErr } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle()

    if (profileErr || !profile || (profile.role !== "admin" && profile.role !== "super_admin")) {
        return { error: "Unauthorized: Insufficient administrative privileges", user, supabase: null }
    }

    return { error: null, user, supabase }
}

// ==========================================
// PRE-PUBLISH VALIDATION
// ==========================================

export async function validateCurriculumBeforePublish(courseId: string): Promise<{ valid: boolean; error?: string }> {
    if (!courseId || typeof courseId !== "string") {
        return { valid: false, error: "Course ID is required." }
    }

    const supabase = await createClient()

    // 1. Course Existence Check
    const { data: course, error: courseErr } = await supabase
        .from("courses")
        .select("id, title")
        .eq("id", courseId)
        .maybeSingle()

    if (courseErr || !course) {
        return { valid: false, error: "Course not found." }
    }

    // 2. Active Modules Check
    const { data: modules, error: modErr } = await supabase
        .from("modules")
        .select("id, title")
        .eq("course_id", courseId)
        .eq("is_deleted", false)
        .order("sequence_order", { ascending: true })

    if (modErr) {
        return { valid: false, error: "Failed to verify course modules." }
    }

    if (!modules || modules.length === 0) {
        return { valid: false, error: "Cannot publish course: course must contain at least one module." }
    }

    // 3. Active Lessons Check
    const moduleIds = modules.map(m => m.id)
    const { data: lessons, error: lessonErr } = await supabase
        .from("lessons")
        .select("id, title, module_id")
        .in("module_id", moduleIds)
        .eq("is_deleted", false)

    if (lessonErr) {
        return { valid: false, error: "Failed to verify course lessons." }
    }

    if (!lessons || lessons.length === 0) {
        return { valid: false, error: "Cannot publish course: course must contain at least one lesson." }
    }

    // 4. Ensure at least one lesson has a non-empty title
    const hasValidLesson = lessons.some(l => l.title && l.title.trim().length > 0)
    if (!hasValidLesson) {
        return { valid: false, error: "Cannot publish course: at least one lesson must have a valid title." }
    }

    return { valid: true }
}

// ==========================================
// ADMIN MODULE MANAGEMENT
// ==========================================

export async function createModule(courseId: string, title: string, sequenceOrder: number) {
    const auth = await requireCurriculumAdmin()
    if (auth.error || !auth.supabase) return { error: auth.error || "Unauthorized" }
    const supabase = auth.supabase

    const trimmedTitle = (title || "").trim()
    if (!trimmedTitle) {
        return { error: "Module title cannot be empty" }
    }
    if (trimmedTitle.length > 255) {
        return { error: "Module title must not exceed 255 characters" }
    }

    if (!courseId || typeof courseId !== "string") {
        return { error: "Valid course ID is required" }
    }

    const order = Math.max(1, Number(sequenceOrder) || 1)

    const { data, error } = await supabase
        .from('modules')
        .insert({
            course_id: courseId,
            title: trimmedTitle,
            sequence_order: order,
            is_deleted: false
        })
        .select('id')
        .maybeSingle()

    if (error || !data) {
        console.error("Error creating module:", error)
        return { error: error?.message || "Failed to create module" }
    }

    return { success: true, moduleId: data.id }
}

export async function updateModule(moduleId: string, title: string, sequenceOrder: number) {
    const auth = await requireCurriculumAdmin()
    if (auth.error || !auth.supabase) return { error: auth.error || "Unauthorized" }
    const supabase = auth.supabase

    if (!moduleId || typeof moduleId !== "string") {
        return { error: "Valid module ID is required" }
    }

    const trimmedTitle = (title || "").trim()
    if (!trimmedTitle) {
        return { error: "Module title cannot be empty" }
    }
    if (trimmedTitle.length > 255) {
        return { error: "Module title must not exceed 255 characters" }
    }

    const order = Math.max(1, Number(sequenceOrder) || 1)

    const { error } = await supabase
        .from('modules')
        .update({ title: trimmedTitle, sequence_order: order, updated_at: new Date().toISOString() })
        .eq('id', moduleId)

    if (error) {
        console.error("Error updating module:", error)
        return { error: error.message }
    }

    return { success: true }
}

export async function deleteModule(moduleId: string) {
    const auth = await requireCurriculumAdmin()
    if (auth.error || !auth.supabase) return { error: auth.error || "Unauthorized" }
    const supabase = auth.supabase

    if (!moduleId || typeof moduleId !== "string") {
        return { error: "Valid module ID is required" }
    }

    // Soft delete module
    const { error } = await supabase
        .from('modules')
        .update({ is_deleted: true, updated_at: new Date().toISOString() })
        .eq('id', moduleId)

    if (error) {
        console.error("Error deleting module:", error)
        return { error: error.message }
    }

    return { success: true }
}

export async function reorderModule(courseId: string, moduleId: string, direction: "up" | "down") {
    const auth = await requireCurriculumAdmin()
    if (auth.error || !auth.supabase) return { error: auth.error || "Unauthorized" }
    const supabase = auth.supabase

    if (!courseId || !moduleId || (direction !== "up" && direction !== "down")) {
        return { error: "Invalid parameters for reordering modules" }
    }

    // Fetch all active modules for the course
    const { data: modules, error: fetchErr } = await supabase
        .from('modules')
        .select('id, sequence_order')
        .eq('course_id', courseId)
        .eq('is_deleted', false)
        .order('sequence_order', { ascending: true });

    if (fetchErr || !modules) return { error: fetchErr?.message || "Error fetching modules" };

    const currentIndex = modules.findIndex((m: any) => m.id === moduleId);
    if (currentIndex === -1) return { error: "Module not found" };

    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= modules.length) return { success: true }; // Can't move further

    // Swap sequence orders
    const currentMod = modules[currentIndex];
    const targetMod = modules[targetIndex];

    const { error: updateErr1 } = await supabase.from('modules').update({ sequence_order: targetMod.sequence_order }).eq('id', currentMod.id);
    const { error: updateErr2 } = await supabase.from('modules').update({ sequence_order: currentMod.sequence_order }).eq('id', targetMod.id);

    if (updateErr1 || updateErr2) return { error: "Failed to reorder modules" };
    return { success: true };
}

// ==========================================
// ADMIN LESSON MANAGEMENT
// ==========================================

export async function createLesson(moduleId: string, payload: any) {
    const auth = await requireCurriculumAdmin()
    if (auth.error || !auth.supabase) return { error: auth.error || "Unauthorized" }
    const supabase = auth.supabase

    if (!moduleId || typeof moduleId !== "string") {
        return { error: "Valid module ID is required" }
    }

    const title = (payload?.title || "New Lesson").trim()
    if (!title) {
        return { error: "Lesson title cannot be empty" }
    }

    const rawXp = Number(payload?.xp_reward)
    const xp_reward = isNaN(rawXp) ? 0 : Math.max(0, Math.min(5000, rawXp))
    const rawOrder = Number(payload?.sequence_order)
    const sequence_order = isNaN(rawOrder) ? 1 : Math.max(1, rawOrder)

    const allowedTypes = ["text", "challenge", "interactive", "video", "project"]
    const content_type = allowedTypes.includes(payload?.content_type) ? payload.content_type : "text"

    const { data, error } = await supabase
        .from('lessons')
        .insert({
            module_id: moduleId,
            title,
            description: payload?.description || "",
            content: payload?.content || "",
            content_type,
            sequence_order,
            xp_reward,
            challenge_data: payload?.challenge_data || null,
            is_deleted: false
        })
        .select('id')
        .maybeSingle()

    if (error || !data) {
        console.error("Error creating lesson:", error)
        return { error: error?.message || "Failed to create lesson" }
    }

    return { success: true, lessonId: data.id }
}

export async function updateLesson(lessonId: string, payload: any) {
    const auth = await requireCurriculumAdmin()
    if (auth.error || !auth.supabase) return { error: auth.error || "Unauthorized" }
    const supabase = auth.supabase

    if (!lessonId || typeof lessonId !== "string") {
        return { error: "Valid lesson ID is required" }
    }

    const sanitizedPayload: Record<string, any> = {
        updated_at: new Date().toISOString()
    }

    if (payload.title !== undefined) {
        const title = String(payload.title).trim()
        if (!title) {
            return { error: "Lesson title cannot be empty" }
        }
        sanitizedPayload.title = title
    }

    if (payload.xp_reward !== undefined) {
        const rawXp = Number(payload.xp_reward)
        sanitizedPayload.xp_reward = isNaN(rawXp) ? 0 : Math.max(0, Math.min(5000, rawXp))
    }

    if (payload.sequence_order !== undefined) {
        const rawOrder = Number(payload.sequence_order)
        sanitizedPayload.sequence_order = isNaN(rawOrder) ? 1 : Math.max(1, rawOrder)
    }

    if (payload.content_type !== undefined) {
        const allowedTypes = ["text", "challenge", "interactive", "video", "project"]
        sanitizedPayload.content_type = allowedTypes.includes(payload.content_type) ? payload.content_type : "text"
    }

    if (payload.description !== undefined) {
        sanitizedPayload.description = payload.description
    }

    if (payload.content !== undefined) {
        sanitizedPayload.content = payload.content
    }

    if (payload.challenge_data !== undefined) {
        sanitizedPayload.challenge_data = payload.challenge_data
    }

    const { error } = await supabase
        .from('lessons')
        .update(sanitizedPayload)
        .eq('id', lessonId)

    if (error) {
        console.error("Error updating lesson:", error)
        return { error: error.message }
    }

    return { success: true }
}

export async function deleteLesson(lessonId: string) {
    const auth = await requireCurriculumAdmin()
    if (auth.error || !auth.supabase) return { error: auth.error || "Unauthorized" }
    const supabase = auth.supabase

    if (!lessonId || typeof lessonId !== "string") {
        return { error: "Valid lesson ID is required" }
    }

    const { error } = await supabase
        .from('lessons')
        .update({ is_deleted: true, updated_at: new Date().toISOString() })
        .eq('id', lessonId)

    if (error) {
        console.error("Error deleting lesson:", error)
        return { error: error.message }
    }

    return { success: true }
}

export async function reorderLesson(moduleId: string, lessonId: string, direction: "up" | "down") {
    const auth = await requireCurriculumAdmin()
    if (auth.error || !auth.supabase) return { error: auth.error || "Unauthorized" }
    const supabase = auth.supabase

    if (!moduleId || !lessonId || (direction !== "up" && direction !== "down")) {
        return { error: "Invalid parameters for reordering lessons" }
    }

    // Fetch all active lessons for the module
    const { data: lessons, error: fetchErr } = await supabase
        .from('lessons')
        .select('id, sequence_order')
        .eq('module_id', moduleId)
        .eq('is_deleted', false)
        .order('sequence_order', { ascending: true });

    if (fetchErr || !lessons) return { error: fetchErr?.message || "Error fetching lessons" };

    const currentIndex = lessons.findIndex((l: any) => l.id === lessonId);
    if (currentIndex === -1) return { error: "Lesson not found" };

    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= lessons.length) return { success: true }; // Can't move further

    // Swap sequence orders
    const currentLes = lessons[currentIndex];
    const targetLes = lessons[targetIndex];

    const { error: updateErr1 } = await supabase.from('lessons').update({ sequence_order: targetLes.sequence_order }).eq('id', currentLes.id);
    const { error: updateErr2 } = await supabase.from('lessons').update({ sequence_order: currentLes.sequence_order }).eq('id', targetLes.id);

    if (updateErr1 || updateErr2) return { error: "Failed to reorder lessons" };
    return { success: true };
}
