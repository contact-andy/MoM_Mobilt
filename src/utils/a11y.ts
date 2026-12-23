import { layout } from '@/constants/theme';

/**
 * Accessibility helpers shared by interactive components.
 */

/**
 * Minimum hit area for an interactive element. Smaller visuals (icons, dots) keep their
 * size but must be wrapped in a view that provides this area.
 */
export const minTouchTarget = {
  minWidth: layout.touchTarget,
  minHeight: layout.touchTarget,
} as const;

/** Returns `true` when a value is a non-empty, non-whitespace string. */
export function hasLabel(value: string | undefined | null): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Builds the accessibility label for a value that is shown visually as a number with a
 * unit, e.g. "2.48B ETB, up 8.6% from last month".
 */
export function joinAccessibleParts(parts: readonly (string | undefined | null)[]): string {
  return parts.filter(hasLabel).join(', ');
}
