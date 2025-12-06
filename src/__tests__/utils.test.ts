import { safeFetch, parseJSONResponse, buildURL, retryFetch, FetchError } from '../utils/fetch';
import { getTMDBConfig, validateTMDBConfig, getImageURL, getSecureImageURL } from '../utils/env';
import { buildQueryParams, buildSearchParams } from '../utils/params';

// Mock fetch
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

describe('Fetch Utilities', () => {
  beforeEach(() => {
    mockFetch.mockClear();
    jest.clearAllTimers();
  });

  describe('safeFetch', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should make a successful fetch request', async () => {
      const mockResponse = {
        ok: true,
        json: jest.fn().mockResolvedValue({ data: 'test' }),
      } as any;

      mockFetch.mockResolvedValueOnce(mockResponse);

      const result = await safeFetch('https://api.example.com/test');

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.example.com/test',
        expect.objectContaining({
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })
      );
      expect(result).toBe(mockResponse);
    });

    it('should handle custom options', async () => {
      const mockResponse = { ok: true } as any;
      mockFetch.mockResolvedValueOnce(mockResponse);

      await safeFetch('https://api.example.com/test', {
        method: 'POST',
        headers: { 'Custom-Header': 'value' },
        body: { test: 'data' },
      });

      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.example.com/test',
        expect.objectContaining({
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Custom-Header': 'value',
          },
          body: JSON.stringify({ test: 'data' }),
        })
      );
    });

    it('should handle timeout', async () => {
      // Mock fetch to reject with AbortError
      mockFetch.mockRejectedValueOnce(new Error('AbortError'));

      const promise = safeFetch('https://api.example.com/test');

      await expect(promise).rejects.toThrow(FetchError);
    });
  });

  describe('parseJSONResponse', () => {
    it('should parse successful JSON response', async () => {
      const mockData = { data: 'test' };
      const mockResponse = {
        ok: true,
        json: jest.fn().mockResolvedValue(mockData),
      } as any;

      const result = await parseJSONResponse(mockResponse);

      expect(result).toEqual(mockData);
    });

    it('should throw FetchError for non-OK responses', async () => {
      const mockResponse = {
        ok: false,
        status: 404,
        statusText: 'Not Found',
        json: jest.fn().mockResolvedValue({ status_message: 'Resource not found' }),
      } as any;

      await expect(parseJSONResponse(mockResponse)).rejects.toThrow(FetchError);
      await expect(parseJSONResponse(mockResponse)).rejects.toMatchObject({
        code: 404,
        message: 'Resource not found',
        type: 'api',
      });
    });

    it('should throw FetchError for JSON parsing errors', async () => {
      const mockResponse = {
        ok: true,
        json: jest.fn().mockRejectedValue(new Error('Invalid JSON')),
      } as any;

      await expect(parseJSONResponse(mockResponse)).rejects.toThrow(FetchError);
    });
  });

  describe('buildURL', () => {
    it('should build URL without parameters', () => {
      const result = buildURL('https://api.example.com/test');
      expect(result).toBe('https://api.example.com/test');
    });

    it('should build URL with parameters', () => {
      const params = { page: 1, language: 'en-US', query: 'test' };
      const result = buildURL('https://api.example.com/test', params);
      
      expect(result).toBe('https://api.example.com/test?page=1&language=en-US&query=test');
    });

    it('should ignore undefined and null parameters', () => {
      const params = { page: 1, language: undefined, query: null, test: '' };
      const result = buildURL('https://api.example.com/test', params);
      
      expect(result).toBe('https://api.example.com/test?page=1');
    });

    it('should handle existing query parameters in base URL', () => {
      const result = buildURL('https://api.example.com/test?existing=value', { page: 1 });
      
      expect(result).toBe('https://api.example.com/test?existing=value&page=1');
    });
  });

  describe('retryFetch', () => {
    it('should succeed on first attempt', async () => {
      const mockData = { data: 'test' };
      const fetcher = jest.fn().mockResolvedValue(mockData);

      const result = await retryFetch(fetcher);

      expect(fetcher).toHaveBeenCalledTimes(1);
      expect(result).toBe(mockData);
    });

    it('should not retry on client errors (4xx)', async () => {
      const fetcher = jest.fn().mockRejectedValueOnce(new FetchError(404, 'Not Found', 'api'));

      await expect(retryFetch(fetcher, 3, 100)).rejects.toThrow(FetchError);
      expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it('should fail after max retries', async () => {
      const fetcher = jest.fn().mockRejectedValue(new FetchError(500, 'Server Error', 'api'));

      await expect(retryFetch(fetcher, 2, 1)).rejects.toThrow(FetchError);
      expect(fetcher).toHaveBeenCalledTimes(3); // Initial attempt + 2 retries
    });
  });
});

describe('Environment Utilities', () => {
  beforeEach(() => {
    // Reset environment variables
    delete process.env.TMDB_API_KEY;
    delete process.env.NEXT_PUBLIC_TMDB_API_KEY;
    delete process.env.TMDB_BASE_URL;
    delete process.env.TMDB_IMAGE_BASE_URL;
    delete process.env.TMDB_SECURE_IMAGE_BASE_URL;
  });

  describe('getTMDBConfig', () => {
    it('should get config from TMDB_API_KEY', () => {
      process.env.TMDB_API_KEY = 'test-key';
      
      const config = getTMDBConfig();
      
      expect(config.apiKey).toBe('test-key');
      expect(config.baseURL).toBe('https://api.themoviedb.org/3');
      expect(config.imageBaseURL).toBe('https://image.tmdb.org/t/p');
      expect(config.secureImageBaseURL).toBe('https://image.tmdb.org/t/p');
    });

    it('should get config from NEXT_PUBLIC_TMDB_API_KEY', () => {
      process.env.NEXT_PUBLIC_TMDB_API_KEY = 'next-public-key';
      
      const config = getTMDBConfig();
      
      expect(config.apiKey).toBe('next-public-key');
    });

    it('should prefer TMDB_API_KEY over NEXT_PUBLIC_TMDB_API_KEY', () => {
      process.env.TMDB_API_KEY = 'primary-key';
      process.env.NEXT_PUBLIC_TMDB_API_KEY = 'secondary-key';
      
      const config = getTMDBConfig();
      
      expect(config.apiKey).toBe('primary-key');
    });

    it('should throw error when no API key is found', () => {
      expect(() => getTMDBConfig()).toThrow(
        'TMDB API key not found in environment variables'
      );
    });

    it('should use custom base URLs from environment', () => {
      process.env.TMDB_API_KEY = 'test-key';
      process.env.TMDB_BASE_URL = 'https://custom.api.com';
      process.env.TMDB_IMAGE_BASE_URL = 'https://custom.images.com';
      process.env.TMDB_SECURE_IMAGE_BASE_URL = 'https://custom-secure.images.com';
      
      const config = getTMDBConfig();
      
      expect(config.baseURL).toBe('https://custom.api.com');
      expect(config.imageBaseURL).toBe('https://custom.images.com');
      expect(config.secureImageBaseURL).toBe('https://custom-secure.images.com');
    });
  });

  describe('validateTMDBConfig', () => {
    it('should validate correct config', () => {
      const config = {
        apiKey: 'test-key',
        baseURL: 'https://api.example.com',
        imageBaseURL: 'https://images.example.com',
        secureImageBaseURL: 'https://secure-images.example.com',
      };

      expect(validateTMDBConfig(config)).toBe(true);
    });

    it('should reject config with missing API key', () => {
      const config = {
        apiKey: '',
        baseURL: 'https://api.example.com',
        imageBaseURL: 'https://images.example.com',
        secureImageBaseURL: 'https://secure-images.example.com',
      };

      expect(validateTMDBConfig(config)).toBe(false);
    });
  });

  describe('getImageURL', () => {
    it('should build image URL with path and size', () => {
      process.env.TMDB_API_KEY = 'test-key';
      
      const config = getTMDBConfig();
      const url = getImageURL(config, '/poster.jpg', 'w500');
      
      expect(url).toBe('https://image.tmdb.org/t/p/w500/poster.jpg');
    });

    it('should return null for null path', () => {
      process.env.TMDB_API_KEY = 'test-key';
      
      const config = getTMDBConfig();
      const url = getImageURL(config, null, 'w500');
      
      expect(url).toBeNull();
    });
  });

  describe('getSecureImageURL', () => {
    it('should build secure image URL with path and size', () => {
      process.env.TMDB_API_KEY = 'test-key';
      
      const config = getTMDBConfig();
      const url = getSecureImageURL(config, '/poster.jpg', 'w500');
      
      expect(url).toBe('https://image.tmdb.org/t/p/w500/poster.jpg');
    });
  });
});

describe('Parameter Builders', () => {
  describe('buildQueryParams', () => {
    it('should build query parameters correctly', () => {
      const params = {
        page: 1,
        language: 'en-US',
        include_adult: false,
        with_genres: '28,12',
      };

      const result = buildQueryParams(params);

      expect(result).toEqual({
        page: '1',
        language: 'en-US',
        include_adult: 'false',
        with_genres: '28,12',
      });
    });

    it('should ignore undefined values', () => {
      const params = {
        page: 1,
        language: undefined,
        include_adult: false,
      };

      const result = buildQueryParams(params);

      expect(result).toEqual({
        page: '1',
        include_adult: 'false',
      });
    });

    it('should handle empty object', () => {
      const result = buildQueryParams();
      expect(result).toEqual({});
    });
  });

  describe('buildSearchParams', () => {
    it('should build search parameters correctly', () => {
      const params = {
        query: 'test movie',
        page: 2,
        includeAdult: true,
        language: 'fr-FR',
        region: 'FR',
        year: 2023,
      };

      const result = buildSearchParams(params);

      expect(result).toEqual({
        query: 'test movie',
        page: '2',
        include_adult: 'true',
        language: 'fr-FR',
        region: 'FR',
        year: '2023',
      });
    });

    it('should handle minimal parameters', () => {
      const params = {
        query: 'test',
      };

      const result = buildSearchParams(params);

      expect(result).toEqual({
        query: 'test',
      });
    });
  });
});