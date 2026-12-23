import type { Permission } from './permissions';

/** Where the current session came from. `mock` is development-only. */
export type AuthMode = 'mock' | 'backend';

export type AuthStatus = 'restoring' | 'authenticated' | 'unauthenticated';

/**
 * Intended executive user categories. The backend maps real roles to permissions;
 * this is only a display grouping and never grants access by itself.
 */
export type UserRoleCategory =
  'minister' | 'director-general' | 'director' | 'regional-bureau-head' | 'senior-officer';

/** Regional/organisational data scope supplied by the backend. */
export interface AuthDataScope {
  /** `null` means no regional restriction was supplied. */
  readonly region: string | null;
}

/**
 * Provisional authenticated user model.
 *
 * Requires backend confirmation: field names, role claims and how permissions and
 * data scope are delivered are not documented yet.
 */
export interface AuthUser {
  readonly id: string;
  readonly displayName: string;
  readonly roleTitle: string;
  readonly roleCategory: UserRoleCategory;
  readonly organisation: string;
  readonly initials: string;
  /** Backend-granted permissions. Unknown values are dropped (deny by default). */
  readonly permissions: readonly Permission[];
  readonly dataScope: AuthDataScope;
}

export interface AuthCredentials {
  /** Username or email; the backend contract decides which. */
  readonly identifier: string;
  readonly password: string;
}

/**
 * Provisional session model.
 *
 * Token structure is deliberately opaque: no JWT claims or refresh-token behaviour are
 * assumed until the backend documents them.
 */
export interface AuthSession {
  readonly user: AuthUser;
  readonly accessToken: string | null;
  readonly mode: AuthMode;
  readonly issuedAt: number;
  /** Epoch milliseconds, or `null` when the backend does not expose an expiry. */
  readonly expiresAt: number | null;
}

export type AuthErrorCode =
  'invalid-credentials' | 'unavailable' | 'network' | 'session-expired' | 'mock-disabled';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isAuthUser(value: unknown): value is AuthUser {
  if (!isRecord(value)) return false;
  const scope = value.dataScope;
  return (
    typeof value.id === 'string' &&
    typeof value.displayName === 'string' &&
    typeof value.roleTitle === 'string' &&
    typeof value.roleCategory === 'string' &&
    typeof value.organisation === 'string' &&
    typeof value.initials === 'string' &&
    Array.isArray(value.permissions) &&
    value.permissions.every((permission) => typeof permission === 'string') &&
    isRecord(scope) &&
    (scope.region === null || typeof scope.region === 'string')
  );
}

/** Validates a stored session before it is trusted. */
export function isAuthSession(value: unknown): value is AuthSession {
  if (!isRecord(value)) return false;
  return (
    isAuthUser(value.user) &&
    (value.accessToken === null || typeof value.accessToken === 'string') &&
    (value.mode === 'mock' || value.mode === 'backend') &&
    typeof value.issuedAt === 'number' &&
    (value.expiresAt === null || typeof value.expiresAt === 'number')
  );
}

/** True when a session has a known expiry in the past. */
export function isSessionExpired(session: AuthSession, now: number): boolean {
  return session.expiresAt !== null && session.expiresAt <= now;
}
