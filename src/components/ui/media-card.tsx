/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import Image from "next/image";
import { Star, Film } from "lucide-react";
import { tmdbImage } from "@/lib/tmdb-images";
import type { ContentSummary } from "@/lib/content";

interface MediaCardProps {
  item: ContentSummary;
  size?: "sm" | "md" | "lg";
  showMediaType?: boolean;
}

// TMDB poster URL quality — use 342 for sm/md so CSS-downscaled poster looks sharp.
const tmdbSize = { sm: 342, md: 342, lg: 500 } as const;

// Responsive sizes matching the grid/row layouts.
// sm  → ContentRow: 10rem (~160px) | ContentGrid: 2-col grid → ~50vw mobile, 25vw md, ~200px lg
// md  → ContentGrid: 3–4-col grid → ~33vw md, ~25vw lg, ~220px xl
// lg  → ContentGrid: 4–5-col grid → ~25vw md, ~20vw lg, ~307px xl
// 50vw at mobile covers the worst case (full-width card in ContentRow).
const sizes = {
  sm: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px",
  md: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 256px",
  lg: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px",
} as const;

export function MediaCard({ item, size = "md", showMediaType }: MediaCardProps) {
  const href = `/${item.mediaType}/${item.id}`;
  const poster = tmdbImage.poster(item.posterPath, tmdbSize[size]);
  const sizeLabel = size;

  return (
    <Link href={href as any} className="group flex flex-col gap-2" aria-label={`View ${item.title}`}>
      {/* Poster */}
      <div className="relative overflow-hidden rounded-md bg-[var(--color-surface)] aspect-[2/3]">
        {poster ? (
          <Image
            src={poster}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes={sizes[sizeLabel]}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--color-text-muted)]">
            <Film className="h-8 w-8 opacity-30" />
          </div>
        )}

        {/* Media type badge */}
        {showMediaType && (
          <div className="absolute left-2 top-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
            {item.mediaType === "movie" ? "Movie" : "TV"}
          </div>
        )}

        {/* Rating badge */}
        {item.rating > 0 && (
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded bg-black/75 px-1.5 py-0.5 text-xs font-medium">
            <Star className="h-3 w-3 fill-[var(--color-accent)] text-[var(--color-accent)]" />
            {item.rating.toFixed(1)}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0">
        <p className="truncate text-sm font-medium leading-tight text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
          {item.title}
        </p>
        {item.year && (
          <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{item.year}</p>
        )}
      </div>
    </Link>
  );
}
