import type { AuthService, AuthServiceDeps } from './auth-service';
import { AuthError } from './errors';
import { restoreStoredSession } from './session-restore';
import { authSessionStore } from './session-store';

/**
 * Backend authentication adapter.
 *
 * No authentication contract is documented (see `docs/api-integration.md`), so sign-in
 * reports that the service is unavailable rather than guessing an endpoint or payload.
 * Sign-out still clears the local session, and an already-stored backend session can be
 * restored so the app degrades safely.
 */
export function createBackendAuthService({
  store = authSessionStore,
  now = Date.now,
}: AuthServiceDeps = {}): AuthService {
  return {
    mode: 'backend',
    async signIn() {
      throw new AuthError('unavailable', 'No verified authentication endpoint is available.');
    },
    async signOut() {
      await store.clear();
    },
    async restoreSession() {
      return restoreStoredSession(store, now(), false);
    },
  };
}
