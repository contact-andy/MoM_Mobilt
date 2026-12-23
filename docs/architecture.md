# Architecture — Mining Cadastre Executive Monitoring Mobile App

## 1. Architecture Style

Use a feature-oriented React Native architecture with clear separation between:

- Routing
- Presentation
- Reusable UI
- Feature logic
- Server state
- API services
- Authentication
- Local persistence
- Types
- Mock data

## 2. Proposed Structure

```text
src/
├── app/
├── components/
│   ├── ui/
│   ├── navigation/
│   ├── charts/
│   ├── dashboard/
│   ├── licences/
│   ├── revenue/
│   ├── reports/
│   └── alerts/
├── constants/
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── licences/
│   ├── revenue/
│   ├── reports/
│   ├── alerts/
│   ├── analytics/
│   └── map/
├── services/
│   ├── api/
│   ├── auth/
│   └── storage/
├── stores/
├── hooks/
├── types/
├── mocks/
├── utils/
└── config/
```

## 3. Layer Responsibilities

### app/

Expo Router routes and layouts only.

### components/

Reusable visual components.

### features/

Feature-specific presentation and logic.

### services/api/

API client and endpoint functions.

### services/auth/

Authentication/session operations.

### services/storage/

Secure/local storage abstraction.

### stores/

Small amount of global client state.

### hooks/

Reusable React hooks.

### types/

Shared TypeScript types.

### mocks/

Temporary development data.

### config/

Environment-aware configuration.

## 4. API Boundary

Screens/components must not directly construct HTTP requests.

Use:

```text
Screen
  -> Feature hook/service
  -> API service
  -> HTTP client
  -> Backend
```

## 5. Authentication Boundary

```text
Login Screen
    -> Auth Service
    -> Identity/API
    -> Secure Session Storage
    -> Auth State
    -> Protected App
```

## 6. Server State

Server-provided data should be treated as server state.

Avoid putting every API response into global state.

Use appropriate query/cache mechanisms for:

- Dashboard data
- Licences
- Revenue
- Reports
- Alerts

## 7. Client State

Global client state should be limited to things such as:

- Authentication/session metadata
- User preferences
- UI preferences
- Selected scope/filter where it needs to persist
- Notification state

## 8. Mock-First Development

Before API integration:

```text
Mock data
   ↓
Approved UI
   ↓
API contract
   ↓
Real API
```

The UI should not be designed around undocumented backend responses.

## 9. Environment Configuration

Separate environments:

```text
Development
Staging
Production
```

Do not commit secrets.

Example conceptual configuration:

```text
API_BASE_URL
ENVIRONMENT
APP_VERSION
```

Sensitive credentials must never be placed in the mobile bundle.

## 10. Security

- HTTPS in production
- Secure token storage
- Session expiry
- Role/permission enforcement
- Logout/session invalidation
- No secrets in Git
- No sensitive data in logs
- Backend authorization is mandatory

## 11. Error Handling

Centralize API error handling.

Expected cases:

- 401/unauthorized
- 403/forbidden
- 404/not found
- 422/validation
- 429/rate limit
- 5xx/server failure
- Network unavailable
- Timeout

## 12. Testing

At minimum:

- Unit tests
- Component tests
- Navigation tests
- Authentication tests
- API service tests
- Permission tests
- Critical user-flow tests

## 13. Architecture Rules

Do not:

- Put API calls directly in UI components
- Duplicate design tokens
- Duplicate business logic
- Hard-code production URLs
- Store secrets in source code
- Build all screens in one giant component
- Mix mock and production API logic inside screens
