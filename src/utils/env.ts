/**
 * Environment variable utilities for TMDB configuration
 */

export interface TMDBConfig {
  apiKey: string;
  baseURL: string;
  imageBaseURL: string;
  secureImageBaseURL: string;
}

/**
 * Get TMDB configuration from environment variables
 */
export function getTMDBConfig(): TMDBConfig {
  const apiKey = process.env.TMDB_API_KEY || process.env.NEXT_PUBLIC_TMDB_API_KEY;
  
  if (!apiKey) {
    throw new Error('TMDB API key not found in environment variables. Please set TMDB_API_KEY or NEXT_PUBLIC_TMDB_API_KEY.');
  }

  return {
    apiKey,
    baseURL: process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3',
    imageBaseURL: process.env.TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p',
    secureImageBaseURL: process.env.TMDB_SECURE_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p',
  };
}

/**
 * Validate TMDB configuration
 */
export function validateTMDBConfig(config: TMDBConfig): boolean {
  return !!(config.apiKey && config.baseURL && config.imageBaseURL);
}

/**
 * Get image URL with size and path
 */
export function getImageURL(
  config: TMDBConfig,
  path: string | null,
  size: string = 'w500'
): string | null {
  if (!path) return null;
  
  return `${config.imageBaseURL}/${size}${path}`;
}

/**
 * Get secure image URL with size and path
 */
export function getSecureImageURL(
  config: TMDBConfig,
  path: string | null,
  size: string = 'w500'
): string | null {
  if (!path) return null;
  
  return `${config.secureImageBaseURL}/${size}${path}`;
}