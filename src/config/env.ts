/**
 * Environment-aware configuration.
 *
 * Values are read from `EXPO_PUBLIC_*` variables (see `.env.example`). Only
 * variables prefixed with `EXPO_PUBLIC_` are inlined into the app bundle, so
 * secrets must never be placed here.
 *
 * The API base URL is a placeholder until the backend API contract is
 * confirmed (see `docs/open-questions.md`).
 */

export type AppEnvironment = 'development' | 'staging' | 'production';

export interface AppEnv {
  /** Base URL of the backend API. Placeholder until the API contract exists. */
  readonly apiBaseUrl: string;
  /** Active environment. */
  readonly environment: AppEnvironment;
  /** Version of the application bundle. */
  readonly appVersion: string;
}

const PLACEHOLDER_API_BASE_URL = 'https://api.example.invalid';

const ENVIRONMENTS: readonly AppEnvironment[] = ['development', 'staging', 'production'];

function readEnvironment(): AppEnvironment {
  const raw = process.env.EXPO_PUBLIC_ENVIRONMENT?.trim().toLowerCase();
  return ENVIRONMENTS.find((value) => value === raw) ?? 'development';
}

function readApiBaseUrl(): string {
  const raw = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();
  if (!raw) {
    return PLACEHOLDER_API_BASE_URL;
  }
  return raw;
}

function readAppVersion(): string {
  const raw = process.env.EXPO_PUBLIC_APP_VERSION?.trim();
  return raw && raw.length > 0 ? raw : '0.0.0';
}

export const env: AppEnv = Object.freeze({
  apiBaseUrl: readApiBaseUrl(),
  environment: readEnvironment(),
  appVersion: readAppVersion(),
});

/** True when the app is running against a non-production environment. */
export const isDevelopment = env.environment === 'development';

/** True when the configured API base URL is still the placeholder. */
export const hasRealApiBaseUrl = env.apiBaseUrl !== PLACEHOLDER_API_BASE_URL;
