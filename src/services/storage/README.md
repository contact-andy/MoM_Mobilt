# src/services/storage

Secure and local storage abstraction.

- **Status:** Implemented in Phase 10.
- **Rules:** no duplicated design tokens, no API calls in presentation code, and no secrets in source.

## Secure storage

- `secure-store.ts` — `SecureKeyValueStore` backed by `expo-secure-store` on native
  (iOS keychain / Android keystore) and by memory-only storage on web. Web values are never
  written to localStorage.
- `json-store.ts` — validated JSON persistence with safe failure handling: corrupt data reads
  as absent, failed writes report `false`, and `clear` always resolves.

Auth sessions are stored with a versioned key (`mom.auth.session.v1`) by
`src/features/auth/session-store.ts`. Access tokens and passwords must never be written to
plain AsyncStorage/localStorage, logged, or duplicated into component state.
