# UI/UX Guidelines — Mining Cadastre Executive Monitoring Mobile App

## 1. Design Principle

The app is an executive monitoring tool, not a mobile copy of the back-office portal.

Prioritize:

1. At-a-glance understanding
2. Drill-down access
3. Consistency
4. Readability
5. Secure enterprise interaction
6. Minimal navigation effort

## 2. Brand Direction

Use the existing Mining Cadastre Portal visual identity.

Primary visual language:

- Gold / ochre
- Dark navy
- White
- Light neutral backgrounds

Suggested design tokens are implementation references and must remain centralized.

## 3. Suggested Color Tokens

```text
Primary Gold:       #C59620
Dark Navy:          #071A33
Background:         #F6F8FA
Surface:            #FFFFFF
Primary Text:       #172033
Secondary Text:     #64748B
Border:             #E2E8F0
Success:            #16A34A
Warning:            #D97706
Danger:             #DC2626
Info:               #2563EB
```

Semantic colors must not be used decoratively. Use them consistently for status and feedback.

## 4. Typography

Use a clean system sans-serif typeface.

Recommended hierarchy:

- Screen title: prominent
- Section title: medium/semibold
- KPI number: large and semibold/bold
- Body: readable regular weight
- Supporting text: smaller and muted

Avoid excessive font sizes and all-caps text.

## 5. Spacing

Use a consistent spacing scale rather than arbitrary values.

Suggested base unit: 4px.

Example scale:

```text
4
8
12
16
20
24
32
40
48
```

## 6. Cards

Use cards for:

- KPIs
- Revenue summaries
- Licence summaries
- Reports
- Alerts
- Charts

Cards should have:

- Consistent radius
- Light border or restrained shadow
- Clear heading
- Clear primary value
- Optional supporting trend/status

Do not overuse cards when a simple list is more readable.

## 7. Dashboard

Dashboard structure:

1. Header
2. Welcome/context
3. Time/scope filter
4. KPI grid
5. Key performance chart
6. Licence summary
7. Revenue summary
8. Reporting/compliance summary
9. Critical alerts
10. Optional regional/map summary

The most important information must appear above the fold.

## 8. Navigation

Bottom navigation:

- Dashboard
- Licences
- Revenue
- Reports
- More

Sidebar:

- Dashboard
- Licences
- Revenue
- Reports
- Alerts & Notifications
- Map
- Analytics
- Users
- Settings
- Audit Logs
- Log Out

Do not duplicate every sidebar item in the bottom navigation.

## 9. Login

Login must be:

- Ministry branded
- Secure
- Simple
- No sign-up
- No public registration

Elements:

- Logo
- Product name
- Email/username field as required by backend
- Password
- Forgot password
- Sign In
- Security/supporting message

## 10. Licence UI

Use:

- Status badges
- Search
- Filters
- Licence type grouping
- Expiry indicators
- Clear detail hierarchy

Licence details should be divided into logical sections/tabs where useful:

- Overview
- Holder
- Documents
- Timeline
- Reports
- Payments
- Compliance

## 11. Revenue UI

Prioritize:

- Total revenue
- Period comparison
- Revenue breakdown
- Revenue trend
- Regional comparison
- Mineral/category comparison where available

Use charts only when they communicate a clear comparison or trend.

## 12. Reports UI

Show:

- Due
- Submitted
- In Review
- Approved
- Rejected
- Overdue

Use clear status labels and avoid relying only on color.

## 13. Alerts

Alerts should be prioritized:

- Critical
- Warning
- Information

Each alert should contain:

- Short title
- What happened
- Date/time
- Relevant entity
- Action/deep link if available

## 14. More Screen

Organize infrequent but useful functions:

### Tools & Resources

- Document Library
- Data Export
- Bookmarks
- Calendar

### Support

- Help & Support
- Feedback
- About App

## 15. Accessibility

- Adequate color contrast
- Touch targets appropriate for mobile
- Do not communicate state using color alone
- Support dynamic text where practical
- Use accessible labels for icons
- Charts should provide textual summaries

## 16. Responsive Behavior

Design for common Android and iOS phone sizes.

Do not assume one fixed screen size.

Support:

- Small phones
- Standard phones
- Large phones

Use safe-area handling and platform-appropriate system UI behavior.

## 17. Loading, Empty and Error States

Every data-driven screen should define:

- Loading state
- Empty state
- Error state
- Retry action where appropriate

Avoid blank screens during API loading.

## 17.1 Shipped Component Library (Phase 1)

The design system is implemented in code. Screens must compose from these components
rather than restating styles.

### Tokens — `src/constants/theme/`

| File | Contents |
| --- | --- |
| `colors.ts` | `brand`, `surface`, `text`, `border`, `semantic`, `chart` |
| `typography.ts` | `fontFamily`, `fontSize`, `lineHeight`, `letterSpacing`, `textStyles` |
| `spacing.ts` | `spacing` (4 pt scale), `layout` (semantic spacing and sizes) |
| `radii.ts` | `radii` scale, `componentRadii` |
| `shadows.ts` | `shadows.card` / `.raised` / `.overlay` (iOS shadow + Android elevation) |
| `tones.ts` | `tonePalettes` — `base`, `soft`, `text`, `glyph` per semantic tone |

Import from `@/constants/theme`. Raw colour literals are rejected outside the theme by an
ESLint rule, and every text and icon colour pair is verified against WCAG 2.1 AA by
`src/components/ui/__tests__/contrast-pairs.test.ts`.

### Components — `src/components/ui/`

| Component | Notes |
| --- | --- |
| `AppText` | The only text primitive; named variants replace inline `fontSize`/`color`. Caps OS font scaling at 1.3×. |
| `Icon`, `IconTile` | Icons come from `@expo/vector-icons` (Ionicons) through the `Icon` wrapper. `IconTile` renders a tinted rounded square. |
| `Button`, `IconButton` | `primary` / `secondary` / `outline` / `ghost` / `danger`; loading and disabled states are inert; 44 pt touch target. |
| `Chip`, `SegmentedTabs` | Filter chips, dropdown chips and pill tab groups. |
| `TextField` | `underline` (approved mockup) and `boxed` variants, with helper text, error text and a secure-text toggle. |
| `Card`, `SectionHeader`, `ScreenHeader`, `ListRow` | Structure and content blocks. |
| `StatusBadge`, `MetricCard` | Status is always accompanied by text, never colour alone. `MetricCard` takes pre-formatted values and never computes figures. |
| `ProgressBar`, `Avatar`, `Banner`, `Divider`, `Skeleton` | Supporting components. |
| `LoadingState`, `EmptyState`, `ErrorState` | Required states for every data-driven screen (§17). |
| `GradientSurface` | Brand gold and navy gradient surfaces. |

### Chart containers — `src/components/charts/`

`ChartCard`, `ChartLegend`, `ChartLegendItem` and `ChartOverlay` define the chart layout,
legend and states. They render no plot, so the charting library can be selected later
without changing these APIs (see `docs/open-questions.md` Q17).

### Gallery

A development-only gallery of every component and variant is available at
`/design-system` in development builds. It is not part of production navigation and is
excluded from production bundles.

## 18. Design Consistency Rule

Before creating a new component, check whether an existing component can be reused.

Do not introduce screen-specific:

- Colors
- Button styles
- Card styles
- Typography
- Spacing
- Status styles

without updating the shared design system.
