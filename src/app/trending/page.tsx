/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from "next";
import { isTmdbConfigured } from "@/lib/env";
import { tmdb } from "@/lib/tmdb";
import { toSummary } from "@/lib/content";
import { ContentGrid } from "@/components/ui/content-grid";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = {
  title: "Trending",
  description: "Trending movies and TV shows this week.",
};

interface Props {
  searchParams: Promise<{ period?: string }>;
}

export default async function TrendingPage({ searchParams }: Props) {
  if (!isTmdbConfigured()) return <SetupNotice />;

  const { period = "week" } = await searchParams;
  const timeWindow: "day" | "week" = period === "day" ? "day" : "week";

  const [movies, tv] = await Promise.allSettled([
    tmdb.trendingMovies(timeWindow),
    tmdb.trendingTv(timeWindow),
  ]);

  const movieItems =
    movies.status === "fulfilled" ? movies.value.results.map(toSummary) : [];
  const tvItems =
    tv.status === "fulfilled" ? tv.value.results.map(toSummary) : [];

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Trending</h1>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            What people are watching right now
          </p>
        </div>
        <div className="flex gap-1 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-1 text-sm">
          <PeriodLink period="day" current={timeWindow} label="Today" />
          <PeriodLink period="week" current={timeWindow} label="This Week" />
        </div>
      </div>

      {movieItems.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Trending Movies</h2>
          <ContentGrid items={movieItems} showMediaType />
        </section>
      )}
      {tvItems.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold">Trending TV Shows</h2>
          <ContentGrid items={tvItems} showMediaType />
        </section>
      )}
    </div>
  );
}

import Link from "next/link";

function PeriodLink({ period, current, label }: { period: "day" | "week"; current: string; label: string }) {
  const active = period === current;
  return (
    <Link
      href={`/trending?period=${period}` as any}
      className={`rounded-md px-3 py-1.5 font-medium transition-colors ${
        active
          ? "bg-[var(--color-accent)] text-white"
          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
      }`}
    >
      {label}
    </Link>
  );
}
