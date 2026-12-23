# Testing Strategy

## 1. Testing Levels

### Unit Tests

Test:

- Utilities
- Formatters
- Calculations that are explicitly defined
- Validation
- State logic
- Permission helpers

### Component Tests

Test:

- KPI cards
- Licence cards
- Report cards
- Status badges
- Forms
- Navigation components

### Integration Tests

Test:

- Login flow
- Protected routes
- Dashboard data flow
- Licence drill-down
- Report drill-down
- Logout

### API Tests

Test:

- Authentication
- Unauthorized response
- Forbidden response
- Successful responses
- Error responses
- Pagination
- Filtering

## 2. Critical User Journeys

### Login

```text
Open app
-> Login
-> Enter credentials
-> Authenticate
-> Dashboard
```

### Licence Monitoring

```text
Dashboard
-> Licences
-> Search/filter
-> Select licence
-> Licence details
```

### Revenue

```text
Dashboard
-> Revenue
-> Select period
-> Review breakdown
-> Review trend
```

### Reports

```text
Dashboard
-> Reports
-> Review overdue
-> Select report
-> Review details
```

### Alerts

```text
Notification
-> Select alert
-> Deep link
-> Relevant record
```

## 3. Required States

Every data-driven screen should be tested for:

- Loading
- Success
- Empty
- Error
- Unauthorized
- Forbidden
- Offline/network failure where supported

## 4. Regression

Before merging a feature:

- TypeScript
- Lint
- Unit tests
- Component tests
- Relevant integration tests
- Manual device check

## 5. Definition of Test Completion

A feature is not complete merely because the screen renders.

It must demonstrate:

- Correct navigation
- Correct state handling
- Correct permissions
- Correct API behavior when integrated
- No obvious layout problems on supported phone sizes
