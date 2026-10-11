import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/utils/supabase/server"
import {
  getNotificationPreferences,
  updateNotificationPreferences,
} from "@/lib/intelligence/db"
import { OpportunityNotificationEngine } from "@/lib/intelligence/notifications/notification-engine"

export async function GET(request: NextRequest) {
  try {
    let userId: string | null = null
    try {
      const supabase = await createClient()
      const { data: { user } } = await supabase.auth.getUser()
      userId = user?.id || null
    } catch {
      userId = null
    }

    if (!userId) {
      const defaultPrefs = OpportunityNotificationEngine.getDefaultPreferences("guest_user")
      return NextResponse.json({
        success: true,
        preferences: defaultPrefs,
        isGuest: true,
      })
    }

    const preferences = await getNotificationPreferences(userId)
    return NextResponse.json({
      success: true,
      preferences,
      isGuest: false,
    })
  } catch (error: any) {
    console.error("[API:opportunities/notifications/preferences] GET error:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch preferences" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { preferences } = body

    let userId: string | null = null
    try {
      const supabase = await createClient()
      const { data: { user } } = await supabase.auth.getUser()
      userId = user?.id || null
    } catch {
      userId = null
    }

    if (!userId) {
      return NextResponse.json({
        success: true,
        preferences: {
          ...OpportunityNotificationEngine.getDefaultPreferences("guest_user"),
          ...preferences,
        },
        isGuest: true,
      })
    }

    const updated = await updateNotificationPreferences(userId, preferences || {})
    return NextResponse.json({
      success: true,
      preferences: updated,
      isGuest: false,
    })
  } catch (error: any) {
    console.error("[API:opportunities/notifications/preferences] PUT error:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update preferences" },
      { status: 500 }
    )
  }
}
