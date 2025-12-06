import {
  useQuery,
  UseQueryOptions,
  UseInfiniteQueryOptions,
} from '@tanstack/react-query';
import { TMDBClient } from '../client';
import {
  TMDBMovie,
  TMDBTVShow,
  TMDBSearchResult,
  TMDBPaginatedResponse,
  TMDBConfiguration,
  TMDBGenre,
  TMDBQueryParams,
  TMDBMediaType,
  TMDBTimeWindow,
} from '../types';
import { FetchError } from '../utils/fetch';

// Create a singleton instance of the TMDB client
const tmdbClient = new TMDBClient();

// Base query options
const baseQueryOptions = {
  retry: 3,
  retryDelay: (attemptIndex: number) => Math.min(1000 * 2 ** attemptIndex, 30000),
  staleTime: 5 * 60 * 1000, // 5 minutes
  gcTime: 10 * 60 * 1000, // 10 minutes (was cacheTime)
};

/**
 * Hook to get API configuration
 */
export function useConfiguration(options?: UseQueryOptions<TMDBConfiguration, FetchError>) {
  return useQuery({
    queryKey: ['tmdb', 'configuration'],
    queryFn: () => tmdbClient.getConfiguration(),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get popular movies
 */
export function usePopularMovies(
  page: number = 1,
  language: string = 'en-US',
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'movies', 'popular', page, language],
    queryFn: () => tmdbClient.getPopularMovies(page, language),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get top rated movies
 */
export function useTopRatedMovies(
  page: number = 1,
  language: string = 'en-US',
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'movies', 'top-rated', page, language],
    queryFn: () => tmdbClient.getTopRatedMovies(page, language),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get upcoming movies
 */
export function useUpcomingMovies(
  page: number = 1,
  language: string = 'en-US',
  region?: string,
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'movies', 'upcoming', page, language, region],
    queryFn: () => tmdbClient.getUpcomingMovies(page, language, region),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get now playing movies
 */
export function useNowPlayingMovies(
  page: number = 1,
  language: string = 'en-US',
  region?: string,
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'movies', 'now-playing', page, language, region],
    queryFn: () => tmdbClient.getNowPlayingMovies(page, language, region),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get popular TV shows
 */
export function usePopularTVShows(
  page: number = 1,
  language: string = 'en-US',
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'tv', 'popular', page, language],
    queryFn: () => tmdbClient.getPopularTVShows(page, language),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get top rated TV shows
 */
export function useTopRatedTVShows(
  page: number = 1,
  language: string = 'en-US',
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'tv', 'top-rated', page, language],
    queryFn: () => tmdbClient.getTopRatedTVShows(page, language),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get TV shows on the air
 */
export function useTVShowsOnAir(
  page: number = 1,
  language: string = 'en-US',
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'tv', 'on-the-air', page, language],
    queryFn: () => tmdbClient.getTVShowsOnAir(page, language),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get TV shows airing today
 */
export function useTVShowsAiringToday(
  page: number = 1,
  language: string = 'en-US',
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'tv', 'airing-today', page, language],
    queryFn: () => tmdbClient.getTVShowsAiringToday(page, language),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get trending content
 */
export function useTrending(
  mediaType: TMDBMediaType = 'all',
  timeWindow: TMDBTimeWindow = 'day',
  page: number = 1,
  options?: UseQueryOptions<TMDBSearchResult<TMDBMovie | TMDBTVShow>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'trending', mediaType, timeWindow, page],
    queryFn: () => tmdbClient.getTrending(mediaType, timeWindow, page),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to search movies
 */
export function useSearchMovies(
  query: string,
  page: number = 1,
  includeAdult: boolean = false,
  language: string = 'en-US',
  region?: string,
  year?: number,
  options?: UseQueryOptions<TMDBSearchResult<TMDBMovie>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'search', 'movies', query, page, includeAdult, language, region, year],
    queryFn: () => tmdbClient.searchMovies(query, page, includeAdult, language, region, year),
    enabled: !!query,
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to search TV shows
 */
export function useSearchTVShows(
  query: string,
  page: number = 1,
  includeAdult: boolean = false,
  language: string = 'en-US',
  region?: string,
  year?: number,
  options?: UseQueryOptions<TMDBSearchResult<TMDBTVShow>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'search', 'tv', query, page, includeAdult, language, region, year],
    queryFn: () => tmdbClient.searchTVShows(query, page, includeAdult, language, region, year),
    enabled: !!query,
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to multi-search
 */
export function useSearchMulti(
  query: string,
  page: number = 1,
  includeAdult: boolean = false,
  language: string = 'en-US',
  region?: string,
  options?: UseQueryOptions<TMDBSearchResult<TMDBMovie | TMDBTVShow>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'search', 'multi', query, page, includeAdult, language, region],
    queryFn: () => tmdbClient.searchMulti(query, page, includeAdult, language, region),
    enabled: !!query,
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get movie details
 */
export function useMovieDetails(
  movieId: number,
  language: string = 'en-US',
  appendToResponse: string[] = ['videos', 'similar'],
  options?: UseQueryOptions<TMDBMovie, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'movie', movieId, language, appendToResponse],
    queryFn: () => tmdbClient.getMovieDetails(movieId, language, appendToResponse),
    enabled: !!movieId,
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get TV show details
 */
export function useTVShowDetails(
  tvId: number,
  language: string = 'en-US',
  appendToResponse: string[] = ['videos', 'similar'],
  options?: UseQueryOptions<TMDBTVShow, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'tv', tvId, language, appendToResponse],
    queryFn: () => tmdbClient.getTVShowDetails(tvId, language, appendToResponse),
    enabled: !!tvId,
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get movie genres
 */
export function useMovieGenres(
  language: string = 'en-US',
  options?: UseQueryOptions<TMDBGenre[], FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'genres', 'movie', language],
    queryFn: () => tmdbClient.getMovieGenres(language),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to get TV show genres
 */
export function useTVShowGenres(
  language: string = 'en-US',
  options?: UseQueryOptions<TMDBGenre[], FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'genres', 'tv', language],
    queryFn: () => tmdbClient.getTVShowGenres(language),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to discover movies
 */
export function useDiscoverMovies(
  params: TMDBQueryParams = {},
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'discover', 'movies', params],
    queryFn: () => tmdbClient.discoverMovies(params),
    ...baseQueryOptions,
    ...options,
  });
}

/**
 * Hook to discover TV shows
 */
export function useDiscoverTVShows(
  params: TMDBQueryParams = {},
  options?: UseQueryOptions<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useQuery({
    queryKey: ['tmdb', 'discover', 'tv', params],
    queryFn: () => tmdbClient.discoverTVShows(params),
    ...baseQueryOptions,
    ...options,
  });
}

// Note: Infinite queries are complex with current React Query types.
// Use basic hooks with custom pagination logic for infinite scrolling.