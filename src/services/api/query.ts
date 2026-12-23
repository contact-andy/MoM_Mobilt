import type { QueryParams } from './types';

/**
 * Encodes query parameters deterministically.
 *
 * `undefined`, `null` and empty strings are omitted so optional filters can be
 * passed directly, arrays become repeated keys (`region=Oromia&region=Afar`),
 * and every key/value is URL-encoded.
 */
export function buildQueryString(params?: QueryParams): string {
  if (!params) return '';
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    const values = Array.isArray(value) ? value : [value];
    for (const item of values) {
      if (item === undefined || item === null || item === '') continue;
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(item))}`);
    }
  }
  return parts.length > 0 ? `?${parts.join('&')}` : '';
}
