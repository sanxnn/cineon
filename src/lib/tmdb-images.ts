// Pure URL helpers for TMDB images. Safe to import from any component
// (server or client); no environment access.
const IMG = "https://image.tmdb.org/t/p";

type PosterSize = 185 | 342 | 500 | 780;
type BackdropSize = 300 | 780 | 1280 | "original";
type ProfileSize = 45 | 185 | "h632";
type StillSize = 185 | 300 | 500 | 1280;
type LogoSize = 45 | 92 | 154 | 185 | 300 | 500;

export const tmdbImage = {
  poster(path: string | null, size: PosterSize = 500): string | null {
    if (!path) return null;
    return `${IMG}/w${size}${path}`;
  },
  backdrop(path: string | null, size: BackdropSize = 1280): string | null {
    if (!path) return null;
    return `${IMG}/w${size}${path}`;
  },
  profile(path: string | null, size: ProfileSize = 185): string | null {
    if (!path) return null;
    const s = size === "h632" ? "h632" : `w${size}`;
    return `${IMG}/${s}${path}`;
  },
  still(path: string | null, size: StillSize = 300): string | null {
    if (!path) return null;
    return `${IMG}/w${size}${path}`;
  },
  logo(path: string | null, size: LogoSize = 300): string | null {
    if (!path) return null;
    return `${IMG}/w${size}${path}`;
  },
};
