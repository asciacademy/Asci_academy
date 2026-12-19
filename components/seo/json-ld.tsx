import React from "react"

export function JsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://asci-academy.pages.dev"

  const educationalOrgSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "ASCI Academy",
    alternateName: "ASCI",
    url: siteUrl,
    logo: `${siteUrl}/images/asci-logo.png`,
    description:
      "Engineering learning platform with original programming tutorials, explained examples, structured courses, JavaScript practice, language self-checks and projects.",
    sameAs: [
      "https://github.com/asciacademy",
      "https://twitter.com/asciacademy",
      "https://linkedin.com/company/asci-academy",
      "https://youtube.com/@asciacademy",
    ],
    offers: {
      "@type": "Offer",
      category: "Education",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ASCI Academy",
    alternateName: "ASCI Engineering Platform",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/courses?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(educationalOrgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
