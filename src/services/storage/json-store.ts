import type { SecureKeyValueStore } from './secure-store';

/**
 * JSON persistence over a secure store.
 *
 * Reads validate the parsed value and never throw: corrupt or incompatible data is
 * treated as absent. Writes report success so callers can keep working in memory when
 * the keychain is unavailable, and `clear` always resolves.
 */
export interface JsonStore<T> {
  readonly key: string;
  load(): Promise<T | null>;
  /** Resolves `true` when the value was persisted, `false` when storage failed. */
  save(value: T): Promise<boolean>;
  clear(): Promise<void>;
}

export interface JsonStoreConfig<T> {
  readonly store: SecureKeyValueStore;
  readonly key: string;
  readonly validate: (value: unknown) => value is T;
}

export function createJsonStore<T>({ store, key, validate }: JsonStoreConfig<T>): JsonStore<T> {
  return {
    key,
    async load() {
      try {
        const raw = await store.getItem(key);
        if (!raw) return null;
        const parsed: unknown = JSON.parse(raw);
        return validate(parsed) ? parsed : null;
      } catch {
        return null;
      }
    },
    async save(value) {
      try {
        await store.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
    async clear() {
      try {
        await store.removeItem(key);
      } catch {
        // Nothing else can be done safely; the caller still drops the in-memory session.
      }
    },
  };
}
