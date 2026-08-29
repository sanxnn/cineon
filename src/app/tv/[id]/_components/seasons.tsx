"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRouter, usePathname } from "next/navigation";
import { EpisodeCard } from "@/components/ui/episode-card";
import type { TmdbTvEpisode } from "@/types/tmdb";

interface SeasonsProps {
  tvId: number;
  seasons: { seasonNumber: number; name: string; episodeCount: number }[];
  currentSeason: number;
  episodes: TmdbTvEpisode[];
}

export function Seasons({ tvId, seasons, currentSeason, episodes }: SeasonsProps) {
  const router = useRouter();
  const pathname = usePathname();

  const setSeason = (seasonNumber: number) => {
    const params = new URLSearchParams();
    params.set("season", String(seasonNumber));
    router.push(`${pathname}?${params.toString()}` as any);
  };

  const episodeHref = (season: number, episode: number) => `/watch/tv/${tvId}/${season}/${episode}`;

  return (
    <div className="space-y-4">
      <div
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
        style={{ scrollbarWidth: "thin" }}
      >
        {seasons.map((s) => (
          <button
            key={s.seasonNumber}
            onClick={() => setSeason(s.seasonNumber)}
            className={`flex-shrink-0 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
              s.seasonNumber === currentSeason
                ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {s.name}
            <span className="ml-1.5 text-xs text-[var(--color-text-muted)]">{s.episodeCount}</span>
          </button>
        ))}
      </div>

      {episodes.length > 0 ? (
        <div className="space-y-3">
          {episodes.map((ep) => (
            <EpisodeCard key={ep.id} episode={ep} tvId={tvId} href={episodeHref} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-[var(--color-text-muted)]">No episodes available for this season.</p>
      )}
    </div>
  );
}
