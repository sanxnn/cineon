/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isTmdbConfigured } from "@/lib/env";
import { tmdb } from "@/lib/tmdb";
import { toDetails, formatRuntime, formatDate, toEpisodes } from "@/lib/content";
import { vidsrc } from "@/lib/streaming";
import { NotFoundError } from "@/lib/errors";
import { PlayerIframe } from "@/components/player/player-iframe";
import { MediaCard } from "@/components/ui/media-card";
import { Star, Calendar, Clock, ArrowLeft, ArrowRight, ChevronLeft } from "lucide-react";

interface Props {
  params: Promise<{ id: string; season: string; episode: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, season, episode } = await params;
  if (!isTmdbConfigured()) return { title: "Watch" };
  try {
    const details = await tmdb.tv(parseInt(id, 10));
    const seasonData = await tmdb.season(parseInt(id, 10), parseInt(season, 10));
    const ep = toEpisodes(seasonData.episodes as unknown[]).find((e) => e.episodeNumber === parseInt(episode, 10));
    return { title: `Watch ${details.name} S${season}E${episode}${ep ? ` — ${ep.name}` : ""}` };
  } catch {
    return { title: "Watch" };
  }
}

export default async function WatchTvPage({ params }: Props) {
  if (!isTmdbConfigured()) {
    return <div className="py-20 text-center text-[var(--color-text-muted)]">TMDB API not configured.</div>;
  }

  const { id, season, episode } = await params;
  const tmdbId = parseInt(id, 10);
  const seasonNumber = parseInt(season, 10);
  const episodeNumber = parseInt(episode, 10);

  if (isNaN(tmdbId) || isNaN(seasonNumber) || isNaN(episodeNumber)) notFound();

  let details, seasonData;
  try {
    [details, seasonData] = await Promise.all([
      tmdb.tv(tmdbId),
      tmdb.season(tmdbId, seasonNumber),
    ]);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  const d = toDetails(details);
  const episodes = toEpisodes(seasonData.episodes as unknown[]);
  const currentEp = episodes.find((e) => e.episodeNumber === episodeNumber);

  if (!currentEp) notFound();

  const playerSrc = vidsrc.tv(tmdbId, seasonNumber, episodeNumber);

  const sortedEps = [...episodes].sort((a, b) => a.episodeNumber - b.episodeNumber);
  const currentIndex = sortedEps.findIndex((e) => e.episodeNumber === episodeNumber);
  const prevEp = currentIndex > 0 ? sortedEps[currentIndex - 1] : null;
  const nextEp = currentIndex >= 0 && currentIndex < sortedEps.length - 1 ? sortedEps[currentIndex + 1] : null;

  // Try to look up next season
  const nextSeasonEp = !nextEp && d.seasons ? d.seasons.find((s) => s.seasonNumber === seasonNumber + 1) : null;

  const recommendations = d.recommendations.slice(0, 12).map((r) => ({
    ...r,
    originalTitle: r.title,
  }));

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-[var(--color-border)] bg-[var(--color-surface-overlay)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href={`/tv/${tmdbId}` as any}
            className="flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            {d.title}
          </Link>
          <div className="h-4 w-px bg-[var(--color-border)]" />
          <h1 className="truncate text-sm font-medium sm:text-base">
            S{seasonNumber} · E{episodeNumber} — {currentEp.name}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-screen-2xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="rounded-lg overflow-hidden border border-[var(--color-border)] bg-black shadow-2xl">
          <PlayerIframe src={playerSrc} title={`Watch ${d.title} S${seasonNumber}E${episodeNumber}`} />
        </div>

        {/* Episode info */}
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight">
              {d.title} — S{seasonNumber} E{episodeNumber}
            </h2>
            <p className="mt-1 text-lg text-[var(--color-text-secondary)]">{currentEp.name}</p>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[var(--color-text-secondary)]">
              {d.rating > 0 && (
                <span className="flex items-center gap-1 text-[var(--color-accent)]">
                  <Star className="h-4 w-4 fill-current" />
                  {d.rating.toFixed(1)}
                </span>
              )}
              {currentEp.airDate && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[var(--color-text-muted)]" />
                  {formatDate(currentEp.airDate)}
                </span>
              )}
              {formatRuntime(currentEp.runtime) && (
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[var(--color-text-muted)]" />
                  {formatRuntime(currentEp.runtime)}
                </span>
              )}
            </div>

            {currentEp.overview && (
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {currentEp.overview}
              </p>
            )}
          </div>

          {/* Prev / Next */}
          <div className="space-y-3">
            {prevEp ? (
              <Link
                href={`/watch/tv/${tmdbId}/${seasonNumber}/${prevEp.episodeNumber}` as any}
                className="group flex items-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-3 transition-colors hover:bg-[var(--color-surface-raised)]"
              >
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded bg-[var(--color-bg)]">
                  <ArrowLeft className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wide text-[var(--color-text-muted)]">Previous</p>
                  <p className="truncate text-sm font-medium group-hover:text-[var(--color-accent)] transition-colors">
                    E{prevEp.episodeNumber} — {prevEp.name}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-3 rounded-md border border-[var(--color-border-subtle)] p-3 opacity-50">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded bg-[var(--color-bg)]">
                  <ArrowLeft className="h-4 w-4" />
                </div>
                <p className="text-sm text-[var(--color-text-muted)]">No previous episode</p>
              </div>
            )}

            {nextEp ? (
              <Link
                href={`/watch/tv/${tmdbId}/${seasonNumber}/${nextEp.episodeNumber}` as any}
                className="group flex items-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-3 transition-colors hover:bg-[var(--color-surface-raised)]"
              >
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wide text-[var(--color-text-muted)]">Next</p>
                  <p className="truncate text-sm font-medium group-hover:text-[var(--color-accent)] transition-colors">
                    E{nextEp.episodeNumber} — {nextEp.name}
                  </p>
                </div>
                <div className="ml-auto flex h-8 w-8 flex-shrink-0 items-center justify-center rounded bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ) : nextSeasonEp ? (
              <Link
                href={`/tv/${tmdbId}?season=${nextSeasonEp.seasonNumber}` as any}
                className="group flex items-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-3 transition-colors hover:bg-[var(--color-surface-raised)]"
              >
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wide text-[var(--color-text-muted)]">Up next</p>
                  <p className="truncate text-sm font-medium group-hover:text-[var(--color-accent)] transition-colors">
                    {nextSeasonEp.name}
                  </p>
                </div>
                <div className="ml-auto flex h-8 w-8 flex-shrink-0 items-center justify-center rounded bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-3 rounded-md border border-[var(--color-border-subtle)] p-3 opacity-50">
                <p className="text-sm text-[var(--color-text-muted)]">No next episode</p>
              </div>
            )}
          </div>
        </div>

        {/* Episode list */}
        <section className="mt-10">
          <h3 className="mb-4 text-lg font-semibold tracking-tight">Episodes in this season</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {sortedEps.map((ep) => (
              <Link
                key={ep.id}
                href={`/watch/tv/${tmdbId}/${seasonNumber}/${ep.episodeNumber}` as any}
                className={`group flex flex-col gap-2 rounded-md p-2 transition-colors ${
                  ep.episodeNumber === episodeNumber
                    ? "bg-[var(--color-accent)]/10 ring-1 ring-[var(--color-accent)]"
                    : "hover:bg-[var(--color-surface)]"
                }`}
              >
                <div className="text-sm font-medium">
                  <span className="text-[var(--color-text-muted)]">E{ep.episodeNumber}</span>
                  <span className="ml-2 line-clamp-1 group-hover:text-[var(--color-accent)] transition-colors">
                    {ep.name}
                  </span>
                </div>
                {ep.runtime && (
                  <p className="text-xs text-[var(--color-text-muted)]">{formatRuntime(ep.runtime)}</p>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <section className="mt-12">
            <h3 className="mb-4 text-lg font-semibold tracking-tight">More Like This</h3>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
              {recommendations.map((item) => (
                <MediaCard key={`${item.mediaType}-${item.id}`} item={item} size="sm" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
