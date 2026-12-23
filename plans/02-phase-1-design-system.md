# Plan 02 — Phase 1: Design System

## Status

- Phase: 1 (Documentation and Design System)
- Plan status: **Approved and implemented** (2026-12-23). D1 approved; D2–D13 implemented
  with the recommended defaults. Deviations and extra decisions are recorded in
  `docs/open-questions.md` (Q13–Q30).
- Predecessor: Phase 0 (`plans/01-phase-0-foundation.md`, commit `e0e01ce`)
- Follows: `docs/development-plan.md` Phase 1
- Blocks: Phase 2 (Application Shell), Phase 3 (Executive Dashboard)

## 1. Objectives

1. Establish the **single source of truth** for the Mining Cadastre visual identity:
   colours, typography, spacing, radii and elevation — centralised under
   `src/constants/theme/`.
2. Ship a **reusable, configurable UI component library** under `src/components/ui/` and
   `src/components/charts/` that every later screen composes from, so no screen introduces
   its own colours, button styles, card styles, typography or status styles.
3. Reproduce the **approved mockup** (`design/approved/Mining Ministry App Dashboard Mockup.png`)
   faithfully: gold/navy identity, white cards on a light ground, gold-tinted icon tiles,
   navy drawer, semantic status treatments, and the restrained shadow/border language.
4. Make the system **accessible by construction** — touch targets, roles/labels, and colour
   pairs that meet WCAG 2.1 AA. Two brand-gold usages in the approved mockup fail AA and
   must be resolved (see §5.4 and Open Decision **D1**).
5. Provide a **design-system showcase** so the whole system can be reviewed visually in one
   screen, on device, before any business screen is built.
6. Enforce the rules **mechanically**: an ESLint guard forbids raw colour literals outside
   the theme directory, and an automated contrast test proves the token pairs meet AA.

## 2. Scope

### In scope

| # | Item |
| --- | --- |
| 2.1 | Design tokens: colours, typography, spacing, radii, shadows/elevation |
| 2.2 | Typography system (`AppText` with named variants) |
| 2.3 | Spacing and sizing system (4 px base scale + semantic spacing) |
| 2.4 | Border radius and elevation (cross-platform shadow helper) |
| 2.5 | Reusable buttons (`Button`, `IconButton`) |
| 2.6 | Reusable inputs (`TextField`) |
| 2.7 | Cards and section headers (`Card`, `SectionHeader`, `ScreenHeader`) |
| 2.8 | KPI / metric cards (`MetricCard`) |
| 2.9 | Status badges (`StatusBadge`) and supporting chips (`Chip`, `SegmentedTabs`) |
| 2.10 | Loading, empty and error states (`Skeleton`, `LoadingState`, `EmptyState`, `ErrorState`) |
| 2.11 | Reusable chart containers and legends (`ChartCard`, `ChartLegend`, `ChartLegendItem`, `ChartOverlay`) |
| 2.12 | Design-system showcase screen + showcase component gallery |
| 2.13 | Accessibility helpers (contrast utility, min touch target, shared a11y props) |
| 2.14 | ESLint guard against hard-coded colours outside the theme |
| 2.15 | Documentation updates (this plan, `docs/open-questions.md`, `docs/ui-ux-guidelines.md`, `README.md`) |

### Explicitly out of scope

- Any business screen (dashboard, licences, revenue, reports, alerts, map, analytics).
- The login screen, the auth layout, the tab bar, the drawer, the More screen, the profile
  screen — all Phase 2.
- A charting library and any actual chart rendering (line/bar/donut) — Phase 3, after the
  Q3 decision. Phase 1 ships the **containers** only, so the library choice stays open.
- Dark mode / dynamic theming (see Open Decision **D8**).
- Push notifications, deep links, permissions, analytics instrumentation.
- Modifying `docs/architecture.md`, `docs/product-requirements.md` or `docs/navigation.md`
  requirements; only additive notes are permitted.

## 3. Source-of-truth hierarchy

Per `design/README.md`, the priority is:

1. Approved design (`design/approved/`) — component shapes, layout, roles
2. `docs/ui-ux-guidelines.md` — token values, rules, states
3. `docs/product-requirements.md` — content requirements
4. Reference designs (`design/reference/`) — branding only

**Token values come from `docs/ui-ux-guidelines.md` §3**, which matches the owner's brief
(Gold `#C59620`, Navy `#071A33`, Background `#F6F8FA`, White `#FFFFFF`). The approved
mockup is a *stylised render*, not a pixel spec; where its rendered pixels differ from the
documented tokens, the documented tokens win, and the difference is recorded in §5.4.

### 3.1 Measurements taken from the approved mockup

Rendered mockup is 1024 × 1536 px containing six 341 × 768 phone frames, i.e. a
0.874 scale against a 390 pt logical width. Measured values (converted to logical points)
and the sampled hex values:

| Mockup element | Measured | Source |
| --- | --- | --- |
| Drawer background | `#111C29` | sampled pixel |
| Drawer active-item fill | `#7C5A15` (gold @ ≈55 % over navy) | sampled pixel |
| Drawer avatar circle | `#BB860B` | sampled pixel |
| Login / revenue hero gradient | `#966D15` → `#B48118` | sampled pixel |
| KPI icon-tile background | `#FCF4E4` | sampled pixel |
| KPI icon glyph | `#A05809` | sampled pixel |
| "Active" status badge | background `#E7F9F0`, text `#0B743F` | sampled pixel |
| More screen icon tiles | gold `#FCF4E4`, green `#E8FAF1`, blue tint family | sampled pixel |
| Chart series | gold `#C59620`, navy `#071A33` | sampled pixel |
| Screen title | ≈ 24 pt | measured |
| KPI value | ≈ 24 pt bold | measured |
| Section title | ≈ 13 pt semibold | measured |
| KPI label / overline | ≈ 10 pt, letterspaced, uppercase | measured |
| Supporting / row description | ≈ 11 pt | measured |
| Bottom-tab label | ≈ 9 pt | measured |
| Expiry-timeline bars | red / amber / gold / green, semantic | visual |
| Card corner radius | ≈ 16 pt | measured |
| Input field style | label above, **underline** below (no box) | visual |

## 4. Component inventory

### 4.1 Foundations (`src/components/ui/`)

| Component | Purpose | Key props |
| --- | --- | --- |
| `AppText` | The only text primitive. Named variants replace ad-hoc `fontSize`/`color` styles. | `variant`, `color`, `align`, `weight`, `numberOfLines`, `children` |
| `Icon` | Thin wrapper over `@expo/vector-icons` so screens never import a font set directly. | `name`, `size`, `color`, `accessibilityLabel` |
| `IconTile` | Rounded-square tinted icon container (KPI cards, More rows, licence types). | `tone`, `size`, `icon`, `backgroundColor` |
| `Divider` | Hairline rule, horizontal or vertical. | `orientation`, `inset`, `color` |
| `Skeleton` | Pulsing placeholder block for loading content. | `width`, `height`, `radius`, `variant` |

### 4.2 Actions

| Component | Purpose | Key props |
| --- | --- | --- |
| `Button` | Primary / secondary / outline / ghost / danger, three sizes, loading + disabled states, optional leading/trailing icon. | `label`, `variant`, `size`, `onPress`, `loading`, `disabled`, `icon`, `iconPosition`, `fullWidth`, `accessibilityLabel` |
| `IconButton` | Header/screen actions (menu, bell, search, filter, back). 44 × 44 hit area. | `icon`, `onPress`, `badge`, `size`, `variant`, `accessibilityLabel` |
| `Chip` | Small selectable/dropdown chip. `filter` = toggleable, `dropdown` = shows a chevron (e.g. "This Month ⌄"). | `label`, `variant`, `selected`, `onPress`, `icon`, `showChevron` |
| `SegmentedTabs` | Pill tab row (mockup: All / Active / Expired / Suspended). | `tabs`, `value`, `onChange`, `ariaLabel` |

### 4.3 Forms

| Component | Purpose | Key props |
| --- | --- | --- |
| `TextField` | Labelled input. Mockup style = visible label + **underline**; also supports a boxed variant. Secure-text toggle and trailing icon slot. | `label`, `value`, `onChangeText`, `placeholder`, `helperText`, `error`, `variant` (`underline` \| `boxed`), `leftIcon`, `rightIcon`, `secure`, `disabled`, `error` |

### 4.4 Structure and content

| Component | Purpose | Key props |
| --- | --- | --- |
| `Card` | White surface, hairline border + restrained shadow; optional pressable. | `variant` (`bordered` \| `elevated` \| `flat`), `padding`, `onPress`, `children` |
| `SectionHeader` | Section title (+ optional subtitle) with a right-hand action slot ("View all"). | `title`, `subtitle`, `actionLabel`, `onActionPress` |
| `ScreenHeader` | Screen title bar with optional menu / notification-bell slots and a back variant. | `title`, `subtitle`, `onBack`, `leftSlot`, `rightSlot`, `variant` |
| `ListRow` | Icon tile + title + description + trailing chevron/value (More screen rows, licence rows). | `title`, `description`, `icon`, `iconTone`, `trailing`, `showChevron`, `onPress` |
| `ProgressBar` | Labelled horizontal bar (expiry timeline, revenue by region). | `progress`, `color`, `trackColor`, `height`, `label`, `valueLabel` |
| `Avatar` | Circular initials avatar (drawer user block). | `initials`, `size`, `tone` |
| `Banner` | Inline contextual message. | `tone` (`critical` \| `warning` \| `info` \| `success`), `title`, `message`, `actionLabel`, `onActionPress` |

### 4.5 Status and data display

| Component | Purpose | Key props |
| --- | --- | --- |
| `StatusBadge` | Pill status label. Colour **and** text always present (never colour alone). | `label`, `tone` (`success` \| `warning` \| `danger` \| `info` \| `neutral` \| `gold`), `dot`, `size` |
| `MetricCard` | KPI card: small uppercase label, large value, green/red delta, gold icon tile. | `label`, `value`, `delta`, `deltaDirection`, `icon`, `caption`, `onPress`, `size` |

### 4.6 System states (`src/components/ui/state/`)

| Component | Purpose | Key props |
| --- | --- | --- |
| `LoadingState` | Centred spinner + message. | `message`, `size` |
| `EmptyState` | Icon + title + message + optional action. | `title`, `message`, `icon`, `actionLabel`, `onActionPress` |
| `ErrorState` | Icon + title + message + retry action. | `title`, `message`, `onRetry`, `retryLabel` |

All three accept an `accessibilityLiveRegion` and an `accessibilityRole` so state changes are
announced.

### 4.7 Chart containers (`src/components/charts/`)

| Component | Purpose | Key props |
| --- | --- | --- |
| `ChartCard` | Container: title, optional right action, legend slot, body slot, overlay slot. Rendering of the plot is supplied by the caller. | `title`, `actionLabel`, `onActionPress`, `legend`, `children`, `height` |
| `ChartLegend` / `ChartLegendItem` | Legend with dot / line / bar swatches and optional values. | `items` (`{label, color, value, shape}`) |
| `ChartOverlay` | Loading / empty / error layer positioned inside a chart body. | `state`, `message`, `onRetry` |

> No chart library is installed in Phase 1. `ChartCard` accepts arbitrary children so a line,
> bar or donut chart can be introduced in Phase 3 (Open Question **Q3**) without touching
> the container API.

### 4.8 Showcase

| Component | Purpose |
| --- | --- |
| `DesignSystemShowcase` | A single scrollable gallery rendering every component in every relevant variant and state. |
| `showcase/sections/*` | One section per component family, so the gallery stays readable and extensible. |

The showcase is exposed on a **development-only route** `src/app/design-system.tsx`
(no navigation entry, excluded from release builds per Phase 12).

## 5. Design tokens

All tokens live in `src/constants/theme/` and are re-exported from
`src/constants/theme/index.ts`. Screens and components import from
`@/constants/theme` — never raw values.

### 5.1 Colour tokens

```ts
colors.brand.gold          // #C59620  primary accent (fills, icons on navy, data series)
colors.brand.goldDeep      // #A05809  gradient start / icon glyph on gold-soft surfaces
colors.brand.goldInk       // #8A6410  accessible gold for TEXT and text-bearing fills
colors.brand.goldSoft      // #FCF4E4  icon-tile / badge tint background
colors.brand.goldMuted     // #7C5A15  active navigation item fill on navy
colors.brand.navy          // #071A33  primary dark surface (navigation, strong contrast)
colors.brand.navySurface   // #111C29  drawer surface (measured in the approved mockup)
colors.brand.navySoft      // #16243A  elevated navy surface / hairline on navy
colors.brand.goldGradient  // ['#966D15', '#B48118']  hero panel gradient stops

colors.surface.background  // #F6F8FA
colors.surface.surface     // #FFFFFF
colors.surface.sunken      // #EEF2F6  progress tracks, inset areas
colors.surface.muted       // #F1F5F9
colors.surface.overlay     // rgba(7, 26, 51, 0.45)

colors.text.primary        // #172033
colors.text.secondary      // #64748B
colors.text.tertiary       // #94A3B8  DECORATIVE / disabled only (see §5.4)
colors.text.onDark         // #FFFFFF
colors.text.onDarkMuted    // rgba(255, 255, 255, 0.68)
colors.text.link           // #8A6410  (accessible gold)

colors.border.default      // #E2E8F0
colors.border.strong       // #94A3B8  used only when the boundary is the sole cue
colors.border.focus         // #C59620  focus ring

colors.semantic.success / .successSoft (#E7F9F0) / .successText (#0B743F)
colors.semantic.warning / .warningSoft (#FDF1E3) / .warningText (#9A5A05)
colors.semantic.danger  / .dangerSoft  (#FDECEC) / .dangerText  (#B3261E)
colors.semantic.info    / .infoSoft    (#E8EFFC) / .infoText    (#1D4ED8)
colors.semantic.neutral / .neutralSoft (#F1F5F9) / .neutralText(#475569)
colors.semantic.gold    / .goldSoft    (#FCF4E4) / .goldText    (#8A6410)

colors.chart.series        // ['#C59620', '#071A33', '#A05809', '#64748B']
colors.chart.grid          // #E2E8F0
colors.chart.axisLabel     // #64748B
```

### 5.2 Typography tokens

System sans-serif (`docs/ui-ux-guidelines.md` §4 — see Open Decision **D2**).

```ts
typography.fontFamily.regular / .medium / .semibold / .bold
typography.size.display     // 28
typography.size.title       // 24
typography.size.heading     // 20
typography.size.subheading  // 17
typography.size.body        // 15
typography.size.bodySmall   // 13
typography.size.label       // 12
typography.size.caption     // 11
typography.size.overline    // 10
typography.lineHeight.*     // 1.2–1.45 per size
typography.letterSpacing.overline // 0.8
typography.letterSpacing.tight   // -0.2
```

Named `AppText` variants: `display`, `title`, `heading`, `subheading`, `body`,
`bodySmall`, `label`, `caption`, `overline`, `kpiValue` (24 / bold), `kpiLabel` (10 /
semibold / uppercase / letterspaced), `button` (15 / semibold), `tabLabel` (9 / medium).

### 5.3 Spacing, radii, elevation

```ts
spacing.scale     // 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64   (4 px base unit)
spacing.screenHorizontal // 16
spacing.cardPadding     // 16
spacing.cardGap         // 12
spacing.sectionGap      // 24
spacing.listItemGap     // 12
spacing.touchTarget     // 44   (minimum interactive size)

radii.none 0 / xs 4 / sm 6 / md 8 / lg 12 / xl 16 / xxl 20 / pill 999 / circle 999
radii.card 16 / tile 12 / chip 10 / button 10 / input 8

shadows.none
shadows.card     // iOS: 0 2 8 rgba(7,26,51,0.06); Android: elevation 1, shadowColor navy
shadows.raised   // iOS: 0 6 18 rgba(7,26,51,0.10); Android: elevation 4
shadows.overlay  // iOS: 0 12 32 rgba(7,26,51,0.18); Android: elevation 12
```

### 5.4 Accessibility: two brand-gold usages must change

`docs/ui-ux-guidelines.md` §15 requires adequate contrast, and `AGENTS.md` lists
accessibility as a priority. Computed WCAG 2.1 contrast ratios for the current proposal:

| Foreground | Background | Ratio | Verdict |
| --- | --- | --- | --- |
| `#FFFFFF` | `#C59620` gold | **2.71 : 1** | **FAIL** — used by the mockup's primary button ("Sign In") and its active tab pills |
| `#C59620` gold | `#FFFFFF` | **2.71 : 1** | **FAIL** — used by the mockup's "View all" links, "Forgot password?" and active tab labels |
| `#C59620` gold | `#FCF4E4` goldSoft | **2.47 : 1** | **FAIL** (also below the 3 : 1 required of non-text icon glyphs) |
| `#94A3B8` tertiary | `#FFFFFF` | **2.56 : 1** | **FAIL** for readable text |
| `#FFFFFF` | `#A05809` goldDeep | 5.39 : 1 | PASS AA |
| `#FFFFFF` | `#8A6410` goldInk | 5.37 : 1 | PASS AA |
| `#8A6410` goldInk | `#FFFFFF` | 5.37 : 1 | PASS AA |
| `#8A6410` goldInk | `#FCF4E4` goldSoft | 4.91 : 1 | PASS AA |
| `#FFFFFF` | `#7C5A15` goldMuted | 6.31 : 1 | PASS AA (drawer active item) |
| `#0B743F` successText | `#E7F9F0` successSoft | 5.36 : 1 | PASS AA (Active badge — matches the mockup) |
| `#DC2626` danger | `#FFFFFF` | 4.83 : 1 | PASS AA |
| `#2563EB` info | `#FFFFFF` | 5.17 : 1 | PASS AA |
| `#D97706` warning | `#FFFFFF` | 3.19 : 1 | Large text / graphics only → use `warningText` `#9A5A05` for text |
| `#16A34A` success | `#FFFFFF` | 3.30 : 1 | Large text / graphics only → use `successText` for text |
| `#64748B` secondary | `#FFFFFF` | 4.76 : 1 | PASS AA |
| `#172033` primary | `#FFFFFF` | 16.27 : 1 | PASS AAA |
| `#071A33` navy | `#FFFFFF` | 17.43 : 1 | PASS AAA |
| `#C59620` gold | `#111C29` navy | 6.35 : 1 | PASS AA (gold on navy is fine) |

**Proposed resolution (requires owner approval — Open Decision D1):**

1. Keep `#C59620` as the **brand fill** colour (data series, large decorative fills, gold on navy).
2. Introduce `brand.goldInk #8A6410` for **gold text** and for **white text on a gold fill**
   (i.e. `Button` primary uses the `goldInk`→`goldDeep` gradient, matching the mockup's
   `#966D15 → #B48118` hero gradient closely enough to keep the identity).
3. Icon glyphs on `goldSoft` tiles use `goldDeep #A05809` (exactly what the mockup renders).
4. `text.tertiary` is restricted to decorative and disabled text only; all readable
   supporting text uses `text.secondary`.
5. `semantic.warning` / `semantic.success` base colours are for icons and graphics;
   text uses the matching `-Text` variants.
6. A runtime contrast test (§8) locks these ratios in, so a future token edit that breaks
   AA fails the build.

## 6. Proposed file structure

```text
src/
├── constants/theme/
│   ├── colors.ts
│   ├── typography.ts
│   ├── spacing.ts
│   ├── radii.ts
│   ├── shadows.ts
│   ├── index.ts
│   └── __tests__/tokens.test.ts
├── types/
│   ├── ui.ts                (Tone, ToneVariant, SizeVariant, IconName unions)
│   └── index.ts
├── utils/
│   ├── contrast.ts          (WCAG relative luminance + contrast ratio)
│   ├── a11y.ts              (min touch target, shared a11y props factory)
│   └── __tests__/contrast.test.ts
├── components/ui/
│   ├── AppText.tsx
│   ├── Icon.tsx
│   ├── IconTile.tsx
│   ├── Divider.tsx
│   ├── Skeleton.tsx
│   ├── Button.tsx
│   ├── IconButton.tsx
│   ├── Chip.tsx
│   ├── SegmentedTabs.tsx
│   ├── TextField.tsx
│   ├── Card.tsx
│   ├── SectionHeader.tsx
│   ├── ScreenHeader.tsx
│   ├── ListRow.tsx
│   ├── ProgressBar.tsx
│   ├── Avatar.tsx
│   ├── Banner.tsx
│   ├── StatusBadge.tsx
│   ├── MetricCard.tsx
│   ├── state/
│   │   ├── LoadingState.tsx
│   │   ├── EmptyState.tsx
│   │   └── ErrorState.tsx
│   ├── showcase/
│   │   ├── DesignSystemShowcase.tsx
│   │   └── sections/…
│   ├── __tests__/…
│   └── index.ts
├── components/charts/
│   ├── ChartCard.tsx
│   ├── ChartLegend.tsx
│   ├── ChartLegendItem.tsx
│   ├── ChartOverlay.tsx
│   ├── __tests__/…
│   └── index.ts
└── app/
    └── design-system.tsx    (development-only showcase route)
```

## 7. Dependencies and justification

### 7.1 To add

| Package | Version | Why | SDK 58 check |
| --- | --- | --- | --- |
| `@expo/vector-icons` | `^15.0.2` | Every component family needs icons (KPI tiles, list rows, badges, header actions, the drawer and tab bar in Phase 2). Building bespoke SVG icons would add a renderer dependency for no benefit. | Listed in `expo/bundledNativeModules.json` as `^15.0.2`; peer `expo-font >= 14.0.4` — satisfied by the `expo-font@58.0.12` already bundled with `expo`. |
| `expo-linear-gradient` | `~58.0.4` | The approved mockup's brand signature is a gold gradient hero panel (login, revenue). The gradient recipe must live in the design system, not in a Phase 2/5 screen. | Listed in `expo/bundledNativeModules.json` as `~58.0.4`. Official Expo module, no native code changes. |

Install with `npx expo install` so versions stay SDK-aligned, then re-run
`npx expo install --check`.

### 7.2 Deliberately NOT added in Phase 1

| Candidate | Verdict |
| --- | --- |
| `react-native-svg` (15.16.0, SDK-aligned) | **Deferred to Phase 3.** Required by any real chart, but Phase 1 ships chart *containers* only. Adding it now would be an unused dependency. |
| `react-native-gifted-charts` (1.4.83) | **Rejected for now.** Requires `react-native-svg` *and* `expo-linear-gradient`; offers less visual control than the mockup needs (thin series, rounded bar caps, donut with centre total). |
| `victory-native` (45.0.0) | **Rejected.** Requires `react-native-skia`, a heavy native dependency that conflicts with the "fast initial screen rendering" non-functional requirement and complicates OTA updates. |
| `@expo-google-fonts/*` | **Deferred.** `docs/ui-ux-guidelines.md` §4 specifies a *system* sans-serif. See Open Decision **D2**. |
| `expo-secure-store` | **Deferred to Phase 10** per the approved Phase 0 decision D6. |
| Any state/query library | **Deferred** (Phase 2 / Phase 9 per Q4, Q5). |

### 7.3 Existing dependencies used

`react-native` (`View`, `Text`, `TextInput`, `Pressable`, `StyleSheet`, `Animated`),
`expo-router` (route only), `expo-status-bar`, `react-native-safe-area-context`
(`SafeAreaView`/`useSafeAreaInsets` for screen padding). No new runtime requirements.

## 8. Testing strategy

### 8.1 Token contract tests (`src/constants/theme/__tests__/tokens.test.ts`)

- Every required colour key exists and is a valid hex/rgba string.
- The spacing scale is strictly ascending and every value is a multiple of 4.
- Radii and shadows reference only token colours (no raw hex inside the theme).
- Every `semantic.*` tone has a matching `-Soft` and `-Text` variant.

### 8.2 Contrast test (`src/utils/__tests__/contrast.test.ts`)

- `contrastRatio()` is unit-tested against known WCAG values (e.g. black/white = 21:1).
- A **pair table** of every foreground/background combination the components use is asserted
  to be ≥ 4.5:1 for text pairs and ≥ 3:1 for icon/graphic pairs. A future token change that
  breaks AA fails `npm test`.

### 8.3 Component tests (React Native Testing Library)

One test file per component, asserting:

- renders the default variant and every additional variant;
- disabled / loading / error states render and do not fire `onPress`;
- `accessibilityRole`, `accessibilityLabel`, `accessibilityState` are correct;
- interactive targets meet the 44 pt minimum (`getByRole` + style assertion);
- text is never conveyed by colour alone (badge label is always present).

No snapshot tests — they are brittle and hide regressions in props. Explicit assertions only.

### 8.4 Enforcement tests

- ESLint rule `no-restricted-syntax` rejects hex literals in `src/**` except
  `src/constants/theme/**` — proven by a lint self-check during validation.

### 8.5 Deferred

Visual regression testing and device-level accessibility audits are **Phase 11** (device
testing) and require tooling not yet sanctioned (`detox`/`maestro`). Recorded as an
open item.

## 9. Implementation sequence

Each task is planned → reviewed → implemented → tested → reviewed → committed, per `AGENTS.md`.

| Task | Content | Exit check |
| --- | --- | --- |
| **1.1** | Install `@expo/vector-icons` and `expo-linear-gradient` via `npx expo install`; confirm `expo install --check` is clean | Dependency alignment |
| **1.2** | `src/constants/theme/` — `colors.ts`, `typography.ts`, `spacing.ts`, `radii.ts`, `shadows.ts`, `index.ts` | Token tests pass |
| **1.3** | `src/utils/contrast.ts` + `src/utils/a11y.ts` + `src/types/ui.ts` | Utility tests pass |
| **1.4** | ESLint guard against hard-coded colours outside `src/constants/theme` | `npm run lint` fails on a deliberate violation, passes after removal |
| **1.5** | Foundations: `AppText`, `Icon`, `IconTile`, `Divider`, `Skeleton` | Component tests pass |
| **1.6** | Actions: `Button`, `IconButton`, `Chip`, `SegmentedTabs` | Component tests pass |
| **1.7** | Forms: `TextField` (underline + boxed variants) | Component tests pass |
| **1.8** | Structure: `Card`, `SectionHeader`, `ScreenHeader`, `ListRow`, `ProgressBar`, `Avatar`, `Banner` | Component tests pass |
| **1.9** | Status & data: `StatusBadge`, `MetricCard` | Component tests pass |
| **1.10** | States: `LoadingState`, `EmptyState`, `ErrorState` | Component tests pass |
| **1.11** | Charts: `ChartCard`, `ChartLegend`, `ChartLegendItem`, `ChartOverlay` | Component tests pass |
| **1.12** | Showcase: `DesignSystemShowcase` + sections + development-only route `src/app/design-system.tsx` | Showcase renders every component |
| **1.13** | Validation: typecheck, lint, tests, Prettier, `expo export` (ios + web), manual showcase review on device/web | All green |
| **1.14** | Documentation: update `docs/ui-ux-guidelines.md` (component reference), `docs/open-questions.md` (new decisions), `README.md` (status), `plans/01-phase-0-foundation.md` (unchanged) | Docs consistent |
| **1.15** | Commit | Single clean commit per task group |

Dependencies between tasks are strictly one-way: tokens → utilities → foundations →
everything else. `AppText`, `Icon` and `IconTile` must land before the components that use
them.

## 10. Validation commands

```bash
npm install
npx expo install --check          # dependency alignment

npm run typecheck                 # tsc --noEmit, strict
npm run lint                      # eslint . (0 errors, 0 warnings)
npm test                          # jest — token, contrast and component suites
npm run format:check              # prettier --check .

npx expo export --platform ios    # native bundle builds
npx expo export --platform web    # web bundle builds
npx expo-doctor                   # SDK / dependency health
```

Manual verification:

```bash
npx expo start
# open /design-system on a simulator or device and review every section
```

## 11. Definition of done

Phase 1 is complete when all of the following hold:

1. All tokens live in `src/constants/theme/` and are reachable from one barrel export.
2. Every component in §4 exists, is exported from its barrel, is configurable through
   documented TypeScript props, and has a test file.
3. **No screen, component or helper contains a raw colour, radius, spacing or typography
   value** — enforced by the ESLint guard, not by convention.
4. Every text and icon colour pair in the token set meets WCAG 2.1 AA, verified by an
   automated test.
5. Interactive components expose `accessibilityRole`, `accessibilityLabel` and
   `accessibilityState`, and meet the 44 pt minimum touch target.
6. Loading, empty and error states exist as reusable components for every data-driven
   surface, per `docs/ui-ux-guidelines.md` §17.
7. The showcase screen renders every component and variant and has been visually reviewed
   against the approved mockup.
8. `npm run typecheck`, `npm run lint`, `npm test`, `npm run format:check` all pass.
9. `npx expo export --platform ios` and `--platform web` both succeed.
10. No business screen, authentication flow, navigation shell, mock data or API code has
    been introduced.
11. `docs/ui-ux-guidelines.md` references the shipped component library, and
    `docs/open-questions.md` records every new decision taken.
12. Work is committed in reviewable commits with no unrelated files changed.

## 12. Missing design decisions

These are **not** resolved by the available artifacts and need an owner decision. Each has a
recommended default so Phase 1 is not blocked; only **D1** changes the visible result.

> **Numbering:** the IDs below (`D1`–`D13`) are local to this plan. When they are recorded
> in `docs/open-questions.md` they become **Q13–Q25**, continuing the existing Q1–Q12
> sequence. `D1` (gold accessibility) is unrelated to the existing **Q1** (Application Status).

| ID | Decision | Gap | Recommended default | Impact |
| --- | --- | --- | --- | --- |
| **D1** | **Gold accessibility correction** | `#C59620` fails AA as text on white (2.71:1) and as white text on gold (2.71:1). The approved mockup uses it exactly that way for "Sign In", "View all", "Forgot password?" and active tab labels. `docs/ui-ux-guidelines.md` §15 requires adequate contrast. | Keep `#C59620` as the brand *fill*; add `brand.goldInk #8A6410` for gold text and for white-on-gold fills; icon glyphs on `goldSoft` use `goldDeep #A05809`. | **Visible change to the approved design.** Needs explicit approval. |
| **D2** | Typeface | The mockup renders a geometric sans (Poppins-like); `docs/ui-ux-guidelines.md` §4 says "a clean system sans-serif typeface". No font file, licence or naming decision exists. | Use the **system** font (San Francisco / Roboto) — zero dependencies, fastest startup, docs-compliant. Keep `typography.fontFamily` tokenised so a Google Font can be swapped in later without touching components. | Low |
| **D3** | Icon set | The mockup mixes outline and filled styles (filled home/flag icons, outline document/bell/map icons). No icon set is named. | `@expo/vector-icons` — Ionicons for outline navigation/utility icons, MaterialCommunityIcons for filled status/licence-type glyphs. Document the mapping in the component reference. | Medium |
| **D4** | Status taxonomy | `StatusBadge` needs a fixed tone vocabulary. The artifacts mention Active / Expired / Suspended / Pending / Submitted / In Review / Approved / Rejected / Overdue / Critical / Warning, but never map them to tones. | Six tones: `success` (Active, Approved), `warning` (Pending, Submitted, In Review), `danger` (Rejected, Overdue, Expired, Critical), `info` (Informational), `neutral` (Suspended, Unknown), `gold` (branded emphasis). Final mapping is a Phase 3–7 concern; Phase 1 only provides the six tones. | Medium |
| **D5** | Chart library (Open Question **Q3**) | Not named anywhere. | Resolve in Phase 3. Phase 1 provides containers only. Leading candidate `react-native-svg` (SDK-aligned 15.16.0) with in-house wrappers, because the mockup's line/bar/donut styling is simple and must be exact. | Deferred |
| **D6** | Interaction feedback | No press-state style is specified. | `Pressable` with reduced opacity (`0.6`) on press, plus a 150 ms opacity animation. No scale/bounce (avoids motion-sickness and keeps the enterprise tone). | Low |
| **D7** | Dynamic text scaling | `docs/ui-ux-guidelines.md` §15 says "support dynamic text where practical". No cap is defined. | Allow OS font scaling up to 1.3×; beyond that the layout truncates gracefully (numberOfLines) rather than reflowing unpredictably. | Low |
| **D8** | Dark mode | Not mentioned in any artifact. | **Light only for now.** Structure tokens (`colors` nested by role, not by literal) so a dark theme can be added later without touching components. Confirm explicitly that dark mode is out of scope for v1. | Low |
| **D9** | Small-screen density | The 2-column KPI grid is tight on small phones; no breakpoint rule exists. | `MetricCard` ships `size="compact"` for a single-column layout under 360 pt logical width; the grid decision belongs to Phase 3. | Low |
| **D10** | Minimum supported OS / device matrix | Not specified. | Assume iOS 15+ and Android 8+ (Expo SDK 58 defaults); confirm before release. | Low |
| **D11** | Input field style | The mockup uses a label + underline (web-portal heritage); `docs/ui-ux-guidelines.md` §9 lists "Email/username field" without specifying a shape. | Ship both `underline` (mockup default) and `boxed` variants; login uses `underline`. | Low |
| **D12** | Brand gradient stops | The gold hero gradient (`#966D15 → #B48118`) was measured from a render, not supplied as a spec. | Use the measured stops and record them as the brand gradient; confirm with the owner. | Low |
| **D13** | Showcase route in the navigation doc | `docs/navigation.md` §2 does not list a design-system route. | Add a development-only route and annotate it as such in `docs/navigation.md`; remove before release (Phase 12). | Low |

Additionally, **Open Question Q1** (the "Application Status" card in the approved dashboard
mockup conflicting with the out-of-scope list) remains unanswered and still blocks
**Phase 3**, not Phase 1.

## 13. Files the Build agent should create or modify

### Create — tokens and utilities

- `src/constants/theme/colors.ts`
- `src/constants/theme/typography.ts`
- `src/constants/theme/spacing.ts`
- `src/constants/theme/radii.ts`
- `src/constants/theme/shadows.ts`
- `src/constants/theme/index.ts` (rewrite the Phase 0 barrel)
- `src/constants/theme/__tests__/tokens.test.ts`
- `src/types/ui.ts`
- `src/types/index.ts` (rewrite the Phase 0 barrel)
- `src/utils/contrast.ts`
- `src/utils/a11y.ts`
- `src/utils/__tests__/contrast.test.ts`
- `src/utils/__tests__/a11y.test.ts`

### Create — UI components (`src/components/ui/`)

`AppText.tsx`, `Icon.tsx`, `IconTile.tsx`, `Divider.tsx`, `Skeleton.tsx`, `Button.tsx`,
`IconButton.tsx`, `Chip.tsx`, `SegmentedTabs.tsx`, `TextField.tsx`, `Card.tsx`,
`SectionHeader.tsx`, `ScreenHeader.tsx`, `ListRow.tsx`, `ProgressBar.tsx`, `Avatar.tsx`,
`Banner.tsx`, `StatusBadge.tsx`, `MetricCard.tsx`, `state/LoadingState.tsx`,
`state/EmptyState.tsx`, `state/ErrorState.tsx`, `index.ts` (rewrite the Phase 0 barrel),
plus one `__tests__/<Component>.test.tsx` per component.

### Create — chart containers (`src/components/charts/`)

`ChartCard.tsx`, `ChartLegend.tsx`, `ChartLegendItem.tsx`, `ChartOverlay.tsx`,
`index.ts` (rewrite the Phase 0 barrel), plus tests.

### Create — showcase

- `src/components/ui/showcase/DesignSystemShowcase.tsx`
- `src/components/ui/showcase/sections/*.tsx` (one section per component family)
- `src/components/ui/showcase/index.ts`
- `src/app/design-system.tsx` — development-only route

### Create — dependencies

- `@expo/vector-icons@^15.0.2`
- `expo-linear-gradient@~58.0.4`

### Modify

- `package.json` — add the two dependencies and any new scripts
- `package-lock.json` — regenerated by npm
- `eslint.config.js` — add the `no-restricted-syntax` guard for raw colour literals
- `src/app/index.tsx` — keep the scaffold route neutral; optionally link to the showcase
  in `__DEV__` only
- `docs/ui-ux-guidelines.md` — add a "Shipped component library" reference section
- `docs/open-questions.md` — record D1–D13 as Q13–Q25 with the recommended defaults and
  the decisions actually taken
- `docs/navigation.md` — annotate the development-only showcase route
- `README.md` — Phase 1 status, component overview, validation commands
- `docs/development-plan.md` — Phase 1 status line
- `plans/02-phase-1-design-system.md` — status line

### Must NOT create or modify

- Any file under `src/components/dashboard|licences|revenue|reports|alerts`
- Any file under `src/features/**` other than leaving the barrels untouched
- Any mock data, API client, service or store
- `src/app/(auth)/**`, `src/app/(app)/**`, `src/app/(tabs)/**`
- Any change to `AGENTS.md`, `docs/product-requirements.md`, `docs/architecture.md`
  (beyond additive notes already approved above)
