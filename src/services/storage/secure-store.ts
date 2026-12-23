import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Minimal key/value store for secret material.
 *
 * Native builds use the OS keychain/keystore through `expo-secure-store`. Web has no
 * secure browser equivalent, so the value lives only in memory for the tab session and
 * is never written to localStorage. Nothing here is ever logged.
 */
export interface SecureKeyValueStore {
  readonly id: 'expo-secure-store' | 'memory';
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

/** In-memory fallback for web and tests. Values are lost when the tab closes. */
export function createMemoryStore(): SecureKeyValueStore {
  const values = new Map<string, string>();
  return {
    id: 'memory',
    async getItem(key) {
      return values.get(key) ?? null;
    },
    async setItem(key, value) {
      values.set(key, value);
    },
    async removeItem(key) {
      values.delete(key);
    },
  };
}

function createNativeStore(): SecureKeyValueStore {
  return {
    id: 'expo-secure-store',
    getItem: (key) => SecureStore.getItemAsync(key),
    setItem: (key, value) => SecureStore.setItemAsync(key, value),
    removeItem: (key) => SecureStore.deleteItemAsync(key),
  };
}

/** Platform-appropriate secure storage. */
export function createSecureStorage(
  platform: typeof Platform.OS = Platform.OS,
): SecureKeyValueStore {
  return platform === 'web' ? createMemoryStore() : createNativeStore();
}

export const secureStorage: SecureKeyValueStore = createSecureStorage();
