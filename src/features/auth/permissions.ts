/**
 * Permission model.
 *
 * The Ministry backend is authoritative for identity, role, permissions and data scope
 * (`docs/product-requirements.md` §6). The client treats every permission as denied
 * unless the backend-granted set explicitly contains it, and hiding a navigation item is
 * a user-experience measure only — backend authorization remains mandatory.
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
 * Used only by the development mock adapter. A Regional Bureau Head has no
 * user-management or audit-log access, which exercises the permission-aware hiding
 * required by `docs/navigation.md` §7.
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

/** Narrows an arbitrary string from the backend to a known permission. */
export function isPermission(value: string): value is Permission {
  return (ALL_PERMISSIONS as readonly string[]).includes(value);
}

/**
 * Keeps only known permissions from a backend payload.
 *
 * Unknown or malformed entries are dropped, so a new backend permission cannot
 * accidentally unlock a client-side destination.
 */
export function normalizePermissions(values: readonly string[]): Permission[] {
  return values.filter(isPermission);
}

/** True when the permission is in the granted set. Unknown permissions are denied. */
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

const ROUTE_PERMISSIONS: readonly { prefix: string; permission: Permission }[] = [
  { prefix: '/audit-logs', permission: 'auditLogs' },
  { prefix: '/users', permission: 'users' },
  { prefix: '/settings', permission: 'settings' },
  { prefix: '/alerts', permission: 'alerts' },
  { prefix: '/map', permission: 'map' },
  { prefix: '/analytics', permission: 'analytics' },
  { prefix: '/licences', permission: 'licences' },
  { prefix: '/licence', permission: 'licences' },
  { prefix: '/revenue', permission: 'revenue' },
  { prefix: '/revenue-transaction', permission: 'revenue' },
  { prefix: '/reports', permission: 'reports' },
  { prefix: '/report', permission: 'reports' },
  { prefix: '/documents', permission: 'settings' },
  { prefix: '/data-export', permission: 'settings' },
  { prefix: '/bookmarks', permission: 'settings' },
  { prefix: '/calendar', permission: 'settings' },
  { prefix: '/help', permission: 'settings' },
  { prefix: '/feedback', permission: 'settings' },
  { prefix: '/about', permission: 'settings' },
];

/**
 * Permission required to open a pathname, or `null` when the route is available to
 * every authenticated user (dashboard, profile, access-denied, …).
 *
 * Longest matching prefix wins so `/licence/1` and `/licences` cannot be confused.
 */
export function requiredPermissionForPath(pathname: string): Permission | null {
  const matches = ROUTE_PERMISSIONS.filter(
    ({ prefix }) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  if (matches.length === 0) return null;
  return matches.reduce((longest, current) =>
    current.prefix.length > longest.prefix.length ? current : longest,
  ).permission;
}
