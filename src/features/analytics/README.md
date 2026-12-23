# src/features/analytics

Cross-module executive analytics: licence distribution and trends, revenue collection trends and
breakdowns, report compliance trends, regional comparisons and period comparisons.

- **Status:** Implemented in Phase 9 on illustrative mock data.
- **Data source:** `service.ts` declares interchangeable mock/API sources; components never import
  the fixtures directly.
- **Rules:** no duplicated design tokens, no API calls in presentation code, no fabricated
  official statistics.

## Structure

- `types.ts` — analytics parameters, metrics, trends and snapshot contracts.
- `mock.ts` — aggregation over the existing licence, revenue and report fixtures.
- `service.ts` — data-source pair and `useAnalyticsSnapshot` hook.
- `format.ts` — ETB, count, percentage and delta formatting.
- `components/` — screen, KPI overview, licence, revenue, compliance and regional sections.
