import { createJsonStore, secureStorage } from '@/services/storage';

import { isAuthSession, type AuthSession } from './types';

/** Versioned key so an incompatible stored session is ignored rather than trusted. */
export const AUTH_SESSION_KEY = 'mom.auth.session.v1';

export const authSessionStore = createJsonStore<AuthSession>({
  store: secureStorage,
  key: AUTH_SESSION_KEY,
  validate: isAuthSession,
});
