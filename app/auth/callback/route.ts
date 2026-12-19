import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/utils/supabase/server'

/**
 * Universal Auth Callback Handler
 * Handles all Supabase email and OAuth flows:
 *  - Google OAuth / PKCE
 *  - Email confirmation (signup)
 *  - Password reset
 *  - User invite
 *  - Email change confirmation
 *  - Magic link login
 */
export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const token_hash = searchParams.get('token_hash')
    const type = searchParams.get('type') // e.g. "recovery", "invite", "email_change", "signup", "magiclink"
    const rawNext = searchParams.get('next') ?? searchParams.get('redirect') ?? '/dashboard'

    // Ensure relative redirect and prevent open redirect
    let safeNext = '/dashboard'
    if (rawNext.startsWith('/') && !rawNext.startsWith('//')) {
        safeNext = rawNext
    }

    // Accurately resolve public origin behind proxies (e.g. Vercel, Docker, custom domains)
    const forwardedHost = request.headers.get('x-forwarded-host')
    const forwardedProto = request.headers.get('x-forwarded-proto') || 'https'
    const siteOrigin = forwardedHost
        ? `${forwardedProto}://${forwardedHost}`
        : origin

    const cookieStore = await cookies()
    const supabase = await createClient()

    // Helper to build redirect responses with session cookies attached
    const createRedirectResponse = (destUrl: string) => {
        const response = NextResponse.redirect(destUrl)
        cookieStore.getAll().forEach((cookie) => {
            response.cookies.set(cookie.name, cookie.value)
        })
        return response
    }

    // --- PKCE flow (OAuth & modern email flows) ---
    if (code) {
        const { data: authData, error } = await supabase.auth.exchangeCodeForSession(code)

        if (error || !authData.user) {
            console.error('Auth code exchange error:', error)
            return NextResponse.redirect(`${siteOrigin}/login?error=Authentication+failed&next=${encodeURIComponent(safeNext)}`)
        }

        // Route based on email type
        if (type === 'recovery') {
            return createRedirectResponse(`${siteOrigin}/reset-password`)
        }

        if (type === 'invite') {
            return createRedirectResponse(`${siteOrigin}/auth/invite`)
        }

        if (type === 'email_change') {
            return createRedirectResponse(`${siteOrigin}/auth/confirm-email`)
        }

        let userRole: string | null = null
        let isOnboarded = true

        // Safe profile synchronization (fault-tolerant, never blocks redirect)
        try {
            const { data: profile } = await supabase
                .from('profiles')
                .select('role, name, full_name, avatar_url, onboarded')
                .eq('id', authData.user.id)
                .maybeSingle()

            userRole = profile?.role || null
            if (profile && typeof profile.onboarded === 'boolean') {
                isOnboarded = profile.onboarded
            }

            const meta = authData.user.user_metadata || {}
            const metaFullName = meta.full_name || meta.name || meta.given_name || (meta.first_name ? `${meta.first_name} ${meta.last_name || ''}`.trim() : null)
            const metaFirstName = meta.given_name || meta.first_name || (metaFullName ? metaFullName.split(/\s+/)[0] : null)
            const metaAvatar = meta.avatar_url || meta.picture || null

            const emailPrefix = authData.user.email?.split('@')[0]?.toLowerCase()
            const fallbackName = metaFullName || metaFirstName || authData.user.email?.split('@')[0] || 'Student'

            if (!profile) {
                // Profile does not exist yet (OAuth signup) — create it
                isOnboarded = false
                await supabase.from('profiles').insert({
                    id: authData.user.id,
                    email: authData.user.email,
                    name: fallbackName,
                    full_name: fallbackName,
                    avatar_url: metaAvatar,
                    role: 'student',
                    onboarded: false,
                })
            } else {
                // Profile exists — sync name and avatar if needed
                const currentName = (profile?.full_name || profile?.name)?.trim()
                const isNameEmptyOrHandle = !currentName || currentName.includes('@') || currentName.toLowerCase() === emailPrefix

                const updates: Record<string, any> = {}
                if (isNameEmptyOrHandle && fallbackName) {
                    updates.name = fallbackName
                    updates.full_name = fallbackName
                }
                if (!profile?.full_name && profile?.name) {
                    updates.full_name = profile.name
                }
                if (!profile?.avatar_url && metaAvatar) {
                    updates.avatar_url = metaAvatar
                }

                if (Object.keys(updates).length > 0) {
                    await supabase
                        .from('profiles')
                        .update(updates)
                        .eq('id', authData.user.id)
                }
            }
        } catch (profileErr) {
            console.warn('OAuth profile sync non-fatal error:', profileErr)
        }

        const redirectUrl = !isOnboarded && safeNext === '/dashboard'
            ? '/onboarding'
            : (userRole === 'admin' || userRole === 'super_admin')
                ? '/admin'
                : safeNext

        return createRedirectResponse(`${siteOrigin}${redirectUrl}`)
    }

    // --- Legacy token_hash flow (older Supabase emails) ---
    if (token_hash && type) {
        const { error } = await supabase.auth.verifyOtp({ token_hash, type: type as any })

        if (error) {
            return NextResponse.redirect(`${siteOrigin}/login?error=Authentication+failed&next=${encodeURIComponent(safeNext)}`)
        }

        if (type === 'recovery') return createRedirectResponse(`${siteOrigin}/reset-password`)
        if (type === 'invite') return createRedirectResponse(`${siteOrigin}/auth/invite`)
        if (type === 'email_change') return createRedirectResponse(`${siteOrigin}/auth/confirm-email`)

        return createRedirectResponse(`${siteOrigin}${safeNext}`)
    }

    // Fallback
    return NextResponse.redirect(`${siteOrigin}/login?error=Authentication+failed&next=${encodeURIComponent(safeNext)}`)
}
