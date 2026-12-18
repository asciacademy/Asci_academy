import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { requireUser } from "@/lib/auth"
import {
  getNotificationPreferences,
  updateNotificationPreferences,
} from "@/lib/intelligence/db"

const PreferencesUpdateSchema = z.object({
  preferences: z
    .object({
      emailEnabled: z.boolean().optional(),
      inAppEnabled: z.boolean().optional(),
      digestFrequency: z.enum(["instant", "daily", "weekly", "never"]).optional(),
      opportunityTypes: z.array(z.string().trim().min(1).max(60)).max(20).optional(),
      roles: z.array(z.string().trim().min(1).max(80)).max(20).optional(),
      locations: z.array(z.string().trim().min(1).max(80)).max(20).optional(),
      minRelevanceScore: z.number().min(0).max(100).optional(),
    })
    .passthrough(),
})

export async function GET() {
  const auth = await requireUser({ mode: "api" })
  if (!auth.ok) return auth.response

  try {
    const preferences = await getNotificationPreferences(auth.userId)
    return NextResponse.json({
      success: true,
      preferences,
    })
  } catch (error) {
    console.error("[API:opportunities/notifications/preferences] GET error:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to fetch preferences" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  const auth = await requireUser({ mode: "api" })
  if (!auth.ok) return auth.response

  try {
    const rawBody = await request.json().catch(() => null)
    const parsed = PreferencesUpdateSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || "Invalid preferences payload" },
        { status: 400 }
      )
    }

    const updated = await updateNotificationPreferences(
      auth.userId,
      parsed.data.preferences as Parameters<typeof updateNotificationPreferences>[1]
    )
    return NextResponse.json({
      success: true,
      preferences: updated,
    })
  } catch (error) {
    console.error("[API:opportunities/notifications/preferences] PUT error:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to update preferences" },
      { status: 500 }
    )
  }
}
