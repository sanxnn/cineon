/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import Link from "next/link";
import { Play, Star } from "lucide-react";
import { tmdbImage } from "@/lib/tmdb-images";
import type { ContentSummary } from "@/lib/content";

interface HeroProps {
  item: ContentSummary;
}

export function Hero({ item }: HeroProps) {
  const backdrop = tmdbImage.backdrop(item.backdropPath);
  const poster = tmdbImage.poster(item.posterPath);
  const href = `/${item.mediaType}/${item.id}`;

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: "clamp(420px, 60vh, 680px)" }}
    >
      {/* Backdrop */}
      {backdrop ? (
        <Image
          src={backdrop}
          alt={item.title}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      ) : (
        <div className="absolute inset-0 bg-[var(--color-surface)]" />
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,0.1) 100%), linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 60%)",
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="w-full max-w-screen-2xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-4">
            <div className="flex items-center gap-3">
              {poster && (
                <div className="hidden w-14 overflow-hidden rounded shadow-lg sm:block sm:w-[60px]">
                  <div className="relative aspect-[2/3] overflow-hidden">
                    <Image
                      src={poster}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="60px"
                    />
                  </div>
                </div>
              )}
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[var(--color-text-muted)]">
                  {item.mediaType === "movie" ? "Movie" : "TV Show"}
                </p>
                <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">{item.title}</h1>
              </div>
            </div>

            {item.overview && (
              <p className="hidden text-sm leading-relaxed text-[var(--color-text-secondary)] line-clamp-3 sm:block">
                {item.overview}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {item.rating > 0 && (
                <span className="flex items-center gap-1 rounded bg-black/50 px-2 py-1 text-xs font-medium">
                  <Star className="h-3 w-3 fill-[var(--color-accent)] text-[var(--color-accent)]" />
                  {item.rating.toFixed(1)}
                </span>
              )}
              {item.year && (
                <span className="rounded bg-black/50 px-2 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
                  {item.year}
                </span>
              )}
              <Link
                href={href as any}
                className="flex items-center gap-2 rounded bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
