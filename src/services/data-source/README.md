# src/services/data-source

Feature-agnostic data-source selection so mock fixtures and backend API services are
interchangeable without changing the UI.

- **Status:** Implemented in Phase 9.
- **Rules:** presentation components must not import fixture datasets directly; no secrets in
  source.

## Concepts

- `DataService` — one feature resource with an `id`, a `source` (`mock` or `api`) and `fetch`.
- `DataSourcePair` — the mock and API implementations of the same resource.
- `createMockService` — synchronous, pure, memoised selector over the illustrative fixtures.
- `createApiService` — API implementation bound to a contract; unavailable until the contract is
  verified.
- `resolveDataService` — picks the API only when requested (`EXPO_PUBLIC_DATA_SOURCE=api`) and
  available, otherwise the mock.
- `useDataQuery` — the shared hook: synchronous mock data, or loading/error/retry for API data.

Feature services live next to their domain, e.g. `src/features/analytics/service.ts`.
