const sizes = new Set(["w500", "w780"])

export async function GET(_request, { params }) {
  const { size, file } = await params
  if (!sizes.has(size) || !/^[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)$/.test(file)) {
    return new Response(null, { status: 404 })
  }

  try {
    const upstream = await fetch(`https://image.tmdb.org/t/p/${size}/${file}`, {
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    })
    const type = upstream.headers.get("content-type")?.split(";")[0]
    if (!upstream.ok || !upstream.body || !["image/jpeg", "image/png", "image/webp"].includes(type)) {
      await upstream.body?.cancel()
      return new Response(null, { status: upstream.status === 404 ? 404 : 502 })
    }
    return new Response(upstream.body, {
      headers: { "Content-Type": type, "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" },
    })
  } catch {
    return new Response(null, { status: 502 })
  }
}
