# Mining Cadastre Executive Monitoring Mobile App

## Project Purpose

This repository contains the React Native mobile application for Ministry of Mines executive monitoring and reporting.

The application is primarily for higher officers and authorized management users. It is not a replacement for the Mining Cadastre back-office portal.

## Primary Users

- Minister / State Minister
- Director General
- Director
- Regional Bureau Head
- Senior Officer
- Other authorized management users

## Core Responsibilities

The mobile application focuses on:

- Executive dashboard and KPIs
- Licence monitoring
- Revenue monitoring
- Reporting and compliance monitoring
- Alerts and notifications
- Regional and national analytics
- Map-based monitoring
- Supporting executive utilities

## Explicitly Out of Scope

Do not implement public/back-office workflows in the mobile app unless requirements are explicitly approved:

- Public sign-up
- Applicant registration
- Application submission
- Application routing
- Application processing
- Application approval/rejection workflow
- Applicant management
- Full licence application processing

These remain responsibilities of the web back-office system.

## Technology Direction

- React Native
- Expo
- TypeScript
- Expo Router
- API-driven architecture
- Reusable component-based UI
- Secure authentication and token handling
- Mock data during UI development before API integration

## Design Direction

Follow the approved Mining Cadastre Portal visual identity:

- Gold / ochre as primary brand accent
- Dark navy for navigation and strong contrast areas
- White and light neutral backgrounds
- Clean cards and restrained shadows
- Clear semantic colors for success, warning, danger and information
- Modern enterprise/mobile UI
- Accessibility and readability are priorities

Do not invent a new visual identity for individual screens.

## Navigation

Primary bottom navigation:

1. Dashboard
2. Licences
3. Revenue
4. Reports
5. More

Sidebar/main menu:

- Dashboard
- Licences
- Revenue
- Reports
- Alerts & Notifications
- Map
- Analytics
- Users (permission dependent)
- Settings
- Audit Logs (permission dependent)
- Log Out

More:

- Document Library
- Data Export
- Bookmarks
- Calendar
- Help & Support
- Feedback
- About App

## Development Rules

1. Read the relevant documentation under `docs/` before implementing a feature.
2. Read the relevant plan under `plans/` before starting planned implementation.
3. Do not change architecture or navigation without documenting the reason.
4. Reuse existing components before creating new ones.
5. Do not duplicate colors, spacing, typography or component styles inside individual screens.
6. Keep business logic out of presentational components where practical.
7. API calls must go through the service/API layer.
8. Do not hard-code production API URLs or credentials.
9. Use mock data until the corresponding UI is approved and the API contract is available.
10. Add or update tests for meaningful behavior changes.
11. Run TypeScript checks, linting and relevant tests before declaring a task complete.
12. Do not implement unrequested features merely because they exist in the web portal.
13. Preserve role-based access boundaries.
14. Never commit secrets, tokens, passwords or private keys.

## OpenCode Workflow

Use this sequence:

Requirement -> Plan -> Review -> Implementation -> Test -> Review -> Commit

The Plan agent should analyze and create/update the relevant plan before implementation.

The Build agent should implement only the approved scope.

## Definition of Done

A feature is complete only when:

- It follows the approved requirements and UI guidelines.
- Navigation works correctly.
- Loading, empty and error states are handled where applicable.
- TypeScript passes.
- Linting passes.
- Relevant tests pass.
- No unrelated files are changed unnecessarily.
- The implementation is consistent with the existing design system.
