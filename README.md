# TMDB Data Layer

A comprehensive, type-safe TMDB (The Movie Database) client library for React applications with built-in caching, error handling, and data normalization.

## Features

- 🎬 **Complete TMDB API Coverage** - Movies, TV shows, search, discover, and more
- 🔄 **Dual Caching Support** - React Query and SWR hooks
- 🛡️ **Type-Safe** - Full TypeScript support with comprehensive type definitions
- 🎯 **Data Normalization** - Mappers that transform TMDB data for UI consumption
- 🔄 **Error Handling** - Robust error handling with fallbacks
- 🖼️ **Image Optimization** - Built-in image URL generation with fallbacks
- 📱 **Edge-Ready** - Works seamlessly in edge environments
- 🧪 **Fully Tested** - Comprehensive unit tests with mocked fetch
- 🚀 **Performance Optimized** - Request deduplication and intelligent caching

## Installation

```bash
npm install @tanstack/react-query swr
# or
yarn add @tanstack/react-query swr
```

## Environment Setup

Set up your TMDB API key in your environment variables:

```bash
# For server-side or Node.js environments
TMDB_API_KEY=your_tmdb_api_key_here

# For client-side (Next.js, Vite, etc.)
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here

# Optional: Custom base URLs
TMDB_BASE_URL=https://api.themoviedb.org/3
TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

## Quick Start

### Using React Query

```tsx
import { usePopularMovies, mapMovieToMediaItem } from 'tmdb-data-layer';

function PopularMovies() {
  const { data, error, isLoading } = usePopularMovies(1, 'en-US');

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const movies = data?.results.map(mapMovieToMediaItem) || [];

  return (
    <div>
      {movies.map(movie => (
        <div key={movie.id}>
          <h3>{movie.title}</h3>
          <img src={movie.posterUrl || ''} alt={movie.title} />
          <p>Rating: {movie.rating}/10</p>
        </div>
      ))}
    </div>
  );
}
```

### Using SWR

```tsx
import { usePopularMoviesSWR, mapMovieToMediaItem } from 'tmdb-data-layer';

function PopularMovies() {
  const { data, error, isLoading } = usePopularMoviesSWR(1, 'en-US');

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const movies = data?.results.map(mapMovieToMediaItem) || [];

  return (
    <div>
      {movies.map(movie => (
        <div key={movie.id}>
          <h3>{movie.title}</h3>
          <img src={movie.posterUrl || ''} alt={movie.title} />
          <p>Rating: {movie.rating}/10</p>
        </div>
      ))}
    </div>
  );
}
```

## API Reference

### React Query Hooks

#### Movies
- `usePopularMovies(page?, language?)` - Get popular movies
- `useTopRatedMovies(page?, language?)` - Get top-rated movies
- `useUpcomingMovies(page?, language?, region?)` - Get upcoming movies
- `useNowPlayingMovies(page?, language?, region?)` - Get now playing movies
- `useMovieDetails(movieId, language?, appendToResponse?)` - Get movie details

#### TV Shows
- `usePopularTVShows(page?, language?)` - Get popular TV shows
- `useTopRatedTVShows(page?, language?)` - Get top-rated TV shows
- `useTVShowsOnAir(page?, language?)` - Get TV shows on air
- `useTVShowsAiringToday(page?, language?)` - Get TV shows airing today
- `useTVShowDetails(tvId, language?, appendToResponse?)` - Get TV show details

#### Search & Discovery
- `useSearchMovies(query, page?, includeAdult?, language?, region?, year?)` - Search movies
- `useSearchTVShows(query, page?, includeAdult?, language?, region?, year?)` - Search TV shows
- `useSearchMulti(query, page?, includeAdult?, language?, region?)` - Multi-search
- `useTrending(mediaType?, timeWindow?, page?)` - Get trending content
- `useDiscoverMovies(params?)` - Discover movies with filters
- `useDiscoverTVShows(params?)` - Discover TV shows with filters

#### Genres & Configuration
- `useMovieGenres(language?)` - Get movie genres
- `useTVShowGenres(language?)` - Get TV show genres
- `useConfiguration()` - Get API configuration

### SWR Hooks

All React Query hooks have corresponding SWR hooks with the `SWR` suffix:

- `usePopularMoviesSWR(page?, language?)`
- `useTopRatedMoviesSWR(page?, language?)`
- ...and so on for all other hooks

### Infinite Loading

```tsx
import { useInfinitePopularMovies } from 'tmdb-data-layer';

function InfiniteMovieList() {
  const {
    data,
    error,
    isLoading,
    fetchNextPage,
    hasNextPage,
  } = useInfinitePopularMovies();

  const movies = data?.pages.flatMap(page => page.results) || [];

  return (
    <div>
      {movies.map(movie => (
        <div key={movie.id}>{movie.title}</div>
      ))}
      {hasNextPage && (
        <button onClick={() => fetchNextPage()}>
          Load More
        </button>
      )}
    </div>
  );
}
```

### Data Mappers

The library provides mappers to normalize TMDB data for UI consumption:

```tsx
import {
  mapMovieToMediaItem,
  mapTVShowToMediaItem,
  mapMovieToMovieDetails,
  mapTVShowToTVShowDetails,
} from 'tmdb-data-layer';

// Map basic movie to media item
const mediaItem = mapMovieToMediaItem(tmdbMovie);

// Map full movie details
const movieDetails = mapMovieToMovieDetails(
  tmdbMovie,
  videos,
  similarMovies
);
```

### Direct Client Usage

```tsx
import { TMDBClient } from 'tmdb-data-layer';

const client = new TMDBClient();

// Get popular movies
const movies = await client.getPopularMovies();

// Search for movies
const searchResults = await client.searchMovies('Batman');

// Get movie details
const movieDetails = await client.getMovieDetails(550);
```

## Error Handling

The library provides comprehensive error handling:

```tsx
import { usePopularMovies, FetchError } from 'tmdb-data-layer';

function MoviesComponent() {
  const { data, error, isLoading } = usePopularMovies();

  if (error) {
    if (error.type === 'network') {
      return <div>Network error. Please check your connection.</div>;
    }
    if (error.type === 'api') {
      return <div>API error: {error.message}</div>;
    }
    return <div>An unexpected error occurred.</div>;
  }

  // ... rest of component
}
```

## Image Handling

Built-in image URL generation with fallbacks:

```tsx
import { getImageUrlWithFallback } from 'tmdb-data-layer';

// Get poster URL with fallback
const posterUrl = getImageUrlWithFallback(
  movie.posterUrl,
  'poster',
  'movie'
);

// Get backdrop URL with fallback
const backdropUrl = getImageUrlWithFallback(
  movie.backdropUrl,
  'backdrop'
);
```

## Testing

The library includes comprehensive tests:

```bash
npm test
npm run test:watch
```

## TypeScript Support

Full TypeScript support with comprehensive type definitions:

```tsx
import type {
  MediaItem,
  MovieDetails,
  TVShowDetails,
  PaginatedResult,
  SearchParams,
} from 'tmdb-data-layer';
```

## Configuration Options

### React Query Configuration

You can customize React Query behavior:

```tsx
import { usePopularMovies } from 'tmdb-data-layer';

const { data } = usePopularMovies(1, 'en-US', {
  staleTime: 10 * 60 * 1000, // 10 minutes
  cacheTime: 30 * 60 * 1000, // 30 minutes
  retry: 5,
});
```

### SWR Configuration

Customize SWR behavior:

```tsx
import { usePopularMoviesSWR } from 'tmdb-data-layer';

const { data } = usePopularMoviesSWR(1, 'en-US', {
  revalidateOnFocus: false,
  dedupingInterval: 60000,
  errorRetryCount: 3,
});
```

## Edge Environment Support

The library is designed to work in edge environments (Vercel Edge, Cloudflare Workers, etc.):

- Uses standard fetch API
- Minimal dependencies
- No Node.js-specific APIs
- Environment variable handling for edge compatibility

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.