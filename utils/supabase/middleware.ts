import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
    const pathname = request.nextUrl.pathname
    const isCourseLearn = /^\/courses\/[^/]+\/(?:learn|lessons)(?:\/|$)/.test(pathname)
    const isProtected =
        pathname === '/dashboard' ||
        pathname.startsWith('/dashboard/') ||
        pathname === '/admin' ||
        pathname.startsWith('/admin/') ||
        pathname === '/studio' ||
        pathname.startsWith('/studio/') ||
        pathname === '/employer' ||
        pathname.startsWith('/employer/') ||
        pathname === '/profile' ||
        pathname.startsWith('/profile/') ||
        pathname === '/onboarding' ||
        pathname.startsWith('/onboarding/') ||
        pathname.startsWith('/learn/') ||
        isCourseLearn ||
        pathname === '/career' ||
        pathname.startsWith('/career/') ||
        pathname === '/resume' ||
        pathname.startsWith('/resume/') ||
        pathname === '/applications' ||
        pathname.startsWith('/applications/') ||
        pathname === '/notifications' ||
        pathname.startsWith('/notifications/') ||
        pathname === '/saved' ||
        pathname.startsWith('/saved/') ||
        pathname === '/auth/update-password' ||
        pathname.startsWith('/auth/update-password/')

    const isGuestOnly =
        pathname === '/' ||
        pathname === '/login' ||
        pathname === '/signup' ||
        pathname === '/auth/login' ||
        pathname.startsWith('/auth/login/') ||
        pathname === '/auth/signup' ||
        pathname.startsWith('/auth/signup/') ||
        pathname === '/auth/forgot' ||
        pathname.startsWith('/auth/forgot/') ||
        pathname === '/auth/verify' ||
        pathname.startsWith('/auth/verify/')

    let supabaseResponse = NextResponse.next({
        request,
    })

    // Skip prefetch requests to prevent token rotation race conditions & redundant server calls
    const isPrefetch =
        request.headers.get('next-router-prefetch') ||
        request.headers.get('purpose') === 'prefetch' ||
        request.headers.get('sec-purpose') === 'prefetch' ||
        request.headers.get('x-middleware-prefetch')
    if (isPrefetch && !isProtected) {
        return supabaseResponse
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    const isConfigured = supabaseUrl && supabaseKey && !supabaseUrl.includes("placeholder")

    const buildLoginRedirect = (req: NextRequest) => {
        const url = new URL('/auth/login', req.url)
        const target = `${req.nextUrl.pathname}${req.nextUrl.search}`
        if (target !== '/auth/login' && target !== '/login' && target !== '/') {
            url.searchParams.set('next', target)
        }
        return url
    }

    if (!isConfigured) {
        if (isProtected) {
            return NextResponse.redirect(buildLoginRedirect(request))
        }
        return supabaseResponse
    }

    // Check if client has any Supabase auth cookies
    const hasAuthCookie = request.cookies.getAll().some(c =>
        c.name.startsWith('sb-') || c.name.includes('-auth-token') || c.name.includes('supabase')
    )

    // Fast path: if unauthenticated on protected route and has no auth cookies at all
    if (isProtected && !hasAuthCookie) {
        return NextResponse.redirect(buildLoginRedirect(request))
    }

    // If route is neither protected nor guest-only, skip remote Supabase auth calls in middleware.
    if (!isProtected && !isGuestOnly) {
        return supabaseResponse
    }
    if (isGuestOnly && !hasAuthCookie) {
        return supabaseResponse
    }

    const supabase = createServerClient(
        supabaseUrl,
        supabaseKey,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
                    supabaseResponse = NextResponse.next({
                        request,
                    })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    // Verify session on protected route
    let user = null
    try {
        const { data, error } = await supabase.auth.getUser()
        if (!error && data?.user) {
            user = data.user
        }
    } catch (err) {
        console.warn("Middleware auth getUser error on protected route:", err)
        user = null
    }

    if (isProtected && !user) {
        const redirectResponse = NextResponse.redirect(buildLoginRedirect(request))
        // Ensure any cookies set or updated by Supabase during this attempt are preserved
        supabaseResponse.cookies.getAll().forEach((cookie) => {
            redirectResponse.cookies.set(cookie.name, cookie.value, cookie)
        })
        return redirectResponse
    }

    if (isGuestOnly && user) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    return supabaseResponse
}
