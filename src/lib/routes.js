export function integer(value, min = 1, max = Number.MAX_SAFE_INTEGER) {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null
  const number = Number(value)
  return Number.isSafeInteger(number) && number >= min && number <= max ? number : null
}

export function artwork(value) {
  if (typeof value !== "string") return null
  try {
    const url = new URL(value)
    if (url.origin === "https://image.tmdb.org" && !url.username && !url.password && url.pathname.startsWith("/t/p/")) return url.href
  } catch {}
  return null
}

export const detailHref = (lang, item) => `/${lang}/${item.media_type}/${item.id}`
export const watchHref = (lang, id, season, episode) => season == null
  ? `/${lang}/watch/movie/${id}`
  : `/${lang}/watch/tv/${id}/${season}/${episode}`
