import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Every asset under /public/work is pre-cropped and pre-encoded as WebP
    // at its display size, so the runtime optimizer adds nothing.
    unoptimized: true,
  },
}

export default nextConfig
