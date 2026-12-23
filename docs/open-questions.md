# Open Questions and Contradictions

Status: raised during the Phase 0 review (2026-12-23).
Owner: product owner / design owner.

Each item states the conflict, the affected artifact, and the recommended default so that
implementation is not blocked. Items marked **Blocking** must be answered before the phase
listed in *Needed before*.

---

## Q1 — Dashboard "Application Status" is out of scope, but appears in the approved mockup

**Status: ✅ Resolved (Phase 3, 2026-12-23).** Replaced with **Report Status** and a
**Licences / Reports** trend, per the approved product decision below.
`src/app/__tests__/dashboard.test.tsx` asserts the five report statuses appear and that no
application-processing labels exist on the dashboard.

**Artifacts:** `design/approved/Mining Ministry App Dashboard Mockup.png` (Dashboard screen),
`docs/product-requirements.md` §4.1 and §8, `AGENTS.md` "Explicitly Out of Scope".

**Conflict:** The approved dashboard mockup contains an "Application Status" card with
Pending Review / In Progress / Approved / Rejected counters, and a "Performance Trend" chart
whose first series is labelled "Applications". Application processing, routing and
approval/rejection are explicitly excluded from the mobile app and belong to the web back-office.
`docs/product-requirements.md` §4.1 instead lists "Licence status summary" and "Reporting status"
as dashboard content.

**Resolution:** The "Application Status" card is replaced by **"Report Status"** with Due,
Submitted, In Review, Approved and Overdue counters. The trend chart uses **Licences** and
**Reports** series (plus revenue values), with no "Applications" series or
application-processing data anywhere in the mobile app. The dashboard remains focused on
licences, revenue, reports, compliance and regional performance.

---

## Q2 — Application display name

**Artifacts:** `design/approved/...Mockup.png` (login shows "Mining Cadastre / Executive Monitor"),
`AGENTS.md` title, `docs/architecture.md` §9.

**Conflict:** The approved design says **"Mining Cadastre Executive Monitor"**; the repository
title says "Mining Cadastre Executive Monitoring Mobile App".

**Recommended default:** Use **"Mining Cadastre Executive Monitor"** as the on-device product name
and header/subtitle, and "Mining Cadastre Executive Monitoring Mobile App" only as the internal
repository/technical name. The Ministry branding is "MOMS — Ministry of Mines, Ethiopia".

**Needed before:** Phase 2 (login screen, headers). Low risk to change later.

---

## Q3 — Charting library is unspecified

**Artifacts:** `docs/architecture.md` §2 (`components/charts/`), `docs/ui-ux-guidelines.md` §11,
approved mockup (line chart, bar chart, donut chart).

**Conflict:** Charts are required in Phases 3 and 5, but no library is named anywhere. The approved
mockup uses simple line/bar/donut charts with a specific visual weight.

**Recommendation:** Choose one library before Phase 1 completes (e.g. `react-native-svg` with
in-house wrappers, `react-native-gifted-charts`, or `victory-native`). Wrap whichever is chosen
behind `src/components/charts/` so the choice stays replaceable, and always pair a chart with a
textual summary for accessibility (`docs/ui-ux-guidelines.md` §15).

**Needed before:** Phase 1 / Phase 3.

---

## Q4 — Server-state (query/cache) library is unspecified

**Artifacts:** `docs/architecture.md` §6, `docs/development-plan.md` Phase 9.

**Conflict:** The architecture requires "appropriate query/cache mechanisms" but names no library,
and the mock-first development flow means the same hooks must later swap mock → API.

**Recommended default:** Adopt one query library (TanStack Query is the usual fit) at the start of
Phase 9, and design feature hooks now with a `mockService` → `apiService` seam so no screen
rewrites are needed.

**Needed before:** Phase 9.

---

## Q5 — Global client-state library is unspecified

**Artifacts:** `docs/architecture.md` §7, `AGENTS.md`.

**Conflict:** `src/stores/` is listed but no library is chosen. Global state is limited to
session metadata, preferences, scope/filter, notification state.

**Recommended default:** A minimal store library (e.g. Zustand) with one store per concern, or
React Context + `useReducer` if the surface stays small. Decide in Phase 2 with the auth flow.

**Needed before:** Phase 2.

---

## Q6 — Mock data is internally inconsistent in the approved mockup

**Artifacts:** `design/approved/...Mockup.png` (Dashboard + Licences screens).

**Conflict:** The mockup shows "All (4,286)" / "Active (3,425)" / "Expired (361)" /
"Suspended (128)" while the "By Licence Type" rows sum to 4,316; the dashboard "Active Licences"
KPI equals the "All" total of 4,286; revenue percentages (59.7 + 25.0 + 8.9 + 6.4) are consistent,
but "Top Revenue by Region" percentages are relative to a larger total.

**Recommended default:** Treat the mockup numbers as **illustrative only**. Mock fixtures created
in Phase 3+ must be internally consistent (status counts sum to the total; type counts sum to the
total; category percentages sum to 100). Any number shown in the UI must be traceable to a single
authoritative mock source, and must not be computed differently in two places.

**Needed before:** Phase 3.

---

## Q7 — "Live data" control in the approved mockup is undefined

**Artifacts:** `design/approved/...Mockup.png` (Dashboard header, top-right "Live data ⌄" chip).

**Conflict:** The chip implies a data-source or refresh mode, but no requirement describes it.

**Recommended default:** Treat it as a **data freshness / last-updated indicator** (e.g. "Live data ·
updated 2 min ago") that also acts as the scope/period entry point. Do not implement a toggle that
changes underlying data semantics until the API contract defines one.

**Needed before:** Phase 3.

---

## Q8 — Permission model is undefined but navigation depends on it

**Artifacts:** `docs/navigation.md` §7, `AGENTS.md`, `docs/product-requirements.md` §6.

**Conflict:** "Users", "Audit Logs", "Analytics", "Map" and "Alerts" are permission-dependent, but
the permission list comes from the backend and is not available.

**Recommended default:** Define a client-side `Permission` string union and a mock permission
resolver in Phase 2, driven by the mock session. The backend remains authoritative — client-side
hiding is UX only.

**Needed before:** Phase 2.

---

## Q9 — Secure token storage mechanism is unspecified

**Artifacts:** `docs/architecture.md` §10, `docs/product-requirements.md` §7.

**Conflict:** "Secure token storage" is required but no library is named.

**Recommended default:** `expo-secure-store` for tokens; `expo-secure-store` must never hold
non-secret preferences. Never persist refresh tokens in `AsyncStorage`.

**Needed before:** Phase 10 (may be installed in Phase 0 as a dependency but must not be used).

---

## Q10 — Repository hosting, bundle identifiers and release metadata are undefined

**Artifacts:** `docs/development-plan.md` Phase 0 and Phase 12.

**Conflict:** Phase 0 lists "Create GitHub repository" and Phase 12 lists signing and store release,
but no organisation, remote URL, bundle ID / application ID, or target store has been named.

**Recommended default:** Defer the Git remote until the owner confirms the hosting organisation.
Meanwhile use placeholder identifiers that are cheap to change:
`com.miningcadastre.executivemonitor` (iOS) and the same string for the Android application ID.

**Needed before:** Phase 0 (remote creation is deferred, not blocked) and Phase 12.

---

## Q11 — Reference screenshots show public sign-up/registration flows

**Artifacts:** `design/reference/Screenshot 2026-12-23 at 11.08.11 AM.png` and
`... 11.08.30 AM.png` (web portal "Sign in" and "Create your account" screens).

**Conflict:** These are back-office portal screens that include "Sign up" / "Register".
Registration is explicitly out of scope for the mobile app (`AGENTS.md`, `docs/product-requirements.md` §5).

**Recommended default:** Use the reference screenshots **only** for branding (MOMS wordmark, gold
droplet logo mark, gold/navy palette, form styling, rounded gold CTA). Do **not** implement
register, sign-up, applicant profile or any public account flow. The approved mockup's login screen
already correctly omits sign-up.

**Needed before:** Phase 2 (login screen). Not blocking.

---

## Q12 — "Audit Logs" appears in navigation but has no product requirement section

**Artifacts:** `docs/navigation.md` §4, `docs/product-requirements.md` §4 (no Audit Logs section).

**Conflict:** A sidebar entry exists without a defined feature scope.

**Recommended default:** Ship the entry as permission-gated and route it to a Phase 11/12 stub with
an empty state until requirements are written. Do not invent audit-log behaviour.

**Needed before:** Phase 2 (entry), Phase 11+ (behaviour).

---

# Phase 1 decisions (recorded 2026-12-23)

The following were raised as open questions during the Phase 1 design-system plan
(`plans/02-phase-1-design-system.md` §12). They were resolved while implementing Phase 1.

| ID | Question | Decision |
| --- | --- | --- |
| **Q13** | Brand gold `#C59620` fails WCAG AA as text on white (2.71 : 1) and as white text on gold (2.71 : 1) | **Approved (D1).** `#C59620` remains the brand fill. `brand.goldInk #8A6410` is used for gold text, links and white-on-gold interactive surfaces (5.37 : 1). Icon glyphs on `brand.goldSoft` use `brand.goldDeep #A05809` (4.93 : 1). Locked by `src/components/ui/__tests__/contrast-pairs.test.ts`. |
| **Q14** | Typeface (mockup renders a geometric sans; §4 specifies a system sans-serif) | **System font** (D2). `typography.fontFamily` is tokenised so a custom face can replace it without touching components. |
| **Q15** | Icon set | **`@expo/vector-icons` (Ionicons)** (D3). `@expo/vector-icons@^15.0.2` is the SDK-aligned version. All icons go through the `Icon` wrapper. |
| **Q16** | Status tone taxonomy | **Six tones** (D4): `success`, `warning`, `danger`, `info`, `neutral`, `gold`. Each exposes `base`, `soft`, `text` and `glyph` roles. Mapping of individual licence/report statuses to tones is a Phase 3–7 concern. |
| **Q17** | Chart library | **Still deferred.** Phase 3 renders the dashboard trend, status distributions, revenue breakdown and regional bars with in-house React Native views inside the Phase 1 chart containers. No chart library was installed; the choice can be revisited when a richer visualization is required. |
| **Q18** | Interaction feedback | **Reduced opacity (0.6) on press**, no scale animation (D6). |
| **Q19** | Dynamic text scaling | **Capped at 1.3×** by `AppText` via `maxFontSizeMultiplier` (D7). |
| **Q20** | Dark mode | **Out of scope for v1; light only** (D8). Tokens are structured by role so a dark theme can be added later. |
| **Q21** | Small-screen density | `MetricCard` ships a `compact` size; the grid breakpoint (360 pt) is a Phase 3 concern (D9). |
| **Q22** | Minimum supported OS | Not decided. Assumed iOS 15+ / Android 8+ (Expo SDK 58 defaults) — **still open**. |
| **Q23** | Input field style | Both `underline` (approved mockup default) and `boxed` variants ship; login uses `underline` (D11). |
| **Q24** | Brand gradient stops | **Darkened** from the measured `#966D15 → #B48118` to `#7C5A15 → #8A6410` (D12). The lighter measured stop gives white text only 3.45 : 1. The approved mockup's stops do **not** meet AA and are **not** used. |
| **Q25** | Showcase route in the navigation doc | Development-only route `/design-system`, annotated in `docs/navigation.md` and removed before release (D13). |

## Additional items raised during implementation

| ID | Question | Decision |
| --- | --- | --- |
| **Q26** | `text.secondary` — the documented `#64748B` reaches only 4.47 : 1 on the documented background `#F6F8FA` | Darkened to `#5E6E86`, which reaches 5.18 : 1 on white and 4.87 : 1 on the page background. `text.tertiary` (`#94A3B8`, 2.56 : 1) is restricted to decorative and disabled text only. |
| **Q27** | Chart series colour — the mockup's gold line measures 2.71 : 1 against white, below the 3 : 1 non-text threshold | `chart.series` now starts with `brand.goldDeep` (5.39 : 1). Every series is additionally distinguished by a legend label and marker shape. |
| **Q28** | Input underline — the mockup's hairline is too faint to count as a control boundary (WCAG 1.4.11) | `border.strong #7A8899` (3.61 : 1) is used for the input boundary. `border.default` remains decorative only. |
| **Q29** | Icon set for gold tiles | `brand.goldDeep #A05809` for glyphs on `brand.goldSoft`, matching the approved mockup exactly. `brand.goldInk` is used where the glyph carries text-level meaning. |
| **Q30** | Showcase exclusion from production builds | The gallery is `require`d only inside the `__DEV__` branch of `src/app/design-system.tsx`, so Metro excludes it from production bundles. Verified against iOS and web production exports. |

---

# Phase 2 decisions (recorded 2026-12-23)

| ID | Question | Decision |
| --- | --- | --- |
| **Q31** | Which navigation library provides the drawer? | **No new dependency.** Expo Router 58 ships `expo-router/drawer` (react-native-drawer-layout is already an expo-router dependency) and `expo-router/tabs`. The tab bar uses the JS bottom tabs rather than native tabs, so the design system's icons and labels are used unchanged on both platforms. |
| **Q32** | How is the mock permission set selected? | `EXPO_PUBLIC_MOCK_ROLE` selects the mock role (`director-general` or `regional-bureau-head`). Default is `director-general`. Set it to `regional-bureau-head` to review the drawer with the Users and Audit Logs entries hidden. The backend becomes authoritative later. |
| **Q33** | Where do navigation destinations live? | `src/constants/navigation.ts` holds every destination once — tab bar, drawer and More all read from it, so a destination cannot be duplicated or given two routes. |
| **Q34** | What colour is the active bottom-tab label? | `brand.goldInk` (#8A6410), not brand gold. The approved mockup uses #C59620, which reaches only 2.71 : 1 on white. This follows decision D1, which requires gold text to use `goldInk`. |
| **Q35** | What does "Log out" do before authentication exists? | The entry is present, as the navigation specification requires, but it has no session to end. It closes the drawer only. Sign-out behaviour is implemented with the authentication phase. |
| **Q36** | Should the drawer show the officer's identity? | Yes. The approved mockup shows a user block with initials, name, role and organisation. It is a button that opens `/profile`, which replaces the chevron with a forward chevron. |
| **Q37** | Are alert badges shown in the drawer? | No badge in Phase 2. **Superseded in Phase 7:** the drawer now shows the live unread count from the local alert read state (Q39). |
| **Q38** | How is the drawer rendered under test? | `react-native-reanimated/jest/resolver` is configured in `jest.config.js`. Without it the drawer's native-only modules fail under Jest, because the Worklets native part does not exist in the test environment. |

---

# Phase 7 & 9 decisions (recorded 2026-12-23)

| ID | Question | Decision |
| --- | --- | --- |
| **Q39** | Is the drawer alert badge connected to real state? | Yes. The badge renders the unread count from the local alert read state (mark read/unread, mark all read) and disappears at zero. It is not a hardcoded number, but the state is session-local mock data — no notification backend exists. |
| **Q40** | Where are the backend API endpoints and contracts? | **Unknown.** The repository contains no OpenAPI/Swagger file, Postman collection or endpoint list, and `EXPO_PUBLIC_API_BASE_URL` is still a placeholder. No endpoint was guessed. `src/services/api/contracts.ts` records every required resource as `awaiting-backend-contract`, and `docs/api-integration.md` lists the missing details. |
| **Q41** | How are mock and API data sources switched? | `EXPO_PUBLIC_DATA_SOURCE` (`mock` default, or `api`). `resolveDataService` only selects an API service when its contract is verified and available; otherwise the mock service keeps the screen working. `DataSourceBadge` shows whether the displayed data is illustrative or live. |
| **Q42** | Is Analytics a separate module from the Dashboard/Revenue/Reports screens? | Yes. Analytics is a cross-module comparison (period/scope metrics, licence distribution, revenue trends and breakdowns, compliance trend, regional table) built from the existing fixtures. It does not duplicate the full module screens and adds no new business data. |

---

# Phase 10 decisions (recorded 2026-12-23)

| ID | Question | Decision |
| --- | --- | --- |
| **Q43** | Where are authentication tokens stored? | `expo-secure-store` on native (iOS keychain / Android keystore) behind a `SecureKeyValueStore` abstraction. Web has no secure equivalent, so values are memory-only for the tab session and never written to localStorage. Plain AsyncStorage is never used for credentials. |
| **Q44** | How is mock authentication prevented from reaching production? | Mock sign-in and session restoration are allowed only when `__DEV__` is true and the environment is not `production`. With no verified contract in production the resolver selects the backend adapter, which reports sign-in as unavailable. Stored mock sessions are cleared when mock auth is disabled, and the login screen labels mock mode explicitly. |
| **Q45** | What is the user/session model before the backend contract exists? | Provisional `AuthUser` (identity, role category, backend permissions, regional data scope) and `AuthSession` (opaque access token, mode, issued/expiry timestamps). JWT claims and refresh-token behaviour are deliberately not assumed; every field requires backend confirmation. |
| **Q46** | How are unauthorized routes and responses handled? | Routes map to permissions via `requiredPermissionForPath`; unauthorized direct navigation redirects to `/access-denied`. HTTP 401 clears the session once and returns to login (with loop protection); HTTP 403 keeps the session and shows the access-denied state. Permissions are deny-by-default and unknown backend permissions are dropped. |
