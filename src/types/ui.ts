import { TMDBMovie, TMDBTVShow, TMDBGenre } from './tmdb';

export interface MediaItem {
  id: number;
  title: string;
  originalTitle: string;
  overview: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  releaseDate: string;
  rating: number;
  voteCount: number;
  genres: string[];
  mediaType: 'movie' | 'tv';
  popularity: number;
  adult: boolean;
}

export interface MovieDetails extends MediaItem {
  mediaType: 'movie';
  runtime: number | null;
  budget: number;
  revenue: number;
  imdbId: string;
  tagline: string;
  status: string;
  spokenLanguages: string[];
  productionCompanies: Array<{
    name: string;
    logoUrl: string | null;
    originCountry: string;
  }>;
  videos: Array<{
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    official: boolean;
    publishedAt: string;
  }>;
  similarMovies: MediaItem[];
}

export interface TVShowDetails extends MediaItem {
  mediaType: 'tv';
  firstAirDate: string;
  lastAirDate: string | null;
  numberOfEpisodes: number;
  numberOfSeasons: number;
  inProduction: boolean;
  episodeRunTime: number[];
  status: string;
  createdBy: Array<{
    name: string;
    profileUrl: string | null;
  }>;
  networks: Array<{
    name: string;
    logoUrl: string | null;
    originCountry: string;
  }>;
  seasons: Array<{
    id: number;
    name: string;
    overview: string;
    posterUrl: string | null;
    seasonNumber: number;
    episodeCount: number;
    airDate: string;
  }>;
  videos: Array<{
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    official: boolean;
    publishedAt: string;
  }>;
  similarTVShows: MediaItem[];
}

export interface SearchParams {
  query: string;
  page?: number;
  includeAdult?: boolean;
  language?: string;
  region?: string;
  year?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface Genre {
  id: number;
  name: string;
}

export interface ImageConfiguration {
  baseUrl: string;
  secureBaseUrl: string;
  posterSizes: string[];
  backdropSizes: string[];
  profileSizes: string[];
  stillSizes: string[];
}

export interface APIError {
  code: number;
  message: string;
  type: 'network' | 'api' | 'validation' | 'unknown';
}

export interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: any;
  cache?: RequestCache;
  revalidate?: number;
}