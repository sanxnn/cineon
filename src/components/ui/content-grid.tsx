import { MediaCard } from "./media-card";
import type { ContentSummary } from "@/lib/content";

interface ContentGridProps {
  items: ContentSummary[];
  cardSize?: "sm" | "md" | "lg";
  showMediaType?: boolean;
  emptyMessage?: string;
}

export function ContentGrid({
  items,
  cardSize = "md",
  showMediaType,
  emptyMessage,
}: ContentGridProps) {
  if (items.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-[var(--color-text-muted)]">
        {emptyMessage ?? "No content available."}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-4">
      {items.map((item) => (
        <MediaCard
          key={`${item.mediaType}-${item.id}`}
          item={item}
          size={cardSize}
          showMediaType={showMediaType}
        />
      ))}
    </div>
  );
}
