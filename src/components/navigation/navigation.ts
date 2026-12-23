import { router, type Href } from 'expo-router';

/**
 * Centralised navigation helper.
 *
 * Route targets are declared as plain strings in `src/constants/navigation.ts` so the
 * drawer, the tab bar and the More screen share one source of truth. They are converted
 * to the router's `Href` type here, in one place, rather than casting at every call site.
 */
export function navigateTo(href: string): void {
  router.navigate(href as unknown as Href);
}

/**
 * Resolves a declared href to the concrete path used for active-state matching.
 * Route groups are omitted from the path, so `/(tabs)/licences` resolves to `/licences`.
 */
export function toRoutePath(href: string): string {
  const withoutGroups = href.replace(/\/\([^)]+\)/g, '');
  const trimmed = withoutGroups.replace(/\/+$/, '');
  return trimmed.length > 0 ? trimmed : '/';
}
