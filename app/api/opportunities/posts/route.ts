import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { requireRole } from "@/lib/auth"
import { getOpportunityPosts, createOpportunityPost, getOpportunityBySlug } from "@/lib/intelligence/db"
import { OpportunityPostGenerator } from "@/lib/intelligence/posts/post-generator"
import type { OpportunityPostType } from "@/types/opportunities"

const PostsGetQuerySchema = z.object({
  opportunityId: z.string().trim().max(150).optional(),
  postType: z.string().trim().max(80).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(30),
  offset: z.coerce.number().int().min(0).max(5000).default(0),
  search: z.string().trim().max(200).optional(),
})

const PostsPostSchema = z.object({
  action: z.enum(["generate", "create"]).default("generate"),
  opportunityId: z.string().trim().max(150).optional(),
  opportunity: z.record(z.string(), z.unknown()).optional(),
  postData: z.record(z.string(), z.unknown()).optional(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const parsed = PostsGetQuerySchema.safeParse({
      opportunityId: searchParams.get("opportunityId") || searchParams.get("opportunity_id") || undefined,
      postType: searchParams.get("postType") || searchParams.get("post_type") || undefined,
      limit: searchParams.get("limit") ?? undefined,
      offset: searchParams.get("offset") ?? undefined,
      search: searchParams.get("q") || searchParams.get("search") || undefined,
    })

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || "Invalid query parameters" },
        { status: 400 }
      )
    }

    const result = await getOpportunityPosts({
      opportunityId: parsed.data.opportunityId,
      postType: parsed.data.postType as OpportunityPostType | undefined,
      limit: parsed.data.limit,
      offset: parsed.data.offset,
      search: parsed.data.search,
    })

    return NextResponse.json({
      success: true,
      posts: result.posts,
      total: result.total,
      limit: parsed.data.limit,
      offset: parsed.data.offset,
    })
  } catch (error) {
    console.error("[API:opportunities/posts] GET error:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to fetch opportunity posts" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireRole("admin", { mode: "api" })
  if (!auth.ok) return auth.response

  try {
    const rawBody = await request.json().catch(() => null)
    const parsed = PostsPostSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || "Invalid request body" },
        { status: 400 }
      )
    }

    const { action, opportunityId, opportunity, postData } = parsed.data

    if (action === "generate") {
      let targetOpp = opportunity as Parameters<typeof OpportunityPostGenerator.generatePostForOpportunity>[0] | undefined
      if (!targetOpp && opportunityId) {
        targetOpp = (await getOpportunityBySlug(opportunityId)) ?? undefined
      }

      if (!targetOpp) {
        return NextResponse.json(
          { success: false, error: "Opportunity not found or not specified" },
          { status: 400 }
        )
      }

      const generated = await OpportunityPostGenerator.generatePostForOpportunity(targetOpp)
      return NextResponse.json({
        success: true,
        post: generated.post,
        audit: generated.audit,
      })
    }

    if (action === "create" && postData) {
      const created = await createOpportunityPost(postData as Parameters<typeof createOpportunityPost>[0])
      return NextResponse.json({
        success: true,
        post: created.post,
      })
    }

    return NextResponse.json(
      { success: false, error: "Invalid action or missing postData" },
      { status: 400 }
    )
  } catch (error) {
    console.error("[API:opportunities/posts] POST error:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to process post request" },
      { status: 500 }
    )
  }
}
