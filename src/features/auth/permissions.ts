/**
 * Mock permission model for the Phase 2 application shell.
 *
 * The Ministry backend is authoritative for identity, role, permissions and data scope
 * (`docs/product-requirements.md` §6). Until that contract exists, the shell uses a mock
 * role so that permission-aware visibility can be built and tested now. Client-side hiding
 * is a user-experience measure only; backend authorization remains mandatory.
 */

/** Destinations that can be restricted by permission. */
export type Permission =
  | 'dashboard'
  | 'licences'
  | 'revenue'
  | 'reports'
  | 'alerts'
  | 'map'
  | 'analytics'
  | 'users'
  | 'settings'
  | 'auditLogs';

/** Mock roles used until the identity service is connected. */
export type MockRole = 'director-general' | 'regional-bureau-head';

export const ALL_PERMISSIONS: readonly Permission[] = [
  'dashboard',
  'licences',
  'revenue',
  'reports',
  'alerts',
  'map',
  'analytics',
  'users',
  'settings',
  'auditLogs',
];

/**
 * Permissions granted per mock role.
 *
 * A Regional Bureau Head has no user-management or audit-log access, which exercises the
 * permission-aware hiding required by `docs/navigation.md` §7.
 */
export const ROLE_PERMISSIONS: Record<MockRole, readonly Permission[]> = {
  'director-general': ALL_PERMISSIONS,
  'regional-bureau-head': [
    'dashboard',
    'licences',
    'revenue',
    'reports',
    'alerts',
    'map',
    'analytics',
    'settings',
  ],
};

/** True when the permission is in the granted set. */
export function hasPermission(granted: readonly Permission[], permission: Permission): boolean {
  return granted.includes(permission);
}

/** Filters a list of items by permission, keeping the original order. */
export function filterByPermission<T>(
  items: readonly T[],
  granted: readonly Permission[],
  getPermission: (item: T) => Permission,
): T[] {
  return items.filter((item) => hasPermission(granted, getPermission(item)));
}
