const providers = [
  { id: "framextv", label: "FrameXTV", origin: "https://framextv.fun", prefix: "/embed" },
  { id: "vidsrc-sh", label: "VidSrc .sh", origin: "https://vidsrc.sh", prefix: "/embed" },
  { id: "vidsrc-mov", label: "VidSrc .mov", origin: "https://vidsrc.mov", prefix: "/embed" },
  { id: "vidapi", label: "VidAPI", origin: "https://vaplayer.ru", prefix: "/embed" },
  { id: "vidlink", label: "VidLink", origin: "https://vidlink.pro", prefix: "" },
  { id: "vidnest", label: "VidNest", origin: "https://vidnest.fun", prefix: "" },
  { id: "videasy", label: "Videasy", origin: "https://videasy.xyz", prefix: "/embed" },
]

export const frameOrigins = providers.map(({ origin }) => origin)

export function playbackSources(id, season, episode) {
  const isTv = season !== undefined || episode !== undefined
  if (!Number.isSafeInteger(id) || id < 1 || (isTv &&
    (!Number.isSafeInteger(season) || season < 0 || !Number.isSafeInteger(episode) || episode < 1))) return []

  const path = isTv ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`
  return providers.map(({ id, label, origin, prefix }) => ({ id, label, src: origin + prefix + path }))
}
