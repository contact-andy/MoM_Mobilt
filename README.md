# Mining Cadastre Executive Monitoring Mobile App

React Native (Expo) mobile application for Ministry of Mines executives. It provides
higher officers with a mobile view of mining-sector performance, licence status, revenue,
reporting, compliance and alerts.

It **complements** the Mining Cadastre web/back-office portal; it does not replace it.
Public sign-up, applicant registration, application submission, routing, processing and
approval remain web-only workflows and are out of scope here.

> **Status:** Phases 0–7, 9 and 10 complete, all on illustrative mock data.
> Phase 8 (Map & geographic monitoring) is not started. Real backend authentication
> awaits a verified API contract.

## Current status

| Phase | Scope | Status |
| --- | --- | --- |
| 0 | Environment, tooling, architecture skeleton | ✅ Complete |
| 1 | Design system (tokens, reusable components) | ✅ Complete |
| 2 | Application shell (tabs, drawer, more, placeholders) | ✅ Complete |
| 3 | Executive dashboard (illustrative mock data) | ✅ Complete |
| 4 | Licence monitoring (illustrative mock data) | ✅ Complete |
| 5 | Revenue monitoring (illustrative mock data) | ✅ Complete |
| 6 | Reports & compliance monitoring (illustrative mock data) | ✅ Complete |
| 7 | Alerts & notifications (illustrative mock data) | ✅ Complete |
| 8 | Map & geographic monitoring | ⬜ Not started |
| 9 | Analytics & API integration foundation (illustrative data) | ✅ Complete |
| 10 | Authentication, session and permission foundation | ✅ Complete |
| 11+ | Release preparation | ⬜ Not started |

See `docs/development-plan.md` for the full roadmap and `plans/` for implementation plans.

## Prerequisites

- Node.js (verified with v26.15.1)
- npm (verified with 11.21.3)
- Expo Go on a physical device, or an iOS/Android simulator, for running the app

## Getting started

```bash
npm install          # install dependencies
npm start            # start the Expo dev server (press w / a / i to open a target)
```

Other useful commands:

```bash
npm run android      # start and open on an Android device/emulator
npm run ios          # start and open on an iOS simulator
npm run web          # start in the browser
```

## Executive dashboard

The Dashboard tab (`src/features/dashboard/`) renders KPIs, licence status, revenue
breakdown, performance trend, report status, regional performance and recent alerts from a
single illustrative mock fixture (`src/features/dashboard/mock.ts`). Period and scope
selectors update the local snapshot; View all and alert actions navigate to the relevant
placeholder modules. No real Ministry data or application-processing data is shown
(Q1 resolved in `docs/open-questions.md`).

## Licence monitoring

The Licences tab (`src/features/licences/`) is a read-only monitoring module backed by a typed
illustrative fixture (`src/features/licences/mock.ts`), not official Ministry records. It provides
search, status/type/region/expiry filters, expiry monitoring buckets, and a licence detail view
with organised information, compliance summary and illustrative timeline events. Selecting a
licence opens `/licence/[id]`. No application, approval, renewal or payment workflows are included.

## Revenue monitoring

The Revenue tab (`src/features/revenue/`) is a read-only executive overview backed by typed
illustrative ETB transactions (`src/features/revenue/mock.ts`), not official Ministry financial
records. It shows collected vs outstanding amounts, period comparison and collection rate,
breakdowns by category/region/mineral/licence type, monthly and quarterly trends, and a
searchable, filterable transaction list with detail views at `/revenue-transaction/[reference]`.
No payment, accounting or approval workflows are included.

## Reports & compliance monitoring

The Reports tab (`src/features/reports/`) is a read-only compliance overview backed by typed
illustrative fixtures (`src/features/reports/mock.ts`) that reuse licence references from Phase 4.
It shows status totals (Due, Submitted, In Review, Approved, Rejected, Overdue), an on-time
compliance rate, overdue summary, regional and reporting-period comparisons, and a searchable,
filterable report list with detail views at `/report/[reference]`. No submission, approval or
document workflows are included.

## Alerts & notifications

The Alerts & Notifications screen (`src/features/alerts/`) consolidates illustrative alerts
derived from the existing licence, report and revenue fixtures (`src/features/alerts/mock.ts`).
It groups alerts by category and priority, supports search and category/priority/read/date
filters, and links each alert to its related module or detail screen at `/alerts/[id]`.
Read state is local to the session (mark as read/unread, mark all as read) and drives the
unread badge on the drawer entry. No push, SMS, email or backend notification delivery exists.

## Analytics

The Analytics screen (`src/features/analytics/`) aggregates the existing local fixtures across
licences, revenue and reports for a selected reporting period and scope. It shows executive
metrics with period comparison, licence distribution/type/trend, revenue collection trend and
breakdowns by category/region/mineral, report compliance trend and a regional performance
comparison. It reuses the dashboard period/scope conventions and the Phase 1 chart containers;
all figures are illustrative, and a data-source badge makes that explicit.

## API integration

The API layer (`src/services/api/`) provides a centralised client with typed transport models,
normalised `ApiError` handling, request timeouts, query encoding, pagination helpers and an
injectable bearer-token provider for the authentication phase. The data-source layer
(`src/services/data-source/`) keeps mock and API implementations interchangeable per feature;
`EXPO_PUBLIC_DATA_SOURCE` selects the requested source, and an unverified backend contract
falls back to mock data. No backend endpoint is integrated yet because no API documentation
exists in the repository. See `docs/api-integration.md`.

## Authentication & permissions

The app is for authorized Ministry personnel only: there is no registration, sign-up or
self-service account creation. `src/features/auth/` provides the sign-in screen, session
provider, secure session persistence and a deny-by-default permission model.
`expo-secure-store` holds session data on native devices (memory-only on web), the Phase 9
API client receives the session token through `setAuthTokenProvider`, and 401 clears the
session while 403 shows an access-denied state without signing out. The backend remains
authoritative for identity, roles, permissions and data scope. A development-only mock
adapter keeps the app reviewable; it is disabled in production builds.

## Application shell

The shell lives in `src/app/(app)/`:

- **Bottom tabs** — Dashboard, Licences, Revenue, Reports, More.
- **Drawer** — the four primary modules plus Alerts & Notifications, Map and Analytics;
  Users, Settings and Audit Logs under Administration; Log out at the foot. Entries the
  current role cannot access are hidden.
- **More** — Document Library, Data Export, Bookmarks, Calendar, Help & Support, Feedback
  and About App.
- Every destination is a placeholder screen with the shared header and design system.

`src/constants/navigation.ts` declares each destination once. The mock role is selected
with `EXPO_PUBLIC_MOCK_ROLE` (`director-general` or `regional-bureau-head`); the backend
becomes authoritative for permissions later.

## Design system

Tokens live in `src/constants/theme/` and the component library in `src/components/ui/`
and `src/components/charts/`. Import from `@/constants/theme` and `@/components` — never
restate colours, spacing or typography in a screen. An ESLint rule rejects raw colour
literals outside the theme, and an automated test locks every text and icon colour pair
to WCAG 2.1 AA.

A development-only gallery of every component and variant is available at
`/design-system` in development builds. It is excluded from production bundles.

See `docs/ui-ux-guidelines.md` §17.1 for the component reference.

## Quality checks

```bash
npm run typecheck    # tsc --noEmit (strict mode)
npm run lint         # ESLint (flat config, eslint-config-expo)
npm test             # Jest (jest-expo preset)
npm run format       # Prettier (write)
npm run format:check # Prettier (check only)
```

## Environment configuration

Copy `.env.example` to `.env` and adjust the values for the target environment. Only
`EXPO_PUBLIC_*` variables are exposed to the app bundle; `.env` is git-ignored and must
never be committed. The default API base URL is a placeholder until the backend API
contract is confirmed.

## Project structure

```text
src/
├── app/            # Expo Router routes and layouts only
├── components/     # Reusable UI, navigation, charts and feature components
├── constants/      # Shared constants (design tokens live in constants/theme)
├── features/       # Feature-specific presentation and logic
├── services/       # API, authentication and storage services
├── stores/         # Small amount of global client state
├── hooks/          # Reusable React hooks
├── types/          # Shared TypeScript types
├── mocks/          # Temporary development data (mock-first workflow)
├── utils/          # Pure helpers
└── config/         # Environment-aware configuration
```

Each directory contains a `README.md` describing its responsibility and the phase in
which it will be populated. The full structure is specified in `docs/architecture.md`.

## Documentation

- `AGENTS.md` — project purpose, scope boundaries and development rules
- `docs/product-requirements.md` — product scope and modules
- `docs/ui-ux-guidelines.md` — visual identity, components and states
- `docs/navigation.md` — navigation model and route structure
- `docs/architecture.md` — layering, API boundary and conventions
- `docs/api-integration.md` — API contract status, client and data-source architecture
- `docs/development-plan.md` — phased roadmap
- `docs/testing-strategy.md` — test levels and critical journeys
- `docs/open-questions.md` — **unresolved product/design questions; read before Phase 3**
- `plans/` — implementation plans

## Known placeholder items

- `assets/` contains the default Expo template icon and splash images. Ministry branding
  assets replace them in the release phase.
- The API base URL is a placeholder (`https://api.example.invalid`).
