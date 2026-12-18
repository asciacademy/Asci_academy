import type { MetadataRoute } from "next"

const DISALLOWED = [
  "/admin",
  "/admin/*",
  "/studio",
  "/studio/*",
  "/employer",
  "/employer/*",
  "/career",
  "/career/*",
  "/api",
  "/api/*",
  "/checkout",
  "/checkout/*",
  "/dashboard",
  "/dashboard/*",
  "/results",
  "/verify-otp",
  "/reset-password",
]

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://asci-academy.vercel.app"

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOWED },
      { userAgent: "Googlebot", allow: "/", disallow: DISALLOWED },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
