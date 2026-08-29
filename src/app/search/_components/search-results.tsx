"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { ContentGrid } from "@/components/ui/content-grid";
import { EmptyState } from "@/components/ui/empty-state";
import type { ContentSummary } from "@/lib/content";

interface Props {
  query: string;
}

interface SearchState {
  movies: ContentSummary[];
  tv: ContentSummary[];
  total: number;
  loading: boolean;
  error: string | null;
}

export function SearchResults({ query }: Props) {
  const [state, setState] = useState<SearchState>({
    movies: [],
    tv: [],
    total: 0,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: null }));

    async function run() {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (cancelled) return;
        setState({
          movies: data.movies ?? [],
          tv: data.tv ?? [],
          total: data.total ?? 0,
          loading: false,
          error: null,
        });
      } catch (err: any) {
        if (!cancelled) {
          setState((s) => ({ ...s, loading: false, error: err.message ?? "Search failed" }));
        }
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [query]);

  if (state.loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="aspect-[2/3] animate-pulse rounded-md bg-[var(--color-surface)]" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-[var(--color-surface)]" />
          </div>
        ))}
      </div>
    );
  }

  if (state.error) {
    return <EmptyState title="Search failed" message={state.error} icon="search" />;
  }

  const allItems = [...state.movies, ...state.tv];

  if (allItems.length === 0) {
    return (
      <EmptyState
        title={`No results for "${query}"`}
        message="Try a different search term."
        icon="search"
      />
    );
  }

  return (
    <div className="space-y-10">
      {state.movies.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-semibold">
            Movies <span className="text-sm font-normal text-[var(--color-text-muted)]">({state.movies.length})</span>
          </h2>
          <ContentGrid items={state.movies} showMediaType />
        </section>
      )}
      {state.tv.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-semibold">
            TV Shows <span className="text-sm font-normal text-[var(--color-text-muted)]">({state.tv.length})</span>
          </h2>
          <ContentGrid items={state.tv} showMediaType />
        </section>
      )}
    </div>
  );
}
