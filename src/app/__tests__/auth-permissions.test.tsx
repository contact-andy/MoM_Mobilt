import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

/**
 * A Regional Bureau Head cannot access user management or audit logs. Hiding drawer
 * entries is not enough: direct navigation must be blocked as well. The backend remains
 * authoritative, but the shell must not render an unauthorized module.
 */
jest.mock('@/features/auth/session', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- jest.mock factories may not reference out-of-scope bindings
  const { ROLE_PERMISSIONS } = require('@/features/auth/permissions');
  return {
    mockSession: {
      role: 'regional-bureau-head',
      displayName: 'Higher Officer',
      roleTitle: 'Regional Bureau Head',
      organisation: 'Ministry of Mines',
      initials: 'RB',
      permissions: ROLE_PERMISSIONS['regional-bureau-head'],
    },
  };
});

async function renderApp(initialUrl: string) {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl });
}

describe('protected routes', () => {
  it('blocks direct access to an unauthorized module', async () => {
    const app = await renderApp('/users');
    expect(app.getPathname()).toBe('/access-denied');
    expect(screen.getByTestId('access-denied')).toBeOnTheScreen();
    expect(screen.getByText(/remain signed in/i)).toBeOnTheScreen();
  });

  it('blocks audit logs as well', async () => {
    const app = await renderApp('/audit-logs');
    expect(app.getPathname()).toBe('/access-denied');
  });

  it('allows routes the account is permitted to use', async () => {
    const app = await renderApp('/analytics');
    expect(app.getPathname()).toBe('/analytics');
    expect(screen.getByTestId('analytics-scroll')).toBeOnTheScreen();
  });

  it('returns to the dashboard from the access-denied state', async () => {
    const app = await renderApp('/access-denied');
    await fireEvent.press(screen.getByTestId('access-denied-back'));
    expect(app.getPathname()).toBe('/');
    expect(screen.getByRole('header', { name: 'Dashboard' })).toBeOnTheScreen();
  });
});
