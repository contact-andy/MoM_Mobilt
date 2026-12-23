# src/services/auth

Authentication and session operations (service layer).

- **Status:** The authentication service interface and adapters live in
  `src/features/auth/` (auth is a domain concern); this directory remains the architectural
  home for shared session helpers as the backend identity contract lands.
- **Rules:** no duplicated design tokens, no API calls in presentation code, and no secrets in source.

Session persistence is implemented in `src/features/auth/session-store.ts` on top of
`src/services/storage/`. The API token provider seam is `setAuthTokenProvider` in
`src/services/api/runtime.ts`.
