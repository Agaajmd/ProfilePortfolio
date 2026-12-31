/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
    qualities: [70, 72],
  },
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    // Old share link that contained spaces
    return [{ source: "/work/smart%20learning%20ecosystem", destination: "/work/smart-learning-ecosystem", permanent: true }]
  },
}

export default nextConfig
