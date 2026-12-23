import { renderRouter, screen } from 'expo-router/testing-library';

/**
 * A Regional Bureau Head has no user-management or audit-log access, so those drawer
 * entries must be hidden. The backend stays authoritative; this only proves the shell
 * honours the permission set it is given.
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

describe('permission-aware navigation', () => {
  it('hides administration entries the role cannot access', async () => {
    await renderRouter({ appDir: 'src/app', overrides: {} });
    expect(screen.queryByRole('button', { name: 'Users' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Audit Logs' })).toBeNull();
  });

  it('keeps the permitted entries visible', async () => {
    await renderRouter({ appDir: 'src/app', overrides: {} });
    for (const label of [
      'Dashboard',
      'Licences',
      'Revenue',
      'Reports',
      'Alerts & Notifications',
      'Map',
      'Analytics',
      'Settings',
    ]) {
      expect(screen.getByRole('button', { name: label })).toBeOnTheScreen();
    }
  });

  it('shows the role of the signed-in officer', async () => {
    await renderRouter({ appDir: 'src/app', overrides: {} });
    expect(screen.getByText('Regional Bureau Head')).toBeOnTheScreen();
  });
});
