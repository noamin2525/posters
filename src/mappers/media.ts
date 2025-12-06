import { TMDBMovie, TMDBTVShow, TMDBGenre, TMDBVideo } from '../types';
import { MediaItem, MovieDetails, TVShowDetails, Genre } from '../types';
import { getTMDBConfig } from '../utils/env';

/**
 * Map TMDB movie to MediaItem
 */
export function mapMovieToMediaItem(movie: TMDBMovie): MediaItem {
  const config = getTMDBConfig();

  return {
    id: movie.id,
    title: movie.title,
    originalTitle: movie.original_title,
    overview: movie.overview,
    posterUrl: movie.poster_path ? `${config.imageBaseURL}/w500${movie.poster_path}` : null,
    backdropUrl: movie.backdrop_path ? `${config.imageBaseURL}/w1280${movie.backdrop_path}` : null,
    releaseDate: movie.release_date,
    rating: movie.vote_average,
    voteCount: movie.vote_count,
    genres: movie.genres.map(genre => genre.name),
    mediaType: 'movie',
    popularity: movie.popularity,
    adult: movie.adult,
  };
}

/**
 * Map TMDB TV show to MediaItem
 */
export function mapTVShowToMediaItem(tvShow: TMDBTVShow): MediaItem {
  const config = getTMDBConfig();

  return {
    id: tvShow.id,
    title: tvShow.name,
    originalTitle: tvShow.original_name,
    overview: tvShow.overview,
    posterUrl: tvShow.poster_path ? `${config.imageBaseURL}/w500${tvShow.poster_path}` : null,
    backdropUrl: tvShow.backdrop_path ? `${config.imageBaseURL}/w1280${tvShow.backdrop_path}` : null,
    releaseDate: tvShow.first_air_date,
    rating: tvShow.vote_average,
    voteCount: tvShow.vote_count,
    genres: tvShow.genres.map(genre => genre.name),
    mediaType: 'tv',
    popularity: tvShow.popularity,
    adult: tvShow.adult,
  };
}

/**
 * Map TMDB movie to MovieDetails
 */
export function mapMovieToMovieDetails(
  movie: TMDBMovie,
  videos: TMDBVideo[] = [],
  similarMovies: TMDBMovie[] = []
): MovieDetails {
  const config = getTMDBConfig();
  const mediaItem = mapMovieToMediaItem(movie);

  return {
    ...mediaItem,
    mediaType: 'movie',
    runtime: movie.runtime,
    budget: movie.budget,
    revenue: movie.revenue,
    imdbId: movie.imdb_id,
    tagline: movie.tagline,
    status: movie.status,
    spokenLanguages: movie.spoken_languages.map(lang => lang.name),
    productionCompanies: movie.production_companies.map(company => ({
      name: company.name,
      logoUrl: company.logo_path ? `${config.imageBaseURL}/w92${company.logo_path}` : null,
      originCountry: company.origin_country,
    })),
    videos: videos.map(video => ({
      id: video.id,
      key: video.key,
      name: video.name,
      site: video.site,
      type: video.type,
      official: video.official,
      publishedAt: video.published_at,
    })),
    similarMovies: similarMovies.map(mapMovieToMediaItem),
  };
}

/**
 * Map TMDB TV show to TVShowDetails
 */
export function mapTVShowToTVShowDetails(
  tvShow: TMDBTVShow,
  videos: TMDBVideo[] = [],
  similarTVShows: TMDBTVShow[] = []
): TVShowDetails {
  const config = getTMDBConfig();
  const mediaItem = mapTVShowToMediaItem(tvShow);

  return {
    ...mediaItem,
    mediaType: 'tv',
    firstAirDate: tvShow.first_air_date,
    lastAirDate: tvShow.last_air_date,
    numberOfEpisodes: tvShow.number_of_episodes,
    numberOfSeasons: tvShow.number_of_seasons,
    inProduction: tvShow.in_production,
    episodeRunTime: tvShow.episode_run_time,
    status: tvShow.status,
    createdBy: tvShow.created_by.map(creator => ({
      name: creator.name,
      profileUrl: creator.profile_path ? `${config.imageBaseURL}/w185${creator.profile_path}` : null,
    })),
    networks: tvShow.networks.map(network => ({
      name: network.name,
      logoUrl: network.logo_path ? `${config.imageBaseURL}/w92${network.logo_path}` : null,
      originCountry: network.origin_country,
    })),
    seasons: tvShow.seasons.map(season => ({
      id: season.id,
      name: season.name,
      overview: season.overview,
      posterUrl: season.poster_path ? `${config.imageBaseURL}/w342${season.poster_path}` : null,
      seasonNumber: season.season_number,
      episodeCount: season.episode_count,
      airDate: season.air_date,
    })),
    videos: videos.map(video => ({
      id: video.id,
      key: video.key,
      name: video.name,
      site: video.site,
      type: video.type,
      official: video.official,
      publishedAt: video.published_at,
    })),
    similarTVShows: similarTVShows.map(mapTVShowToMediaItem),
  };
}

/**
 * Map TMDB genre to Genre
 */
export function mapGenre(genre: TMDBGenre): Genre {
  return {
    id: genre.id,
    name: genre.name,
  };
}

/**
 * Get fallback poster URL
 */
export function getFallbackPosterUrl(type: 'movie' | 'tv'): string {
  const width = 500;
  const height = 750;
  const text = type === 'movie' ? 'No Poster' : 'No Poster';
  
  return `https://via.placeholder.com/${width}x${height}/374151/FFFFFF?text=${encodeURIComponent(text)}`;
}

/**
 * Get fallback backdrop URL
 */
export function getFallbackBackdropUrl(): string {
  const width = 1280;
  const height = 720;
  
  return `https://via.placeholder.com/${width}x${height}/1f2937/FFFFFF?text=${encodeURIComponent('No Backdrop')}`;
}

/**
 * Get image URL with fallback
 */
export function getImageUrlWithFallback(
  url: string | null,
  type: 'poster' | 'backdrop',
  mediaType?: 'movie' | 'tv'
): string {
  if (url) return url;
  
  if (type === 'poster' && mediaType) {
    return getFallbackPosterUrl(mediaType);
  }
  
  if (type === 'backdrop') {
    return getFallbackBackdropUrl();
  }
  
  return getFallbackPosterUrl('movie');
}