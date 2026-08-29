import { Metadata } from "next";
import { Suspense } from "react";
import { isTmdbConfigured } from "@/lib/env";
import { SearchForm } from "./_components/search-form";
import { SearchResults } from "./_components/search-results";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = {
  title: "Search",
  description: "Search for movies and TV shows on Cineon.",
};

interface Props {
  searchParams: Promise<{ q?: string; type?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  if (!isTmdbConfigured()) return <SetupNotice />;

  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight">Search</h1>
        <Suspense>
          <SearchForm initialQuery={query} />
        </Suspense>
        <div className="mt-8">
          {query ? (
            <Suspense
              fallback={
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                      <div className="aspect-[2/3] animate-pulse rounded-md bg-[var(--color-surface)]" />
                      <div className="h-4 w-3/4 animate-pulse rounded bg-[var(--color-surface)]" />
                    </div>
                  ))}
                </div>
              }
            >
              <SearchResults query={query} />
            </Suspense>
          ) : (
            <div className="py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface)]">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-text-muted)]">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </div>
              <p className="mt-4 text-[var(--color-text-secondary)]">Search for movies and TV shows</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
