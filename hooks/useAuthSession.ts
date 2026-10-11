/**
 * useAuthSession — Persistent session hook
 *
 * Fixes two problems:
 * 1. Auto-logout when pressing browser Back (bfcache restores stale state)
 * 2. Session not re-checked after navigating away and back
 *
 * Usage:
 *   const { user, loading } = useAuthSession({ redirectTo: "/login" })
 */
"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/utils/supabase/client"
import type { User } from "@supabase/supabase-js"

interface Options {
    /** Where to redirect if not authenticated. Defaults to /login */
    redirectTo?: string
}

export function useAuthSession({ redirectTo = "/login" }: Options = {}) {
    const router = useRouter()
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const supabase = createClient()

        const getEffectiveRedirect = () => {
            if (!redirectTo) return ""
            if (redirectTo === "/login" && typeof window !== "undefined" && window.location.pathname !== "/login" && window.location.pathname !== "/") {
                return `/login?next=${encodeURIComponent(`${window.location.pathname}${window.location.search}`)}`
            }
            return redirectTo
        }

        const effectiveDest = getEffectiveRedirect()

        // 1. Initial session check
        supabase.auth.getSession()
            .then(async (res: any) => {
                const session = res?.data?.session
                if (session?.user) {
                    setUser(session.user)
                    setLoading(false)
                    return
                }

                // Fallback check with getUser in case storage read had a momentary sync lag
                try {
                    const { data: userData, error } = await supabase.auth.getUser()
                    if (!error && userData?.user) {
                        setUser(userData.user)
                        setLoading(false)
                        return
                    }
                } catch {}

                if (effectiveDest) {
                    router.replace(effectiveDest)
                }
                setLoading(false)
            })
            .catch(() => {
                if (effectiveDest) {
                    router.replace(effectiveDest)
                }
                setLoading(false)
            })

        // 2. Listen for auth state changes (logout in another tab, token refresh, etc.)
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event: any, session: any) => {
            if (event === "SIGNED_OUT") {
                setUser(null)
                setLoading(false)
                if (effectiveDest) {
                    router.replace(effectiveDest)
                }
                return
            }
            if (session?.user) {
                setUser(session.user)
                setLoading(false)
            }
        })

        // 3. Fix bfcache: re-validate session when user presses Back/Forward
        const handlePageShow = async (e: PageTransitionEvent) => {
            if (e.persisted) {
                // Page was restored from bfcache — re-check session
                const { data: { session } } = await supabase.auth.getSession()
                if (!session?.user) {
                    if (effectiveDest) {
                        router.replace(effectiveDest)
                    }
                    return
                }
                setUser(session.user)
            }
        }

        window.addEventListener("pageshow", handlePageShow)

        return () => {
            subscription.unsubscribe()
            window.removeEventListener("pageshow", handlePageShow)
        }
    }, [router, redirectTo])

    return { user, loading }
}
