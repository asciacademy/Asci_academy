"use client"

import React, { createContext, useContext, useEffect, useState, useCallback } from "react"
import { User, Session } from "@supabase/supabase-js"
import { createClient } from "@/utils/supabase/client"
import { useRouter } from "next/navigation"

export interface UserProfile {
  id: string
  email?: string | null
  name?: string | null
  avatar_url?: string | null
  role?: string | null
  xp?: number
  streak_count?: number
  [key: string]: any
}

export interface AuthContextType {
  user: User | null
  profile: UserProfile | null
  session: Session | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  signInWithGoogle: (options?: { redirectTo?: string }) => Promise<void>
  signOut: () => Promise<void>
  clearError: () => void
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const CACHED_USER_KEY = "asci_auth_user"
const CACHED_PROFILE_KEY = "asci_auth_profile"

function getStoredUser(): User | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(CACHED_USER_KEY) || sessionStorage.getItem(CACHED_USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function getStoredProfile(): UserProfile | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(CACHED_PROFILE_KEY) || sessionStorage.getItem(CACHED_PROFILE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const saveUser = useCallback((newUser: User | null) => {
    setUser(newUser)
    if (typeof window !== "undefined") {
      try {
        if (newUser) {
          localStorage.setItem(CACHED_USER_KEY, JSON.stringify(newUser))
        } else {
          localStorage.removeItem(CACHED_USER_KEY)
        }
      } catch {}
    }
  }, [])

  const saveProfile = useCallback((newProfile: UserProfile | null) => {
    setProfile(newProfile)
    if (typeof window !== "undefined") {
      try {
        if (newProfile) {
          localStorage.setItem(CACHED_PROFILE_KEY, JSON.stringify(newProfile))
        } else {
          localStorage.removeItem(CACHED_PROFILE_KEY)
        }
      } catch {}
    }
  }, [])

  const fetchProfile = useCallback(async (userId: string) => {
    try {
      const supabase = createClient()
      const { data, error: profileErr } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle()

      if (!profileErr && data) {
        // Enrich with user metadata if custom database columns are missing
        const { data: userData } = await supabase.auth.getUser()
        const meta = userData?.user?.user_metadata || {}
        const enriched = {
          ...data,
          subscription_tier: data.subscription_tier || meta.subscription_tier || "free",
          subscription_status: data.subscription_status || meta.subscription_status || "inactive",
          current_period_end: data.current_period_end || meta.current_period_end || null,
        }
        saveProfile(enriched)
      }
    } catch (err) {
      console.error("Error fetching user profile:", err)
    }
  }, [saveProfile])

  useEffect(() => {
    const supabase = createClient()
    let isMounted = true

    // Immediately synchronize from client storage so auth state is available synchronously
    const cachedUser = getStoredUser()
    const cachedProfile = getStoredProfile()
    if (cachedUser && isMounted) {
      queueMicrotask(() => {
        if (!isMounted) return
        setUser(cachedUser)
        if (cachedProfile) setProfile(cachedProfile)
        setIsLoading(false)
      })
    }

    const initializeAuth = async () => {
      try {
        const { data: { session: initialSession }, error: sessionError } = await supabase.auth.getSession()
        if (!isMounted) return

        let activeUser = initialSession?.user ?? null
        const activeSession = initialSession ?? null

        // If getSession didn't return user, do a quick fallback check with getUser()
        if (!activeUser) {
          try {
            const { data: userData, error: userErr } = await supabase.auth.getUser()
            if (!userErr && userData?.user) {
              activeUser = userData.user
            }
          } catch {}
        }

        if (activeUser) {
          setSession(activeSession)
          saveUser(activeUser)
          await fetchProfile(activeUser.id)
        } else if (sessionError) {
          const msg = sessionError.message?.toLowerCase() || ""
          if (msg.includes("invalid_grant") || msg.includes("revoked") || msg.includes("refresh_token_not_found")) {
            saveUser(null)
            setSession(null)
            saveProfile(null)
          }
        }
      } catch (err: any) {
        if (err?.name === "AbortError" || err?.message?.includes("Lock broken")) {
          // Benign lock handoff in browser / React Strict Mode
          return
        }
        console.warn("Auth initialization error, keeping cached state:", err)
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    initializeAuth()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event: string, newSession: Session | null) => {
      if (!isMounted) return

      if (event === "SIGNED_OUT") {
        saveUser(null)
        setSession(null)
        saveProfile(null)
        setIsLoading(false)
        return
      }

      if (newSession?.user) {
        setSession(newSession)
        saveUser(newSession.user)
        await fetchProfile(newSession.user.id)
        setIsLoading(false)

        // Refresh server components so they re-render with the new session
        // (critical for Google One Tap which signs in client-side via signInWithIdToken)
        if (event === "SIGNED_IN") {
          router.refresh()
        }
      } else if (event === "USER_UPDATED" && newSession?.user) {
        setSession(newSession)
        saveUser(newSession.user)
        await fetchProfile(newSession.user.id)
      }
    })

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const msg = event?.reason?.message || String(event?.reason || "")
      if (
        event?.reason?.name === "AbortError" ||
        msg.includes("Lock broken") ||
        msg.includes("navigator.locks")
      ) {
        event.preventDefault()
      }
    }
    window.addEventListener("unhandledrejection", handleUnhandledRejection)

    return () => {
      isMounted = false
      subscription.unsubscribe()
      window.removeEventListener("unhandledrejection", handleUnhandledRejection)
    }
  }, [fetchProfile, saveUser, saveProfile])

  const signInWithGoogle = async (options?: { redirectTo?: string }) => {
    setError(null)
    try {
      const supabase = createClient()
      let targetPath = options?.redirectTo
      if (!targetPath && typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search)
        const paramTarget = params.get("next") || params.get("redirect")
        if (paramTarget && paramTarget.startsWith("/") && !paramTarget.startsWith("//")) {
          targetPath = paramTarget
        } else if (
          window.location.pathname !== "/login" &&
          window.location.pathname !== "/signup" &&
          window.location.pathname !== "/"
        ) {
          targetPath = `${window.location.pathname}${window.location.search}`
        }
      }
      const safeNext = (targetPath && targetPath.startsWith("/") && !targetPath.startsWith("//")) ? targetPath : "/dashboard"
      const redirectUrl = `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`
      
      const { error: signInErr } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            prompt: "select_account",
            access_type: "offline",
          },
        },
      })

      if (signInErr) {
        setError(signInErr.message)
        throw signInErr
      }
    } catch (err: any) {
      const message = err?.message || "Failed to initiate Google sign in. Please try again."
      setError(message)
      throw err
    }
  }

  const signOut = async () => {
    setError(null)
    try {
      saveUser(null)
      setSession(null)
      saveProfile(null)
      if (typeof window !== "undefined") {
        try {
          localStorage.removeItem(CACHED_USER_KEY)
          localStorage.removeItem(CACHED_PROFILE_KEY)
          sessionStorage.clear()
          document.cookie = "demo_bypass=; path=/; max-age=0"
        } catch {}
      }
      const supabase = createClient()
      await supabase.auth.signOut()
      router.push("/")
      router.refresh()
    } catch (err: any) {
      setError(err?.message || "Failed to sign out.")
    }
  }

  const clearError = () => setError(null)

  const refreshProfile = async () => {
    if (user?.id) {
      await fetchProfile(user.id)
    }
  }

  const value: AuthContextType = {
    user,
    profile,
    session,
    isAuthenticated: !!user,
    isLoading,
    error,
    signInWithGoogle,
    signOut,
    clearError,
    refreshProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
