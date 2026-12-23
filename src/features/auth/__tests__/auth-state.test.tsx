import { act, renderHook } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { setAuthEventHandlers, setAuthTokenProvider } from '@/services/api/runtime';

import type { AuthService } from '../auth-service';
import { AuthProvider, useAuth, usePermission } from '../auth-state';
import { AuthError } from '../errors';
import { createMockSession } from '../mock-auth';
import type { AuthSession } from '../types';

jest.mock('@/services/api/runtime', () => ({
  setAuthTokenProvider: jest.fn(),
  setAuthEventHandlers: jest.fn(),
}));

const NOW = 1_700_000_000_000;

function fakeService(overrides: Partial<AuthService> = {}): AuthService {
  return {
    mode: 'mock',
    signIn: jest.fn(async () => createMockSession(NOW)),
    signOut: jest.fn(async () => undefined),
    restoreSession: jest.fn(async () => null),
    ...overrides,
  };
}

async function renderAuth(service: AuthService) {
  return renderHook(() => useAuth(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <AuthProvider service={service}>{children}</AuthProvider>
    ),
  });
}

function lastAuthHandlers() {
  const calls = (setAuthEventHandlers as jest.Mock).mock.calls;
  return calls[calls.length - 1]?.[0] as {
    onUnauthorized?: () => void;
    onForbidden?: () => void;
  };
}

describe('AuthProvider session lifecycle', () => {
  it('restores a stored session and reports it as authenticated', async () => {
    const session = createMockSession(NOW);
    let resolveRestore: (value: AuthSession | null) => void = () => undefined;
    const service = fakeService({
      restoreSession: jest.fn(
        () =>
          new Promise<AuthSession | null>((resolve) => {
            resolveRestore = resolve;
          }),
      ),
    });
    const { result } = await renderAuth(service);

    expect(result.current.status).toBe('restoring');
    await act(async () => {
      resolveRestore(session);
    });
    expect(result.current.status).toBe('authenticated');
    expect(result.current.user).toEqual(session.user);
  });

  it('treats failed or empty restoration as unauthenticated', async () => {
    const failing = fakeService({
      restoreSession: jest.fn(async () => {
        throw new Error('keychain unavailable');
      }),
    });
    const first = await renderAuth(failing);
    await act(async () => {});
    expect(first.result.current.status).toBe('unauthenticated');

    const empty = await renderAuth(fakeService());
    await act(async () => {});
    expect(empty.result.current.status).toBe('unauthenticated');
    expect(empty.result.current.permissions).toEqual([]);
  });

  it('seeds a synchronous mock session without a restoring state', async () => {
    const session = createMockSession(NOW);
    const { result } = await renderAuth(fakeService({ getInitialSession: () => session }));
    expect(result.current.status).toBe('authenticated');
    expect(result.current.isMockMode).toBe(true);
  });

  it('signs in, then signs out and clears the session', async () => {
    const service = fakeService();
    const { result } = await renderAuth(service);
    await act(async () => {});
    expect(result.current.status).toBe('unauthenticated');

    await act(async () => {
      await result.current.signIn({ identifier: 'officer', password: 'secret' });
    });
    expect(result.current.status).toBe('authenticated');
    expect(result.current.user?.permissions).toContain('dashboard');

    await act(async () => {
      await result.current.signOut();
    });
    expect(result.current.status).toBe('unauthenticated');
    expect(result.current.session).toBeNull();
    expect(result.current.notice).toMatch(/signed out/i);
    expect(service.signOut).toHaveBeenCalled();
  });

  it('propagates sign-in failures and stays unauthenticated', async () => {
    const service = fakeService({
      signIn: jest.fn(async () => {
        throw new AuthError('invalid-credentials');
      }),
    });
    const { result } = await renderAuth(service);
    await act(async () => {});

    await act(async () => {
      await expect(
        result.current.signIn({ identifier: 'officer', password: 'wrong' }),
      ).rejects.toMatchObject({ code: 'invalid-credentials' });
    });
    expect(result.current.status).toBe('unauthenticated');
  });
});

describe('AuthProvider API integration', () => {
  it('feeds the session token to the Phase 9 token provider', async () => {
    const session = createMockSession(NOW);
    const { result } = await renderAuth(fakeService({ getInitialSession: () => session }));
    expect(result.current.status).toBe('authenticated');
    const calls = (setAuthTokenProvider as jest.Mock).mock.calls;
    const provider = calls[calls.length - 1]?.[0] as () => string | null;
    expect(provider()).toBe(session.accessToken);
  });

  it('clears the session once on 401 and ignores repeats', async () => {
    const session = createMockSession(NOW);
    const signOut = jest.fn(async () => undefined);
    const { result } = await renderAuth(fakeService({ getInitialSession: () => session, signOut }));

    await act(async () => {
      lastAuthHandlers().onUnauthorized?.();
    });
    expect(signOut).toHaveBeenCalledTimes(1);
    expect(result.current.status).toBe('unauthenticated');
    expect(result.current.notice).toMatch(/expired/i);

    await act(async () => {
      lastAuthHandlers().onUnauthorized?.();
    });
    expect(signOut).toHaveBeenCalledTimes(1);
  });

  it('flags a 403 without signing out', async () => {
    const session = createMockSession(NOW);
    const signOut = jest.fn(async () => undefined);
    const { result } = await renderAuth(fakeService({ getInitialSession: () => session, signOut }));

    await act(async () => {
      lastAuthHandlers().onForbidden?.();
    });
    expect(result.current.accessDenied).toBe(true);
    expect(result.current.status).toBe('authenticated');
    expect(signOut).not.toHaveBeenCalled();

    await act(async () => {
      result.current.clearAccessDenied();
    });
    expect(result.current.accessDenied).toBe(false);
  });
});

describe('deny by default', () => {
  it('grants nothing outside an authenticated provider', async () => {
    const auth = await renderHook(() => useAuth());
    expect(auth.result.current.status).toBe('unauthenticated');
    expect(auth.result.current.permissions).toEqual([]);

    const permission = await renderHook(() => usePermission('users'));
    expect(permission.result.current).toBe(false);
  });
});
