import {
  mapMovieToMediaItem,
  mapTVShowToMediaItem,
  mapMovieToMovieDetails,
  mapTVShowToTVShowDetails,
  mapGenre,
  getFallbackPosterUrl,
  getFallbackBackdropUrl,
  getImageUrlWithFallback,
} from '../mappers/media';
import { mapPaginatedResult } from '../mappers/pagination';
import { TMDBMovie, TMDBTVShow, TMDBGenre, TMDBVideo } from '../types';
import { MediaItem, MovieDetails, TVShowDetails } from '../types';

describe('Mappers', () => {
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
    genres: [{ id: 28, name: 'Action' }, { id: 12, name: 'Adventure' }],
    homepage: 'https://example.com',
    imdb_id: 'tt1234567',
    production_companies: [
      {
        id: 1,
        logo_path: '/logo.jpg',
        name: 'Test Studio',
        origin_country: 'US',
      },
    ],
    production_countries: [],
    revenue: 2000000,
    runtime: 120,
    spoken_languages: [{ iso_639_1: 'en', name: 'English' }],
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
    genres: [{ id: 28, name: 'Action' }, { id: 12, name: 'Adventure' }],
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
    production_companies: [
      {
        id: 1,
        logo_path: '/logo.jpg',
        name: 'Test Studio',
        origin_country: 'US',
      },
    ],
    production_countries: [],
    spoken_languages: [{ iso_639_1: 'en', english_name: 'English', name: 'English' }],
    status: 'Returning Series',
    tagline: 'Test tagline',
    type: 'Scripted',
    networks: [
      {
        id: 1,
        logo_path: '/network_logo.jpg',
        name: 'Test Network',
        origin_country: 'US',
      },
    ],
    seasons: [
      {
        id: 1,
        name: 'Season 1',
        overview: 'First season',
        poster_path: '/season_poster.jpg',
        season_number: 1,
        episode_count: 10,
        air_date: '2023-01-01',
      },
    ],
    episode_run_time: [45],
    created_by: [
      {
        id: 1,
        credit_id: 'credit1',
        name: 'Test Creator',
        gender: 2,
        profile_path: '/creator_profile.jpg',
      },
    ],
  };

  const mockVideos: TMDBVideo[] = [
    {
      id: 'video1',
      iso_639_1: 'en',
      iso_3166_1: 'US',
      key: 'abc123',
      name: 'Test Trailer',
      site: 'YouTube',
      size: 1080,
      type: 'Trailer',
      official: true,
      published_at: '2023-01-01T00:00:00Z',
    },
  ];

  describe('mapMovieToMediaItem', () => {
    it('should map TMDB movie to MediaItem correctly', () => {
      const result = mapMovieToMediaItem(mockMovie);

      expect(result).toEqual({
        id: 1,
        title: 'Test Movie',
        originalTitle: 'Test Movie',
        overview: 'A test movie',
        posterUrl: 'https://image.test.tmdb.org/t/p/w500/poster.jpg',
        backdropUrl: 'https://image.test.tmdb.org/t/p/w1280/backdrop.jpg',
        releaseDate: '2023-01-01',
        rating: 8.5,
        voteCount: 1000,
        genres: ['Action', 'Adventure'],
        mediaType: 'movie',
        popularity: 10.5,
        adult: false,
      });
    });

    it('should handle null poster and backdrop paths', () => {
      const movieWithNullPaths = {
        ...mockMovie,
        poster_path: null,
        backdrop_path: null,
      };

      const result = mapMovieToMediaItem(movieWithNullPaths);

      expect(result.posterUrl).toBeNull();
      expect(result.backdropUrl).toBeNull();
    });
  });

  describe('mapTVShowToMediaItem', () => {
    it('should map TMDB TV show to MediaItem correctly', () => {
      const result = mapTVShowToMediaItem(mockTVShow);

      expect(result).toEqual({
        id: 1,
        title: 'Test TV Show',
        originalTitle: 'Test TV Show',
        overview: 'A test TV show',
        posterUrl: 'https://image.test.tmdb.org/t/p/w500/poster.jpg',
        backdropUrl: 'https://image.test.tmdb.org/t/p/w1280/backdrop.jpg',
        releaseDate: '2023-01-01',
        rating: 8.5,
        voteCount: 1000,
        genres: ['Action', 'Adventure'],
        mediaType: 'tv',
        popularity: 10.5,
        adult: false,
      });
    });

    it('should handle null poster and backdrop paths', () => {
      const tvShowWithNullPaths = {
        ...mockTVShow,
        poster_path: null,
        backdrop_path: null,
      };

      const result = mapTVShowToMediaItem(tvShowWithNullPaths);

      expect(result.posterUrl).toBeNull();
      expect(result.backdropUrl).toBeNull();
    });
  });

  describe('mapMovieToMovieDetails', () => {
    it('should map TMDB movie to MovieDetails correctly', () => {
      const result = mapMovieToMovieDetails(mockMovie, mockVideos, [mockMovie]);

      expect(result).toEqual({
        id: 1,
        title: 'Test Movie',
        originalTitle: 'Test Movie',
        overview: 'A test movie',
        posterUrl: 'https://image.test.tmdb.org/t/p/w500/poster.jpg',
        backdropUrl: 'https://image.test.tmdb.org/t/p/w1280/backdrop.jpg',
        releaseDate: '2023-01-01',
        rating: 8.5,
        voteCount: 1000,
        genres: ['Action', 'Adventure'],
        mediaType: 'movie',
        popularity: 10.5,
        adult: false,
        runtime: 120,
        budget: 1000000,
        revenue: 2000000,
        imdbId: 'tt1234567',
        tagline: 'Test tagline',
        status: 'Released',
        spokenLanguages: ['English'],
        productionCompanies: [
          {
            name: 'Test Studio',
            logoUrl: 'https://image.test.tmdb.org/t/p/w92/logo.jpg',
            originCountry: 'US',
          },
        ],
        videos: [
          {
            id: 'video1',
            key: 'abc123',
            name: 'Test Trailer',
            site: 'YouTube',
            type: 'Trailer',
            official: true,
            publishedAt: '2023-01-01T00:00:00Z',
          },
        ],
        similarMovies: [
          {
            id: 1,
            title: 'Test Movie',
            originalTitle: 'Test Movie',
            overview: 'A test movie',
            posterUrl: 'https://image.test.tmdb.org/t/p/w500/poster.jpg',
            backdropUrl: 'https://image.test.tmdb.org/t/p/w1280/backdrop.jpg',
            releaseDate: '2023-01-01',
            rating: 8.5,
            voteCount: 1000,
            genres: ['Action', 'Adventure'],
            mediaType: 'movie',
            popularity: 10.5,
            adult: false,
          },
        ],
      });
    });
  });

  describe('mapTVShowToTVShowDetails', () => {
    it('should map TMDB TV show to TVShowDetails correctly', () => {
      const result = mapTVShowToTVShowDetails(mockTVShow, mockVideos, [mockTVShow]);

      expect(result).toEqual({
        id: 1,
        title: 'Test TV Show',
        originalTitle: 'Test TV Show',
        overview: 'A test TV show',
        posterUrl: 'https://image.test.tmdb.org/t/p/w500/poster.jpg',
        backdropUrl: 'https://image.test.tmdb.org/t/p/w1280/backdrop.jpg',
        releaseDate: '2023-01-01',
        rating: 8.5,
        voteCount: 1000,
        genres: ['Action', 'Adventure'],
        mediaType: 'tv',
        popularity: 10.5,
        adult: false,
        firstAirDate: '2023-01-01',
        lastAirDate: '2023-12-01',
        numberOfEpisodes: 10,
        numberOfSeasons: 1,
        inProduction: true,
        episodeRunTime: [45],
        status: 'Returning Series',
        createdBy: [
          {
            name: 'Test Creator',
            profileUrl: 'https://image.test.tmdb.org/t/p/w185/creator_profile.jpg',
          },
        ],
        networks: [
          {
            name: 'Test Network',
            logoUrl: 'https://image.test.tmdb.org/t/p/w92/network_logo.jpg',
            originCountry: 'US',
          },
        ],
        seasons: [
          {
            id: 1,
            name: 'Season 1',
            overview: 'First season',
            posterUrl: 'https://image.test.tmdb.org/t/p/w342/season_poster.jpg',
            seasonNumber: 1,
            episodeCount: 10,
            airDate: '2023-01-01',
          },
        ],
        videos: [
          {
            id: 'video1',
            key: 'abc123',
            name: 'Test Trailer',
            site: 'YouTube',
            type: 'Trailer',
            official: true,
            publishedAt: '2023-01-01T00:00:00Z',
          },
        ],
        similarTVShows: [
          {
            id: 1,
            title: 'Test TV Show',
            originalTitle: 'Test TV Show',
            overview: 'A test TV show',
            posterUrl: 'https://image.test.tmdb.org/t/p/w500/poster.jpg',
            backdropUrl: 'https://image.test.tmdb.org/t/p/w1280/backdrop.jpg',
            releaseDate: '2023-01-01',
            rating: 8.5,
            voteCount: 1000,
            genres: ['Action', 'Adventure'],
            mediaType: 'tv',
            popularity: 10.5,
            adult: false,
          },
        ],
      });
    });
  });

  describe('mapGenre', () => {
    it('should map TMDB genre to Genre correctly', () => {
      const mockGenre: TMDBGenre = { id: 28, name: 'Action' };
      const result = mapGenre(mockGenre);

      expect(result).toEqual({
        id: 28,
        name: 'Action',
      });
    });
  });

  describe('getFallbackPosterUrl', () => {
    it('should return correct fallback poster URL for movies', () => {
      const url = getFallbackPosterUrl('movie');
      expect(url).toBe('https://via.placeholder.com/500x750/374151/FFFFFF?text=No%20Poster');
    });

    it('should return correct fallback poster URL for TV shows', () => {
      const url = getFallbackPosterUrl('tv');
      expect(url).toBe('https://via.placeholder.com/500x750/374151/FFFFFF?text=No%20Poster');
    });
  });

  describe('getFallbackBackdropUrl', () => {
    it('should return correct fallback backdrop URL', () => {
      const url = getFallbackBackdropUrl();
      expect(url).toBe('https://via.placeholder.com/1280x720/1f2937/FFFFFF?text=No%20Backdrop');
    });
  });

  describe('getImageUrlWithFallback', () => {
    it('should return original URL if provided', () => {
      const url = 'https://example.com/image.jpg';
      const result = getImageUrlWithFallback(url, 'poster', 'movie');
      expect(result).toBe(url);
    });

    it('should return fallback poster URL for null poster', () => {
      const result = getImageUrlWithFallback(null, 'poster', 'movie');
      expect(result).toBe('https://via.placeholder.com/500x750/374151/FFFFFF?text=No%20Poster');
    });

    it('should return fallback backdrop URL for null backdrop', () => {
      const result = getImageUrlWithFallback(null, 'backdrop');
      expect(result).toBe('https://via.placeholder.com/1280x720/1f2937/FFFFFF?text=No%20Backdrop');
    });

    it('should return default movie poster fallback for poster without media type', () => {
      const result = getImageUrlWithFallback(null, 'poster');
      expect(result).toBe('https://via.placeholder.com/500x750/374151/FFFFFF?text=No%20Poster');
    });
  });

  describe('mapPaginatedResult', () => {
    it('should map paginated response correctly', () => {
      const items = [{ id: 1 }, { id: 2 }];
      const result = mapPaginatedResult(items, 1, 5, 100);

      expect(result).toEqual({
        items,
        currentPage: 1,
        totalPages: 5,
        totalItems: 100,
        hasNextPage: true,
        hasPreviousPage: false,
      });
    });

    it('should set hasPreviousPage to true for pages greater than 1', () => {
      const items = [{ id: 1 }];
      const result = mapPaginatedResult(items, 3, 5, 100);

      expect(result.hasPreviousPage).toBe(true);
    });

    it('should set hasNextPage to false for last page', () => {
      const items = [{ id: 1 }];
      const result = mapPaginatedResult(items, 5, 5, 100);

      expect(result.hasNextPage).toBe(false);
    });
  });
});