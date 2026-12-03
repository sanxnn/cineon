import { frameOrigins } from "./src/lib/playback/providers.mjs"

const nextConfig = {
  async headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "Content-Security-Policy", value: `frame-src ${frameOrigins.join(" ")} https://www.youtube-nocookie.com` }],
    }]
  },
}

export default nextConfig
