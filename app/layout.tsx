import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage-grotesque',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

import { JsonLd } from '@/components/seo/json-ld'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://asci-academy.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ASCI Academy — Master DSA, Systems & Modern Web Development',
    template: '%s | ASCI Academy',
  },
  description:
    'Learn programming with original language tutorials, explained examples, structured courses, JavaScript coding practice, and language self-checks. Build projects and follow your account-saved learning progress.',
  keywords: [
    'ASCI Academy',
    'Data Structures and Algorithms',
    'A2Z DSA Sheet',
    'Coding Interview Preparation',
    'Systems Engineering',
    'C++',
    'Enterprise Java',
    'Full-Stack Web Development',
    'React 19',
    'Next.js',
    'Python for Engineers',
    'Interactive Algorithm Visualizer',
    'Online Code Compiler',
  ],
  authors: [{ name: 'ASCI Academy Editorial Team', url: siteUrl }],
  creator: 'ASCI Academy',
  publisher: 'ASCI Academy',
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'google46148bccaeba60eb',
    other: {
      'google-site-verification': ['google46148bccaeba60eb', 'google46148bccaeba60eb.html'],
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'ASCI Academy',
    title: 'ASCI Academy — Master DSA, Systems & Modern Web Development',
    description:
      'Explore programming tutorials, structured courses, explained examples, coding practice, and projects with ASCI Academy.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'ASCI Academy — Learn. Build. Become.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ASCI Academy — Master DSA, Systems & Modern Web Development',
    description:
      'Learn a language, practise the concepts, and build a project with ASCI Academy.',
    images: ['/twitter-image'],
    creator: '@asciacademy',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1120' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
}

import { Suspense } from 'react'
import { AuthProvider } from "@/context/auth-context"
import { AdminProvider } from "@/context/admin-context"
import { UserSettingsProvider } from "@/context/user-settings-context"
import { AxelProvider } from "@/context/axel-context"
import { RouteProgressBar } from "@/components/route-progress-bar"
import { XpCelebrationToast } from "@/components/gamification/xp-celebration-toast"
import { GoogleOneTap } from "@/components/auth/google-one-tap"

import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder") && (
          <>
            <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_SUPABASE_URL} />
            <link rel="preconnect" href={process.env.NEXT_PUBLIC_SUPABASE_URL} crossOrigin="" />
          </>
        )}
      </head>
      <body
        className={`${bricolageGrotesque.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#FBF9F8] text-[#0F172A] dark:bg-[#0B0F19] dark:text-[#F8FAFC] min-h-screen transition-colors duration-200 overflow-x-clip w-full max-w-full`}
      >
        <JsonLd />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <AuthProvider>
            <UserSettingsProvider>
              <AdminProvider>
                <AxelProvider>

                  <Suspense fallback={null}>
                    <RouteProgressBar />
                  </Suspense>
                  <GoogleOneTap />
                  <XpCelebrationToast />
                  {children}
                  <MobileBottomNav />
                </AxelProvider>
              </AdminProvider>
            </UserSettingsProvider>
          </AuthProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
