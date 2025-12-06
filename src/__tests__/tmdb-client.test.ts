import { TMDBClient } from '../client/tmdb-client';
import { TMDBMovie, TMDBTVShow, TMDBConfiguration, TMDBGenre } from '../types';
import { FetchError } from '../utils/fetch';

// Mock fetch
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

describe('TMDBClient', () => {
  let client: TMDBClient;

  beforeEach(() => {
    client = new TMDBClient();
    mockFetch.mockClear();
  });

  const mockMovie: TMDBMovie = {
    id: 1,
    adult: false,
    backdrop_path: '/backdrop.jpg',
    genre_ids: [28, 12],
    original_language: 'en',
    original_title: 'Test Movie',
    overview: 'A test movie',
    popularity: 10.5,
    poster_path: '/poster.jpg',
    release_date: '2023-01-01',
    title: 'Test Movie',
    video: false,
    vote_average: 8.5,
    vote_count: 1000,
    budget: 1000000,
    genres: [{ id: 28, name: 'Action' }],
    homepage: 'https://example.com',
    imdb_id: 'tt1234567',
    production_companies: [],
    production_countries: [],
    revenue: 2000000,
    runtime: 120,
    spoken_languages: [],
    status: 'Released',
    tagline: 'Test tagline',
  };

  const mockTVShow: TMDBTVShow = {
    id: 1,
    adult: false,
    backdrop_path: '/backdrop.jpg',
    genre_ids: [28, 12],
    original_language: 'en',
    original_name: 'Test TV Show',
    overview: 'A test TV show',
    popularity: 10.5,
    poster_path: '/poster.jpg',
    first_air_date: '2023-01-01',
    name: 'Test TV Show',
    vote_average: 8.5,
    vote_count: 1000,
    genres: [{ id: 28, name: 'Action' }],
    homepage: 'https://example.com',
    in_production: true,
    languages: ['en'],
    last_air_date: '2023-12-01',
    number_of_episodes: 10,
    number_of_seasons: 1,
    origin_country: ['US'],
    original_name: 'Test TV Show',
    overview: 'A test TV show',
    popularity: 10.5,
    poster_path: '/poster.jpg',
    production_companies: [],
    production_countries: [],
    spoken_languages: [],
    status: 'Returning Series',
    tagline: 'Test tagline',
    type: 'Scripted',
    networks: [],
    seasons: [],
    episode_run_time: [45],
  };

  const mockConfiguration: TMDBConfiguration = {
    images: {
      base_url: 'https://image.tmdb.org/t/p',
      secure_base_url: 'https://image.tmdb.org/t/p',
      backdrop_sizes: ['w300', 'w780', 'w1280'],
      poster_sizes: ['w92', 'w154', 'w185', 'w342', 'w500', 'w780'],
      profile_sizes: ['w45', 'w185', 'h632'],
      still_sizes: ['w92', 'w185', 'w300'],
    },
    change_keys: [],
  };

  describe('getConfiguration', () => {
    it('should fetch configuration successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockConfiguration,
      } as Response);

      const result = await client.getConfiguration();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/configuration',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
            Accept: 'application/json',
          }),
        })
      );
      expect(result).toEqual(mockConfiguration);
    });

    it('should handle API errors', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
        statusText: 'Unauthorized',
        json: async () => ({ status_message: 'Invalid API key' }),
      } as Response);

      await expect(client.getConfiguration()).rejects.toThrow(FetchError);
    });
  });

  describe('getPopularMovies', () => {
    it('should fetch popular movies successfully', async () => {
      const mockResponse = {
        page: 1,
        results: [mockMovie],
        total_pages: 1,
        total_results: 1,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await client.getPopularMovies();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/movie/popular?page=1&language=en-US',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('should accept custom page and language parameters', async () => {
      const mockResponse = {
        page: 2,
        results: [mockMovie],
        total_pages: 2,
        total_results: 1,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      await client.getPopularMovies(2, 'fr-FR');

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/movie/popular?page=2&language=fr-FR',
        expect.any(Object)
      );
    });
  });

  describe('getPopularTVShows', () => {
    it('should fetch popular TV shows successfully', async () => {
      const mockResponse = {
        page: 1,
        results: [mockTVShow],
        total_pages: 1,
        total_results: 1,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await client.getPopularTVShows();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/tv/popular?page=1&language=en-US',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('searchMovies', () => {
    it('should search movies successfully', async () => {
      const mockResponse = {
        page: 1,
        results: [mockMovie],
        total_pages: 1,
        total_results: 1,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await client.searchMovies('test query');

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/search/movie?query=test+query&page=1&include_adult=false&language=en-US',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('should accept custom search parameters', async () => {
      const mockResponse = {
        page: 1,
        results: [mockMovie],
        total_pages: 1,
        total_results: 1,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      await client.searchMovies('test query', 2, true, 'fr-FR', 'FR', 2023);

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/search/movie?query=test+query&page=2&include_adult=true&language=fr-FR&region=FR&year=2023',
        expect.any(Object)
      );
    });
  });

  describe('getMovieDetails', () => {
    it('should fetch movie details successfully', async () => {
      const mockMovieWithDetails = {
        ...mockMovie,
        videos: { results: [] },
        similar: { results: [] },
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockMovieWithDetails,
      } as Response);

      const result = await client.getMovieDetails(1);

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/movie/1?language=en-US&append_to_response=videos%2Csimilar',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockMovieWithDetails);
    });
  });

  describe('getTVShowDetails', () => {
    it('should fetch TV show details successfully', async () => {
      const mockTVShowWithDetails = {
        ...mockTVShow,
        videos: { results: [] },
        similar: { results: [] },
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTVShowWithDetails,
      } as Response);

      const result = await client.getTVShowDetails(1);

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/tv/1?language=en-US&append_to_response=videos%2Csimilar',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockTVShowWithDetails);
    });
  });

  describe('getMovieGenres', () => {
    it('should fetch movie genres successfully', async () => {
      const mockGenres: TMDBGenre[] = [
        { id: 28, name: 'Action' },
        { id: 12, name: 'Adventure' },
      ];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ genres: mockGenres }),
      } as Response);

      const result = await client.getMovieGenres();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/genre/movie/list?language=en-US',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockGenres);
    });
  });

  describe('getTVShowGenres', () => {
    it('should fetch TV show genres successfully', async () => {
      const mockGenres: TMDBGenre[] = [
        { id: 10759, name: 'Action & Adventure' },
        { id: 16, name: 'Animation' },
      ];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ genres: mockGenres }),
      } as Response);

      const result = await client.getTVShowGenres();

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/genre/tv/list?language=en-US',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockGenres);
    });
  });

  describe('getTrending', () => {
    it('should fetch trending content successfully', async () => {
      const mockResponse = {
        page: 1,
        results: [mockMovie, mockTVShow],
        total_pages: 1,
        total_results: 2,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await client.getTrending('all', 'day');

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/trending/all/day?page=1',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('discoverMovies', () => {
    it('should discover movies with filters successfully', async () => {
      const mockResponse = {
        page: 1,
        results: [mockMovie],
        total_pages: 1,
        total_results: 1,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await client.discoverMovies({
        with_genres: '28,12',
        sort_by: 'popularity.desc',
      });

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.test.themoviedb.org/3/discover/movie?with_genres=28%2C12&sort_by=popularity.desc',
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: 'Bearer test-api-key',
          }),
        })
      );
      expect(result).toEqual(mockResponse);
    });
  });
});