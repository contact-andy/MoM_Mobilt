import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';

import { setAuthEventHandlers, setAuthTokenProvider } from '@/services/api/runtime';

import { resolveAuthService, type AuthService } from './auth-service';
import { AuthError } from './errors';
import { hasPermission } from './permissions';
import type { Permission } from './permissions';
import type { AuthCredentials, AuthSession, AuthStatus, AuthUser } from './types';

export interface AuthContextValue {
  readonly status: AuthStatus;
  readonly session: AuthSession | null;
  readonly user: AuthUser | null;
  readonly permissions: readonly Permission[];
  /** Human-readable session message (expired, signed out). Never contains secrets. */
  readonly notice: string | null;
  /** Set after a 403 so the app can show an access-denied state without signing out. */
  readonly accessDenied: boolean;
  readonly isMockMode: boolean;
  readonly signIn: (credentials: AuthCredentials) => Promise<void>;
  readonly signOut: () => Promise<void>;
  readonly clearAccessDenied: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/** Deny-by-default value used outside a provider (isolated component tests). */
const FALLBACK: AuthContextValue = {
  status: 'unauthenticated',
  session: null,
  user: null,
  permissions: [],
  notice: null,
  accessDenied: false,
  isMockMode: false,
  signIn: async () => {
    throw new AuthError('unavailable');
  },
  signOut: async () => undefined,
  clearAccessDenied: () => undefined,
};

export interface AuthProviderProps {
  readonly children: ReactNode;
  /** Injectable service for tests; defaults to the environment-resolved adapter. */
  readonly service?: AuthService;
}

/**
 * Authentication and session state for the application.
 *
 * Responsibilities: restore a session, expose the authenticated user and permissions,
 * feed the Phase 9 API client token provider, clear the session on 401, flag 403 without
 * signing out, and sign in/out. No background refresh or session polling is performed
 * because no backend contract documents it.
 */
export function AuthProvider({ children, service }: AuthProviderProps) {
  const [authService] = useState<AuthService>(() => service ?? resolveAuthService());
  const initialSession = useMemo(() => authService.getInitialSession?.() ?? null, [authService]);

  const [status, setStatus] = useState<AuthStatus>(initialSession ? 'authenticated' : 'restoring');
  const [session, setSession] = useState<AuthSession | null>(initialSession);
  const [notice, setNotice] = useState<string | null>(null);
  const [accessDenied, setAccessDenied] = useState(false);

  const statusRef = useRef(status);
  const handlingUnauthorized = useRef(false);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  // Restore a persisted session when there is no synchronous seed.
  useEffect(() => {
    if (initialSession) return;
    let cancelled = false;
    authService.restoreSession().then(
      (restored) => {
        if (cancelled) return;
        setSession(restored);
        setStatus(restored ? 'authenticated' : 'unauthenticated');
      },
      () => {
        if (!cancelled) setStatus('unauthenticated');
      },
    );
    return () => {
      cancelled = true;
    };
  }, [authService, initialSession]);

  // Phase 9 token-provider seam. The token never leaves this closure or gets logged.
  useEffect(() => {
    setAuthTokenProvider(() => session?.accessToken ?? null);
    return () => setAuthTokenProvider(null);
  }, [session]);

  /**
   * 401 handler: clear the session once. The `handlingUnauthorized` guard and the
   * status check prevent repeated unauthorized responses from looping or re-logging out.
   */
  const handleUnauthorized = useCallback(() => {
    if (statusRef.current !== 'authenticated' || handlingUnauthorized.current) return;
    handlingUnauthorized.current = true;
    void authService.signOut().finally(() => {
      setSession(null);
      setStatus('unauthenticated');
      setAccessDenied(false);
      setNotice('Your session has expired. Sign in again.');
      handlingUnauthorized.current = false;
    });
  }, [authService]);

  /** 403 handler: keep the session, flag the access-denied state. */
  const handleForbidden = useCallback(() => {
    setAccessDenied(true);
  }, []);

  useEffect(() => {
    setAuthEventHandlers({
      onUnauthorized: handleUnauthorized,
      onForbidden: handleForbidden,
    });
    return () => setAuthEventHandlers({});
  }, [handleUnauthorized, handleForbidden]);

  const signIn = useCallback(
    async (credentials: AuthCredentials) => {
      const next = await authService.signIn(credentials);
      setSession(next);
      setStatus('authenticated');
      setNotice(null);
      setAccessDenied(false);
    },
    [authService],
  );

  const signOut = useCallback(async () => {
    await authService.signOut();
    setSession(null);
    setStatus('unauthenticated');
    setAccessDenied(false);
    setNotice('You have been signed out.');
  }, [authService]);

  const clearAccessDenied = useCallback(() => setAccessDenied(false), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      session,
      user: session?.user ?? null,
      permissions: session?.user.permissions ?? [],
      notice,
      accessDenied,
      isMockMode: authService.mode === 'mock',
      signIn,
      signOut,
      clearAccessDenied,
    }),
    [status, session, notice, accessDenied, authService.mode, signIn, signOut, clearAccessDenied],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Reads the shared auth state. Outside a provider it returns an unauthenticated value
 * with no permissions, so nothing is ever granted by accident.
 */
export function useAuth(): AuthContextValue {
  return useContext(AuthContext) ?? FALLBACK;
}

/** Convenience hook for permission checks (deny by default). */
export function usePermission(permission: Permission): boolean {
  const { permissions } = useAuth();
  return hasPermission(permissions, permission);
}
