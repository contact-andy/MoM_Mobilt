import type { JsonStore } from '@/services/storage';

import { isSessionExpired, type AuthSession } from './types';

/**
 * Reads a persisted session and enforces expiry and mock-mode rules.
 *
 * Expired sessions are cleared. A development mock session is never restored when mock
 * authentication is disabled (production builds), which prevents accidental production
 * access to mock authentication. Any storage failure reads as "no session".
 */
export async function restoreStoredSession(
  store: JsonStore<AuthSession>,
  now: number,
  allowMock: boolean,
): Promise<AuthSession | null> {
  const stored = await store.load();
  if (!stored) return null;
  if (stored.mode === 'mock' && !allowMock) {
    await store.clear();
    return null;
  }
  if (isSessionExpired(stored, now)) {
    await store.clear();
    return null;
  }
  return stored;
}
