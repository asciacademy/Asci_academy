/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: process.env.CF_PAGES === '1' || process.env.CLOUDFLARE === '1',
  },
  experimental: {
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
      {
        source: '/courseraplus',
        destination: '/pricing',
        permanent: true,
      },
      {
        source: '/plus',
        destination: '/pricing',
        permanent: true,
      },
      {
        source: '/degrees',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/programs',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/learning',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/build',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/experience',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/tracks',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/curriculum',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/cohorts',
        destination: '/courses',
        permanent: true,
      },
      {
        source: '/enroll',
        destination: '/signup',
        permanent: true,
      },
      {
        source: '/contests',
        destination: '/competitions',
        permanent: true,
      },
      {
        source: '/hackathons',
        destination: '/competitions',
        permanent: true,
      },
      {
        source: '/platform',
        destination: '/dsa',
        permanent: true,
      },
      {
        source: '/practice-arena',
        destination: '/dsa',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
