/**
 * Typography tokens.
 *
 * `docs/ui-ux-guidelines.md` §4 specifies a clean system sans-serif typeface, so the
 * platform font is used (San Francisco on iOS, Roboto on Android). `undefined` means
 * "inherit the system font". A custom face can later be set here without touching
 * components.
 *
 * Sizes are derived from the approved mockup, measured against a 390 pt logical width.
 */

export const fontFamily = {
  regular: undefined,
  medium: undefined,
  semibold: undefined,
  bold: undefined,
} as const;

export const fontSize = {
  /** Hero / marketing title (login). */
  display: 28,
  /** Screen title. */
  title: 24,
  /** Section heading. */
  heading: 20,
  /** Subheading, drawer user name. */
  subheading: 17,
  /** Default body copy. */
  body: 15,
  /** Supporting / secondary body copy. */
  bodySmall: 13,
  /** Form labels, list row titles. */
  label: 12,
  /** Captions and helper text. */
  caption: 11,
  /** Uppercase, letterspaced micro labels. */
  overline: 10,
  /** Bottom tab labels. */
  tabLabel: 9,
} as const;

export type FontSizeToken = keyof typeof fontSize;

export const lineHeight = {
  display: 34,
  title: 30,
  heading: 26,
  subheading: 24,
  body: 22,
  bodySmall: 19,
  label: 16,
  caption: 15,
  overline: 14,
  tabLabel: 12,
} as const;

export type LineHeightToken = keyof typeof lineHeight;

export const letterSpacing = {
  /** Uppercase micro labels. */
  overline: 0.8,
  /** Large display text. */
  tight: -0.2,
  /** Default. */
  normal: 0,
} as const;

export type LetterSpacingToken = keyof typeof letterSpacing;

/** Named text styles used by `AppText`. */
export const textStyles = {
  display: {
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    fontWeight: '700',
    letterSpacing: letterSpacing.tight,
  },
  title: {
    fontSize: fontSize.title,
    lineHeight: lineHeight.title,
    fontWeight: '700',
    letterSpacing: letterSpacing.tight,
  },
  heading: {
    fontSize: fontSize.heading,
    lineHeight: lineHeight.heading,
    fontWeight: '600',
  },
  subheading: {
    fontSize: fontSize.subheading,
    lineHeight: lineHeight.subheading,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: '600',
  },
  body: {
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: '400',
  },
  bodySmall: {
    fontSize: fontSize.bodySmall,
    lineHeight: lineHeight.bodySmall,
    fontWeight: '400',
  },
  label: {
    fontSize: fontSize.label,
    lineHeight: lineHeight.label,
    fontWeight: '600',
  },
  caption: {
    fontSize: fontSize.caption,
    lineHeight: lineHeight.caption,
    fontWeight: '400',
  },
  overline: {
    fontSize: fontSize.overline,
    lineHeight: lineHeight.overline,
    fontWeight: '600',
    letterSpacing: letterSpacing.overline,
    textTransform: 'uppercase',
  },
  kpiValue: {
    fontSize: fontSize.title,
    lineHeight: lineHeight.title,
    fontWeight: '700',
    letterSpacing: letterSpacing.tight,
  },
  kpiLabel: {
    fontSize: fontSize.overline,
    lineHeight: lineHeight.overline,
    fontWeight: '600',
    letterSpacing: letterSpacing.overline,
    textTransform: 'uppercase',
  },
  button: {
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: '600',
  },
  tabLabel: {
    fontSize: fontSize.tabLabel,
    lineHeight: lineHeight.tabLabel,
    fontWeight: '500',
  },
} as const;

export type TextVariant = keyof typeof textStyles;

export const typography = {
  fontFamily,
  fontSize,
  lineHeight,
  letterSpacing,
  textStyles,
} as const;

export type Typography = typeof typography;
