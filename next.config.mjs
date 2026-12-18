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
    return [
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
      // Auth (temporary 307 during Phase 4 verification)
      { source: '/login', destination: '/auth/login', permanent: false },
      { source: '/signup', destination: '/auth/signup', permanent: false },
      { source: '/forgot-password', destination: '/auth/forgot', permanent: false },
      { source: '/reset-password', destination: '/auth/update-password', permanent: false },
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
      { source: '/dsa', destination: '/practice/dsa', permanent: false },
      { source: '/dsa/a2z-sheet', destination: '/practice/dsa', permanent: false },
      { source: '/dsa/strivers-a2z-sheet-learn-dsa-a-to-z', destination: '/practice/dsa', permanent: false },
      { source: '/platform', destination: '/practice/dsa', permanent: false },
      { source: '/practice-arena', destination: '/practice/dsa', permanent: false },
      { source: '/dsa/problem/:slug', destination: '/practice/dsa/:slug', permanent: false },
      { source: '/dsa/problems/:problemId', destination: '/practice/dsa/:problemId', permanent: false },

      // Opportunities (straight to final destination with type filters, no chains)
      { source: '/jobs', destination: '/opportunities?type=job', permanent: false },
      { source: '/internships', destination: '/opportunities?type=internship', permanent: false },
      { source: '/compete', destination: '/opportunities?type=competition', permanent: false },
      { source: '/competitions', destination: '/opportunities?type=competition', permanent: false },
      { source: '/contests', destination: '/opportunities?type=competition', permanent: false },
      { source: '/hackathons', destination: '/opportunities?type=hackathon', permanent: false },
      { source: '/discover', destination: '/opportunities', permanent: false },
      { source: '/explore', destination: '/opportunities', permanent: false },
      { source: '/competitions/:slug', destination: '/opportunities/:slug', permanent: false },
      { source: '/jobs/:id', destination: '/opportunities/:id', permanent: false },
      { source: '/internships/:id', destination: '/opportunities/:id', permanent: false },

      // Career & Resume
      { source: '/resume', destination: '/career/resume', permanent: false },
      { source: '/resume/optimizer', destination: '/career/resume', permanent: false },
      { source: '/career/resume-analyzer', destination: '/career/resume', permanent: false },
      { source: '/career/resume-optimizer', destination: '/career/resume', permanent: false },
      { source: '/applications', destination: '/career/applications', permanent: false },
      { source: '/career/goal-engine', destination: '/career/goals', permanent: false },

      // Verification
      { source: '/certificates/:code', destination: '/verify/:code', permanent: false },

      // Role Workspaces & Duplicate Admin CRM (temporary 307)
      { source: '/dashboard/studio', destination: '/studio', permanent: false },
      { source: '/dashboard/studio/:path*', destination: '/studio/:path*', permanent: false },
      { source: '/dashboard/employer', destination: '/employer', permanent: false },
      { source: '/dashboard/employer/:path*', destination: '/employer/:path*', permanent: false },
      { source: '/dashboard/admin/analytics', destination: '/admin/analytics', permanent: false },
      { source: '/dashboard/admin/courses', destination: '/admin/courses', permanent: false },
      { source: '/dashboard/admin/listings', destination: '/admin/opportunities', permanent: false },
      { source: '/dashboard/admin/settings', destination: '/admin/settings', permanent: false },
      { source: '/dashboard/admin/users', destination: '/admin/users', permanent: false },
      { source: '/admin/colleges', destination: '/admin/growth/colleges', permanent: false },
      { source: '/admin/leads', destination: '/admin/growth/leads', permanent: false },
      { source: '/admin/ambassadors', destination: '/admin/growth/ambassadors', permanent: false },
      { source: '/admin/campaigns', destination: '/admin/growth/campaigns', permanent: false },
      { source: '/admin/masterclasses', destination: '/admin/growth/masterclasses', permanent: false },
      { source: '/admin/rewards', destination: '/admin/growth/rewards', permanent: false },

      // Legal
      { source: '/terms', destination: '/legal/terms', permanent: false },
      { source: '/privacy', destination: '/legal/privacy', permanent: false },
      { source: '/cookies', destination: '/legal/cookies', permanent: false },
      { source: '/code-of-conduct', destination: '/legal/conduct', permanent: false },
    ]
  },
}

export default nextConfig
