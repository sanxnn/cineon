"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Film, Search } from "lucide-react";
import { MediaCard } from "@/components/ui/media-card";
import type { ContentSummary } from "@/lib/content";

const STORAGE_KEY = "cineon_favorites";

function readFavorites(): ContentSummary[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function FavoritesPage() {
  const [items, setItems] = useState<ContentSummary[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [mounted, setMounted] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setItems(readFavorites());
    setMounted(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!mounted) {
    return (
      <div className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight">Favorites</h1>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[2/3] animate-pulse rounded-md bg-[var(--color-surface)]" />
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-screen-2xl flex-col items-center justify-center gap-4 px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface)]">
          <Bookmark className="h-7 w-7 text-[var(--color-text-muted)]" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">No favorites yet</h1>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Browse movies and TV shows, then add them to your favorites.
          </p>
        </div>
        <div className="mt-2 flex gap-3">
          <Link
            href="/movies"
            className="flex items-center gap-2 rounded bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            <Film className="h-4 w-4" />
            Browse Movies
          </Link>
          <Link
            href="/search"
            className="flex items-center gap-2 rounded border border-[var(--color-border)] bg-transparent px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:border-white/20 hover:text-white"
          >
            <Search className="h-4 w-4" />
            Search
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Favorites</h1>
      <p className="mb-6 text-sm text-[var(--color-text-secondary)]">
        {items.length} {items.length === 1 ? "title" : "titles"} saved
      </p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
        {items.map((item) => (
          <MediaCard key={`${item.mediaType}-${item.id}`} item={item} size="sm" />
        ))}
      </div>
    </div>
  );
}
