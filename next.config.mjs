const nextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org", pathname: "/t/p/**" }] },
  async headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "Content-Security-Policy", value: "frame-src https://vidsrc.sbs https://www.youtube-nocookie.com" }],
    }]
  },
}

export default nextConfig
