import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { OpportunityPostsFeed } from "@/components/opportunities/opportunity-posts-feed"
import type { OpportunityPost } from "@/types/opportunities"

function stringifyReactElement(node: any): string {
  if (!node) return ""
  try {
    return renderToStaticMarkup(node)
  } catch (err) {
    console.error("renderToStaticMarkup error:", err)
    return ""
  }
}

describe("OpportunityPostsFeed Component", () => {
  const samplePosts: OpportunityPost[] = [
    {
      id: "post-1",
      opportunity_id: "opp-hack-1",
      post_type: "new_opportunity",
      title: "AI Innovation Challenge 2026",
      content: "🔥 New AI Hackathon\n\nAI Innovation Challenge 2026\n\nHosted by Example Corp\n\n₹5L+ prizes\nStudents & developers\nRegistration closes Oct 15\n\nSkills:\nPython · AI · Cloud\n\n[View Opportunity]",
      published_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      created_at: new Date().toISOString(),
      generated_by: "asci_post_generator_v1",
      source_opportunity: {
        id: "opp-hack-1",
        title: "AI Innovation Challenge 2026",
        slug: "ai-innovation-challenge-2026",
        organizer: "Example Corp",
        source_url: "https://example.com/hackathon",
      },
      generation_time: new Date().toISOString(),
      facts_used: {
        title: "AI Innovation Challenge 2026",
        organizer: "Example Corp",
        type: "hackathon",
        deadline: "2026-10-15T23:59:59Z",
        prize_or_benefit: "₹5L+ prizes",
        eligibility: "Students & developers",
        skills: ["Python", "AI", "Cloud"],
        cta_text: "View Opportunity",
        cta_href: "/opportunities/ai-innovation-challenge-2026",
        original_source: "Example Corp",
      },
    },
    {
      id: "post-2",
      opportunity_id: "opp-hack-1",
      post_type: "deadline_extended",
      title: "AI Innovation Challenge 2026",
      content: "🔄 Deadline Extended\n\nAI Innovation Challenge 2026\n\nHosted by Example Corp\n\nRegistration deadline extended to Oct 25 (was Oct 15)\n₹5L+ prizes\n\nSkills:\nPython · AI · Cloud\n\n[View Opportunity]",
      published_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      created_at: new Date().toISOString(),
      generated_by: "asci_post_generator_v1",
      source_opportunity: {
        id: "opp-hack-1",
        title: "AI Innovation Challenge 2026",
        slug: "ai-innovation-challenge-2026",
        organizer: "Example Corp",
      },
      generation_time: new Date().toISOString(),
      facts_used: {
        title: "AI Innovation Challenge 2026",
        organizer: "Example Corp",
        type: "hackathon",
        deadline: "2026-10-25T23:59:59Z",
        prize_or_benefit: "₹5L+ prizes",
        skills: ["Python", "AI", "Cloud"],
        cta_href: "/opportunities/ai-innovation-challenge-2026",
      },
    },
    {
      id: "post-3",
      opportunity_id: "opp-intern-1",
      post_type: "new_opportunity",
      title: "Deep Learning Research Intern",
      content: "💼 New Internship\n\nDeep Learning Research Intern\n\nHosted by OpenAI Lab\n\nStipend: ₹40,000/mo\nCollege students\nRegistration closes Nov 10\n\nSkills:\nPython · PyTorch\n\n[View Opportunity]",
      published_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      created_at: new Date().toISOString(),
      generated_by: "asci_post_generator_v1",
      source_opportunity: {
        id: "opp-intern-1",
        title: "Deep Learning Research Intern",
        slug: "deep-learning-research-intern",
        organizer: "OpenAI Lab",
      },
      generation_time: new Date().toISOString(),
      facts_used: {
        title: "Deep Learning Research Intern",
        organizer: "OpenAI Lab",
        type: "internship",
        deadline: "2026-11-10T23:59:59Z",
        prize_or_benefit: "Stipend: ₹40,000/mo",
        skills: ["Python", "PyTorch"],
        cta_href: "/opportunities/deep-learning-research-intern",
      },
    },
  ]

  it("renders opportunity posts feed with filter tabs and verified badge", () => {
    const html = stringifyReactElement(
      <OpportunityPostsFeed initialPosts={samplePosts} />
    )

    expect(html).toContain("data-testid=\"opportunity-posts-feed\"")
    expect(html).toContain("All Posts")
    expect(html).toContain("🔥 New Entries")
    expect(html).toContain("Hackathons")
    expect(html).toContain("Internships")
    expect(html).toContain("🔄 Updates")
    expect(html).toContain("Verified Facts Engine")
  })

  it("renders concise posts with title, host, benefits, skills chips and CTA", () => {
    const html = stringifyReactElement(
      <OpportunityPostsFeed initialPosts={samplePosts} />
    )

    // First post
    expect(html).toContain("AI Innovation Challenge 2026")
    expect(html).toContain("Example Corp")
    expect(html).toContain("₹5L+ prizes")
    expect(html).toContain("Python")
    expect(html).toContain("AI")
    expect(html).toContain("Cloud")
    expect(html).toContain("View Opportunity")
    expect(html).toContain("href=\"/opportunities/ai-innovation-challenge-2026\"")

    // Update post badge
    expect(html).toContain("Deadline Extended")

    // Audit Facts button
    expect(html).toContain("Audit Facts")
  })

  it("renders empty state gracefully when no posts are available", () => {
    const html = stringifyReactElement(
      <OpportunityPostsFeed initialPosts={[]} />
    )

    expect(html).toContain("No posts found in this filter")
  })
})
