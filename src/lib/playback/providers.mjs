const providers = [
  { id: "vidsrc-mov", label: "VidSrc .mov", origin: "https://vidsrc.mov" },
  { id: "vidsrc-sbs", label: "VidSrc .sbs", origin: "https://vidsrc.sbs" },
]

export const frameOrigins = providers.map(({ origin }) => origin)

export function playbackSources(id, season, episode) {
  const isTv = season !== undefined
  if (!Number.isSafeInteger(id) || id < 1 || (isTv &&
    (!Number.isSafeInteger(season) || season < 0 || !Number.isSafeInteger(episode) || episode < 1))) return []

  const path = isTv ? `/embed/tv/${id}/${season}/${episode}` : `/embed/movie/${id}`
  return providers.map(({ id, label, origin }) => ({ id, label, src: origin + path }))
}
