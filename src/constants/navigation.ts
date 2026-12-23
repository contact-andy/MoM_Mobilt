import type { Permission } from '@/features/auth';
import type { IconName, Tone } from '@/types/ui';

/**
 * Navigation metadata for the application shell.
 *
 * This is the single place that describes what the app can navigate to. The drawer, the
 * bottom tabs and the More screen all read from here, so a destination can never be
 * duplicated or given two conflicting routes.
 */

export interface TabDestination {
  readonly name: string;
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
  /** Icon shown when the tab is active. */
  readonly activeIcon: IconName;
  readonly permission: Permission;
}

export interface DrawerDestination {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
  readonly permission: Permission;
  /** Shows a trailing chevron, indicating the entry opens a submenu. */
  readonly hasSubmenu?: boolean;
}

export interface MoreDestination {
  readonly label: string;
  readonly description: string;
  readonly href: string;
  readonly icon: IconName;
  readonly tone: Tone;
  readonly permission: Permission;
}

/** Bottom tab bar. Order matches `docs/navigation.md` §3. */
export const TAB_DESTINATIONS: readonly TabDestination[] = [
  {
    name: 'index',
    label: 'Dashboard',
    href: '/(tabs)',
    icon: 'grid-outline',
    activeIcon: 'grid',
    permission: 'dashboard',
  },
  {
    name: 'licences',
    label: 'Licences',
    href: '/(tabs)/licences',
    icon: 'document-text-outline',
    activeIcon: 'document-text',
    permission: 'licences',
  },
  {
    name: 'revenue',
    label: 'Revenue',
    href: '/(tabs)/revenue',
    icon: 'cash-outline',
    activeIcon: 'cash',
    permission: 'revenue',
  },
  {
    name: 'reports',
    label: 'Reports',
    href: '/(tabs)/reports',
    icon: 'clipboard-outline',
    activeIcon: 'clipboard',
    permission: 'reports',
  },
  {
    name: 'more',
    label: 'More',
    href: '/(tabs)/more',
    icon: 'ellipsis-horizontal',
    activeIcon: 'ellipsis-horizontal',
    permission: 'settings',
  },
];

/** Drawer section: main monitoring modules. `docs/navigation.md` §4. */
export const DRAWER_MAIN_DESTINATIONS: readonly DrawerDestination[] = [
  { label: 'Dashboard', href: '/(tabs)', icon: 'grid-outline', permission: 'dashboard' },
  {
    label: 'Licences',
    href: '/(tabs)/licences',
    icon: 'document-text-outline',
    permission: 'licences',
    hasSubmenu: true,
  },
  {
    label: 'Revenue',
    href: '/(tabs)/revenue',
    icon: 'cash-outline',
    permission: 'revenue',
    hasSubmenu: true,
  },
  {
    label: 'Reports',
    href: '/(tabs)/reports',
    icon: 'clipboard-outline',
    permission: 'reports',
    hasSubmenu: true,
  },
  {
    label: 'Alerts & Notifications',
    href: '/alerts',
    icon: 'notifications-outline',
    permission: 'alerts',
  },
  { label: 'Map', href: '/map', icon: 'map-outline', permission: 'map' },
  { label: 'Analytics', href: '/analytics', icon: 'analytics-outline', permission: 'analytics' },
];

/** Drawer section: administration. `docs/navigation.md` §4. */
export const DRAWER_ADMIN_DESTINATIONS: readonly DrawerDestination[] = [
  { label: 'Users', href: '/users', icon: 'people-outline', permission: 'users' },
  { label: 'Settings', href: '/settings', icon: 'settings-outline', permission: 'settings' },
  { label: 'Audit Logs', href: '/audit-logs', icon: 'reader-outline', permission: 'auditLogs' },
];

/** More screen: tools and resources. `docs/navigation.md` §5. */
export const MORE_TOOL_DESTINATIONS: readonly MoreDestination[] = [
  {
    label: 'Document Library',
    description: 'Access policy documents, guidelines and circulars',
    href: '/documents',
    icon: 'document-text-outline',
    tone: 'gold',
    permission: 'settings',
  },
  {
    label: 'Data Export',
    description: 'Export reports and datasets in Excel or PDF',
    href: '/data-export',
    icon: 'download-outline',
    tone: 'success',
    permission: 'settings',
  },
  {
    label: 'Bookmarks',
    description: 'View your saved reports and licences',
    href: '/bookmarks',
    icon: 'bookmark-outline',
    tone: 'gold',
    permission: 'settings',
  },
  {
    label: 'Calendar',
    description: 'Important dates, deadlines and schedules',
    href: '/calendar',
    icon: 'calendar-outline',
    tone: 'info',
    permission: 'settings',
  },
];

/** More screen: support. `docs/navigation.md` §5. */
export const MORE_SUPPORT_DESTINATIONS: readonly MoreDestination[] = [
  {
    label: 'Help & Support',
    description: 'Get assistance and view FAQs',
    href: '/help',
    icon: 'help-circle-outline',
    tone: 'neutral',
    permission: 'settings',
  },
  {
    label: 'Feedback',
    description: 'Send feedback or report an issue',
    href: '/feedback',
    icon: 'chatbubble-ellipses-outline',
    tone: 'neutral',
    permission: 'settings',
  },
  {
    label: 'About App',
    description: 'Version and build information',
    href: '/about',
    icon: 'information-circle-outline',
    tone: 'neutral',
    permission: 'settings',
  },
];
