import { NextResponse } from "next/server"
import { z } from "zod"
import { generateAxelResponse } from "@/lib/ai/axel-agent"
import { buildRateLimitKey, checkRateLimit, rateLimitExceededResponse } from "@/lib/rate-limit"
import { createClient } from "@/utils/supabase/server"
import type { StudentContext } from "@/types/axel"

const AxelContextSchema = z
  .object({
    pathname: z.string().max(300).optional(),
    courseSlug: z.string().max(150).optional(),
    lessonId: z.string().max(150).optional(),
    topic: z.string().max(200).optional(),
    streak: z.number().int().min(0).max(10000).optional(),
    enrolledCount: z.number().int().min(0).max(10000).optional(),
    currentGoal: z.string().max(300).optional(),
    problemId: z.string().max(150).optional(),
    problemTitle: z.string().max(200).optional(),
    simpleMission: z.string().max(1000).optional(),
    realWorldAnalogy: z.string().max(1000).optional(),
    starterCode: z.string().max(12000).optional(),
    userCode: z.string().max(12000).optional(),
    mode: z
      .enum(["eli10", "socratic-hint", "diagnose-error", "visual-walkthrough", "complexity", "general"])
      .optional(),
    failingTest: z
      .object({
        input: z.string().max(1000),
        expected: z.string().max(1000),
        actual: z.string().max(1000),
      })
      .optional(),
  })
  .passthrough()
  .optional()

const AxelChatRequestSchema = z
  .object({
    prompt: z.string().max(4000).optional(),
    message: z.string().max(4000).optional(),
    context: AxelContextSchema,
    history: z
      .array(
        z.object({
          role: z.enum(["user", "assistant", "model", "system"]),
          content: z.string().max(4000),
        })
      )
      .max(20)
      .optional(),
  })
  .refine((val) => Boolean((val.prompt || val.message || "").trim()), {
    message: "Prompt or message is required",
  })

export async function POST(req: Request) {
  try {
    let rawBody: unknown
    try {
      rawBody = await req.json()
    } catch {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 })
    }

    const parsed = AxelChatRequestSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Prompt or message is required" },
        { status: 400 }
      )
    }

    // Identify signed-in user when present for rate-limiting and safe personalization
    let userId: string | undefined
    let userEmail: string | undefined
    try {
      const supabase = await createClient()
      const { data } = await supabase.auth.getUser()
      if (data?.user) {
        userId = data.user.id
        userEmail = data.user.email ?? undefined
      }
    } catch {
      // Guest chat remains allowed within strict IP rate limit
    }

    const rate = checkRateLimit(
      { bucket: "axel-chat", maxRequests: 20, windowMs: 60_000 },
      buildRateLimitKey(req, userId)
    )
    if (!rate.allowed) {
      return rateLimitExceededResponse(rate, "Axel rate limit reached. Please wait a moment before asking again.")
    }

    const { prompt, message, context = {}, history = [] } = parsed.data
    const userPrompt = (prompt || message || "").trim()

    const studentContext: StudentContext = {
      pathname: context.pathname || "/",
      courseSlug: context.courseSlug,
      lessonId: context.lessonId,
      topic: context.topic,
      streak: context.streak ?? 0,
      enrolledCount: context.enrolledCount ?? 0,
      currentGoal: context.currentGoal || (userEmail ? `Learner (${userEmail})` : "Master Engineering & DSA"),
      problemId: context.problemId,
      problemTitle: context.problemTitle,
      simpleMission: context.simpleMission,
      realWorldAnalogy: context.realWorldAnalogy,
      starterCode: context.starterCode,
      userCode: context.userCode,
      mode: context.mode,
      failingTest: context.failingTest,
    }

    const response = await generateAxelResponse(
      userPrompt,
      studentContext,
      history as Parameters<typeof generateAxelResponse>[2]
    )
    return NextResponse.json(response)
  } catch (error) {
    console.error("Error in /api/axel/chat route:", error)
    return NextResponse.json(
      {
        message: "I ran into a temporary hiccup in my neural circuit, but I'm right here! Let's try that again.",
        emotion: "shocked",
        state: "confused",
        suggestions: ["Explain BFS vs DFS", "Plan a 30-minute session", "Review course roadmap"],
      },
      { status: 200 }
    )
  }
}
