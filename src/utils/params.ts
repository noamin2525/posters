import { TMDBQueryParams, SearchParams } from '../types';

/**
 * Build query parameters for TMDB API requests
 */
export function buildQueryParams(params: TMDBQueryParams = {}): Record<string, string> {
  const queryParams: Record<string, string> = {};

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      queryParams[key] = String(value);
    }
  });

  return queryParams;
}

/**
 * Build search parameters for TMDB search endpoints
 */
export function buildSearchParams(params: SearchParams): Record<string, string> {
  const queryParams: Record<string, string> = {
    query: params.query,
  };

  if (params.page !== undefined) {
    queryParams.page = String(params.page);
  }

  if (params.includeAdult !== undefined) {
    queryParams.include_adult = String(params.includeAdult);
  }

  if (params.language) {
    queryParams.language = params.language;
  }

  if (params.region) {
    queryParams.region = params.region;
  }

  if (params.year) {
    queryParams.year = String(params.year);
  }

  return queryParams;
}

/**
 * Build discover movie parameters
 */
export function buildDiscoverMovieParams(params: {
  page?: number;
  language?: string;
  includeAdult?: boolean;
  region?: string;
  sortBy?: string;
  releaseDateGte?: string;
  releaseDateLte?: string;
  withGenres?: string;
  withKeywords?: string;
  withWatchProviders?: string;
  watchRegion?: string;
}): Record<string, string> {
  const queryParams: Record<string, string> = {};

  if (params.page !== undefined) {
    queryParams.page = String(params.page);
  }

  if (params.language) {
    queryParams.language = params.language;
  }

  if (params.includeAdult !== undefined) {
    queryParams.include_adult = String(params.includeAdult);
  }

  if (params.region) {
    queryParams.region = params.region;
  }

  if (params.sortBy) {
    queryParams.sort_by = params.sortBy;
  }

  if (params.releaseDateGte) {
    queryParams['release_date.gte'] = params.releaseDateGte;
  }

  if (params.releaseDateLte) {
    queryParams['release_date.lte'] = params.releaseDateLte;
  }

  if (params.withGenres) {
    queryParams.with_genres = params.withGenres;
  }

  if (params.withKeywords) {
    queryParams.with_keywords = params.withKeywords;
  }

  if (params.withWatchProviders) {
    queryParams.with_watch_providers = params.withWatchProviders;
  }

  if (params.watchRegion) {
    queryParams.watch_region = params.watchRegion;
  }

  return queryParams;
}

/**
 * Build discover TV parameters
 */
export function buildDiscoverTVParams(params: {
  page?: number;
  language?: string;
  includeAdult?: boolean;
  region?: string;
  sortBy?: string;
  firstAirDateGte?: string;
  firstAirDateLte?: string;
  withGenres?: string;
  withKeywords?: string;
  withWatchProviders?: string;
  watchRegion?: string;
}): Record<string, string> {
  const queryParams: Record<string, string> = {};

  if (params.page !== undefined) {
    queryParams.page = String(params.page);
  }

  if (params.language) {
    queryParams.language = params.language;
  }

  if (params.includeAdult !== undefined) {
    queryParams.include_adult = String(params.includeAdult);
  }

  if (params.region) {
    queryParams.region = params.region;
  }

  if (params.sortBy) {
    queryParams.sort_by = params.sortBy;
  }

  if (params.firstAirDateGte) {
    queryParams['first_air_date.gte'] = params.firstAirDateGte;
  }

  if (params.firstAirDateLte) {
    queryParams['first_air_date.lte'] = params.firstAirDateLte;
  }

  if (params.withGenres) {
    queryParams.with_genres = params.withGenres;
  }

  if (params.withKeywords) {
    queryParams.with_keywords = params.withKeywords;
  }

  if (params.withWatchProviders) {
    queryParams.with_watch_providers = params.withWatchProviders;
  }

  if (params.watchRegion) {
    queryParams.watch_region = params.watchRegion;
  }

  return queryParams;
}