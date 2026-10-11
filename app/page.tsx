import type { Metadata } from "next"
import { AcademyLanding } from "@/components/academy/academy-landing"

const title = "Learn to Code, Practice & Build | ASCI Academy"
const description = "Learn programming through topic-by-topic tutorials, explore the ASCI course curriculum, practise coding, and build projects for your next step."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    siteName: "ASCI Academy",
    images: [{ url: "/logo.png", alt: "ASCI Academy" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/logo.png"],
  },
}

// Cache static landing page at edge with 1-hour ISR revalidation
export const revalidate = 3600

export default function Home() {
  return <AcademyLanding />
}
