import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    const reviewUrl = process.env.GOOGLE_REVIEW_URL?.trim()

    if (!reviewUrl) {
      console.warn('GOOGLE_REVIEW_URL is not set, so /review is disabled.')
      return []
    }

    return [{ source: '/review', destination: reviewUrl, permanent: false }]
  },
}

export default nextConfig
