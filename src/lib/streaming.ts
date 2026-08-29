// VidSrc.sbs embed integration. Isolated so the provider can be swapped later.
export type PlayerParams = {
  autoplay?: boolean;
  color?: string; // hex without #
  subtitle?: "en" | "es" | "fr" | "de" | "pt" | "it" | "zh" | "ja" | "ko";
};

const BASE = "https://vidsrc.sbs/embed";

export const vidsrc = {
  movie(tmdbId: number, params?: PlayerParams): string {
    const url = `${BASE}/movie/${tmdbId}`;
    const q = buildQuery(params);
    return q ? `${url}?${q}` : url;
  },

  tv(tmdbId: number, season: number, episode: number, params?: PlayerParams): string {
    const url = `${BASE}/tv/${tmdbId}/${season}/${episode}`;
    const q = buildQuery(params);
    return q ? `${url}?${q}` : url;
  },
};

function buildQuery(params?: PlayerParams): string {
  if (!params) return "";
  const parts: string[] = [];
  if (params.autoplay) parts.push("autoplay=1");
  if (params.color) parts.push(`color=${params.color.replace("#", "")}`);
  if (params.subtitle) parts.push(`subtitle=${params.subtitle}`);
  return parts.join("&");
}
