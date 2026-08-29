/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isTmdbConfigured } from "@/lib/env";
import { tmdb } from "@/lib/tmdb";
import { tmdbImage } from "@/lib/tmdb-images";
import { toDetails, formatDate } from "@/lib/content";
import { NotFoundError } from "@/lib/errors";
import { CastCard } from "@/components/ui/cast-card";
import { MediaCard } from "@/components/ui/media-card";
import { TrailerButton } from "@/components/ui/trailer-button";
import { Seasons } from "./_components/seasons";
import { Star, Calendar, ChevronLeft } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ season?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isTmdbConfigured()) return { title: "TV Show" };
  try {
    const details = await tmdb.tv(parseInt(id, 10));
    return {
      title: details.name,
      description: details.overview || `Watch ${details.name} on Cineon.`,
      openGraph: {
        title: details.name,
        description: details.overview,
        images: details.backdropPath
          ? [{ url: tmdbImage.backdrop(details.backdropPath)!, width: 1280, height: 720 }]
          : details.posterPath
          ? [{ url: tmdbImage.poster(details.posterPath)!, width: 500, height: 750 }]
          : [],
      },
    };
  } catch {
    return { title: "TV Show" };
  }
}

export default async function TvDetailPage({ params, searchParams }: Props) {
  if (!isTmdbConfigured()) {
    return <div className="py-20 text-center text-[var(--color-text-muted)]">TMDB API not configured.</div>;
  }

  const { id } = await params;
  const tmdbId = parseInt(id, 10);
  if (isNaN(tmdbId)) notFound();

  let details;
  try {
    details = await tmdb.tv(tmdbId);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  const d = toDetails(details);
  const backdrop = tmdbImage.backdrop(d.backdropPath);
  const poster = tmdbImage.poster(d.posterPath);
  const { season: seasonParam } = await searchParams;

  const defaultSeason = d.seasons?.[0]?.seasonNumber ?? 1;
  const requestedSeason = seasonParam ? parseInt(seasonParam, 10) : defaultSeason;
  const seasonNumber = Number.isFinite(requestedSeason) ? requestedSeason : defaultSeason;

  let seasonData = null;
  if (d.seasons?.some((s) => s.seasonNumber === seasonNumber)) {
    try {
      seasonData = await tmdb.season(tmdbId, seasonNumber);
    } catch {
      // ignore; will fall back to summary
    }
  }

  const year = d.releaseDate ? d.releaseDate.split("-")[0] : null;
  const firstAirDate = formatDate(d.releaseDate || null);

  return (
    <div className="min-h-screen">
      <div className="relative">
        {backdrop && (
          <div className="absolute inset-0 h-72 overflow-hidden sm:h-96">
            <Image
              src={backdrop}
              alt={d.title}
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent" />
          </div>
        )}
        {!backdrop && <div className="h-48 bg-[var(--color-bg)]" />}
      </div>

      <div className="mx-auto max-w-screen-2xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative pt-4">
          <Link
            href={"/tv" as any}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            TV Shows
          </Link>
        </div>

        <div className="relative -mt-24 flex flex-col gap-6 sm:-mt-32 sm:flex-row sm:gap-8">
          <div className="flex-shrink-0 sm:w-64">
            {poster ? (
              <Image
                src={poster}
                alt={d.title}
                width={256}
                height={384}
                className="w-40 rounded-lg shadow-2xl sm:w-64"
                sizes="(max-width: 640px) 160px, 256px"
              />
            ) : (
              <div className="w-40 rounded-lg bg-[var(--color-surface)] sm:w-64" style={{ aspectRatio: "2/3" }} />
            )}
          </div>

          <div className="flex-1 space-y-4 pt-24 sm:pt-0">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{d.title}</h1>

            {d.tagline && <p className="italic text-[var(--color-text-secondary)]">&ldquo;{d.tagline}&rdquo;</p>}

            <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--color-text-secondary)]">
              {d.rating > 0 && (
                <span className="flex items-center gap-1 rounded bg-[var(--color-surface)] px-2 py-1 text-[var(--color-accent)]">
                  <Star className="h-4 w-4 fill-current" />
                  {d.rating.toFixed(1)}
                </span>
              )}
              {year && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[var(--color-text-muted)]" />
                  {firstAirDate ?? year}
                </span>
              )}
              <span>{d.numberOfSeasons} season{d.numberOfSeasons !== 1 ? "s" : ""}</span>
              <span>{d.numberOfEpisodes} episodes</span>
              {d.status && (
                <span className="rounded bg-[var(--color-surface)] px-2 py-1 text-xs">{d.status}</span>
              )}
            </div>

            {d.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {d.genres.map((g) => (
                  <span
                    key={g.id}
                    className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs text-[var(--color-text-secondary)]"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {d.overview && (
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)]">{d.overview}</p>
            )}

            {details.videos && details.videos.results.length > 0 && (
              <div className="pt-1">
                <TrailerButton videos={details.videos.results} label="Watch Trailer" />
              </div>
            )}

            {d.writers.length > 0 && (
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">Created by</p>
                <p className="text-sm">{d.writers.join(", ")}</p>
              </div>
            )}
          </div>
        </div>

        {/* Cast */}
        {d.cast.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-semibold tracking-tight">Top Cast</h2>
            <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2" style={{ scrollbarWidth: "thin" }}>
              {d.cast.slice(0, 20).map((person) => (
                <CastCard
                  key={person.id}
                  id={person.id}
                  name={person.name}
                  character={person.character}
                  profilePath={person.profilePath}
                />
              ))}
            </div>
          </section>
        )}

        {/* Seasons & Episodes */}
        {d.seasons && d.seasons.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-semibold tracking-tight">Episodes</h2>
            <Seasons
              tvId={tmdbId}
              seasons={d.seasons}
              currentSeason={seasonNumber}
              episodes={seasonData?.episodes ?? []}
            />
          </section>
        )}

        {/* Recommendations */}
        {d.recommendations.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-semibold tracking-tight">More Like This</h2>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
              {d.recommendations.slice(0, 12).map((item) => (
                <MediaCard key={`${item.mediaType}-${item.id}`} item={item} size="sm" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
