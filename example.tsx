// Example usage of the TMDB Data Layer library

import React from 'react';
import {
  // React Query hooks
  usePopularMovies,
  useSearchMovies,
  useMovieDetails,
  useTrending,
  useInfinitePopularMovies,
  
  // SWR hooks (alternative to React Query)
  usePopularMoviesSWR,
  
  // Mappers
  mapMovieToMediaItem,
  mapMovieToMovieDetails,
  getImageUrlWithFallback,
  
  // Types
  MediaItem,
  MovieDetails,
  
  // Direct client usage
  TMDBClient,
  
  // Utilities
  FetchError,
} from './src';

// Example 1: Basic movie listing with React Query
function PopularMoviesList() {
  const { data, error, isLoading } = usePopularMovies(1, 'en-US');

  if (isLoading) return <div>Loading popular movies...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const movies: MediaItem[] = data?.results.map(mapMovieToMediaItem) || [];

  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <div key={movie.id} className="movie-card">
          <img
            src={getImageUrlWithFallback(movie.posterUrl, 'poster', 'movie')}
            alt={movie.title}
            className="movie-poster"
          />
          <h3>{movie.title}</h3>
          <p>Rating: {movie.rating}/10 ({movie.voteCount} votes)</p>
          <p>Genres: {movie.genres.join(', ')}</p>
          <p>Released: {new Date(movie.releaseDate).getFullYear()}</p>
        </div>
      ))}
    </div>
  );
}

// Example 2: Search functionality
function MovieSearch() {
  const [query, setQuery] = React.useState('');
  const [searchTerm, setSearchTerm] = React.useState('');

  const { data, error, isLoading } = useSearchMovies(
    searchTerm,
    1,
    false,
    'en-US',
    'US'
  );

  const handleSearch = () => {
    setSearchTerm(query);
  };

  return (
    <div>
      <div className="search-bar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for movies..."
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {isLoading && <div>Searching...</div>}
      {error && <div>Search error: {error.message}</div>}
      
      {data?.results && (
        <div className="search-results">
          <h2>Results ({data.total_results})</h2>
          {data.results.map(movie => (
            <div key={movie.id}>
              {mapMovieToMediaItem(movie).title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Example 3: Movie details page
function MovieDetailsPage({ movieId }: { movieId: number }) {
  const { data, error, isLoading } = useMovieDetails(
    movieId,
    'en-US',
    ['videos', 'similar', 'credits']
  );

  if (isLoading) return <div>Loading movie details...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  const movieDetails: MovieDetails = mapMovieToMovieDetails(
    data,
    data.videos?.results || [],
    data.similar?.results || []
  );

  return (
    <div className="movie-details">
      <div className="movie-header">
        <img
          src={getImageUrlWithFallback(movieDetails.backdropUrl, 'backdrop')}
          alt={movieDetails.title}
          className="backdrop"
        />
        <div className="movie-info">
          <h1>{movieDetails.title}</h1>
          <p className="tagline">{movieDetails.tagline}</p>
          <div className="movie-meta">
            <span>⭐ {movieDetails.rating}/10</span>
            <span>📅 {new Date(movieDetails.releaseDate).getFullYear()}</span>
            <span>⏱️ {movieDetails.runtime} min</span>
          </div>
        </div>
      </div>

      <div className="movie-content">
        <section className="overview">
          <h2>Overview</h2>
          <p>{movieDetails.overview}</p>
        </section>

        <section className="genres">
          <h2>Genres</h2>
          <div className="genre-list">
            {movieDetails.genres.map(genre => (
              <span key={genre} className="genre-tag">
                {genre}
              </span>
            ))}
          </div>
        </section>

        <section className="videos">
          <h2>Videos</h2>
          <div className="video-list">
            {movieDetails.videos.map(video => (
              <div key={video.id} className="video-item">
                <a
                  href={`https://www.youtube.com/watch?v=${video.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {video.name} ({video.type})
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="similar-movies">
          <h2>Similar Movies</h2>
          <div className="movie-grid">
            {movieDetails.similarMovies.map(movie => (
              <div key={movie.id} className="movie-card">
                <img
                  src={getImageUrlWithFallback(movie.posterUrl, 'poster', 'movie')}
                  alt={movie.title}
                />
                <h4>{movie.title}</h4>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// Example 4: Infinite scroll with React Query
function InfiniteMoviesList() {
  const {
    data,
    error,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfinitePopularMovies('en-US');

  const movies = data?.pages.flatMap(page => page.results) || [];

  return (
    <div>
      <h1>Popular Movies (Infinite Scroll)</h1>
      
      <div className="movie-grid">
        {movies.map(movie => {
          const mediaItem = mapMovieToMediaItem(movie);
          return (
            <div key={movie.id} className="movie-card">
              <img
                src={getImageUrlWithFallback(mediaItem.posterUrl, 'poster', 'movie')}
                alt={mediaItem.title}
              />
              <h3>{mediaItem.title}</h3>
              <p>⭐ {mediaItem.rating}/10</p>
            </div>
          );
        })}
      </div>

      <div className="load-more">
        {hasNextPage && (
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? 'Loading more...' : 'Load More'}
          </button>
        )}
      </div>

      {error && <div>Error: {error.message}</div>}
    </div>
  );
}

// Example 5: Using SWR instead of React Query
function PopularMoviesWithSWR() {
  const { data, error, isLoading } = usePopularMoviesSWR(1, 'en-US');

  if (isLoading) return <div>Loading popular movies...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const movies: MediaItem[] = data?.results.map(mapMovieToMediaItem) || [];

  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <div key={movie.id}>
          <h3>{movie.title}</h3>
          <p>Rating: {movie.rating}</p>
        </div>
      ))}
    </div>
  );
}

// Example 6: Trending content
function TrendingContent() {
  const { data, error, isLoading } = useTrending('all', 'week', 1);

  if (isLoading) return <div>Loading trending content...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const trendingItems = data?.results || [];

  return (
    <div>
      <h1>Trending This Week</h1>
      <div className="trending-grid">
        {trendingItems.map(item => {
          // Check if it's a movie or TV show
          const isMovie = 'title' in item;
          const mediaItem = isMovie 
            ? mapMovieToMediaItem(item as any)
            : mapMovieToMediaItem(item as any); // Using same mapper for simplicity
          
          return (
            <div key={item.id} className="trending-item">
              <img
                src={getImageUrlWithFallback(mediaItem.posterUrl, 'poster', mediaItem.mediaType)}
                alt={mediaItem.title}
              />
              <h3>{mediaItem.title}</h3>
              <span className="media-type">{mediaItem.mediaType}</span>
              <p>⭐ {mediaItem.rating}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Example 7: Direct client usage (server-side or non-React contexts)
async function getMovieData() {
  const client = new TMDBClient();
  
  try {
    // Get popular movies
    const popularMovies = await client.getPopularMovies(1, 'en-US');
    
    // Get specific movie details
    const movieDetails = await client.getMovieDetails(550, 'en-US', ['videos']);
    
    // Search for movies
    const searchResults = await client.searchMovies('Inception');
    
    // Get trending content
    const trending = await client.getTrending('movie', 'week');
    
    return {
      popularMovies: popularMovies.results.map(mapMovieToMediaItem),
      movieDetails: mapMovieToMovieDetails(movieDetails, movieDetails.videos?.results || []),
      searchResults: searchResults.results.map(mapMovieToMediaItem),
      trending: trending.results.map(mapMovieToMediaItem),
    };
  } catch (error) {
    if (error instanceof FetchError) {
      console.error('Fetch error:', error.message, error.type);
    } else {
      console.error('Unknown error:', error);
    }
    throw error;
  }
}

// Example 8: Error handling with custom fallbacks
function RobustMovieComponent() {
  const { data, error, isLoading } = usePopularMovies(1, 'en-US', {
    retry: (failureCount, error) => {
      // Don't retry on client errors
      if (error.type === 'api' && error.code >= 400 && error.code < 500) {
        return false;
      }
      return failureCount < 3;
    },
  });

  if (isLoading) return <div>Loading...</div>;
  
  if (error) {
    // Custom error handling based on error type
    if (error.type === 'network') {
      return (
        <div className="error">
          <h3>Network Error</h3>
          <p>Please check your internet connection and try again.</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      );
    }
    
    if (error.type === 'api' && error.code === 401) {
      return (
        <div className="error">
          <h3>Authentication Error</h3>
          <p>Invalid API key. Please check your configuration.</p>
        </div>
      );
    }
    
    return (
      <div className="error">
        <h3>Something went wrong</h3>
        <p>{error.message}</p>
      </div>
    );
  }

  const movies = data?.results.map(mapMovieToMediaItem) || [];

  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <div key={movie.id} className="movie-card">
          <img
            src={getImageUrlWithFallback(movie.posterUrl, 'poster', 'movie')}
            alt={movie.title}
            onError={(e) => {
              // Fallback image handling
              e.currentTarget.src = getImageUrlWithFallback(null, 'poster', 'movie');
            }}
          />
          <h3>{movie.title}</h3>
        </div>
      ))}
    </div>
  );
}

export {
  PopularMoviesList,
  MovieSearch,
  MovieDetailsPage,
  InfiniteMoviesList,
  PopularMoviesWithSWR,
  TrendingContent,
  getMovieData,
  RobustMovieComponent,
};