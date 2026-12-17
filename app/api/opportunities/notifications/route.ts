import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { requireUser } from "@/lib/auth"
import {
  getOpportunityNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "@/lib/intelligence/db"

const NotificationsQuerySchema = z.object({
  unread: z.enum(["true", "false"]).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  offset: z.coerce.number().int().min(0).max(5000).default(0),
})

const NotificationsPatchSchema = z
  .object({
    id: z.string().trim().min(1).max(120).optional(),
    markAll: z.boolean().optional(),
  })
  .refine((val) => val.markAll === true || Boolean(val.id), {
    message: "Missing notification id or markAll flag",
  })

export async function GET(request: NextRequest) {
  const auth = await requireUser({ mode: "api" })
  if (!auth.ok) return auth.response

  try {
    const { searchParams } = new URL(request.url)
    const parsed = NotificationsQuerySchema.safeParse({
      unread: searchParams.get("unread") ?? undefined,
      limit: searchParams.get("limit") ?? undefined,
      offset: searchParams.get("offset") ?? undefined,
    })

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || "Invalid query parameters" },
        { status: 400 }
      )
    }

    const notifications = await getOpportunityNotifications(auth.userId, {
      unreadOnly: parsed.data.unread === "true",
      limit: parsed.data.limit,
      offset: parsed.data.offset,
    })

    return NextResponse.json({
      success: true,
      notifications,
      total: notifications.length,
    })
  } catch (error) {
    console.error("[API:opportunities/notifications] GET error:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to fetch notifications" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await requireUser({ mode: "api" })
  if (!auth.ok) return auth.response

  try {
    const rawBody = await request.json().catch(() => null)
    const parsed = NotificationsPatchSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || "Invalid request payload" },
        { status: 400 }
      )
    }

    if (parsed.data.markAll) {
      await markAllNotificationsRead(auth.userId)
      return NextResponse.json({ success: true, markedAll: true })
    }

    await markNotificationRead(parsed.data.id!, auth.userId)
    return NextResponse.json({ success: true, markedId: parsed.data.id })
  } catch (error) {
    console.error("[API:opportunities/notifications] PATCH error:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to update notification" },
      { status: 500 }
    )
  }
}
