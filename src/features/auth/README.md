# src/features/auth

Authentication, session state and permission architecture.

- **Status:** Implemented in Phase 10. Real backend authentication awaits a verified contract.
- **Rules:** no duplicated design tokens, no API calls in presentation code, no secrets in source,
  and never log credentials or tokens.

## Structure

- `types.ts` — provisional `AuthUser`/`AuthSession` models and stored-session validation.
- `errors.ts` — `AuthError` with safe, non-technical messages.
- `permissions.ts` — permission union, deny-by-default checks and route→permission mapping.
- `session.ts` — the Phase 2 illustrative mock session (development only).
- `auth-service.ts` / `mock-auth.ts` / `backend-auth.ts` — interchangeable adapters.
- `session-store.ts` / `session-restore.ts` — secure persistence and expiry rules.
- `auth-state.tsx` — `AuthProvider`, `useAuth`, `usePermission`; connects the API token
  provider and 401/403 handlers.
- `components/` — login, access-denied and session-loading screens.

## Security notes

- Mock authentication is allowed only when `__DEV__` is true and the environment is not
  `production`; a stored mock session is cleared when mock auth is disabled.
- Tokens live in `expo-secure-store` on native and in memory on web — never AsyncStorage or
  localStorage.
- The backend remains authoritative for identity, roles, permissions and data scope.
