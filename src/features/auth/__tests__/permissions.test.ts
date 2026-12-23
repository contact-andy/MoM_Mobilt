import {
  ALL_PERMISSIONS,
  ROLE_PERMISSIONS,
  filterByPermission,
  hasPermission,
} from '../permissions';

describe('permissions', () => {
  it('grants the director general every permission', () => {
    expect(ROLE_PERMISSIONS['director-general']).toEqual(ALL_PERMISSIONS);
  });

  it('withholds user and audit-log access from a regional bureau head', () => {
    const granted = ROLE_PERMISSIONS['regional-bureau-head'];
    expect(hasPermission(granted, 'users')).toBe(false);
    expect(hasPermission(granted, 'auditLogs')).toBe(false);
    expect(hasPermission(granted, 'licences')).toBe(true);
  });

  it('filters a list by permission while keeping the original order', () => {
    const items = [
      { name: 'a', permission: 'licences' as const },
      { name: 'b', permission: 'users' as const },
      { name: 'c', permission: 'map' as const },
    ];
    const filtered = filterByPermission(
      items,
      ROLE_PERMISSIONS['regional-bureau-head'],
      (item) => item.permission,
    );
    expect(filtered.map((item) => item.name)).toEqual(['a', 'c']);
  });
});
