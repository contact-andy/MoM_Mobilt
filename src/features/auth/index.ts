export {
  ALL_PERMISSIONS,
  ROLE_PERMISSIONS,
  filterByPermission,
  hasPermission,
  isPermission,
  normalizePermissions,
  requiredPermissionForPath,
} from './permissions';
export type { MockRole, Permission } from './permissions';

export { mockSession } from './session';
export type { MockSession } from './session';

export { AuthProvider, useAuth, usePermission } from './auth-state';
export type { AuthContextValue, AuthProviderProps } from './auth-state';

export { AuthError } from './errors';
export { canUseMockAuth, resolveAuthService } from './auth-service';
export type { AuthService, AuthServiceDeps } from './auth-service';
export {
  MOCK_ACCESS_TOKEN,
  MOCK_SESSION_TTL_MS,
  createMockAuthService,
  createMockSession,
  createMockUser,
} from './mock-auth';
export type { MockAuthOptions } from './mock-auth';
export { createBackendAuthService } from './backend-auth';
export { AUTH_SESSION_KEY, authSessionStore } from './session-store';
export { restoreStoredSession } from './session-restore';

export { LoginScreen } from './components/LoginScreen';
export type { LoginScreenProps } from './components/LoginScreen';
export { AccessDeniedScreen } from './components/AccessDeniedScreen';
export type { AccessDeniedScreenProps } from './components/AccessDeniedScreen';
export { AuthLoadingScreen } from './components/AuthLoadingScreen';

export { isAuthSession, isSessionExpired } from './types';
export type {
  AuthCredentials,
  AuthDataScope,
  AuthErrorCode,
  AuthMode,
  AuthSession,
  AuthStatus,
  AuthUser,
  UserRoleCategory,
} from './types';
