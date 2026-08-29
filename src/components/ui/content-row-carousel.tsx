"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MediaCard } from "./media-card";
import type { ContentSummary } from "@/lib/content";

interface ContentRowCarouselProps {
  title: string;
  href?: string;
  items: ContentSummary[];
  cardSize?: "sm" | "md" | "lg";
  showMediaType?: boolean;
  emptyMessage?: string;
}

const SCROLL_STEP_PX = 600;

export function ContentRowCarousel({
  title,
  href,
  items,
  cardSize = "md",
  showMediaType,
  emptyMessage,
}: ContentRowCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? SCROLL_STEP_PX : -SCROLL_STEP_PX, behavior: "smooth" });
  }, []);

  if (items.length === 0) {
    if (!emptyMessage) return null;
    return (
      <section className="py-6">
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-3 text-lg font-semibold tracking-tight">{title}</h2>
          <p className="text-sm text-[var(--color-text-muted)]">{emptyMessage}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="group/row relative py-5">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        {/* Header — title on left, arrows on right (outside the card area) */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-end gap-3">
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            {href && (
              <Link
                href={href as any}
                className="hidden items-center gap-1 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)] sm:flex"
              >
                View all
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/80 text-white transition-colors hover:bg-[var(--color-surface-raised)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/80 text-white transition-colors hover:bg-[var(--color-surface-raised)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cards — unobstructed, no overlapping arrows */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto pb-3 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((item) => (
            <div key={`${item.mediaType}-${item.id}`} className="w-36 flex-shrink-0 sm:w-44">
              <MediaCard item={item} size={cardSize} showMediaType={showMediaType} />
            </div>
          ))}
        </div>

        {href && (
          <div className="mt-1 sm:hidden">
            <Link
              href={href as any}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              View all
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
