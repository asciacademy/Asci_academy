/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    cpus: 4,
    memoryBasedWorkersCount: true,
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      'date-fns',
      'recharts',
      'cmdk',
      '@supabase/supabase-js',
      '@supabase/ssr',
      '@google/genai',
      'canvas-confetti',
      'three',
      'gsap',
    ],
  },
  async headers() {
    const cspReportOnly = [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self' https://api.razorpay.com https://checkout.razorpay.com",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com https://accounts.google.com https://cdn.jsdelivr.net https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.razorpay.com https://lumberjack.razorpay.com https://checkout.razorpay.com https://accounts.google.com https://cdn.jsdelivr.net https://vitals.vercel-insights.com",
      "frame-src 'self' https://api.razorpay.com https://checkout.razorpay.com https://accounts.google.com",
      "worker-src 'self' blob:",
    ].join('; ')

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Content-Security-Policy-Report-Only', value: cspReportOnly },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/(logo\\.png|favicon\\.ico|icon\\.png|icon\\.svg)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      // Auth (permanent 308 redirects)
      { source: '/login', destination: '/auth/login', permanent: true },
      { source: '/signup', destination: '/auth/signup', permanent: true },
      { source: '/forgot-password', destination: '/auth/forgot', permanent: true },
      { source: '/reset-password', destination: '/auth/update-password', permanent: true },
      { source: '/enroll', destination: '/auth/signup', permanent: true },

      // Pricing & Courses (existing permanent aliases)
      { source: '/courseraplus', destination: '/pricing', permanent: true },
      { source: '/plus', destination: '/pricing', permanent: true },
      { source: '/degrees', destination: '/courses', permanent: true },
      { source: '/programs', destination: '/courses', permanent: true },
      { source: '/learning', destination: '/courses', permanent: true },
      { source: '/experience', destination: '/courses', permanent: true },
      { source: '/tracks', destination: '/courses', permanent: true },
      { source: '/curriculum', destination: '/courses', permanent: true },
      { source: '/cohorts', destination: '/courses', permanent: true },
      { source: '/build', destination: '/projects', permanent: true },

      // Practice & DSA (straight to final destination, no chains)
      { source: '/dsa', destination: '/practice/dsa', permanent: true },
      { source: '/dsa/a2z-sheet', destination: '/practice/dsa', permanent: true },
      { source: '/dsa/strivers-a2z-sheet-learn-dsa-a-to-z', destination: '/practice/dsa', permanent: true },
      { source: '/platform', destination: '/practice/dsa', permanent: true },
      { source: '/practice-arena', destination: '/practice/dsa', permanent: true },
      { source: '/dsa/problem/:slug', destination: '/practice/dsa/:slug', permanent: true },
      { source: '/dsa/problems/:problemId', destination: '/practice/dsa/:problemId', permanent: true },

      // Opportunities (straight to final destination with type filters, no chains)
      { source: '/jobs', destination: '/opportunities?type=job', permanent: true },
      { source: '/internships', destination: '/opportunities?type=internship', permanent: true },
      { source: '/compete', destination: '/opportunities?type=competition', permanent: true },
      { source: '/competitions', destination: '/opportunities?type=competition', permanent: true },
      { source: '/contests', destination: '/opportunities?type=competition', permanent: true },
      { source: '/hackathons', destination: '/opportunities?type=hackathon', permanent: true },
      { source: '/discover', destination: '/opportunities', permanent: true },
      { source: '/explore', destination: '/opportunities', permanent: true },
      { source: '/competitions/:slug', destination: '/opportunities/:slug', permanent: true },
      { source: '/jobs/:id', destination: '/opportunities/:id', permanent: true },
      { source: '/internships/:id', destination: '/opportunities/:id', permanent: true },

      // Career & Resume
      { source: '/resume', destination: '/career/resume', permanent: true },
      { source: '/resume/optimizer', destination: '/career/resume', permanent: true },
      { source: '/career/resume-analyzer', destination: '/career/resume', permanent: true },
      { source: '/career/resume-optimizer', destination: '/career/resume', permanent: true },
      { source: '/applications', destination: '/career/applications', permanent: true },
      { source: '/career/goal-engine', destination: '/career/goals', permanent: true },

      // Verification
      { source: '/certificates/:code', destination: '/verify/:code', permanent: true },

      // Role Workspaces & Duplicate Admin CRM (permanent 308)
      { source: '/dashboard/studio', destination: '/studio', permanent: true },
      { source: '/dashboard/studio/:path*', destination: '/studio/:path*', permanent: true },
      { source: '/dashboard/employer', destination: '/employer', permanent: true },
      { source: '/dashboard/employer/:path*', destination: '/employer/:path*', permanent: true },
      { source: '/dashboard/admin/analytics', destination: '/admin/analytics', permanent: true },
      { source: '/dashboard/admin/courses', destination: '/admin/courses', permanent: true },
      { source: '/dashboard/admin/listings', destination: '/admin/opportunities', permanent: true },
      { source: '/dashboard/admin/settings', destination: '/admin/settings', permanent: true },
      { source: '/dashboard/admin/users', destination: '/admin/users', permanent: true },
      { source: '/admin/colleges', destination: '/admin/growth/colleges', permanent: true },
      { source: '/admin/leads', destination: '/admin/growth/leads', permanent: true },
      { source: '/admin/ambassadors', destination: '/admin/growth/ambassadors', permanent: true },
      { source: '/admin/campaigns', destination: '/admin/growth/campaigns', permanent: true },
      { source: '/admin/masterclasses', destination: '/admin/growth/masterclasses', permanent: true },
      { source: '/admin/rewards', destination: '/admin/growth/rewards', permanent: true },

      // Legal
      { source: '/terms', destination: '/legal/terms', permanent: true },
      { source: '/privacy', destination: '/legal/privacy', permanent: true },
      { source: '/cookies', destination: '/legal/cookies', permanent: true },
      { source: '/code-of-conduct', destination: '/legal/conduct', permanent: true },
    ]
  },
}

export default nextConfig
