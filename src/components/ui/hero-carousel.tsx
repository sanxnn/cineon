/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

/* eslint-disable react-hooks/exhaustive-deps */

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Star } from "lucide-react";
import { tmdbImage } from "@/lib/tmdb-images";
import type { ContentSummary } from "@/lib/content";

interface HeroCarouselProps {
  items: ContentSummary[];
}

const AUTOPLAY_MS = 5000;

export function HeroCarousel({ items }: HeroCarouselProps) {
  // Only show items that have a backdrop for the cinematic effect
  const backdropItems = items.filter((i) => i.backdropPath);
  const hasMultiple = backdropItems.length > 1;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = backdropItems.length || 1;

  const go = (next: number) => {
    setIndex(((next % total) + total) % total);
  };

  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  // Pause timer on hover/focus within the hero
  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);

  useEffect(() => {
    if (!hasMultiple) return;
    if (paused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(next, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hasMultiple, paused, next]);

  // Keyboard navigation
  useEffect(() => {
    if (!hasMultiple) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [hasMultiple, next, prev]);

  const item = backdropItems[index] ?? backdropItems[0];
  if (!item) return null;

  const poster = tmdbImage.poster(item.posterPath);
  const href = `/${item.mediaType}/${item.id}`;

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{ height: "clamp(400px, 58vh, 660px)" }}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {/* Backdrop slides */}
      {backdropItems.map((slide, i) => (
        <div
          key={`${slide.mediaType}-${slide.id}`}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === index ? 1 : 0, zIndex: 0 }}
        >
          <Image
            src={tmdbImage.backdrop(slide.backdropPath)!}
            alt={slide.title}
            fill
            priority={i === 0}
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      ))}

      {/* Cinematic gradient */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.65) 45%, rgba(10,10,10,0.15) 75%, transparent 100%), linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.4) 40%, transparent 65%)",
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 z-[2] flex flex-col justify-end">
        <div className="mx-auto w-full max-w-screen-2xl px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
          <div className="max-w-lg space-y-3 lg:max-w-xl lg:space-y-4">
            {/* Media type + Title */}
            <div className="flex items-center gap-3">
              {poster && (
                <div className="hidden overflow-hidden rounded-md shadow-xl ring-1 ring-white/10 sm:block sm:w-[68px]">
                  <div className="relative aspect-[2/3] overflow-hidden">
                    <Image
                      src={poster}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="68px"
                    />
                  </div>
                </div>
              )}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                  {item.mediaType === "movie" ? "Featured Movie" : "Featured TV Show"}
                </p>
                <h1 className="text-[1.65rem] font-bold tracking-tight text-[var(--color-text-primary)] lg:text-4xl">
                  {item.title}
                </h1>
              </div>
            </div>

            {/* Overview */}
            {item.overview && (
              <p className="hidden text-xs leading-relaxed text-[var(--color-text-secondary)] line-clamp-2 sm:block sm:text-sm lg:line-clamp-3">
                {item.overview}
              </p>
            )}

            {/* Meta + CTA */}
            <div className="flex flex-wrap items-center gap-3">
              {item.rating > 0 && (
                <span className="flex items-center gap-1 rounded-sm bg-black/60 px-2 py-0.5 text-xs font-semibold text-[var(--color-accent)] ring-1 ring-white/10">
                  <Star className="h-3 w-3 fill-current" />
                  {item.rating.toFixed(1)}
                </span>
              )}
              {item.year && (
                <span className="rounded-sm bg-black/60 px-2 py-0.5 text-xs font-medium text-[var(--color-text-secondary)] ring-1 ring-white/10">
                  {item.year}
                </span>
              )}
              {item.genreIds.slice(0, 2).map((gid) => (
                <span
                  key={gid}
                  className="rounded-sm bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/70 ring-1 ring-white/10"
                >
                  {gid}
                </span>
              ))}
              <Link
                href={href as any}
                className="flex items-center gap-2 rounded-sm bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[var(--color-accent-hover)] hover:shadow-xl active:scale-[0.97]"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation controls — only show when multiple items */}
      {hasMultiple && (
        <>
          {/* Prev / Next */}
          <button
            onClick={() => {
              prev();
              resume();
            }}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 z-[3] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-all hover:bg-black/70 hover:opacity-100 focus-visible:opacity-100 group-hover:opacity-60 sm:left-4 sm:h-10 sm:w-10"
            style={{ transition: "opacity 200ms, background 150ms" }}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => {
              next();
              resume();
            }}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 z-[3] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-all hover:bg-black/70 hover:opacity-100 focus-visible:opacity-100 group-hover:opacity-60 sm:right-4 sm:h-10 sm:w-10"
            style={{ transition: "opacity 200ms, background 150ms" }}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-4 left-1/2 z-[3] flex -translate-x-1/2 gap-1.5 sm:bottom-6">
            {backdropItems.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  go(i);
                  resume();
                }}
                aria-label={`Go to slide ${i + 1}`}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? "28px" : "8px",
                  background: i === index
                    ? "var(--color-accent)"
                    : "rgba(255,255,255,0.35)",
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
