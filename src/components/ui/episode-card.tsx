/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import Image from "next/image";
import { Play, ImageOff } from "lucide-react";
import { tmdbImage } from "@/lib/tmdb-images";
import { formatDate, formatRuntime } from "@/lib/content";
import type { TmdbTvEpisode } from "@/types/tmdb";

interface EpisodeCardProps {
  episode: TmdbTvEpisode;
  tvId: number;
  href: (season: number, episode: number) => string;
}

export function EpisodeCard({ episode, href }: EpisodeCardProps) {
  const still = tmdbImage.still(episode.still_path, 300);
  const date = formatDate(episode.air_date);
  const runtime = formatRuntime(episode.runtime);

  return (
    <Link
      href={href(episode.season_number, episode.episode_number) as any}
      className="group flex gap-3 overflow-hidden rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-border)] hover:bg-[var(--color-surface-raised)] sm:gap-4"
    >
      {/* Still */}
      <div className="relative aspect-video w-32 flex-shrink-0 overflow-hidden bg-black sm:w-44">
        {still ? (
          <Image
            src={still}
            alt={episode.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="180px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--color-text-muted)]">
            <ImageOff className="h-6 w-6 opacity-40" />
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
          <Play className="h-8 w-8 fill-white text-white" />
        </div>
      </div>

      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 py-2 pr-3">
        <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
          <span className="font-medium text-[var(--color-text-secondary)]">
            S{episode.season_number} · E{episode.episode_number}
          </span>
          {episode.vote_average > 0 && (
            <span className="text-[var(--color-accent)]">★ {episode.vote_average.toFixed(1)}</span>
          )}
          {runtime && <span>{runtime}</span>}
        </div>
        <h4 className="line-clamp-1 text-sm font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
          {episode.name}
        </h4>
        {episode.overview && (
          <p className="line-clamp-2 text-xs text-[var(--color-text-secondary)]">{episode.overview}</p>
        )}
        {date && <p className="text-[11px] text-[var(--color-text-muted)]">{date}</p>}
      </div>
    </Link>
  );
}
