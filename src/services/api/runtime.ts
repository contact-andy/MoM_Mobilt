import { env } from '@/config';

import { createApiClient } from './client';
import type { ApiClient, TokenProvider } from './types';

export interface AuthEventHandlers {
  readonly onUnauthorized?: () => void;
  readonly onForbidden?: () => void;
}

/**
 * Shared API client instance.
 *
 * The token provider and auth event handlers are injectable so the session layer can
 * connect them without any feature code knowing about authentication. Until a session
 * exists no Authorization header is sent.
 */
let tokenProvider: TokenProvider | null = null;
let authEventHandlers: AuthEventHandlers = {};
let client: ApiClient | null = null;

export function setAuthTokenProvider(provider: TokenProvider | null): void {
  tokenProvider = provider;
}

/** Registers the 401/403 handlers used by the session layer. */
export function setAuthEventHandlers(handlers: AuthEventHandlers): void {
  authEventHandlers = handlers;
}

export function getApiClient(): ApiClient {
  client ??= createApiClient({
    baseUrl: env.apiBaseUrl,
    getAuthToken: () => tokenProvider?.() ?? null,
    onUnauthorized: () => authEventHandlers.onUnauthorized?.(),
    onForbidden: () => authEventHandlers.onForbidden?.(),
  });
  return client;
}

/** Clears the cached client (tests, or after environment changes). */
export function resetApiClient(): void {
  client = null;
}
