import { ExternalLink } from "lucide-react";
import type { TmdbVideo } from "@/types/tmdb";

interface TrailerButtonProps {
  videos: TmdbVideo[];
  label?: string;
}

export function TrailerButton({ videos, label = "Watch Trailer" }: TrailerButtonProps) {
  // Prefer official YouTube trailers, fall back to any YouTube video, then any video
  const trailer =
    videos.find(
      (v) => v.site === "YouTube" && v.type === "Trailer" && v.official
    ) ??
    videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ??
    videos.find((v) => v.site === "YouTube") ??
    videos[0];

  if (!trailer) return null;

  const href =
    trailer.site === "YouTube"
      ? `https://www.youtube.com/watch?v=${trailer.key}`
      : `https://vimeo.com/${trailer.key}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)]"
    >
      <ExternalLink className="h-4 w-4" />
      {label}
    </a>
  );
}
