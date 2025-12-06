import { FetchOptions, APIError } from '../types';

const DEFAULT_TIMEOUT = 10000; // 10 seconds

export class FetchError extends Error implements APIError {
  constructor(
    public code: number,
    message: string,
    public type: 'network' | 'api' | 'validation' | 'unknown' = 'unknown'
  ) {
    super(message);
    this.name = 'FetchError';
  }
}

/**
 * Edge-safe fetch utility with timeout and error handling
 */
export async function safeFetch(
  url: string,
  options: FetchOptions = {}
): Promise<Response> {
  const {
    method = 'GET',
    headers = {},
    body,
    cache = 'default',
    revalidate
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT);

  try {
    const fetchOptions: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      signal: controller.signal,
      cache,
      ...(revalidate !== undefined && { next: { revalidate } }),
    };

    if (body && method !== 'GET') {
      fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
    }

    const response = await fetch(url, fetchOptions);
    clearTimeout(timeoutId);

    return response;
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new FetchError(408, 'Request timeout', 'network');
      }
      if (error.message.includes('fetch')) {
        throw new FetchError(0, 'Network error', 'network');
      }
    }

    throw new FetchError(0, 'Unknown fetch error', 'unknown');
  }
}

/**
 * Parse JSON response with error handling
 */
export async function parseJSONResponse<T>(response: Response): Promise<T> {
  try {
    const data = await response.json();
    
    if (!response.ok) {
      throw new FetchError(
        response.status,
        data?.status_message || response.statusText,
        'api'
      );
    }

    return data;
  } catch (error) {
    if (error instanceof FetchError) {
      throw error;
    }
    
    throw new FetchError(
      response.status,
      'Failed to parse response',
      'api'
    );
  }
}

/**
 * Build URL with query parameters
 */
export function buildURL(baseURL: string, params: Record<string, any> = {}): string {
  const url = new URL(baseURL);
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.append(key, String(value));
    }
  });

  return url.toString();
}

/**
 * Retry wrapper for fetch requests
 */
export async function retryFetch<T>(
  fetcher: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fetcher();
    } catch (error) {
      lastError = error as Error;
      
      // Don't retry on client errors (4xx) or if it's the last attempt
      if (error instanceof FetchError && error.code >= 400 && error.code < 500) {
        throw error;
      }
      
      if (attempt === maxRetries) {
        break;
      }

      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, attempt)));
    }
  }

  throw lastError!;
}