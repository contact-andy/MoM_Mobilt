# API Integration — Status and Architecture

> **Status:** API foundation implemented; **no backend endpoint is integrated yet**.
> The app continues to run on the illustrative mock fixtures.

## 1. What exists in the repository

| Source | Finding |
| --- | --- |
| Endpoint documentation | **None.** No OpenAPI/Swagger file, Postman collection or endpoint list. |
| Environment configuration | `.env.example` defines `EXPO_PUBLIC_API_BASE_URL`, `EXPO_PUBLIC_ENVIRONMENT`, `EXPO_PUBLIC_APP_VERSION`, `EXPO_PUBLIC_DATA_SOURCE` and `EXPO_PUBLIC_MOCK_ROLE`. The base URL is the placeholder `https://api.example.invalid`. |
| Architecture guidance | `docs/architecture.md` §4 (API boundary), §5 (authentication boundary), §9 (environment), §11 (error handling). |
| Product requirements | Financial figures must come from authoritative backend data; the permission model must come from the backend. |
| Existing client code | `src/config/env.ts` (configuration) and `src/services/api/` (this phase). |

Because no contract exists, **no path, response field, credential or auth behaviour was invented**.

## 2. Required resources and contract status

Recorded in `src/services/api/contracts.ts` as `API_CONTRACTS`. Every entry is
`awaiting-backend-contract` with `path: null`.

| Resource | Needed by | Status |
| --- | --- | --- |
| Authentication (sign-in, sign-out, current user) | Login / session | ⏳ Awaiting backend contract |
| Dashboard summary | Dashboard | ⏳ Awaiting backend contract |
| Licence list / detail | Licences | ⏳ Awaiting backend contract |
| Revenue summary / transaction | Revenue | ⏳ Awaiting backend contract |
| Reports / report detail | Reports | ⏳ Awaiting backend contract |
| Alerts | Alerts & Notifications | ⏳ Awaiting backend contract |
| Analytics | Analytics | ⏳ Awaiting backend contract |

**Verified endpoints integrated: none.** Authentication has no contract either: token format,
refresh behaviour, user/permission payload and error codes are unconfirmed.
**Unavailable endpoints: all of the above.**

Missing details that must be supplied before integration:

- Base URL per environment, endpoint paths and HTTP methods.
- Response envelopes, field names, date/amount formats and status vocabularies.
- Pagination convention (page/pageSize vs cursor) and filter parameter names.
- Permission model and role claims.
- Error envelope (`code`, `message`, validation details).
- Authentication scheme (token type, refresh flow, header format).

## 3. API layer (`src/services/api/`)

| File | Responsibility |
| --- | --- |
| `client.ts` | `createApiClient` — base URL joining, JSON request/response handling, bearer-token injection, per-request timeout via `AbortController`, normalised failures. |
| `errors.ts` | `ApiError` with `kind` (`network`, `timeout`, `http`, `parse`, `contract`, `aborted`), HTTP status, backend code, retriability and a non-technical user message. |
| `query.ts` | Deterministic query-string encoding; empty values omitted, arrays repeated. |
| `pagination.ts` | `normalizePagination` and `toPaginated` for the standard paginated envelope. |
| `contracts.ts` | The contract registry above. |
| `runtime.ts` | Shared client instance plus `setAuthTokenProvider` for Phase 10. |
| `types.ts` | Transport types (`RequestOptions`, `ApiResponse`, `TokenProvider`, `Paginated`, …). |

Authentication is injected, not implemented: `setAuthTokenProvider(provider)` supplies a
bearer token, and no Authorization header is sent until a provider is registered.

## 4. Data-source architecture (`src/services/data-source/`)

Each feature declares a `DataSourcePair` with interchangeable implementations:

```ts
export const analyticsDataSource = {
  mock: createMockService({ id: 'analytics', load: buildAnalyticsSnapshot }),
  api: createApiService({ id: 'analytics', contract: API_CONTRACTS.analytics }),
};
```

- `createMockService` wraps the existing fixtures; it is synchronous, pure and memoised by
  parameter key.
- `createApiService` is bound to a contract. It is `available: false` while the contract is
  unverified and rejects with a `contract` error instead of guessing a request.
- `resolveDataService` returns the API service **only** when `EXPO_PUBLIC_DATA_SOURCE=api`
  *and* the contract is verified; otherwise the mock service stays active.
- `useDataQuery` gives screens one interface: synchronous data for mock services, or
  `loading`/`error`/`retry` for API services.
- `DataSourceBadge` visibly distinguishes "Illustrative data" from "Live backend data" (and
  flags an unavailable-API fallback), so mock figures are never presented as official.

Presentation components no longer import the fixture datasets for dashboard, licences,
revenue, reports and alerts; they read through the feature service hooks
(`useDashboardSnapshot`, `useLicences`, `useRevenueSnapshot`, `useComplianceSnapshot`,
`useAlertRecords`). Filter helpers and option constants remain exported from the mock modules.

## 5. How to complete the integration later

1. Obtain the backend contract for one resource and record its path/fields in
   `API_CONTRACTS` (`status: 'verified'`, `path: '...'`).
2. Pass a `request` mapper to that feature's `createApiService` call.
3. Map the backend payload to the existing feature types in the service.
4. Add contract-mapping tests with a fake `fetchImpl` (see
   `src/services/api/__tests__/client.test.ts`).
5. Set `EXPO_PUBLIC_API_BASE_URL` and `EXPO_PUBLIC_DATA_SOURCE=api` for the target environment.

No UI rewrite is required: the screens already consume the shared hook interface.
