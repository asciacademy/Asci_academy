import { NextRequest, NextResponse } from "next/server"
import { getOpportunityPosts, createOpportunityPost, getOpportunityBySlug } from "@/lib/intelligence/db"
import { OpportunityPostGenerator } from "@/lib/intelligence/posts/post-generator"
import { verifyAdminAccess } from "@/app/actions/admin-opportunities"
import type { OpportunityPostType } from "@/types/opportunities"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const opportunityId = searchParams.get("opportunityId") || searchParams.get("opportunity_id") || undefined
    const postType = (searchParams.get("postType") || searchParams.get("post_type") || undefined) as OpportunityPostType | undefined
    const limit = parseInt(searchParams.get("limit") || "30", 10)
    const offset = parseInt(searchParams.get("offset") || "0", 10)
    const search = searchParams.get("q") || searchParams.get("search") || undefined

    const result = await getOpportunityPosts({
      opportunityId,
      postType,
      limit,
      offset,
      search,
    })

    return NextResponse.json({
      success: true,
      posts: result.posts,
      total: result.total,
      limit,
      offset,
    })
  } catch (error: any) {
    console.error("[API:opportunities/posts] GET error:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch opportunity posts" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action = "generate", opportunityId, opportunity, postData } = body

    if (action === "generate") {
      let targetOpp = opportunity
      if (!targetOpp && opportunityId) {
        targetOpp = await getOpportunityBySlug(opportunityId)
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
      const { isAdmin } = await verifyAdminAccess()
      if (!isAdmin) {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Administrator privileges required to create posts." },
          { status: 403 }
        )
      }
      const created = await createOpportunityPost(postData)
      return NextResponse.json({
        success: true,
        post: created.post,
      })
    }

    return NextResponse.json(
      { success: false, error: "Invalid action. Supported: generate, create" },
      { status: 400 }
    )
  } catch (error: any) {
    console.error("[API:opportunities/posts] POST error:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to process post request" },
      { status: 500 }
    )
  }
}
