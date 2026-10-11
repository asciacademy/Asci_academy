import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/utils/supabase/server"
import {
  getOpportunityNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "@/lib/intelligence/db"
import { getInMemoryNotifications } from "@/lib/intelligence/notifications/notification-engine"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const unreadOnly = searchParams.get("unread") === "true"
    const limit = parseInt(searchParams.get("limit") || "50", 10)
    const offset = parseInt(searchParams.get("offset") || "0", 10)

    let userId: string | null = null
    try {
      const supabase = await createClient()
      const { data: { user } } = await supabase.auth.getUser()
      userId = user?.id || null
    } catch {
      userId = null
    }

    // If student not signed in, return in-memory notifications for session or empty
    if (!userId) {
      const memoryNotifs = getInMemoryNotifications()
      return NextResponse.json({
        success: true,
        notifications: memoryNotifs.slice(offset, offset + limit),
        total: memoryNotifs.length,
        isGuest: true,
      })
    }

    const notifications = await getOpportunityNotifications(userId, {
      unreadOnly,
      limit,
      offset,
    })

    return NextResponse.json({
      success: true,
      notifications,
      total: notifications.length,
      isGuest: false,
    })
  } catch (error: any) {
    console.error("[API:opportunities/notifications] GET error:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch notifications" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, markAll = false } = body

    let userId: string | null = null
    try {
      const supabase = await createClient()
      const { data: { user } } = await supabase.auth.getUser()
      userId = user?.id || null
    } catch {
      userId = null
    }

    if (!userId) {
      return NextResponse.json({ success: true, isGuest: true })
    }

    if (markAll) {
      await markAllNotificationsRead(userId)
      return NextResponse.json({ success: true, markedAll: true })
    }

    if (id) {
      await markNotificationRead(id, userId)
      return NextResponse.json({ success: true, markedId: id })
    }

    return NextResponse.json(
      { success: false, error: "Missing notification id or markAll flag" },
      { status: 400 }
    )
  } catch (error: any) {
    console.error("[API:opportunities/notifications] PATCH error:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update notification" },
      { status: 500 }
    )
  }
}
