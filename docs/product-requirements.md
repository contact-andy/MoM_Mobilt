# Product Requirements — Mining Cadastre Executive Monitoring Mobile App

## 1. Product Overview

The Mining Cadastre Executive Monitoring Mobile App provides authorized Ministry of Mines higher officers with a mobile view of mining-sector performance, licence status, revenue, reports, compliance and alerts.

The mobile application complements the existing Mining Cadastre web/back-office portal.

## 2. Product Goal

Provide senior decision-makers with timely, concise and drill-down access to operational and reporting information without requiring them to use the back-office portal for routine monitoring.

## 3. Target Users

### Executive Users

- Minister
- State Minister
- Director General
- Director
- Regional Bureau Head

### Other Authorized Users

- Senior officers
- Other roles explicitly authorized by the backend

The exact permission model must come from the backend/API.

## 4. Core Modules

### 4.1 Dashboard

The dashboard should provide a national or permitted-scope overview.

Key indicators may include:

- Active licences
- Total revenue
- Reports submitted
- Compliance rate
- Licence status summary
- Reporting status
- Revenue trend
- Performance trends
- Regional performance
- Important alerts

The exact KPI definitions must be confirmed against the backend data model.

### 4.2 Licences

The licence module is for monitoring, not application processing.

Capabilities:

- View licence counts
- Filter by status
- Filter by licence type
- Search licences
- View licence details
- View holder information
- View mineral information
- View geographic information
- View grant and expiry dates
- View compliance indicators
- View related reports
- View payment information where available
- View licence timeline
- Identify licences nearing expiry

### 4.3 Revenue

The revenue module provides financial monitoring.

Potential categories:

- Royalties
- Licence fees
- Renewal fees
- Penalties
- Other applicable fees

Views:

- Total revenue
- Revenue trend
- Revenue breakdown
- Revenue by region
- Revenue by mineral/licence category where supported
- Outstanding payments where supported
- Period comparison

Financial figures must come from authoritative backend data. The mobile application must not independently calculate official financial figures unless the calculation is explicitly defined in the API contract.

### 4.4 Reports

The reports module monitors reporting obligations and submitted reports.

Potential report categories:

- Monthly performance reports
- Quarterly performance reports
- Environmental reports
- Community development reports
- Financial reports
- Other report types defined by the backend

Capabilities:

- Due reports
- Submitted reports
- Reports under review
- Approved reports
- Rejected reports
- Overdue reports
- Report trend
- Regional breakdown
- Report details

### 4.5 Alerts and Notifications

Examples:

- Licence expiry alerts
- Overdue report alerts
- Payment reminders
- Compliance alerts
- Important management notifications

Alerts must deep-link to the relevant module/entity when possible.

### 4.6 Map

The map provides geographic monitoring of licences and mining activity.

Potential levels:

- National
- Region
- Woreda
- Licence

The first release may use a simplified map if GIS requirements are not yet finalized.

### 4.7 Analytics

Analytics provides deeper trend and comparison views.

Potential dimensions:

- Time
- Region
- Licence type
- Mineral
- Reporting status
- Revenue category

Analytics should be implemented only where authoritative data is available.

### 4.8 More

Supporting features:

- Document Library
- Data Export
- Bookmarks
- Calendar
- Help & Support
- Feedback
- About App

## 5. Authentication

The app requires authentication.

There is:

- No public sign-up
- No self-registration
- No public applicant account creation

The user signs in with credentials managed by the Ministry's identity/backend system.

## 6. Role-Based Access

The backend is authoritative for:

- User identity
- Role
- Permissions
- Accessible regions
- Accessible data scope

The mobile app should hide or disable features that the authenticated user cannot access.

## 7. Non-Functional Requirements

### Security

- Secure token handling
- Secure logout
- Session expiration handling
- No secrets in source code
- Role-aware access
- Protected API communication

### Performance

- Fast initial screen rendering
- Paginated lists
- Lazy loading for large datasets
- Avoid loading unnecessary data on startup
- Cache suitable read-only/server state where appropriate

### Usability

- Clear hierarchy
- Large readable KPI values
- Consistent navigation
- Clear status indicators
- Minimal steps for common executive tasks
- Accessible contrast and touch targets

### Reliability

Handle:

- Loading
- Empty data
- API failure
- Network loss
- Expired session
- Partial data where supported

## 8. Out of Scope

The mobile app should not duplicate the back-office processing system.

Explicitly excluded unless separately approved:

- Sign-up
- Applicant registration
- Application submission
- Application routing
- Application processing
- Application approval
- Applicant management
- Full document processing workflows
