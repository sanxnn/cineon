import { Metadata } from "next";
import { isTmdbConfigured } from "@/lib/env";
import { tmdb } from "@/lib/tmdb";
import { toSummary } from "@/lib/content";
import { ContentRowCarousel } from "@/components/ui/content-row-carousel";
import { HeroCarousel } from "@/components/ui/hero-carousel";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = {
  title: "Cineon — Movies & TV",
  description: "Discover trending movies and TV shows. Track what you watch.",
};

export default async function HomePage() {
  if (!isTmdbConfigured()) {
    return <SetupNotice />;
  }

  const [trending, popularMovies, popularTv, topRated, trendingTv] = await Promise.allSettled([
    tmdb.trending("week"),
    tmdb.popularMovies(),
    tmdb.popularTv(),
    tmdb.topRatedMovies(),
    tmdb.trendingTv("week"),
  ]);

  const trendingItems = trending.status === "fulfilled" ? trending.value.results.map(toSummary) : [];
  const movieItems = popularMovies.status === "fulfilled" ? popularMovies.value.results.map(toSummary) : [];
  const tvItems = popularTv.status === "fulfilled" ? popularTv.value.results.map(toSummary) : [];
  const topRatedItems = topRated.status === "fulfilled" ? topRated.value.results.map(toSummary) : [];
  const trendingTvItems = trendingTv.status === "fulfilled" ? trendingTv.value.results.map(toSummary) : [];

  return (
    <div className="min-h-screen">
      <HeroCarousel items={trendingItems} />

      <div className="space-y-1 pb-12">
        {trendingItems.length > 0 && (
          <ContentRowCarousel title="Trending This Week" href="/trending" items={trendingItems} />
        )}
        {movieItems.length > 0 && (
          <ContentRowCarousel title="Popular Movies" href="/movies" items={movieItems} />
        )}
        {tvItems.length > 0 && (
          <ContentRowCarousel title="Popular TV Shows" href="/tv" items={tvItems} />
        )}
        {topRatedItems.length > 0 && (
          <ContentRowCarousel title="Top Rated Movies" href="/movies?sort=top_rated" items={topRatedItems} />
        )}
        {trendingTvItems.length > 0 && (
          <ContentRowCarousel title="Trending TV This Week" items={trendingTvItems} />
        )}
      </div>
    </div>
  );
}
