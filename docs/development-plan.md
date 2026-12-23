# Development Plan — Mining Cadastre Executive Monitoring Mobile App

> **Status: Phase 0–7, 9 and 10 complete** (2026-12-23). Phase 8 (Map & geographic
> monitoring) is not started. Next phase: Phase 11.

## Phase 0 — Environment and Repository

> **Status: ✅ Complete.** Executed via `plans/01-phase-0-foundation.md`.
> Project starts, TypeScript passes, lint passes, tests pass, and the repository is
> initialised and committed. The GitHub remote is intentionally deferred (see
> `docs/open-questions.md` Q10).

### Goals

Establish a reproducible development environment.

### Tasks

- Create Expo React Native TypeScript project
- Verify Node/npm
- Configure Git
- Create GitHub repository
- Initialize OpenCode
- Create AGENTS.md
- Configure linting/formatting
- Configure TypeScript
- Configure testing foundation

### Exit Criteria

- Project starts successfully
- TypeScript passes
- Lint passes
- Basic test passes
- Repository is committed

---

## Phase 1 — Documentation and Design System

> **Status: ✅ Complete.** Executed via `plans/02-phase-1-design-system.md`.
> Tokens, typography, spacing, radii, elevation and the reusable component library are in
> `src/constants/theme/` and `src/components/`. Contrast pairs are locked by an automated
> test and colour literals are blocked outside the theme by an ESLint rule. No chart
> library is installed yet (open question Q3, resolved in Phase 3).

### Goals

Create the common visual foundation.

### Tasks

- Implement color tokens
- Typography tokens
- Spacing tokens
- Border radius tokens
- Shadows/elevation
- Button
- Text
- Input
- Card
- Badge
- MetricCard
- SectionHeader
- ScreenHeader
- EmptyState
- LoadingState
- ErrorState

### Exit Criteria

- Shared components exist
- No screen-specific brand colors
- Component examples can be rendered
- UI is consistent with approved design

---

## Phase 2 — Application Shell

> **Status: ✅ Complete.** Implemented directly (no separate planning document).
> Bottom tabs (Dashboard, Licences, Revenue, Reports, More), the navy drawer with
> permission-aware entries, the More screen and placeholder screens for every destination
> are in place. Authentication, API integration and business functionality remain out of
> scope. See `docs/open-questions.md` for the Phase 2 decisions.

### Goals

Implement navigation and authentication structure.

### Tasks

- Login screen
- Auth layout
- Protected app layout
- Bottom tabs
- Sidebar/drawer
- More screen
- Profile
- Logout flow
- Permission-aware menu foundation

### Exit Criteria

- User can navigate all main modules
- Protected routes cannot be accessed without authentication
- Logout returns to login
- Navigation works on supported device sizes

---

## Phase 3 — Executive Dashboard

> **Status: ✅ Complete.** Implemented with consistent illustrative mock data and no new
> dependencies. Q1 is resolved: "Application Status" is replaced by "Report Status"
> (Due / Submitted / In Review / Approved / Overdue) and the trend uses Licences and
> Reports instead of Applications. Period and scope selection update the local snapshot.

### Goals

Implement the primary executive monitoring screen.

### Tasks

- KPI cards
- Period filter
- Licence summary
- Revenue summary
- Reports summary
- Compliance summary
- Trend charts
- Regional summary
- Alert summary

### Exit Criteria

- Dashboard matches approved UI
- Mock data is used
- Loading/empty/error states exist
- Charts are readable
- No API dependency yet

---

## Phase 4 — Licence Monitoring

> **Status: ✅ Complete.** Implemented as a read-only monitoring module with illustrative mock
> data (`src/features/licences/`). Covers the list, search, filters, expiry buckets, detail and
> timeline views; excludes all application, approval, renewal and payment workflows.

### Tasks

- Licence list
- Search
- Filters
- Status tabs
- Licence type summary
- Licence detail
- Expiry timeline
- Holder
- Reports
- Payments
- Compliance
- Timeline

### Exit Criteria

- User can search/filter licences
- User can open licence details
- Expiring licences are visually clear
- Mock data works

---

## Phase 5 — Revenue Monitoring

> **Status: ✅ Complete.** Implemented as a read-only executive monitoring module with typed
> illustrative ETB transaction fixtures (`src/features/revenue/`). Collected revenue is always
> separated from outstanding amounts; category, region, mineral, licence-type, monthly and
> period-comparison figures all aggregate from the same transaction source. Excludes payment,
> accounting and approval workflows.

### Tasks

- Revenue overview
- Period selector
- Revenue breakdown
- Trend
- Regional ranking
- Mineral/category analysis where supported
- Outstanding payment summary

### Exit Criteria

- Revenue screen matches approved design
- Financial categories are traceable to requirements/API
- No unofficial calculations are introduced

---

## Phase 6 — Reports and Compliance

> **Status: ✅ Complete.** Implemented as a read-only monitoring module with typed illustrative
> fixtures (`src/features/reports/`) reusing licence references. Compliance rate = reports with
> status Submitted, In Review or Approved whose submissionDate is on or before dueDate ÷ total
> reports; each report carries its own explicit due date and per-type deadline rule. Excludes
> submission, approval, editing and document workflows.

### Tasks

- Report overview
- Report categories
- Due/submitted/overdue
- Status distribution
- Report list
- Report details
- Regional report status
- Compliance summary

### Exit Criteria

- Officer can identify overdue reporting
- Officer can drill down to relevant reports
- Status handling is consistent

---

## Phase 7 — Alerts

> **Status: ✅ Complete.** Implemented as a consolidated alerts centre with typed illustrative
> fixtures (`src/features/alerts/`) derived from the existing licence, report and revenue mock
> data. Categories: Licence expiry, Overdue reports, Compliance issues, Revenue/payment issues
> and General system announcements; priorities Critical, High, Medium and Low. Read state is
> local to the session and feeds the drawer unread badge. No push, SMS, email or backend
> notification delivery is modelled.

### Tasks

- Notification center
- Severity
- Read/unread
- Deep links
- Licence expiry
- Overdue reports
- Payment alerts
- Compliance alerts

### Exit Criteria

- Alerts are actionable
- Deep links work
- Read state works

---

## Phase 8 — Map and Analytics

### Tasks

- Ethiopia map
- Regional view
- Licence markers/clusters
- Drill-down
- Analytics dashboards

### Exit Criteria

- GIS behavior is approved
- Performance remains acceptable
- Map works on target devices

---

## Phase 9 — API Integration

> **Status: ✅ Complete (foundation).** The reusable API client, error handling, timeout,
> pagination, query encoding, contract registry and mock↔API data-source architecture are
> implemented, together with the executive Analytics module. **No endpoint is integrated**
> because the repository contains no backend API documentation; the illustrative mock
> sources remain active. See `docs/api-integration.md`.

### Tasks

- API client
- Authentication API
- Dashboard API
- Licence API
- Revenue API
- Report API
- Notification API
- Error handling
- Pagination
- Filtering
- Caching/server state

### Rule

Replace mock services with API services without rewriting the UI architecture.

### Exit Criteria

- Production-like backend data is displayed
- Errors are handled
- Authentication works
- Permissions are enforced by backend

---

## Phase 10 — Security and Hardening

> **Status: ✅ Complete (foundation).** Authentication UI, session provider, secure
> storage, 401/403 handling and route/permission guards are implemented. The backend
> authentication contract is undocumented, so sign-in uses a development-only mock
> adapter and the backend adapter reports the service as unavailable. See
> `docs/api-integration.md` and `src/features/auth/README.md`.

### Tasks

- Secure token storage
- Session expiry
- Logout
- Permission handling
- Sensitive logging review
- Network security
- Production environment configuration

### Exit Criteria

- No secrets committed
- Authentication/session behavior is verified
- Unauthorized access is blocked by backend

---

## Phase 11 — Testing and QA

### Tasks

- Unit tests
- Component tests
- Integration tests
- Authentication tests
- Navigation tests
- Permission tests
- API error tests
- Device testing
- Regression testing

### Exit Criteria

- Critical flows pass
- No critical defects
- TypeScript/lint/tests pass
- Android/iOS smoke tests pass

---

## Phase 12 — Release

### Tasks

- App metadata
- Icons
- Splash screen
- Environment configuration
- Android build
- iOS build
- Signing
- Release testing
- Production monitoring

### Exit Criteria

- Release candidate approved
- Production API configured
- Store/release artifacts prepared

---

## OpenCode Task Rule

Each phase should be divided into small implementation tasks.

For each task:

1. Plan
2. Review plan
3. Implement
4. Test
5. Review
6. Commit

Never ask the Build agent to implement multiple unrelated phases in one request.
