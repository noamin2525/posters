import {
  TMDBMovie,
  TMDBTVShow,
  TMDBSearchResult,
  TMDBPaginatedResponse,
  TMDBConfiguration,
  TMDBGenre,
  TMDBVideo,
  TMDBQueryParams,
  TMDBMediaType,
  TMDBTimeWindow,
} from '../types';
import { getTMDBConfig } from '../utils/env';
import { safeFetch, parseJSONResponse, buildURL, retryFetch } from '../utils/fetch';
import { buildQueryParams, buildSearchParams } from '../utils/params';

export class TMDBClient {
  private config = getTMDBConfig();
  private defaultHeaders: Record<string, string>;

  constructor() {
    this.defaultHeaders = {
      Authorization: `Bearer ${this.config.apiKey}`,
      'Accept': 'application/json',
    };
  }

  /**
   * Get API configuration
   */
  async getConfiguration(): Promise<TMDBConfiguration> {
    const url = buildURL(`${this.config.baseURL}/configuration`);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBConfiguration>(response);
    });
  }

  /**
   * Get popular movies
   */
  async getPopularMovies(page: number = 1, language: string = 'en-US'): Promise<TMDBPaginatedResponse<TMDBMovie>> {
    const params = buildQueryParams({ page, language });
    const url = buildURL(`${this.config.baseURL}/movie/popular`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBMovie>>(response);
    });
  }

  /**
   * Get top rated movies
   */
  async getTopRatedMovies(page: number = 1, language: string = 'en-US'): Promise<TMDBPaginatedResponse<TMDBMovie>> {
    const params = buildQueryParams({ page, language });
    const url = buildURL(`${this.config.baseURL}/movie/top_rated`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBMovie>>(response);
    });
  }

  /**
   * Get upcoming movies
   */
  async getUpcomingMovies(page: number = 1, language: string = 'en-US', region?: string): Promise<TMDBPaginatedResponse<TMDBMovie>> {
    const params = buildQueryParams({ page, language, region });
    const url = buildURL(`${this.config.baseURL}/movie/upcoming`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBMovie>>(response);
    });
  }

  /**
   * Get now playing movies
   */
  async getNowPlayingMovies(page: number = 1, language: string = 'en-US', region?: string): Promise<TMDBPaginatedResponse<TMDBMovie>> {
    const params = buildQueryParams({ page, language, region });
    const url = buildURL(`${this.config.baseURL}/movie/now_playing`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBMovie>>(response);
    });
  }

  /**
   * Get popular TV shows
   */
  async getPopularTVShows(page: number = 1, language: string = 'en-US'): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
    const params = buildQueryParams({ page, language });
    const url = buildURL(`${this.config.baseURL}/tv/popular`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBTVShow>>(response);
    });
  }

  /**
   * Get top rated TV shows
   */
  async getTopRatedTVShows(page: number = 1, language: string = 'en-US'): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
    const params = buildQueryParams({ page, language });
    const url = buildURL(`${this.config.baseURL}/tv/top_rated`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBTVShow>>(response);
    });
  }

  /**
   * Get TV shows on the air
   */
  async getTVShowsOnAir(page: number = 1, language: string = 'en-US'): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
    const params = buildQueryParams({ page, language });
    const url = buildURL(`${this.config.baseURL}/tv/on_the_air`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBTVShow>>(response);
    });
  }

  /**
   * Get TV shows airing today
   */
  async getTVShowsAiringToday(page: number = 1, language: string = 'en-US'): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
    const params = buildQueryParams({ page, language });
    const url = buildURL(`${this.config.baseURL}/tv/airing_today`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBTVShow>>(response);
    });
  }

  /**
   * Get trending content
   */
  async getTrending(
    mediaType: TMDBMediaType = 'all',
    timeWindow: TMDBTimeWindow = 'day',
    page: number = 1
  ): Promise<TMDBSearchResult<TMDBMovie | TMDBTVShow>> {
    const params = buildQueryParams({ page });
    const url = buildURL(`${this.config.baseURL}/trending/${mediaType}/${timeWindow}`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBSearchResult<TMDBMovie | TMDBTVShow>>(response);
    });
  }

  /**
   * Search for movies
   */
  async searchMovies(
    query: string,
    page: number = 1,
    includeAdult: boolean = false,
    language: string = 'en-US',
    region?: string,
    year?: number
  ): Promise<TMDBSearchResult<TMDBMovie>> {
    const params = buildSearchParams({
      query,
      page,
      includeAdult,
      language,
      region,
      year,
    });
    const url = buildURL(`${this.config.baseURL}/search/movie`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBSearchResult<TMDBMovie>>(response);
    });
  }

  /**
   * Search for TV shows
   */
  async searchTVShows(
    query: string,
    page: number = 1,
    includeAdult: boolean = false,
    language: string = 'en-US',
    region?: string,
    year?: number
  ): Promise<TMDBSearchResult<TMDBTVShow>> {
    const params = buildSearchParams({
      query,
      page,
      includeAdult,
      language,
      region,
      year,
    });
    const url = buildURL(`${this.config.baseURL}/search/tv`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBSearchResult<TMDBTVShow>>(response);
    });
  }

  /**
   * Multi-search (movies, TV shows, and people)
   */
  async searchMulti(
    query: string,
    page: number = 1,
    includeAdult: boolean = false,
    language: string = 'en-US',
    region?: string
  ): Promise<TMDBSearchResult<TMDBMovie | TMDBTVShow>> {
    const params = buildSearchParams({
      query,
      page,
      includeAdult,
      language,
      region,
    });
    const url = buildURL(`${this.config.baseURL}/search/multi`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBSearchResult<TMDBMovie | TMDBTVShow>>(response);
    });
  }

  /**
   * Get movie details
   */
  async getMovieDetails(
    movieId: number,
    language: string = 'en-US',
    appendToResponse: string[] = ['videos', 'similar']
  ): Promise<TMDBMovie> {
    const params: TMDBQueryParams = {
      language,
      append_to_response: appendToResponse.join(','),
    };
    const url = buildURL(`${this.config.baseURL}/movie/${movieId}`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBMovie>(response);
    });
  }

  /**
   * Get TV show details
   */
  async getTVShowDetails(
    tvId: number,
    language: string = 'en-US',
    appendToResponse: string[] = ['videos', 'similar']
  ): Promise<TMDBTVShow> {
    const params: TMDBQueryParams = {
      language,
      append_to_response: appendToResponse.join(','),
    };
    const url = buildURL(`${this.config.baseURL}/tv/${tvId}`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBTVShow>(response);
    });
  }

  /**
   * Get movie genres
   */
  async getMovieGenres(language: string = 'en-US'): Promise<TMDBGenre[]> {
    const params = buildQueryParams({ language });
    const url = buildURL(`${this.config.baseURL}/genre/movie/list`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      const data = await parseJSONResponse<{ genres: TMDBGenre[] }>(response);
      return data.genres;
    });
  }

  /**
   * Get TV show genres
   */
  async getTVShowGenres(language: string = 'en-US'): Promise<TMDBGenre[]> {
    const params = buildQueryParams({ language });
    const url = buildURL(`${this.config.baseURL}/genre/tv/list`, params);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      const data = await parseJSONResponse<{ genres: TMDBGenre[] }>(response);
      return data.genres;
    });
  }

  /**
   * Discover movies with filters
   */
  async discoverMovies(params: TMDBQueryParams = {}): Promise<TMDBPaginatedResponse<TMDBMovie>> {
    const queryParams = buildQueryParams(params);
    const url = buildURL(`${this.config.baseURL}/discover/movie`, queryParams);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBMovie>>(response);
    });
  }

  /**
   * Discover TV shows with filters
   */
  async discoverTVShows(params: TMDBQueryParams = {}): Promise<TMDBPaginatedResponse<TMDBTVShow>> {
    const queryParams = buildQueryParams(params);
    const url = buildURL(`${this.config.baseURL}/discover/tv`, queryParams);
    
    return retryFetch(async () => {
      const response = await safeFetch(url, {
        headers: this.defaultHeaders,
      });
      
      return parseJSONResponse<TMDBPaginatedResponse<TMDBTVShow>>(response);
    });
  }
}