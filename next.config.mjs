import { frameOrigins } from "./src/lib/playback/providers.mjs"

const nextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org", pathname: "/t/p/**" }] },
  async headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "Content-Security-Policy", value: `frame-src ${frameOrigins.join(" ")} https://www.youtube-nocookie.com` }],
    }]
  },
}

export default nextConfig
