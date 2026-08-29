/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from "next";
import { isTmdbConfigured } from "@/lib/env";
import { tmdb } from "@/lib/tmdb";
import { toSummary } from "@/lib/content";
import { ContentGrid } from "@/components/ui/content-grid";
import { MoviesFilters } from "./_components/filters";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = {
  title: "Movies",
  description: "Browse popular, top rated, now playing, and upcoming movies on Cineon.",
};

const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Popular" },
  { value: "vote_average.desc", label: "Top Rated" },
  { value: "release_date.desc", label: "Newest" },
  { value: "primary_release_date.desc", label: "Now Playing" },
];

interface Props {
  searchParams: Promise<{ sort?: string; genre?: string; year?: string; page?: string }>;
}

export default async function MoviesPage({ searchParams }: Props) {
  if (!isTmdbConfigured()) return <SetupNotice />;

  const { sort = "popularity.desc", genre, year, page = "1" } = await searchParams;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);

  const data = await tmdb.discoverMovies({
    sortBy: sort,
    genreId: genre ? parseInt(genre, 10) : undefined,
    year: year ? parseInt(year, 10) : undefined,
    page: pageNum,
  });

  const genres = await tmdb.genres();
  const items = data.results.map(toSummary);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Movies</h1>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              {data.total_results.toLocaleString()} titles
            </p>
          </div>
        </div>

        <MoviesFilters
          genres={genres.genres}
          sortOptions={SORT_OPTIONS}
          currentSort={sort}
          currentGenre={genre}
          currentYear={year}
          currentPage={pageNum}
          totalPages={data.total_pages}
        />

        {items.length > 0 ? (
          <>
            <ContentGrid items={items} showMediaType />
            {data.total_pages > 1 && (
              <div className="mt-8 flex justify-center gap-2">
                <PaginationHref page={pageNum - 1} total={data.total_pages} label="Previous" disabled={pageNum <= 1} />
                <span className="flex items-center px-3 text-sm text-[var(--color-text-secondary)]">
                  {pageNum} / {data.total_pages}
                </span>
                <PaginationHref page={pageNum + 1} total={data.total_pages} label="Next" disabled={pageNum >= data.total_pages} />
              </div>
            )}
          </>
        ) : (
          <p className="py-12 text-center text-sm text-[var(--color-text-muted)]">No movies found.</p>
        )}
      </div>
    </div>
  );
}

import Link from "next/link";

function PaginationHref({
  page,
  total,
  label,
  disabled,
}: {
  page: number;
  total: number;
  label: string;
  disabled?: boolean;
}) {
  if (disabled || page < 1 || page > total) {
    return (
      <span className="rounded-md border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-text-muted)]">
        {label}
      </span>
    );
  }
  return (
    <Link
      href={`/movies?page=${page}` as any}
      className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-accent)]"
    >
      {label}
    </Link>
  );
}
