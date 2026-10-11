import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { getOpportunityBySlug, getPublishedOpportunities } from "@/lib/intelligence/db"
import { OpportunityDetail } from "@/components/opportunities"

interface OpportunityDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({
  params,
}: OpportunityDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const opportunity = await getOpportunityBySlug(slug)

  if (!opportunity) {
    return {
      title: "Opportunity Not Found | ASCI Academy",
      description: "The requested opportunity could not be found or has expired.",
    }
  }

  const organizerName =
    opportunity.organizer?.name || opportunity.company?.name || "ASCI Partner"

  return {
    title: `${opportunity.title} — ${organizerName} | ASCI Academy`,
    description:
      opportunity.short_description ||
      opportunity.description?.slice(0, 160) ||
      `Verified ${opportunity.type} organized by ${organizerName}.`,
    openGraph: {
      title: `${opportunity.title} | ASCI Opportunity Intelligence`,
      description:
        opportunity.short_description ||
        `Verified ${opportunity.type} organized by ${organizerName}.`,
      images: opportunity.banner_url || opportunity.logo_url ? [opportunity.banner_url || opportunity.logo_url!] : [],
    },
  }
}

export default async function OpportunityDetailPage({
  params,
}: OpportunityDetailPageProps) {
  const { slug } = await params
  const opportunity = await getOpportunityBySlug(slug)

  if (!opportunity) {
    notFound()
  }

  // Fetch related opportunities of the same type excluding current opportunity
  const relatedResult = await getPublishedOpportunities({
    type: opportunity.type,
    limit: 6,
    excludeExpired: true,
  })

  const relatedOpportunities = (relatedResult.opportunities || []).filter(
    (o) => o.id !== opportunity.id
  )

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        <OpportunityDetail
          opportunity={opportunity}
          relatedOpportunities={relatedOpportunities}
        />
      </main>

      <Footer />
    </div>
  )
}
