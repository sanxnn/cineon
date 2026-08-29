// Subset of TMDB types used by Cineon. The full TMDB schema is large;
// we type only the fields we consume and let `unknown` swallow the rest.

export type MediaType = "movie" | "tv";

export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbVideo {
  id: string;
  key: string;
  site: string;
  type: string;
  official: boolean;
}

export interface TmdbCastMember {
  id: number;
  name: string;
  character?: string;
  profilePath: string | null;
}

export interface TmdbCrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profilePath: string | null;
}

export interface TmdbCredits {
  cast: TmdbCastMember[];
  crew: TmdbCrewMember[];
}

export interface TmdbProductionCompany {
  id: number;
  name: string;
  logoPath: string | null;
  originCountry: string;
}

export interface TmdbSpokenLanguage {
  englishName: string;
  iso6391: string;
  name: string;
}

export interface TmdbNetwork {
  id: number;
  name: string;
  logoPath: string | null;
  originCountry: string;
}

interface BaseSummary {
  id: number;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  voteCount: number;
  genreIds: number[];
  popularity: number;
}

export interface TmdbMovieSummary extends BaseSummary {
  title: string;
  originalTitle: string;
  releaseDate: string;
  mediaType?: "movie";
}

export interface TmdbTvSummary extends BaseSummary {
  name: string;
  originalName: string;
  firstAirDate: string;
  originCountry: string[];
  mediaType?: "tv";
}

export type TmdbAnySummary = (TmdbMovieSummary | TmdbTvSummary) & {
  mediaType: MediaType;
};

export interface TmdbPerson {
  id: number;
  name: string;
  knownForDepartment: string;
  profilePath: string | null;
  mediaType?: "person";
}

export type TmdbSearchResult = (TmdbAnySummary | (TmdbPerson & { mediaType: "person" })) & {
  mediaType: MediaType | "person";
};

export interface TmdbPaged<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbMovieDetails extends TmdbMovieSummary {
  tagline: string;
  runtime: number;
  status: string;
  genres: TmdbGenre[];
  productionCompanies: TmdbProductionCompany[];
  productionCountries: { iso31661: string; name: string }[];
  spokenLanguages: TmdbSpokenLanguage[];
  credits?: TmdbCredits;
  videos?: { results: TmdbVideo[] };
  similar?: TmdbPaged<TmdbMovieSummary>;
  recommendations?: TmdbPaged<TmdbMovieSummary>;
}

export interface TmdbTvDetails extends TmdbTvSummary {
  tagline: string;
  episodeRunTime: number[];
  status: string;
  numberOfSeasons: number;
  numberOfEpisodes: number;
  genres: TmdbGenre[];
  seasons: TmdbTvSeasonSummary[];
  networks: TmdbNetwork[];
  createdBy: { id: number; name: string; profilePath: string | null }[];
  credits?: TmdbCredits;
  videos?: { results: TmdbVideo[] };
  similar?: TmdbPaged<TmdbTvSummary>;
  recommendations?: TmdbPaged<TmdbTvSummary>;
}

export interface TmdbTvSeasonSummary {
  id: number;
  seasonNumber: number;
  name: string;
  episodeCount: number;
  posterPath: string | null;
  overview: string;
  airDate: string | null;
}

export interface TmdbTvEpisode {
  id: number;
  episode_number: number;
  season_number: number;
  name: string;
  overview: string;
  air_date: string | null;
  runtime: number | null;
  still_path: string | null;
  vote_average: number;
}

export interface TmdbSeasonDetails {
  id: number;
  seasonNumber: number;
  name: string;
  overview: string;
  episodes: TmdbTvEpisode[];
}
