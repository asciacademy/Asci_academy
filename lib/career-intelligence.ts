"use client"

import { useState, useEffect, useCallback } from "react"
import type { CareerProfile } from "@/types/career-profile"
import {
  getCareerProfileAction,
  upsertCareerProfileAction,
  saveCareerOnboardingAction,
} from "@/app/actions/career-profile"

export const CAREER_STORAGE_KEY = "asci_career_profile_v2"
export const CAREER_ONBOARDING_COMPLETED_KEY = "asci_career_onboarded"

export interface LocalCareerPreferences {
  interests: string[]
  lookingFor: string[]
  targetRoles: string[]
  preferredLocations: string[]
  preferredWorkModes: string[]
  resumeFilename?: string
  resumeUrl?: string
  headline?: string
  experienceLevel?: string
  targetCompanies?: string[]
  skills?: string[]
  onboarded: boolean
  updatedAt: string
}

export const DEFAULT_CAREER_PREFERENCES: LocalCareerPreferences = {
  interests: [],
  lookingFor: ["Internships & Jobs"],
  targetRoles: [],
  preferredLocations: [],
  preferredWorkModes: ["remote", "hybrid"],
  targetCompanies: [],
  skills: [],
  onboarded: false,
  updatedAt: new Date().toISOString(),
}

/**
 * Reads local career preferences from localStorage
 */
export function getLocalCareerPreferences(): LocalCareerPreferences {
  if (typeof window === "undefined") {
    return DEFAULT_CAREER_PREFERENCES
  }
  try {
    const raw = localStorage.getItem(CAREER_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        ...DEFAULT_CAREER_PREFERENCES,
        ...parsed,
        onboarded: Boolean(localStorage.getItem(CAREER_ONBOARDING_COMPLETED_KEY) || parsed.onboarded),
      }
    }
  } catch (e) {
    console.warn("Could not read local career preferences:", e)
  }
  return DEFAULT_CAREER_PREFERENCES
}

/**
 * Saves career preferences to localStorage and dispatches storage event for reactive UI
 */
export function saveLocalCareerPreferences(prefs: Partial<LocalCareerPreferences>): LocalCareerPreferences {
  if (typeof window === "undefined") {
    return DEFAULT_CAREER_PREFERENCES
  }
  try {
    const existing = getLocalCareerPreferences()
    const updated: LocalCareerPreferences = {
      ...existing,
      ...prefs,
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem(CAREER_STORAGE_KEY, JSON.stringify(updated))
    if (prefs.onboarded) {
      localStorage.setItem(CAREER_ONBOARDING_COMPLETED_KEY, "true")
    }
    window.dispatchEvent(new Event("asci-career-profile-updated"))
    return updated
  } catch (e) {
    console.warn("Could not write local career preferences:", e)
    return DEFAULT_CAREER_PREFERENCES
  }
}

/**
 * Custom React hook for subscribing to the ASCI Career Intelligence System
 */
export function useCareerIntelligence() {
  const [preferences, setPreferences] = useState<LocalCareerPreferences>(DEFAULT_CAREER_PREFERENCES)
  const [careerProfile, setCareerProfile] = useState<CareerProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load from local storage and sync with server
  const refresh = useCallback(async () => {
    const local = getLocalCareerPreferences()
    setPreferences(local)

    try {
      const serverRes = await getCareerProfileAction()
      if (serverRes.success && serverRes.profile) {
        setCareerProfile(serverRes.profile)
        // If server profile has data, merge to local
        if (serverRes.profile.target_roles?.length) {
          saveLocalCareerPreferences({
            targetRoles: serverRes.profile.target_roles,
            preferredLocations: serverRes.profile.preferred_locations || local.preferredLocations,
            skills: serverRes.profile.skills || local.skills,
            targetCompanies: serverRes.profile.target_companies || local.targetCompanies,
            onboarded: serverRes.profile.onboarding_completed || local.onboarded,
          })
        }
      }
    } catch (e) {
      // Offline or guest mode is perfectly valid
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (active) void refresh()
    })

    const handleUpdate = () => {
      setPreferences(getLocalCareerPreferences())
    }

    window.addEventListener("asci-career-profile-updated", handleUpdate)
    window.addEventListener("storage", handleUpdate)

    return () => {
      active = false
      window.removeEventListener("asci-career-profile-updated", handleUpdate)
      window.removeEventListener("storage", handleUpdate)
    }
  }, [refresh])

  const updatePreferences = useCallback(
    async (updates: Partial<LocalCareerPreferences>) => {
      const updated = saveLocalCareerPreferences(updates)
      setPreferences(updated)

      // Sync to server action
      try {
        await upsertCareerProfileAction({
          target_roles: updated.targetRoles,
          career_interests: updated.interests,
          job_preferences: updated.lookingFor,
          preferred_locations: updated.preferredLocations,
          preferred_work_modes: updated.preferredWorkModes,
          skills: updated.skills,
          target_companies: updated.targetCompanies,
          resume_filename: updated.resumeFilename,
          resume_url: updated.resumeUrl,
          onboarding_completed: updated.onboarded,
        })
      } catch (err) {
        console.warn("Server sync skipped (guest mode or network):", err)
      }
    },
    []
  )

  const completeOnboarding = useCallback(
    async (data: {
      interests: string[]
      lookingFor: string[]
      targetRoles: string[]
      preferredLocations: string[]
      preferredWorkModes?: string[]
      resumeFilename?: string
      resumeUrl?: string
    }) => {
      saveLocalCareerPreferences({
        ...data,
        onboarded: true,
        preferredWorkModes: data.preferredWorkModes || ["remote", "hybrid"],
      })

      try {
        await saveCareerOnboardingAction({
          ...data,
          preferredWorkModes: data.preferredWorkModes || ["remote", "hybrid"],
        })
      } catch (e) {
        console.warn("Could not save onboarding on server:", e)
      }

      window.dispatchEvent(new Event("asci-career-profile-updated"))
    },
    []
  )

  return {
    preferences,
    careerProfile,
    isLoading,
    isOnboarded: preferences.onboarded,
    updatePreferences,
    completeOnboarding,
    refresh,
  }
}

// Re-export Phase 6 Career Intelligence System (Engines & Types)
export * from "./career-intelligence/index"
