# Navigation Specification

## 1. Navigation Model

The application uses Expo Router with a protected authenticated application area.

High-level structure:

```text
Unauthenticated
    |
    v
Login
    |
    v
Authenticated App
    |
    +-- Bottom Tabs
    |      +-- Dashboard
    |      +-- Licences
    |      +-- Revenue
    |      +-- Reports
    |      +-- More
    |
    +-- Sidebar / Drawer
    |      +-- Dashboard
    |      +-- Licences
    |      +-- Revenue
    |      +-- Reports
    |      +-- Alerts
    |      +-- Map
    |      +-- Analytics
    |      +-- Users
    |      +-- Settings
    |      +-- Audit Logs
    |      +-- Log Out
    |
    +-- Detail Routes
           +-- Licence Details
           +-- Report Details
           +-- Revenue Details
           +-- Alert Details
```

## 2. Recommended Route Structure

```text
app/
├── _layout.tsx
├── (auth)/
│   ├── _layout.tsx
│   └── login.tsx
├── (app)/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── licences.tsx
│   │   ├── revenue.tsx
│   │   ├── reports.tsx
│   │   └── more.tsx
│   ├── licences/
│   │   └── [id].tsx
│   ├── reports/
│   │   └── [id].tsx
│   ├── revenue/
│   │   └── details.tsx
│   ├── alerts/
│   │   └── index.tsx
│   ├── map/
│   │   └── index.tsx
│   ├── analytics/
│   │   └── index.tsx
│   ├── settings/
│   │   └── index.tsx
│   └── profile/
│       └── index.tsx
```

> **Development-only route:** `/design-system` hosts the design-system gallery.
> It is not linked from production navigation, redirects to the root route in production
> builds, and is excluded from production bundles. It is removed before release.

### Implemented Structure (Phase 2)

```text
app/
├── _layout.tsx                  # root stack
├── index.tsx                    # redirects into the shell
├── design-system.tsx            # development-only gallery
└── (app)/
    ├── _layout.tsx              # drawer navigator + sidebar content
    ├── (tabs)/
    │   ├── _layout.tsx          # bottom tab bar
    │   ├── index.tsx            # Dashboard
    │   ├── licences.tsx         # Licences
    │   ├── revenue.tsx          # Revenue
    │   ├── reports.tsx          # Reports
    │   └── more.tsx             # More
    ├── alerts.tsx               # Alerts & Notifications
    ├── map.tsx                  # Map
    ├── analytics.tsx            # Analytics
    ├── users.tsx                # Users            (permission gated)
    ├── settings.tsx             # Settings
    ├── audit-logs.tsx           # Audit Logs       (permission gated)
    ├── profile.tsx              # Profile
    ├── documents.tsx            # Document Library
    ├── data-export.tsx          # Data Export
    ├── bookmarks.tsx            # Bookmarks
    ├── calendar.tsx             # Calendar
    ├── help.tsx                 # Help & Support
    ├── feedback.tsx             # Feedback
    └── about.tsx                # About App
```

The drawer mirrors the four primary modules, as required by §4, so those destinations are
intentionally shared between the tab bar and the drawer. Every other destination has one
route only.

Drawer and More entries the current role cannot access are hidden, not disabled
(`src/features/auth/permissions.ts`). The permission set is a mock until the identity
service is connected; the backend remains authoritative.

## 3. Bottom Navigation

### Dashboard

Executive overview.

### Licences

Licence monitoring and details.

### Revenue

Financial monitoring.

### Reports

Reporting and compliance monitoring.

### More

Supporting utilities and account functions.

## 4. Sidebar

The sidebar is opened from the application header.

Sections:

### Main

- Dashboard
- Licences
- Revenue
- Reports
- Alerts & Notifications
- Map
- Analytics

### Administration

- Users
- Settings
- Audit Logs

### Session

- Log Out

Visibility is permission-dependent.

## 5. More

More contains:

- Document Library
- Data Export
- Bookmarks
- Calendar
- Help & Support
- Feedback
- About App

## 6. Navigation Rules

- Login cannot be accessed by unauthenticated protected routes.
- Authenticated routes must require a valid session.
- Expired sessions redirect to login.
- Deep links must respect authentication and permissions.
- Back navigation must preserve expected mobile behavior.
- Bottom tab state should be preserved when practical.
- Detail screens should provide a clear back action.

## 7. Permission-Aware Navigation

The backend is authoritative for permissions.

Example:

```text
User has analytics permission
    -> show Analytics

User does not have analytics permission
    -> hide Analytics
```

Do not rely only on client-side hiding for security. Backend authorization remains mandatory.
