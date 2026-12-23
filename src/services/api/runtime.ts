import { env } from '@/config';

import { createApiClient } from './client';
import type { ApiClient, TokenProvider } from './types';

/**
 * Shared API client instance.
 *
 * The token provider is injectable so Phase 10 can connect secure session storage
 * without touching any feature code. Until then no Authorization header is sent.
 */
let tokenProvider: TokenProvider | null = null;
let client: ApiClient | null = null;

export function setAuthTokenProvider(provider: TokenProvider | null): void {
  tokenProvider = provider;
}

export function getApiClient(): ApiClient {
  client ??= createApiClient({
    baseUrl: env.apiBaseUrl,
    getAuthToken: () => tokenProvider?.() ?? null,
  });
  return client;
}

/** Clears the cached client (tests, or after environment changes). */
export function resetApiClient(): void {
  client = null;
}
