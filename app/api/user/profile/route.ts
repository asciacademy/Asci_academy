import { NextResponse } from "next/server"
import { z } from "zod"
import { getPublicProfile } from "@/app/actions/user"

const UsernameQuerySchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, "Username parameter is required.")
    .max(64, "Username is too long.")
    .regex(/^[a-zA-Z0-9._-]+$/, "Invalid username format."),
})

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const parsed = UsernameQuerySchema.safeParse({
    username: searchParams.get("username") ?? "",
  })

  if (!parsed.success) {
    return NextResponse.json(
      { profile: null, error: parsed.error.issues[0]?.message || "Username parameter is required." },
      { status: 400 }
    )
  }

  try {
    const profile = await getPublicProfile(parsed.data.username)
    if (!profile) {
      return NextResponse.json({ profile: null, error: "Profile not found or is private." }, { status: 404 })
    }

    return NextResponse.json({ profile }, { status: 200 })
  } catch (error) {
    console.error("Error in /api/user/profile:", error)
    return NextResponse.json({ profile: null, error: "Internal server error." }, { status: 500 })
  }
}
