// TMDB API client. All network calls to TMDB go through this module.
// Throws if TMDB_API_KEY is not set; callers must handle errors.
import "server-only";
import { env, isTmdbConfigured } from "@/lib/env";
import { TmdbError, NotFoundError } from "@/lib/errors";
import type {
  TmdbAnySummary,
  TmdbMovieDetails,
  TmdbTvDetails,
  TmdbPaged,
  TmdbSeasonDetails,
  TmdbGenre,
  TmdbCredits,
  TmdbSearchResult,
} from "@/types/tmdb";

const BASE = "https://api.themoviedb.org/3";

export const tmdb = {
  // ── Fetch helper ──────────────────────────────────────────────────────────

  async fetch<T>(path: string, params: Record<string, string | number> = {}): Promise<T> {
    if (!isTmdbConfigured()) {
      throw new Error("TMDB_API_KEY is not set");
    }

    const url = new URL(`${BASE}${path}`);
    url.searchParams.set("api_key", env.tmdbApiKey!);
    for (const [k, v] of Object.entries(params)) {
      url.searchParams.set(k, String(v));
    }

    const res = await fetch(url.toString(), {
      next: { revalidate: 3600 }, // cache responses for 1 hour
    });

    if (!res.ok) {
      if (res.status === 404) {
        throw new NotFoundError(`TMDB 404 for ${path}`);
      }
      throw new TmdbError(`TMDB ${res.status} for ${path}`, res.status);
    }

    return res.json() as Promise<T>;
  },

  // ── Movies ────────────────────────────────────────────────────────────────

  async trendingMovies(timeWindow: "day" | "week" = "week"): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch(`/trending/movie/${timeWindow}`);
  },

  async popularMovies(page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/movie/popular", { page });
  },

  async topRatedMovies(page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/movie/top_rated", { page });
  },

  async nowPlaying(page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/movie/now_playing", { page });
  },

  async upcoming(page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/movie/upcoming", { page });
  },

  async movie(id: number): Promise<TmdbMovieDetails> {
    return this.fetch(`/movie/${id}`, {
      append_to_response: "credits,videos,similar,recommendations",
    });
  },

  async discoverMovies(params: {
    genreId?: number;
    sortBy?: string;
    year?: number;
    page?: number;
  }): Promise<TmdbPaged<TmdbAnySummary>> {
    const q: Record<string, string | number> = { page: params.page ?? 1 };
    if (params.genreId) q.with_genres = params.genreId;
    if (params.sortBy) q.sort_by = params.sortBy;
    if (params.year) q.primary_release_year = params.year;
    return this.fetch("/discover/movie", q);
  },

  // ── TV ────────────────────────────────────────────────────────────────────

  async trendingTv(timeWindow: "day" | "week" = "week"): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch(`/trending/tv/${timeWindow}`);
  },

  async popularTv(page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/tv/popular", { page });
  },

  async topRatedTv(page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/tv/top_rated", { page });
  },

  async airingToday(page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/tv/airing_today", { page });
  },

  async onTheAir(page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/tv/on_the_air", { page });
  },

  async tv(id: number): Promise<TmdbTvDetails> {
    return this.fetch(`/tv/${id}`, {
      append_to_response: "credits,videos,similar,recommendations",
    });
  },

  async discoverTv(params: {
    genreId?: number;
    sortBy?: string;
    page?: number;
  }): Promise<TmdbPaged<TmdbAnySummary>> {
    const q: Record<string, string | number> = { page: params.page ?? 1 };
    if (params.genreId) q.with_genres = params.genreId;
    if (params.sortBy) q.sort_by = params.sortBy;
    return this.fetch("/discover/tv", q);
  },

  // ── Seasons ───────────────────────────────────────────────────────────────

  async season(tvId: number, seasonNumber: number): Promise<TmdbSeasonDetails> {
    return this.fetch(`/tv/${tvId}/season/${seasonNumber}`);
  },

  // ── Genres ───────────────────────────────────────────────────────────────

  async genres(): Promise<{ genres: TmdbGenre[] }> {
    return this.fetch("/genre/movie/list");
  },

  async tvGenres(): Promise<{ genres: TmdbGenre[] }> {
    return this.fetch("/genre/tv/list");
  },

  // ── Search ────────────────────────────────────────────────────────────────

  async searchMulti(query: string, page = 1): Promise<TmdbPaged<TmdbSearchResult>> {
    return this.fetch("/search/multi", { query, page });
  },

  async searchMovies(query: string, page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/search/movie", { query, page });
  },

  async searchTv(query: string, page = 1): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch("/search/tv", { query, page });
  },

  // ── Combined ─────────────────────────────────────────────────────────────

  async trending(timeWindow: "day" | "week" = "week"): Promise<TmdbPaged<TmdbAnySummary>> {
    return this.fetch(`/trending/all/${timeWindow}`);
  },

  // ── Credits ───────────────────────────────────────────────────────────────

  async movieCredits(id: number): Promise<TmdbCredits> {
    return this.fetch(`/movie/${id}/credits`);
  },

  async tvCredits(id: number): Promise<TmdbCredits> {
    return this.fetch(`/tv/${id}/credits`);
  },
};
