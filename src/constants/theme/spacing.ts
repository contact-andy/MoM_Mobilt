/**
 * Spacing and sizing tokens.
 *
 * Built on a 4 pt base unit (`docs/ui-ux-guidelines.md` §5). Components must use these
 * values rather than arbitrary numbers.
 */

export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  massive: 48,
  giant: 64,
} as const;

export type SpacingToken = keyof typeof spacing;

/** Semantic spacing used across screens. Prefer these over raw scale values. */
export const layout = {
  /** Horizontal padding of every screen. */
  screenHorizontal: spacing.lg,
  /** Vertical gap between major sections. */
  sectionGap: spacing.xxl,
  /** Inner padding of a card. */
  cardPadding: spacing.lg,
  /** Gap between cards in a grid or stack. */
  cardGap: spacing.md,
  /** Vertical padding of a list row. */
  listRowPaddingVertical: spacing.md,
  /** Gap between items in a row of controls. */
  inlineGap: spacing.sm,
  /** Minimum interactive size (WCAG 2.5.5 / platform guidance). */
  touchTarget: 44,
  /** Diameter of a standard icon tile. */
  iconTile: 40,
  /** Height of a standard primary button. */
  buttonHeight: 48,
  /** Height of a compact button. */
  buttonHeightSmall: 36,
  /** Height of a standard text field. */
  inputHeight: 48,
  /** Height of the bottom tab bar content area (excluding safe area). */
  tabBarHeight: 60,
  /** Size of a status dot. */
  statusDot: 8,
  /** Size of a standard icon glyph. */
  iconSize: 20,
  /** Size of a large icon glyph (empty / error states). */
  iconSizeLarge: 48,
  /** Width below which a 2-column KPI grid collapses to one column (decision D9). */
  compactBreakpoint: 360,
} as const;

export type LayoutToken = keyof typeof layout;
