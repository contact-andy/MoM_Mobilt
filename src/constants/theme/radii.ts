/**
 * Border radius tokens.
 *
 * Cards use a 16 pt radius to match the approved mockup. Buttons and inputs use a
 * tighter radius so interactive controls read as distinct from content surfaces.
 */

export const radii = {
  none: 0,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  pill: 999,
} as const;

export type RadiusToken = keyof typeof radii;

/** Semantic radii. */
export const componentRadii = {
  card: radii.xl,
  tile: radii.lg,
  chip: radii.md,
  button: radii.md,
  input: radii.md,
  badge: radii.pill,
  tabs: radii.pill,
} as const;
