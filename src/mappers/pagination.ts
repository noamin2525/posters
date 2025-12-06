import { PaginatedResult } from '../types';

/**
 * Map TMDB paginated response to PaginatedResult
 */
export function mapPaginatedResult<T>(
  results: T[],
  page: number,
  totalPages: number,
  totalResults: number
): PaginatedResult<T> {
  return {
    items: results,
    currentPage: page,
    totalPages,
    totalItems: totalResults,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}

/**
 * Create empty paginated result
 */
export function createEmptyPaginatedResult<T>(): PaginatedResult<T> {
  return {
    items: [],
    currentPage: 1,
    totalPages: 0,
    totalItems: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  };
}

/**
 * Get pagination info for UI
 */
export function getPaginationInfo(result: PaginatedResult<any>) {
  return {
    currentPage: result.currentPage,
    totalPages: result.totalPages,
    totalItems: result.totalItems,
    hasNextPage: result.hasNextPage,
    hasPreviousPage: result.hasPreviousPage,
    itemsPerPage: Math.ceil(result.totalItems / result.totalPages) || 20,
  };
}