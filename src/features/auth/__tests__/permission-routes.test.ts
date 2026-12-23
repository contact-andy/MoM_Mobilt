import { requiredPermissionForPath, isPermission, normalizePermissions } from '../permissions';

describe('permission normalization', () => {
  it('accepts only known permission strings', () => {
    expect(isPermission('dashboard')).toBe(true);
    expect(isPermission('users')).toBe(true);
    expect(isPermission('superuser')).toBe(false);
    expect(isPermission('')).toBe(false);
  });

  it('drops unknown backend permissions (deny by default)', () => {
    expect(normalizePermissions(['dashboard', 'superuser', 'users', 'root'])).toEqual([
      'dashboard',
      'users',
    ]);
    expect(normalizePermissions([])).toEqual([]);
  });
});

describe('route permissions', () => {
  it.each([
    ['/users', 'users'],
    ['/users/42', 'users'],
    ['/audit-logs', 'auditLogs'],
    ['/settings', 'settings'],
    ['/alerts', 'alerts'],
    ['/alerts/alert-1', 'alerts'],
    ['/map', 'map'],
    ['/analytics', 'analytics'],
    ['/licences', 'licences'],
    ['/licence/lic-001', 'licences'],
    ['/revenue', 'revenue'],
    ['/revenue-transaction/REV-2026-4001', 'revenue'],
    ['/reports', 'reports'],
    ['/report/RPT-2026-0401', 'reports'],
    ['/documents', 'settings'],
  ])('maps %s to %s', (path, permission) => {
    expect(requiredPermissionForPath(path)).toBe(permission);
  });

  it('leaves shared and public routes unrestricted', () => {
    for (const path of ['/', '/profile', '/access-denied', '/login', '/design-system']) {
      expect(requiredPermissionForPath(path)).toBeNull();
    }
  });

  it('does not confuse licence list and licence detail prefixes', () => {
    expect(requiredPermissionForPath('/licence/lic-001')).toBe('licences');
    expect(requiredPermissionForPath('/licences')).toBe('licences');
  });
});
