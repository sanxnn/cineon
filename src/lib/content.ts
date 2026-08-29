/* eslint-disable @typescript-eslint/no-explicit-any */
// Normalize TMDB data into a single shape so UI components don't have
// to branch on movie vs TV for every field.
import type { MediaType, TmdbAnySummary, TmdbMovieDetails, TmdbTvDetails, TmdbSearchResult } from "@/types/tmdb";

export interface ContentSummary {
  id: number;
  mediaType: MediaType;
  title: string;
  originalTitle: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string; // ISO string or ""
  year: string | null;
  rating: number;
  voteCount: number;
  genreIds: number[];
}

export interface ContentDetails extends ContentSummary {
  tagline: string;
  status: string;
  genres: { id: number; name: string }[];
  // Movie-specific
  runtime?: number;
  // TV-specific
  numberOfSeasons?: number;
  numberOfEpisodes?: number;
  episodeRunTime?: number[];
  seasons?: { id: number; seasonNumber: number; name: string; episodeCount: number; overview: string; airDate: string | null; posterPath: string | null }[];
  cast: { id: number; name: string; character?: string; profilePath: string | null }[];
  crew: { id: number; name: string; job: string; profilePath: string | null }[];
  director: string | null;
  writers: string[];
  recommendations: ContentSummary[];
  similar: ContentSummary[];
}

function yearOf(date: string | undefined | null): string | null {
  if (!date) return null;
  const y = date.split("-")[0];
  return y || null;
}

export function toSummary(item: TmdbAnySummary | TmdbSearchResult): ContentSummary {
  // TMDB API returns snake_case keys (poster_path, backdrop_path, etc.)
  const m = item as unknown as Record<string, unknown>;

  if ((m.media_type as string) === "person") {
    return {
      id: m.id as number,
      mediaType: "movie",
      title: (m.name as string) ?? "Unknown",
      originalTitle: (m.name as string) ?? "Unknown",
      overview: "",
      posterPath: (m.profile_path as string | null) ?? null,
      backdropPath: null,
      releaseDate: "",
      year: null,
      rating: 0,
      voteCount: 0,
      genreIds: [],
    };
  }

  // Detect kind from the fields actually present in the TMDB response.
  // `/trending/all` and `/search/multi` set media_type; most endpoints omit it.
  const explicit = m.media_type ?? m.mediaType;
  const isMovie =
    explicit === "movie" ||
    (explicit !== "tv" && typeof m.title === "string" && typeof m.name !== "string");

  const releaseDate = isMovie ? (m.release_date as string) : (m.first_air_date as string);
  return {
    id: m.id as number,
    mediaType: isMovie ? "movie" : "tv",
    title: isMovie ? (m.title as string) : (m.name as string),
    originalTitle: isMovie ? (m.original_title as string) : (m.original_name as string),
    overview: (m.overview as string) ?? "",
    posterPath: (m.poster_path as string | null) ?? null,
    backdropPath: (m.backdrop_path as string | null) ?? null,
    releaseDate: releaseDate ?? "",
    year: yearOf(releaseDate),
    rating: (m.vote_average as number) ?? 0,
    voteCount: (m.vote_count as number) ?? 0,
    genreIds: (m.genre_ids as number[]) ?? [],
  };
}

export function toDetails(details: TmdbMovieDetails | TmdbTvDetails): ContentDetails {
  const isMovie = "title" in details;
  // TMDB API returns snake_case keys throughout the details response.
  const d = details as unknown as Record<string, unknown>;
  const base = toSummary({ ...d, mediaType: isMovie ? "movie" : "tv" } as TmdbAnySummary);

  const cast = ((d.credits as any)?.cast ?? []).slice(0, 24).map((c: any) => ({
    id: c.id as number,
    name: c.name as string,
    character: c.character as string | undefined,
    profilePath: (c.profile_path as string | null) ?? null,
  }));
  const crew = ((d.credits as any)?.crew ?? []).map((c: any) => ({
    id: c.id as number,
    name: c.name as string,
    job: c.job as string,
    profilePath: (c.profile_path as string | null) ?? null,
  }));
  const director = isMovie
    ? crew.find((c: any) => c.job === "Director")?.name ?? null
    : null;
  const writers = isMovie
    ? crew
        .filter((c: any) => ["Writer", "Screenplay"].includes(c.job))
        .slice(0, 3)
        .map((c: any) => c.name as string)
    : ((d.created_by as any[]) ?? []).map((c: any) => c.name as string);

  const recs = ((d.recommendations as any)?.results ?? []) as any[];
  const sims = ((d.similar as any)?.results ?? []) as any[];
  const recommendations = recs.map((r) => toSummary({ ...r, mediaType: isMovie ? "movie" : "tv" }));
  const similar = sims.map((r) => toSummary({ ...r, mediaType: isMovie ? "movie" : "tv" }));

  return {
    ...base,
    tagline: (d.tagline as string) ?? "",
    status: (d.status as string) ?? "",
    genres: ((d.genres as any[]) ?? []).map((g: any) => ({ id: g.id as number, name: g.name as string })),
    cast,
    crew: crew.slice(0, 12),
    director,
    writers,
    recommendations,
    similar,
    ...(isMovie
      ? { runtime: (d.runtime as number | undefined) ?? (d.episode_run_time as number[])?.[0] }
      : {
          numberOfSeasons: (d.number_of_seasons as number) ?? 0,
          numberOfEpisodes: (d.number_of_episodes as number) ?? 0,
          episodeRunTime: (d.episode_run_time as number[]) ?? [],
          seasons: ((d.seasons as any[]) ?? [])
            .filter((s: any) => s.season_number > 0)
            .map((s: any) => ({
              id: s.id as number,
              seasonNumber: s.season_number as number,
              name: s.name as string,
              episodeCount: s.episode_count as number,
              overview: s.overview as string,
              airDate: s.air_date as string | null,
              posterPath: (s.poster_path as string | null) ?? null,
            })),
        }),
  };
}

export function formatRuntime(minutes: number | undefined | null): string | null {
  if (!minutes || minutes <= 0) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function formatDate(date: string | null | undefined): string | null {
  if (!date) return null;
  const d = new Date(date);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function languagesToString(languages: { englishName: string }[] | undefined): string | null {
  if (!languages || languages.length === 0) return null;
  return languages.map((l) => l.englishName).join(", ");
}

// TMDB season episodes are returned with snake_case keys.
// Normalize to camelCase so consumers can use consistent property names.
export function toEpisode(raw: Record<string, unknown>): {
  id: number;
  episodeNumber: number;
  seasonNumber: number;
  name: string;
  overview: string;
  airDate: string | null;
  runtime: number | null;
  stillPath: string | null;
  voteAverage: number;
} {
  return {
    id: raw.id as number,
    episodeNumber: raw.episode_number as number,
    seasonNumber: raw.season_number as number,
    name: (raw.name as string) ?? "",
    overview: (raw.overview as string) ?? "",
    airDate: (raw.air_date as string | null) ?? null,
    runtime: (raw.runtime as number | null) ?? null,
    stillPath: (raw.still_path as string | null) ?? null,
    voteAverage: (raw.vote_average as number) ?? 0,
  };
}

export function toEpisodes(raw: unknown[]): ReturnType<typeof toEpisode>[] {
  return (raw as Record<string, unknown>[]).map(toEpisode);
}
