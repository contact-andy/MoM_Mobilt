import { env } from '@/config';

import type { AuthService, AuthServiceDeps } from './auth-service';
import { AuthError } from './errors';
import { normalizePermissions } from './permissions';
import { mockSession } from './session';
import { restoreStoredSession } from './session-restore';
import { authSessionStore } from './session-store';
import type { AuthSession, AuthUser } from './types';

/** Illustrative mock session lifetime (12 hours). Not a backend policy. */
export const MOCK_SESSION_TTL_MS = 12 * 60 * 60 * 1000;

/** Opaque placeholder token used only by the development mock. */
export const MOCK_ACCESS_TOKEN = 'mock-session-token';

export interface MockAuthOptions extends AuthServiceDeps {
  readonly isDev?: boolean;
  readonly environment?: string;
  readonly ttlMs?: number;
}

/** Builds the provisional mock user from the Phase 2 mock session. */
export function createMockUser(): AuthUser {
  return {
    id: `mock-${mockSession.role}`,
    displayName: mockSession.displayName,
    roleTitle: mockSession.roleTitle,
    roleCategory:
      mockSession.role === 'regional-bureau-head' ? 'regional-bureau-head' : 'director-general',
    organisation: mockSession.organisation,
    initials: mockSession.initials,
    permissions: normalizePermissions(mockSession.permissions),
    dataScope: {
      // Illustrative regional scope; a real scope comes from the backend.
      region: mockSession.role === 'regional-bureau-head' ? 'Oromia' : null,
    },
  };
}

export function createMockSession(now: number, ttlMs = MOCK_SESSION_TTL_MS): AuthSession {
  return {
    user: createMockUser(),
    accessToken: MOCK_ACCESS_TOKEN,
    mode: 'mock',
    issuedAt: now,
    expiresAt: now + ttlMs,
  };
}

/**
 * Development-only authentication adapter.
 *
 * It accepts any non-empty identifier and password: there are no hardcoded credentials.
 * It exists so that login, logout, session and permission flows can be reviewed and
 * tested before the backend identity service is available; it is never production
 * authentication, and the UI labels it as a mock.
 */
export function createMockAuthService({
  store = authSessionStore,
  now = Date.now,
  isDev = __DEV__,
  environment = env.environment,
  ttlMs = MOCK_SESSION_TTL_MS,
}: MockAuthOptions = {}): AuthService {
  const allowMock = () => isDev && environment !== 'production';

  return {
    mode: 'mock',
    getInitialSession() {
      return allowMock() ? createMockSession(now(), ttlMs) : null;
    },
    async signIn(credentials) {
      if (!allowMock()) throw new AuthError('mock-disabled');
      const identifier = credentials.identifier.trim();
      if (identifier.length === 0 || credentials.password.length === 0) {
        throw new AuthError('invalid-credentials');
      }
      const session = createMockSession(now(), ttlMs);
      // Persistence failure must not block the in-memory session.
      await store.save(session);
      return session;
    },
    async signOut() {
      await store.clear();
    },
    async restoreSession() {
      const stored = await restoreStoredSession(store, now(), allowMock());
      if (stored) return stored;
      return allowMock() ? createMockSession(now(), ttlMs) : null;
    },
  };
}
