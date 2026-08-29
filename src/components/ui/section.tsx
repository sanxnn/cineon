/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ContentSummary } from "@/lib/content";
import { MediaCard } from "./media-card";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface SectionProps {
  title: string;
  href?: string;
  items: ContentSummary[];
  variant?: "grid" | "list";
  cardSize?: "sm" | "md" | "lg";
}

export function Section({ title, href, items, cardSize = "md" }: SectionProps) {
  if (!items.length) return null;

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-screen-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {href && (
            <Link
              href={href as any}
              className="flex items-center gap-1 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
            >
              See all
              <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
          {items.slice(0, 14).map((item) => (
            <MediaCard key={item.id} item={item} size={cardSize} />
          ))}
        </div>
      </div>
    </section>
  );
}
