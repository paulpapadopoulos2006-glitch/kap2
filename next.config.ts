import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,  // linting is run separately, not blocking deploys
  },
  typescript: {
    ignoreBuildErrors: false,  // still catch real TypeScript errors
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'kaphomechios.netlify.app' },
    ],
  },
}

export default nextConfig
