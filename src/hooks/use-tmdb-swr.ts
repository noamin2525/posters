import useSWR, { SWRConfiguration } from 'swr';
import useSWRInfinite from 'swr/infinite';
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

// Base SWR configuration
const baseSWRConfig: SWRConfiguration = {
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  errorRetryCount: 3,
  errorRetryInterval: 5000,
  dedupingInterval: 10000,
};

/**
 * Generic fetcher for SWR
 */
async function fetcher<T>(key: string[]): Promise<T> {
  const [endpoint, ...params] = key;
  
  switch (endpoint) {
    case 'configuration':
      return tmdbClient.getConfiguration() as T;
    
    case 'movies.popular':
      return tmdbClient.getPopularMovies(...(params as [number, string])) as T;
    
    case 'movies.top-rated':
      return tmdbClient.getTopRatedMovies(...(params as [number, string])) as T;
    
    case 'movies.upcoming':
      return tmdbClient.getUpcomingMovies(...(params as [number, string, string?])) as T;
    
    case 'movies.now-playing':
      return tmdbClient.getNowPlayingMovies(...(params as [number, string, string?])) as T;
    
    case 'tv.popular':
      return tmdbClient.getPopularTVShows(...(params as [number, string])) as T;
    
    case 'tv.top-rated':
      return tmdbClient.getTopRatedTVShows(...(params as [number, string])) as T;
    
    case 'tv.on-the-air':
      return tmdbClient.getTVShowsOnAir(...(params as [number, string])) as T;
    
    case 'tv.airing-today':
      return tmdbClient.getTVShowsAiringToday(...(params as [number, string])) as T;
    
    case 'trending':
      return tmdbClient.getTrending(...(params as [TMDBMediaType, TMDBTimeWindow, number])) as T;
    
    case 'search.movies':
      return tmdbClient.searchMovies(...(params as [string, number, boolean, string, string?, number?])) as T;
    
    case 'search.tv':
      return tmdbClient.searchTVShows(...(params as [string, number, boolean, string, string?, number?])) as T;
    
    case 'search.multi':
      return tmdbClient.searchMulti(...(params as [string, number, boolean, string, string?])) as T;
    
    case 'movie.details':
      return tmdbClient.getMovieDetails(...(params as [number, string, string[]])) as T;
    
    case 'tv.details':
      return tmdbClient.getTVShowDetails(...(params as [number, string, string[]])) as T;
    
    case 'genres.movie':
      return tmdbClient.getMovieGenres(...(params as [string])) as T;
    
    case 'genres.tv':
      return tmdbClient.getTVShowGenres(...(params as [string])) as T;
    
    case 'discover.movies':
      return tmdbClient.discoverMovies(params as any) as T;
    
    case 'discover.tv':
      return tmdbClient.discoverTVShows(params as any) as T;
    
    default:
      throw new Error(`Unknown endpoint: ${endpoint}`);
  }
}

/**
 * Hook to get API configuration
 */
export function useConfigurationSWR(config?: SWRConfiguration<TMDBConfiguration, FetchError>) {
  return useSWR<TMDBConfiguration, FetchError>(
    ['configuration'],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get popular movies
 */
export function usePopularMoviesSWR(
  page: number = 1,
  language: string = 'en-US',
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBMovie>, FetchError>(
    ['movies.popular', page, language],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get top rated movies
 */
export function useTopRatedMoviesSWR(
  page: number = 1,
  language: string = 'en-US',
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBMovie>, FetchError>(
    ['movies.top-rated', page, language],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get upcoming movies
 */
export function useUpcomingMoviesSWR(
  page: number = 1,
  language: string = 'en-US',
  region?: string,
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBMovie>, FetchError>(
    ['movies.upcoming', page, language, region],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get now playing movies
 */
export function useNowPlayingMoviesSWR(
  page: number = 1,
  language: string = 'en-US',
  region?: string,
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBMovie>, FetchError>(
    ['movies.now-playing', page, language, region],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get popular TV shows
 */
export function usePopularTVShowsSWR(
  page: number = 1,
  language: string = 'en-US',
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBTVShow>, FetchError>(
    ['tv.popular', page, language],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get top rated TV shows
 */
export function useTopRatedTVShowsSWR(
  page: number = 1,
  language: string = 'en-US',
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBTVShow>, FetchError>(
    ['tv.top-rated', page, language],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get TV shows on the air
 */
export function useTVShowsOnAirSWR(
  page: number = 1,
  language: string = 'en-US',
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBTVShow>, FetchError>(
    ['tv.on-the-air', page, language],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get TV shows airing today
 */
export function useTVShowsAiringTodaySWR(
  page: number = 1,
  language: string = 'en-US',
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBTVShow>, FetchError>(
    ['tv.airing-today', page, language],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get trending content
 */
export function useTrendingSWR(
  mediaType: TMDBMediaType = 'all',
  timeWindow: TMDBTimeWindow = 'day',
  page: number = 1,
  config?: SWRConfiguration<TMDBSearchResult<TMDBMovie | TMDBTVShow>, FetchError>
) {
  return useSWR<TMDBSearchResult<TMDBMovie | TMDBTVShow>, FetchError>(
    ['trending', mediaType, timeWindow, page],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to search movies
 */
export function useSearchMoviesSWR(
  query: string,
  page: number = 1,
  includeAdult: boolean = false,
  language: string = 'en-US',
  region?: string,
  year?: number,
  config?: SWRConfiguration<TMDBSearchResult<TMDBMovie>, FetchError>
) {
  return useSWR<TMDBSearchResult<TMDBMovie>, FetchError>(
    query ? ['search.movies', query, page, includeAdult, language, region, year] : null,
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to search TV shows
 */
export function useSearchTVShowsSWR(
  query: string,
  page: number = 1,
  includeAdult: boolean = false,
  language: string = 'en-US',
  region?: string,
  year?: number,
  config?: SWRConfiguration<TMDBSearchResult<TMDBTVShow>, FetchError>
) {
  return useSWR<TMDBSearchResult<TMDBTVShow>, FetchError>(
    query ? ['search.tv', query, page, includeAdult, language, region, year] : null,
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to multi-search
 */
export function useSearchMultiSWR(
  query: string,
  page: number = 1,
  includeAdult: boolean = false,
  language: string = 'en-US',
  region?: string,
  config?: SWRConfiguration<TMDBSearchResult<TMDBMovie | TMDBTVShow>, FetchError>
) {
  return useSWR<TMDBSearchResult<TMDBMovie | TMDBTVShow>, FetchError>(
    query ? ['search.multi', query, page, includeAdult, language, region] : null,
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get movie details
 */
export function useMovieDetailsSWR(
  movieId: number,
  language: string = 'en-US',
  appendToResponse: string[] = ['videos', 'similar'],
  config?: SWRConfiguration<TMDBMovie, FetchError>
) {
  return useSWR<TMDBMovie, FetchError>(
    movieId ? ['movie.details', movieId, language, appendToResponse] : null,
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get TV show details
 */
export function useTVShowDetailsSWR(
  tvId: number,
  language: string = 'en-US',
  appendToResponse: string[] = ['videos', 'similar'],
  config?: SWRConfiguration<TMDBTVShow, FetchError>
) {
  return useSWR<TMDBTVShow, FetchError>(
    tvId ? ['tv.details', tvId, language, appendToResponse] : null,
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get movie genres
 */
export function useMovieGenresSWR(
  language: string = 'en-US',
  config?: SWRConfiguration<TMDBGenre[], FetchError>
) {
  return useSWR<TMDBGenre[], FetchError>(
    ['genres.movie', language],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to get TV show genres
 */
export function useTVShowGenresSWR(
  language: string = 'en-US',
  config?: SWRConfiguration<TMDBGenre[], FetchError>
) {
  return useSWR<TMDBGenre[], FetchError>(
    ['genres.tv', language],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to discover movies
 */
export function useDiscoverMoviesSWR(
  params: TMDBQueryParams = {},
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBMovie>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBMovie>, FetchError>(
    ['discover.movies', params],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

/**
 * Hook to discover TV shows
 */
export function useDiscoverTVShowsSWR(
  params: TMDBQueryParams = {},
  config?: SWRConfiguration<TMDBPaginatedResponse<TMDBTVShow>, FetchError>
) {
  return useSWR<TMDBPaginatedResponse<TMDBTVShow>, FetchError>(
    ['discover.tv', params],
    fetcher,
    { ...baseSWRConfig, ...config }
  );
}

// Note: Infinite SWR hooks are complex with current SWR version types.
// Use React Query infinite hooks or implement custom pagination logic with SWR.