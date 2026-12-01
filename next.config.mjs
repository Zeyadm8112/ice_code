/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "icemanagmentpo.runasp.net" },
    ],
  },
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Old language-by-query URLs → the new /ar routes.
      { source: "/articles", has: [{ type: "query", key: "lang", value: "ar" }], destination: "/ar/articles", permanent: true },
      { source: "/articles/:slug", has: [{ type: "query", key: "lang", value: "ar" }], destination: "/ar/articles/:slug", permanent: true },
      { source: "/articles/:slug", has: [{ type: "query", key: "lang", value: "en" }], destination: "/articles/:slug", permanent: true },
    ]
  },
  async headers() {
    return [
      { source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] },
    ]
  },
}

export default nextConfig
