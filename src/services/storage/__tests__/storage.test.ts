import * as SecureStore from 'expo-secure-store';

import { createJsonStore } from '../json-store';
import { createMemoryStore, createSecureStorage } from '../secure-store';
import type { SecureKeyValueStore } from '../secure-store';

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(async () => 'native-secret'),
  setItemAsync: jest.fn(async () => undefined),
  deleteItemAsync: jest.fn(async () => undefined),
}));

interface Stored {
  readonly id: string;
}

const isStored = (value: unknown): value is Stored =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as Record<string, unknown>).id === 'string';

function fakeStore(overrides: Partial<SecureKeyValueStore> = {}): SecureKeyValueStore {
  const memory = createMemoryStore();
  return { ...memory, ...overrides };
}

describe('secure storage', () => {
  it('uses the native keychain on device platforms', async () => {
    const store = createSecureStorage('ios');
    expect(store.id).toBe('expo-secure-store');
    await expect(store.getItem('key')).resolves.toBe('native-secret');
    await store.setItem('key', 'value');
    await store.removeItem('key');
    expect(SecureStore.getItemAsync).toHaveBeenCalledWith('key');
    expect(SecureStore.setItemAsync).toHaveBeenCalledWith('key', 'value');
    expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith('key');
  });

  it('never persists secrets in the browser: web storage is memory-only', async () => {
    const store = createSecureStorage('web');
    expect(store.id).toBe('memory');
    await store.setItem('token', 'secret');
    await expect(store.getItem('token')).resolves.toBe('secret');
    await store.removeItem('token');
    await expect(store.getItem('token')).resolves.toBeNull();
  });

  it('keeps memory store values isolated per instance', async () => {
    const a = createMemoryStore();
    const b = createMemoryStore();
    await a.setItem('k', 'v');
    await expect(b.getItem('k')).resolves.toBeNull();
  });
});

describe('json store', () => {
  it('round-trips validated values', async () => {
    const store = createJsonStore<Stored>({
      store: fakeStore(),
      key: 'test',
      validate: isStored,
    });
    await expect(store.load()).resolves.toBeNull();
    await expect(store.save({ id: 'a' })).resolves.toBe(true);
    await expect(store.load()).resolves.toEqual({ id: 'a' });
    await store.clear();
    await expect(store.load()).resolves.toBeNull();
  });

  it('treats corrupt or incompatible data as absent', async () => {
    const backing = fakeStore();
    const store = createJsonStore<Stored>({ store: backing, key: 'test', validate: isStored });

    await backing.setItem('test', '{not json');
    await expect(store.load()).resolves.toBeNull();

    await backing.setItem('test', JSON.stringify({ other: 1 }));
    await expect(store.load()).resolves.toBeNull();
  });

  it('handles storage failures safely', async () => {
    const readFailure = createJsonStore<Stored>({
      store: fakeStore({
        getItem: async () => {
          throw new Error('keychain locked');
        },
      }),
      key: 'test',
      validate: isStored,
    });
    await expect(readFailure.load()).resolves.toBeNull();

    const writeFailure = createJsonStore<Stored>({
      store: fakeStore({
        setItem: async () => {
          throw new Error('disk full');
        },
      }),
      key: 'test',
      validate: isStored,
    });
    await expect(writeFailure.save({ id: 'a' })).resolves.toBe(false);

    const clearFailure = createJsonStore<Stored>({
      store: fakeStore({
        removeItem: async () => {
          throw new Error('unavailable');
        },
      }),
      key: 'test',
      validate: isStored,
    });
    await expect(clearFailure.clear()).resolves.toBeUndefined();
  });
});
