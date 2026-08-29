/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isTmdbConfigured } from "@/lib/env";
import { tmdb } from "@/lib/tmdb";
import { tmdbImage } from "@/lib/tmdb-images";
import { toDetails, formatRuntime, formatDate, languagesToString } from "@/lib/content";
import { NotFoundError } from "@/lib/errors";
import { CastCard } from "@/components/ui/cast-card";
import { MediaCard } from "@/components/ui/media-card";
import { TrailerButton } from "@/components/ui/trailer-button";
import { Play, Calendar, Clock, Star, ChevronLeft } from "lucide-react";
import type { ContentSummary } from "@/lib/content";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isTmdbConfigured()) return { title: "Movie" };
  try {
    const details = await tmdb.movie(parseInt(id, 10));
    return {
      title: details.title,
      description: details.overview || `Watch ${details.title} on Cineon.`,
      openGraph: {
        title: details.title,
        description: details.overview,
        images: details.backdropPath
          ? [{ url: tmdbImage.backdrop(details.backdropPath)!, width: 1280, height: 720 }]
          : details.posterPath
          ? [{ url: tmdbImage.poster(details.posterPath)!, width: 500, height: 750 }]
          : [],
      },
    };
  } catch {
    return { title: "Movie" };
  }
}

export default async function MovieDetailPage({ params }: Props) {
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
  const backdrop = tmdbImage.backdrop(d.backdropPath);
  const poster = tmdbImage.poster(d.posterPath);
  const year = d.releaseDate ? d.releaseDate.split("-")[0] : null;
  const releaseDate = formatDate(d.releaseDate || null);
  const runtime = formatRuntime(d.runtime);
  const languages = languagesToString((details as any).spokenLanguages);

  const recs: ContentSummary[] = d.recommendations.map((r) => ({
    ...r,
    originalTitle: r.title,
  }));

  return (
    <div className="min-h-screen">
      {/* Backdrop hero — starts at viewport top, extends behind the fixed navbar */}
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

      {/* Main content — offset by navbar height so it never sits behind the fixed header */}
      <div className="mx-auto max-w-screen-2xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        {/* Back nav */}
        <div className="relative pt-4">
          <Link
            href={"/movies" as any}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Movies
          </Link>
        </div>

        {/* Info row */}
        <div className="relative -mt-24 flex flex-col gap-6 sm:-mt-32 sm:flex-row sm:gap-8">
          {/* Poster */}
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

          {/* Details */}
          <div className="flex-1 space-y-4 pt-24 sm:pt-0">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{d.title}</h1>

            {d.tagline && (
              <p className="italic text-[var(--color-text-secondary)]">&ldquo;{d.tagline}&rdquo;</p>
            )}

            {/* Meta chips */}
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
                  {releaseDate ?? year}
                </span>
              )}
              {runtime && (
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[var(--color-text-muted)]" />
                  {runtime}
                </span>
              )}
              {d.status && (
                <span className="rounded bg-[var(--color-surface)] px-2 py-1 text-xs">{d.status}</span>
              )}
            </div>

            {/* Genres */}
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

            {/* Overview */}
            {d.overview && (
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {d.overview}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/watch/movie/${tmdbId}` as any}
                className="flex items-center gap-2 rounded bg-[var(--color-accent)] px-6 py-3 font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                <Play className="h-5 w-5 fill-current" />
                Watch Now
              </Link>
              {details.videos && details.videos.results.length > 0 && (
                <TrailerButton videos={details.videos.results} />
              )}
            </div>

            {/* Director */}
            {d.director && (
              <div className="border-t border-[var(--color-border)] pt-4">
                <p className="text-xs text-[var(--color-text-muted)]">Director</p>
                <p className="text-sm font-medium">{d.director}</p>
              </div>
            )}

            {/* Writers */}
            {d.writers.length > 0 && (
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">Writers</p>
                <p className="text-sm">{d.writers.join(", ")}</p>
              </div>
            )}

            {/* Languages */}
            {languages && (
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">Languages</p>
                <p className="text-sm">{languages}</p>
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

        {/* Recommendations */}
        {recs.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-semibold tracking-tight">More Like This</h2>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
              {recs.slice(0, 12).map((item) => (
                <MediaCard key={`${item.mediaType}-${item.id}`} item={item} size="sm" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
