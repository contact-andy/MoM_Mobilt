# Open Questions and Contradictions

Status: raised during the Phase 0 review (2026-12-23).
Owner: product owner / design owner.

Each item states the conflict, the affected artifact, and the recommended default so that
implementation is not blocked. Items marked **Blocking** must be answered before the phase
listed in *Needed before*.

---

## Q1 — Dashboard "Application Status" is out of scope, but appears in the approved mockup

**Artifacts:** `design/approved/Mining Ministry App Dashboard Mockup.png` (Dashboard screen),
`docs/product-requirements.md` §4.1 and §8, `AGENTS.md` "Explicitly Out of Scope".

**Conflict:** The approved dashboard mockup contains an "Application Status" card with
Pending Review / In Progress / Approved / Rejected counters, and a "Performance Trend" chart
whose first series is labelled "Applications". Application processing, routing and
approval/rejection are explicitly excluded from the mobile app and belong to the web back-office.
`docs/product-requirements.md` §4.1 instead lists "Licence status summary" and "Reporting status"
as dashboard content.

**Recommended default:** Replace the "Application Status" card with a **"Report Status"**
distribution (Due / Submitted / In Review / Approved / Overdue — the statuses defined in
`docs/product-requirements.md` §4.4 and `docs/ui-ux-guidelines.md` §12) and change the trend
chart legend from "Applications / Reports" to **"Licences / Reports"** (or
"Revenue / Reports"). No application-processing data appears anywhere in the mobile app.

**Needed before:** Phase 3 (Executive Dashboard). Not blocking for Phase 0–2.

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
