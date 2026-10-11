import { NextRequest, NextResponse } from "next/server"
import { sendMail, passwordChangedEmail } from "@/lib/mailer"
import { createClient } from "@/utils/supabase/server"

export async function POST(req: NextRequest) {
    try {
        // Require authentication to prevent anonymous email abuse
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const { email } = await req.json()
        if (!email) {
            return NextResponse.json({ error: "Email required" }, { status: 400 })
        }

        // Only allow notifying the authenticated user's own email
        if (email !== user.email) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 })
        }

        const time = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
        await sendMail(passwordChangedEmail({ email, time: `${time} IST` }))

        return NextResponse.json({ success: true })
    } catch (err) {
        console.error("[notify/password-changed]", err)
        return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
    }
}
