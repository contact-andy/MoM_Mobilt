import { env } from '@/config';
import { API_CONTRACTS, isContractAvailable } from '@/services/api/contracts';
import type { JsonStore } from '@/services/storage';

import { createBackendAuthService } from './backend-auth';
import { createMockAuthService } from './mock-auth';
import type { AuthCredentials, AuthSession } from './types';

/**
 * Authentication service interface.
 *
 * Adapters keep authentication logic out of the UI. No backend contract exists yet, so
 * the backend adapter cannot make requests and the development mock adapter keeps the
 * app reviewable. The two are interchangeable behind this interface.
 */
export interface AuthService {
  readonly mode: 'mock' | 'backend';
  signIn(credentials: AuthCredentials): Promise<AuthSession>;
  signOut(): Promise<void>;
  restoreSession(): Promise<AuthSession | null>;
  /**
   * Optional synchronous seed for the development mock, so the shell can render without
   * a restore flash. Never returns a session when mock authentication is disabled.
   */
  getInitialSession?(): AuthSession | null;
}

export interface AuthServiceDeps {
  readonly store?: JsonStore<AuthSession>;
  readonly now?: () => number;
}

/**
 * Mock authentication is only permitted in a development build that is not configured
 * as production. `__DEV__` is false in production bundles, so mock sign-in can never run
 * there even if the mock role is still configured.
 */
export function canUseMockAuth(isDev: boolean, environment: string): boolean {
  return isDev && environment !== 'production';
}

/**
 * Picks the adapter for the current environment.
 *
 * Real authentication is used only when the backend contract is verified; otherwise the
 * development mock keeps the app usable and the backend adapter would report the
 * service as unavailable.
 */
export function resolveAuthService(deps: AuthServiceDeps = {}): AuthService {
  if (isContractAvailable(API_CONTRACTS.authentication)) {
    return createBackendAuthService(deps);
  }
  if (canUseMockAuth(__DEV__, env.environment)) {
    return createMockAuthService(deps);
  }
  // Production without a verified contract: report sign-in as unavailable, never mock.
  return createBackendAuthService(deps);
}
