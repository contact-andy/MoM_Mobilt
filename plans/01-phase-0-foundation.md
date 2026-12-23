# Plan 01 — Phase 0: Project Foundation (Environment, Tooling, Architecture Skeleton)

## Status

- Phase: 0 (Environment and Repository)
- Plan status: **Completed** (2026-12-23)
- Predecessor: `plans/00-initial-project-plan.md` (objective) — executed
- Follows: `docs/development-plan.md` Phase 0
- Blocks: Phase 1 (Design System), Phase 2 (Application Shell)

## Why This Phase

The repository currently contains **only** `AGENTS.md`, `docs/`, `plans/` and `design/`.
There is no Expo project, no `package.json`, no `src/`, no TypeScript/lint/test configuration,
and Git is not initialized. Every Phase 0 exit criterion in `docs/development-plan.md`
is therefore unmet.

No feature code can be built safely on top of this state, so the next implementation step
is the foundation, not the Dashboard.

## Scope

### In Scope

1. Scaffold an Expo + TypeScript + Expo Router project using the `src/` layout.
2. Initialize Git with a proper `.gitignore` (no secrets, no build output, no `.env`).
3. Configure TypeScript (strict) with the `@/*` → `src/*` path alias.
4. Configure ESLint (flat config, `eslint-config-expo`) and Prettier.
5. Configure the Jest test foundation (`jest-expo` + React Native Testing Library).
6. Create the empty `src/` architecture skeleton from `docs/architecture.md` §2 with
   `index.ts` barrel files and a short `README.md` in each directory.
7. Add environment configuration scaffolding (`src/config/env.ts` + `.env.example`).
8. Add a minimal bootable route so `npx expo start` renders successfully.
9. Document the unresolved product/design questions in `docs/open-questions.md`.

### Out of Scope (explicitly deferred)

- Design tokens, typography, spacing, radius, shadows → **Phase 1**.
- Any UI component library (`Button`, `Card`, `Badge`, `MetricCard`, …) → **Phase 1**.
- Login screen, tabs, drawer, More screen, logout → **Phase 2**.
- Dashboard, Licences, Revenue, Reports, Alerts screens → **Phase 3+**.
- Mock data fixtures → **Phase 3+**.
- Real API client, HTTP layer, auth service → **Phase 9**.
- Secure token storage (`expo-secure-store`) → **Phase 10** (package may be installed now, but must not be used yet).
- GitHub remote / repository creation → requires credentials and a decision on hosting (see Open Questions).

## Decisions Applied (reversible, documented here)

| # | Decision | Rationale |
|---|---|---|
| D1 | Expo SDK 58 (`expo@~58.1.5`), React Native `0.88.2`, React `19.3.0`, TypeScript `~6.0.3` | Versions pinned by `expo-template-blank-typescript@58.0.41` / `expo-router@58.1.2`. Do not float to `latest` for core packages. |
| D2 | Router root at `src/app` | Matches `docs/architecture.md` §2. Expo Router resolves `src/app` automatically; if it does not in SDK 58, set `EXPO_ROUTER_APP_ROOT=src/app` in `package.json` scripts. |
| D3 | Scaffold from `blank-typescript`, then add Expo Router manually | The `default` template ships a demo tab app that would violate "no unrelated files" and pre-empt Phase 2 navigation. |
| D4 | ESLint flat config (`eslint.config.js`) | `eslint-config-expo@58` ships flat-config support; ESLint 9 is the current default. |
| D5 | `jest-expo` preset, no separate `jest.config.js` in root if preset supports `jest` key in `package.json` | Prefer a dedicated `jest.config.js` for clarity of `setupFilesAfterEach`/`transformIgnorePatterns`. |
| D6 | No chart, state, query, or secure-storage dependencies installed yet | Add them in the phase that needs them (charts → Phase 1/3, server state → Phase 9, secure store → Phase 10). Installing early risks unused/locked deps. |
| D7 | `src/app/index.tsx` is a temporary scaffold placeholder that renders a plain "Scaffold" screen with no branding and no navigation | Needed for a bootable app; replaced by the auth shell in Phase 2. Must not contain product features. |

## Explicitly Deferred Answers (do not guess)

- Whether the Dashboard "Application Status" card from the approved mockup is in scope →
  **Open Question Q1**. Phase 0 is unaffected.
- App display name ("Mining Cadastre Executive Monitor" per approved mockup vs. "Mining Cadastre
  Executive Monitoring Mobile App" per AGENTS.md) → **Q2**.
- Charting library → **Q3** (Phase 1 decision).
- Server-state / caching library → **Q4** (Phase 9 decision).
- Global client-state library → **Q5** (Phase 2 decision).

## Task Breakdown

### Task 0.1 — Verify environment

- Confirm `node -v` (v26.15.1 present), `npm -v` (11.21.3 present), `git --version` (2.54.0 present).
- Confirm npm registry reachability (`npm ping` → PONG, already verified).
- Confirm Expo CLI availability (`npx expo --version` → 58.1.27, already verified).

### Task 0.2 — Scaffold the Expo project

```bash
npx create-expo-app@latest . --template blank-typescript
```

Because the working directory already contains `AGENTS.md`, `docs/`, `plans/` and `design/`,
the scaffold must be created into a temporary directory and the files merged into the repo root
so that existing artifacts are not overwritten. Do **not** delete `AGENTS.md`, `docs/`, `plans/`,
`design/`.

Then add router/runtime dependencies with the Expo CLI so versions stay aligned with the SDK:

```bash
npx expo install expo-router expo-linking expo-constants react-native-safe-area-context \
  react-native-screens expo-status-bar expo-splash-screen react-native-gesture-handler \
  react-native-reanimated @expo/metro-runtime
```

Also required for Expo Router in SDK 58:

- `babel.config.js` with `babel-preset-expo` (and the `react-native-reanimated`/`react-native-worklets`
  plugin if the installed Reanimated version requires it — check the installed package's README).
- `package.json` `main` must be `"expo-router/entry"`.
- `app.json` → `"scheme"` and `"plugins": ["expo-router"]`.
- `package.json` → `"scripts": { "start": "expo start", "android": "expo start --android",
  "ios": "expo start --ios", "web": "expo start --web", "test": "jest",
  "typecheck": "tsc --noEmit", "lint": "eslint .", "format": "prettier --write ." }`.

### Task 0.3 — Initialize Git

- `git init` (default branch `main`).
- Write `.gitignore` (Node/Expo standard, plus `.env`, `.env.*` with `!.env.example`,
  `*.jks`, `*.p8`, `*.p12`, `*.key`, `*.mobileprovision`, `*.orig.*`, `android/`, `ios/` if native
  folders are generated later, `.expo/`, `dist/`, `coverage/`, `.DS_Store`).
- Write `.editorconfig`.
- Initial commit only after Task 0.6 validation passes.
- **Do not** create a GitHub remote or push — no hosting decision has been made.

### Task 0.4 — Configure TypeScript, ESLint, Prettier

- `tsconfig.json` extends `expo/tsconfig.base`, sets `"strict": true`,
  `"paths": { "@/*": ["./src/*"] }`, includes `src/**/*`, `jest.setup.ts`.
- `eslint.config.js` using `eslint-config-expo/flat` + `eslint-config-prettier` to avoid
  formatting conflicts; ignore `node_modules`, `.expo`, `dist`, `coverage`.
- `.prettierrc.js` (print width 100, single quotes, trailing commas, 2-space indent, no semicolon
  preference matching the existing docs style) and `.prettierignore`.
- Add `npm run typecheck`, `npm run lint`, `npm run format` scripts.

### Task 0.5 — Configure the test foundation

- `jest.config.js`: `preset: 'jest-expo'`, `setupFilesAfterEach`/`setupFilesAfterEnv: ['<rootDir>/jest.setup.ts']`,
  `transformIgnorePatterns` covering `node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|@testing-library/.*))`,
  `moduleNameMapper` for the `@/*` alias.
- `jest.setup.ts`: `import '@testing-library/react-native/extend-expect'` **only if** that entry
  point still exists in `@testing-library/react-native@14` (v13+ ships built-in matchers and v14
  removed the `extend-expect` entry point). Verify at implementation time; if absent, omit it.
- Test script must run in a Node/jsdom-free React Native environment (`jest-expo` default project
  platform). Add `jest-expo/ios` or the universal preset only if multi-platform runs are needed.

### Task 0.6 — Create the `src/` architecture skeleton

Create directories with `index.ts` barrels and a one-line purpose comment. **No feature logic.**

```text
src/
├── app/                      # Expo Router routes and layouts only
│   └── index.tsx             # temporary scaffold placeholder (D7)
├── components/
│   ├── ui/                   # generic reusable UI primitives      (Phase 1)
│   ├── navigation/           # header, drawer, tab bar wrappers    (Phase 2)
│   ├── charts/               # chart wrappers                      (Phase 1/3)
│   ├── dashboard/            # Phase 3
│   ├── licences/             # Phase 4
│   ├── revenue/              # Phase 5
│   ├── reports/              # Phase 6
│   └── alerts/               # Phase 7
├── constants/
│   └── theme/                # Phase 1 (tokens live here)
├── features/
│   ├── auth/                 # Phase 2
│   ├── dashboard/            # Phase 3
│   ├── licences/             # Phase 4
│   ├── revenue/              # Phase 5
│   ├── reports/              # Phase 6
│   ├── alerts/               # Phase 7
│   ├── analytics/            # Phase 8
│   └── map/                  # Phase 8
├── services/
│   ├── api/                  # Phase 9
│   ├── auth/                 # Phase 2/9/10
│   └── storage/              # Phase 10
├── stores/                   # Phase 2
├── hooks/                    # Phase 2+
├── types/                    # Phase 1+
├── mocks/                    # Phase 3+
├── utils/                    # Phase 1+
└── config/                   # Phase 0 (env.ts)
```

Every directory gets an `index.ts` re-exporting its public surface (empty barrel is acceptable
at this stage) plus a `README.md` with one sentence describing its responsibility and the phase
that will populate it.

### Task 0.7 — Environment configuration

- `src/config/env.ts` reads `process.env.EXPO_PUBLIC_API_BASE_URL`, `EXPO_PUBLIC_ENVIRONMENT`,
  `EXPO_PUBLIC_APP_VERSION` via `expo-constants`, and exposes a typed `env` object with
  `environment: 'development' | 'staging' | 'production'`.
- **No real URL.** Default to a placeholder such as `https://api.example.invalid` and clearly mark
  it as a placeholder; never commit a production host.
- `.env.example` documenting the variable names with placeholder values.
- `.env` must be git-ignored and must not be committed.

### Task 0.8 — Bootable placeholder route

- `src/app/_layout.tsx`: root `Stack` with `SafeAreaProvider`, `StatusBar` (dark content on light
  background) and a single `Slot`/index route. No theme colors yet (Phase 1 owns them) — use
  neutral system defaults.
- `src/app/index.tsx`: plain `View` + `Text` reading "Scaffold" and "Phase 0 complete". No branding,
  no navigation, no mock data.

### Task 0.9 — Documentation

- `README.md` at repo root: what the app is, current status, prerequisites (Node/npm), how to
  install/run, how to run typecheck/lint/test, project structure summary, and a link to
  `AGENTS.md`, `docs/` and `plans/`.
- `docs/open-questions.md` **already exists** (created during the Phase 0 review). The Build agent
  must read it, and may refine it, but must not delete open questions without an owner decision.
  It must link to it from the README.

### Task 0.10 — Validation and commit

Run, in order:

```bash
npm run typecheck
npm run lint
npm test
```

Then `npx expo start` and confirm the placeholder screen renders on a simulator/device or
in Expo Go, and that no error overlay appears.

Finally: `git add -A` and create one commit for the foundation
(e.g. `chore: scaffold Expo TypeScript project with routing, linting and test foundation`).

## Files the Build Agent Should Create

### Root configuration

- `package.json`
- `package-lock.json` (generated by npm)
- `app.json`
- `babel.config.js`
- `metro.config.js`
- `tsconfig.json`
- `eslint.config.js`
- `.prettierrc.js`
- `.prettierignore`
- `.gitignore`
- `.editorconfig`
- `jest.config.js`
- `jest.setup.ts`
- `.env.example`
- `README.md`

### Application source

- `src/app/_layout.tsx`
- `src/app/index.tsx`
- `src/config/env.ts`
- `src/config/index.ts`

### Architecture skeleton (barrels + README per directory)

- `src/components/ui/index.ts`, `src/components/navigation/index.ts`,
  `src/components/charts/index.ts`, `src/components/dashboard/index.ts`,
  `src/components/licences/index.ts`, `src/components/revenue/index.ts`,
  `src/components/reports/index.ts`, `src/components/alerts/index.ts`
- `src/constants/theme/index.ts`
- `src/features/auth/index.ts`, `src/features/dashboard/index.ts`,
  `src/features/licences/index.ts`, `src/features/revenue/index.ts`,
  `src/features/reports/index.ts`, `src/features/alerts/index.ts`,
  `src/features/analytics/index.ts`, `src/features/map/index.ts`
- `src/services/api/index.ts`, `src/services/auth/index.ts`, `src/services/storage/index.ts`
- `src/stores/index.ts`
- `src/hooks/index.ts`
- `src/types/index.ts`
- `src/mocks/index.ts`
- `src/utils/index.ts`
- Matching `README.md` inside each of the above directories.

### Tests

- `src/config/__tests__/env.test.ts` — asserts the environment object is typed, exposes
  `environment`, and never contains a real production host.

### Documentation

- `README.md` — link to the existing `docs/open-questions.md`

## Files the Build Agent Should Modify

- `docs/open-questions.md` — refine only (e.g. record a resolved answer with the decision and date);
  never remove an open question without an explicit owner decision.
- `plans/00-initial-project-plan.md` — status line only, to mark it executed, if all of its
  validation steps pass.
- `docs/development-plan.md` — status line only, to mark Phase 0 complete.
- No other existing `docs/*.md`, `AGENTS.md` or `design/**` file should be modified in this phase.

## Files the Build Agent Must NOT Create in This Phase

- Any file under `src/components/ui/` other than barrels (no `Button.tsx`, `Card.tsx`, `Badge.tsx`,
  `MetricCard.tsx`, `theme/colors.ts`, …) — Phase 1.
- Any route under `src/app/(auth)`, `src/app/(app)`, `src/app/(tabs)` — Phase 2.
- Any mock data file, any API client, any service — Phase 3+ / Phase 9.
- Any chart library configuration, any `node_modules` committed.

## Validation Checklist

- [ ] `npm install` completes without peer-dependency errors.
- [ ] `npx expo start` boots and renders the placeholder screen.
- [ ] `npm run typecheck` passes with `strict: true`.
- [ ] `npm run lint` passes with zero errors.
- [ ] `npm test` passes (at least one passing test).
- [ ] `npm run format` produces no diff after a second run (idempotent).
- [ ] `git status` shows no `.env`, no `node_modules`, no `.expo/`.
- [ ] `src/` tree matches `docs/architecture.md` §2.
- [ ] No color, spacing or typography values hard-coded in `src/app/*` (Phase 1 will add tokens).

## Exit Criteria (aligns with `docs/development-plan.md` Phase 0)

1. Project starts successfully (`npx expo start`).
2. TypeScript passes.
3. Lint passes.
4. A basic test passes.
5. Repository is initialized and committed (no remote push yet).

## Notes for the Next Phase (Phase 1 — Design System)

Deferred, but recorded here so the Build agent does not over-build:

- Tokens live in `src/constants/theme/` (`colors.ts`, `typography.ts`, `spacing.ts`, `radii.ts`,
  `shadows.ts`) and are exported through `src/constants/theme/index.ts`.
- Approved mockup token values (from `design/approved/Mining Ministry App Dashboard Mockup.png`):
  brand gold `#C59620`-family, navy `#071A33`-family, background `#F6F8FA`, surface `#FFFFFF`,
  primary text `#172033`, secondary text `#64748B`, border `#E2E8F0`, success `#16A34A`,
  warning `#D97706`, danger `#DC2626`, info `#2563EB` — matching `docs/ui-ux-guidelines.md` §3.
- Components required by the approved mockup: `ScreenHeader`, `SectionHeader`, `Card`, `MetricCard`,
  `Badge`/`StatusBadge`, `Button`, `TextField`, `SegmentedTabs`, `FilterChip`/`DropdownChip`,
  `IconTile`, `ListRow` (chevron), `Avatar`, `NotificationBell` (with badge), `EmptyState`,
  `LoadingState`, `ErrorState`, `HeroStatCard`, `ProgressBar`, plus chart wrappers
  (`LineChart`, `BarChart`, `DonutChart`).
- A charting library must be chosen before the Dashboard phase (Q3).
