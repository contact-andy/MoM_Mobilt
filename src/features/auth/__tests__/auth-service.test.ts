import type { JsonStore } from '@/services/storage';

import { canUseMockAuth, resolveAuthService } from '../auth-service';
import { createBackendAuthService } from '../backend-auth';
import { createMockAuthService, createMockSession, createMockUser } from '../mock-auth';
import { isAuthSession } from '../types';
import type { AuthSession } from '../types';

function fakeStore(initial: AuthSession | null = null) {
  let value = initial;
  const store: JsonStore<AuthSession> & {
    readonly current: () => AuthSession | null;
  } = {
    key: 'test.session',
    load: jest.fn(async () => value),
    save: jest.fn(async (next: AuthSession) => {
      value = next;
      return true;
    }),
    clear: jest.fn(async () => {
      value = null;
    }),
    current: () => value,
  };
  return store;
}

const NOW = 1_700_000_000_000;

describe('mock authentication restrictions', () => {
  it('permits mock auth only in a non-production development build', () => {
    expect(canUseMockAuth(true, 'development')).toBe(true);
    expect(canUseMockAuth(true, 'staging')).toBe(true);
    expect(canUseMockAuth(true, 'production')).toBe(false);
    expect(canUseMockAuth(false, 'development')).toBe(false);
    expect(canUseMockAuth(false, 'production')).toBe(false);
  });

  it('never exposes a mock session when mock auth is disabled', async () => {
    const service = createMockAuthService({
      store: fakeStore(),
      now: () => NOW,
      isDev: false,
      environment: 'production',
    });
    expect(service.getInitialSession?.()).toBeNull();
    await expect(service.restoreSession()).resolves.toBeNull();
    await expect(
      service.signIn({ identifier: 'officer', password: 'secret' }),
    ).rejects.toMatchObject({ code: 'mock-disabled' });
  });

  it('clears a stored mock session when mock auth is disabled', async () => {
    const store = fakeStore(createMockSession(NOW));
    const service = createMockAuthService({
      store,
      now: () => NOW + 1,
      isDev: true,
      environment: 'production',
    });
    await expect(service.restoreSession()).resolves.toBeNull();
    expect(store.clear).toHaveBeenCalled();
    expect(store.current()).toBeNull();
  });

  it('resolves to the development mock adapter while no contract exists', () => {
    expect(resolveAuthService().mode).toBe('mock');
  });
});

describe('mock sign-in and sign-out', () => {
  it('rejects empty credentials without echoing them', async () => {
    const service = createMockAuthService({ store: fakeStore(), now: () => NOW });
    await expect(service.signIn({ identifier: '   ', password: 'secret' })).rejects.toMatchObject({
      code: 'invalid-credentials',
    });
    await expect(service.signIn({ identifier: 'officer', password: '' })).rejects.toMatchObject({
      code: 'invalid-credentials',
    });
  });

  it('creates and persists an illustrative session for valid credentials', async () => {
    const store = fakeStore();
    const service = createMockAuthService({ store, now: () => NOW, ttlMs: 1_000 });
    const session = await service.signIn({ identifier: ' officer ', password: 'secret' });

    expect(session.mode).toBe('mock');
    expect(session.issuedAt).toBe(NOW);
    expect(session.expiresAt).toBe(NOW + 1_000);
    expect(session.user.permissions.length).toBeGreaterThan(0);
    expect(session.user.permissions).toContain('dashboard');
    expect(store.save).toHaveBeenCalledWith(session);
    expect(JSON.stringify(session.user)).not.toContain('secret');
  });

  it('clears the stored session on sign-out', async () => {
    const store = fakeStore(createMockSession(NOW));
    const service = createMockAuthService({ store, now: () => NOW });
    await service.signOut();
    expect(store.clear).toHaveBeenCalled();
    expect(store.current()).toBeNull();
  });
});

describe('session restoration', () => {
  it('restores a valid stored session', async () => {
    const stored = createMockSession(NOW - 1_000, 60_000);
    const service = createMockAuthService({ store: fakeStore(stored), now: () => NOW });
    const restored = await service.restoreSession();
    expect(restored).toEqual(stored);
  });

  it('clears an expired session instead of restoring it', async () => {
    const store = fakeStore(createMockSession(NOW - 10_000, 5_000));
    const service = createBackendAuthService({ store, now: () => NOW });
    await expect(service.restoreSession()).resolves.toBeNull();
    expect(store.clear).toHaveBeenCalled();
    expect(store.current()).toBeNull();
  });

  it('falls back to the illustrative mock session in development when nothing is stored', async () => {
    const service = createMockAuthService({ store: fakeStore(), now: () => NOW });
    const restored = await service.restoreSession();
    expect(restored?.mode).toBe('mock');
    expect(restored?.user.roleCategory).toBe('director-general');
  });
});

describe('backend authentication adapter', () => {
  it('reports sign-in unavailable instead of guessing an endpoint', async () => {
    const service = createBackendAuthService({ store: fakeStore(), now: () => NOW });
    expect(service.mode).toBe('backend');
    await expect(
      service.signIn({ identifier: 'officer', password: 'secret' }),
    ).rejects.toMatchObject({ code: 'unavailable' });
  });

  it('restores a stored backend session and clears it on sign-out', async () => {
    const backendSession: AuthSession = {
      ...createMockSession(NOW, 60_000),
      mode: 'backend',
    };
    const store = fakeStore(backendSession);
    const service = createBackendAuthService({ store, now: () => NOW + 1_000 });
    await expect(service.restoreSession()).resolves.toEqual(backendSession);
    await service.signOut();
    expect(store.current()).toBeNull();
  });
});

describe('session validation', () => {
  it('only accepts well-formed sessions', () => {
    const valid = createMockSession(NOW);
    expect(isAuthSession(valid)).toBe(true);
    expect(isAuthSession(null)).toBe(false);
    expect(isAuthSession({ ...valid, mode: 'other' })).toBe(false);
    expect(isAuthSession({ ...valid, accessToken: 42 })).toBe(false);
    expect(
      isAuthSession({ ...valid, user: { ...createMockUser(), permissions: 'dashboard' } }),
    ).toBe(false);
  });
});
