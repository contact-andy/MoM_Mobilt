# src/services/api

HTTP client and endpoint contracts. Screens must never construct HTTP requests themselves.

- **Status:** Foundation implemented in Phase 9. No backend endpoint is integrated yet.
- **Contract status:** every resource in `contracts.ts` is `awaiting-backend-contract`; see
  `docs/api-integration.md`.
- **Rules:** no duplicated design tokens, no API calls in presentation code, and no secrets in
  source.

## Files

- `client.ts` / `types.ts` — `createApiClient`, JSON transport, timeout, token injection.
- `errors.ts` — `ApiError` with normalised kinds and user-facing messages.
- `query.ts` / `pagination.ts` — query encoding and the paginated envelope.
- `contracts.ts` — required resources and their verification status.
- `runtime.ts` — shared client and `setAuthTokenProvider` for the authentication phase.
