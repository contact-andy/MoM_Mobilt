/**
 * WCAG 2.1 contrast utilities.
 *
 * Pure functions with no React or React Native dependency, so they can be unit-tested
 * and used by the token contract tests.
 *
 * Thresholds (WCAG 2.1 SC 1.4.3 and 1.4.11):
 * - normal text ................ 4.5 : 1
 * - large text ................. 3 : 1   (≥ 24 px regular, or ≥ 18.66 px bold)
 * - non-text graphics / focus .. 3 : 1
 */

export type ContrastLevel = 'text' | 'largeText' | 'nonText';

const MIN_RATIO: Record<ContrastLevel, number> = {
  text: 4.5,
  largeText: 3,
  nonText: 3,
};

const HEX_PATTERN = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

export interface RgbColor {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

/**
 * Parses a `#rgb` or `#rrggbb` string. Throws for anything else, including `rgba()`,
 * because a translucent colour has no single contrast ratio without its background.
 */
export function parseHex(hex: string): RgbColor {
  if (!HEX_PATTERN.test(hex)) {
    throw new Error(`Unsupported colour for contrast calculation: "${hex}"`);
  }
  const body = hex.slice(1);
  const full =
    body.length === 3
      ? body
          .split('')
          .map((c) => c + c)
          .join('')
      : body;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function channelToLinear(value: number): number {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** WCAG relative luminance, 0 (black) to 1 (white). */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = parseHex(hex);
  return 0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b);
}

/** WCAG contrast ratio between two opaque colours, from 1 to 21. */
export function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground);
  const l2 = relativeLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** The minimum ratio required for a given level of content. */
export function minimumContrast(level: ContrastLevel): number {
  return MIN_RATIO[level];
}

/** True when the pair meets the threshold for the given level. */
export function meetsContrast(
  foreground: string,
  background: string,
  level: ContrastLevel,
): boolean {
  return contrastRatio(foreground, background) >= MIN_RATIO[level];
}
