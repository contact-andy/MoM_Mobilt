import { env } from '@/config/env';

import { ROLE_PERMISSIONS, type MockRole, type Permission } from './permissions';

export interface MockSession {
  readonly role: MockRole;
  /** Name shown in the drawer, e.g. "Higher Officer". */
  readonly displayName: string;
  /** Role title, e.g. "Director General". */
  readonly roleTitle: string;
  readonly organisation: string;
  /** Initials for the drawer avatar. */
  readonly initials: string;
  readonly permissions: readonly Permission[];
}

interface RoleProfile {
  readonly roleTitle: string;
  readonly initials: string;
}

const ROLE_PROFILES: Record<MockRole, RoleProfile> = {
  'director-general': {
    roleTitle: 'Director General',
    initials: 'DG',
  },
  'regional-bureau-head': {
    roleTitle: 'Regional Bureau Head',
    initials: 'RB',
  },
};

/**
 * Mock session for the application shell.
 *
 * The role is read from `EXPO_PUBLIC_MOCK_ROLE` so that permission-aware navigation can be
 * reviewed without a backend. No credentials, tokens or secrets are involved.
 */
export const mockSession: MockSession = (() => {
  const profile = ROLE_PROFILES[env.mockRole];
  return {
    role: env.mockRole,
    displayName: 'Higher Officer',
    roleTitle: profile.roleTitle,
    organisation: 'Ministry of Mines',
    initials: profile.initials,
    permissions: ROLE_PERMISSIONS[env.mockRole],
  };
})();
