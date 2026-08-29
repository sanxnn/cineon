/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isTmdbConfigured } from "@/lib/env";
import { tmdb } from "@/lib/tmdb";
import { tmdbImage } from "@/lib/tmdb-images";
import { toDetails, formatRuntime } from "@/lib/content";
import { vidsrc } from "@/lib/streaming";
import { NotFoundError } from "@/lib/errors";
import { PlayerIframe } from "@/components/player/player-iframe";
import { MediaCard } from "@/components/ui/media-card";
import { ChevronLeft, Calendar, Clock, Star } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isTmdbConfigured()) return { title: "Watch" };
  try {
    const details = await tmdb.movie(parseInt(id, 10));
    return { title: `Watch ${details.title}` };
  } catch {
    return { title: "Watch" };
  }
}

export default async function WatchMoviePage({ params }: Props) {
  if (!isTmdbConfigured()) {
    return <div className="py-20 text-center text-[var(--color-text-muted)]">TMDB API not configured.</div>;
  }

  const { id } = await params;
  const tmdbId = parseInt(id, 10);
  if (isNaN(tmdbId)) notFound();

  let details;
  try {
    details = await tmdb.movie(tmdbId);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  const d = toDetails(details);
  const poster = tmdbImage.poster(d.posterPath);
  const playerSrc = vidsrc.movie(tmdbId);
  const year = d.releaseDate ? d.releaseDate.split("-")[0] : null;
  const runtime = formatRuntime(d.runtime);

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
            href={`/movie/${tmdbId}` as any}
            className="flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to details
          </Link>
          <div className="h-4 w-px bg-[var(--color-border)]" />
          <h1 className="truncate text-sm font-medium sm:text-base">{d.title}</h1>
          {year && <span className="hidden text-sm text-[var(--color-text-muted)] sm:block">{year}</span>}
        </div>
      </div>

      {/* Player */}
      <div className="mx-auto max-w-screen-2xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="rounded-lg overflow-hidden border border-[var(--color-border)] bg-black shadow-2xl">
          <PlayerIframe src={playerSrc} title={`Watch ${d.title}`} />
        </div>

        {/* Info row */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            {poster && (
              <Image
                src={poster}
                alt={d.title}
                width={64}
                height={96}
                className="hidden rounded-md sm:block"
              />
            )}
            <div>
              <h2 className="text-xl font-bold">{d.title}</h2>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-[var(--color-text-secondary)]">
                {d.rating > 0 && (
                  <span className="flex items-center gap-1 text-[var(--color-accent)]">
                    <Star className="h-4 w-4 fill-current" />
                    {d.rating.toFixed(1)}
                  </span>
                )}
                {year && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[var(--color-text-muted)]" />
                    {year}
                  </span>
                )}
                {runtime && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[var(--color-text-muted)]" />
                    {runtime}
                  </span>
                )}
              </div>
              {d.genres.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {d.genres.map((g) => (
                    <span key={g.id} className="rounded-full border border-[var(--color-border)] px-2 py-0.5 text-xs text-[var(--color-text-secondary)]">
                      {g.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {d.overview && (
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {d.overview}
          </p>
        )}

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <section className="mt-12">
            <h3 className="mb-4 text-lg font-semibold tracking-tight">You Might Also Like</h3>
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
