/**
 * Public surface of `src/services/storage`.
 *
 * Secure and local storage abstraction.
 *
 * Secrets (tokens and session material) go through `SecureKeyValueStore`, which uses the
 * platform keychain on native and memory-only storage on web. Never use plain
 * AsyncStorage/localStorage for credentials.
 */
export { createMemoryStore, createSecureStorage, secureStorage } from './secure-store';
export type { SecureKeyValueStore } from './secure-store';
export { createJsonStore } from './json-store';
export type { JsonStore, JsonStoreConfig } from './json-store';
