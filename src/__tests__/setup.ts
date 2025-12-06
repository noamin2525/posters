// Mock environment variables for tests
process.env.TMDB_API_KEY = 'test-api-key';
process.env.TMDB_BASE_URL = 'https://api.test.themoviedb.org/3';
process.env.TMDB_IMAGE_BASE_URL = 'https://image.test.tmdb.org/t/p';

// Mock fetch globally
global.fetch = jest.fn();

// Mock AbortController for timeout tests
global.AbortController = jest.fn().mockImplementation(() => ({
  signal: {},
  abort: jest.fn(),
}));

// Mock setTimeout for timeout tests
const originalSetTimeout = global.setTimeout;
global.setTimeout = jest.fn().mockImplementation((fn, delay) => {
  return originalSetTimeout(fn, delay); // Use original setTimeout
}) as any;