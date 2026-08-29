/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MediaCard } from "./media-card";
import type { ContentSummary } from "@/lib/content";

interface ContentRowProps {
  title: string;
  href?: string;
  items: ContentSummary[];
  cardSize?: "sm" | "md" | "lg";
  showMediaType?: boolean;
  emptyMessage?: string;
}

export function ContentRow({
  title,
  href,
  items,
  cardSize = "md",
  showMediaType,
  emptyMessage,
}: ContentRowProps) {
  if (items.length === 0) {
    if (!emptyMessage) return null;
    return (
      <section className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-screen-2xl">
          <h2 className="mb-3 text-xl font-semibold tracking-tight">{title}</h2>
          <p className="text-sm text-[var(--color-text-muted)]">{emptyMessage}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-end justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {href && (
            <Link
              href={href as any}
              className="flex items-center gap-1 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <div
          className="-mx-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          style={{ scrollbarWidth: "thin" }}
        >
          <div className="grid auto-cols-[10rem] grid-flow-col gap-3 sm:auto-cols-[12rem] sm:gap-4">
            {items.map((item) => (
              <MediaCard key={`${item.mediaType}-${item.id}`} item={item} size={cardSize} showMediaType={showMediaType} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
