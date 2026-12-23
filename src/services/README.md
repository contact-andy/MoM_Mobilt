# src/services

Non-UI service layer: API access, data-source selection, authentication and local persistence.

- **Status:** `api/` and `data-source/` implemented in Phase 9; `auth/` and `storage/` are
  scaffolds completed in the authentication and hardening phases.
- **Rules:** no duplicated design tokens, no API calls in presentation code, and no secrets in source.

## Directories

- `api/` — HTTP client, errors, pagination, query encoding, contract registry and runtime client.
- `data-source/` — interchangeable mock/API services and the shared query hook.
- `auth/` — authentication/session operations (later phase).
- `storage/` — secure/local persistence (later phase).
