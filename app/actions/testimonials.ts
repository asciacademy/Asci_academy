"use server"

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { AuthError, requireRole, requireUser } from "@/lib/auth"

const TestimonialCreateSchema = z.object({
  content: z.string().trim().min(10, "Review must be at least 10 characters long.").max(2000),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  cohort: z.string().trim().max(120).optional().default(""),
})

export async function getTestimonials() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    if (!supabaseUrl || supabaseUrl.includes("placeholder")) {
        return []
    }

    try {
        const supabase = await createClient()

        // Fetch approved testimonials with profile data (name, avatar, etc)
        const { data: testimonials, error } = await supabase
            .from('testimonials')
            .select(`
                id, cohort, content, rating, created_at,
                profiles ( name, xp )
            `)
            .eq('is_approved', true)
            .order('created_at', { ascending: false })

        if (error) {
            console.warn("Could not fetch testimonials from database:", error.message)
            return []
        }

        if (!testimonials) return []

        // Format for the UI
        return testimonials.map((t: any) => {
            const name = t.profiles?.name || "Anonymous User"
            // Generate a simple avatar from initials
            const avatar = name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()

            let role = "Alumni Scholar"
            if (t.cohort && t.cohort.includes("·")) {
                role = t.cohort.split("·")[1].trim()
            } else if (t.profiles?.xp > 5000) role = "Elite Scholar"
            else if (t.profiles?.xp > 2000) role = "Advanced Student"
            else if (t.profiles?.xp > 500) role = "Active Student"

            return {
                id: t.id,
                name,
                role,
                cohort: t.cohort || "Community Learner",
                avatar,
                content: t.content,
                rating: t.rating
            }
        })
    } catch (err: any) {
        console.warn("Could not fetch testimonials:", err?.message || err)
        return []
    }
}

export async function createTestimonial(formData: FormData) {
    let auth
    try {
        auth = await requireUser({ mode: "throw", fetchProfile: false })
    } catch {
        return { error: 'You must be logged in to post a review.' }
    }

    const parsed = TestimonialCreateSchema.safeParse({
        content: formData.get('content'),
        rating: formData.get('rating') || 5,
        cohort: formData.get('cohort') || '',
    })
    if (!parsed.success) {
        return { error: parsed.error.issues[0]?.message || 'Invalid review submission.' }
    }

    const { error } = await auth.supabase
        .from('testimonials')
        .insert({
            user_id: auth.userId,
            content: parsed.data.content,
            rating: parsed.data.rating,
            cohort: parsed.data.cohort,
            is_approved: false,
        })

    if (error) {
        console.error("Error submitting testimonial:", error)
        return { error: 'Failed to submit review. Please try again later.' }
    }

    revalidatePath('/')
    return { success: true }
}

// ── Admin-only actions ────────────────────────────────────────

export async function getAllTestimonialsAdmin() {
    let auth
    try {
        auth = await requireRole('admin', { mode: 'throw' })
    } catch (err) {
        const message = err instanceof AuthError && err.status === 401 ? 'Unauthorized' : 'Forbidden'
        return { error: message }
    }

    const { data, error } = await auth.supabase
        .from('testimonials')
        .select(`
            id, cohort, content, rating, is_approved, created_at,
            profiles ( name, email )
        `)
        .order('created_at', { ascending: false })

    if (error) return { error: error.message }
    return { success: true, testimonials: data || [] }
}

export async function approveTestimonial(id: string, approved: boolean) {
    const validId = z.string().trim().min(1).max(120).safeParse(id)
    if (!validId.success || typeof approved !== 'boolean') {
        return { error: 'Invalid testimonial moderation request.' }
    }

    let auth
    try {
        auth = await requireRole('admin', { mode: 'throw' })
    } catch (err) {
        const message = err instanceof AuthError && err.status === 401 ? 'Unauthorized' : 'Forbidden'
        return { error: message }
    }

    const { error } = await auth.supabase
        .from('testimonials')
        .update({ is_approved: approved })
        .eq('id', validId.data)

    if (error) return { error: error.message }

    revalidatePath('/')
    revalidatePath('/admin/testimonials')
    return { success: true }
}

export async function deleteTestimonial(id: string) {
    const validId = z.string().trim().min(1).max(120).safeParse(id)
    if (!validId.success) {
        return { error: 'Invalid testimonial id.' }
    }

    let auth
    try {
        auth = await requireRole('admin', { mode: 'throw' })
    } catch (err) {
        const message = err instanceof AuthError && err.status === 401 ? 'Unauthorized' : 'Forbidden'
        return { error: message }
    }

    const { error } = await auth.supabase
        .from('testimonials')
        .delete()
        .eq('id', validId.data)

    if (error) return { error: error.message }

    revalidatePath('/')
    revalidatePath('/admin/testimonials')
    return { success: true }
}

