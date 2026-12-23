import type { Paginated, PaginationParams } from './types';

export const DEFAULT_PAGE_SIZE = 20;

export interface NormalizedPagination {
  readonly page: number;
  readonly pageSize: number;
}

/** Clamps page/pageSize to positive integers with a sane upper bound. */
export function normalizePagination(params: PaginationParams = {}): NormalizedPagination {
  const page = Math.max(1, Math.trunc(params.page ?? 1));
  const pageSize = Math.min(100, Math.max(1, Math.trunc(params.pageSize ?? DEFAULT_PAGE_SIZE)));
  return { page, pageSize };
}

/**
 * Wraps a full result set in the standard paginated envelope.
 *
 * Used by mock services so they return exactly the shape an API service will,
 * keeping the UI and hooks unchanged when the backend is connected.
 */
export function toPaginated<T>(items: readonly T[], params: PaginationParams = {}): Paginated<T> {
  const { page, pageSize } = normalizePagination(params);
  const total = items.length;
  const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page,
    pageSize,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: totalPages > 0 && page > 1,
  };
}
