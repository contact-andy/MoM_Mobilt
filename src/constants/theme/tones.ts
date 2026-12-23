import { brand, semantic, surface, text as textColors } from './colors';

/**
 * Tone palette: the three roles every semantic tone exposes.
 *
 * - `base`  — icons, dots and graphical indicators
 * - `soft`  — tinted background behind a badge, chip or state block
 * - `text`  — readable text on `soft` and on white (≥ 4.5 : 1)
 *
 * Components must read tone colours from here, never from literals.
 */
export interface TonePalette {
  readonly base: string;
  readonly soft: string;
  readonly text: string;
  /** Icon glyph drawn on `soft` (≥ 3 : 1 for non-text, ≥ 4.5 : 1 where it carries meaning). */
  readonly glyph: string;
}

export const tonePalettes = {
  success: {
    base: semantic.success,
    soft: semantic.successSoft,
    text: semantic.successText,
    glyph: semantic.successText,
  },
  warning: {
    base: semantic.warning,
    soft: semantic.warningSoft,
    text: semantic.warningText,
    glyph: semantic.warningText,
  },
  danger: {
    base: semantic.danger,
    soft: semantic.dangerSoft,
    text: semantic.dangerText,
    glyph: semantic.dangerText,
  },
  info: {
    base: semantic.info,
    soft: semantic.infoSoft,
    text: semantic.infoText,
    glyph: semantic.infoText,
  },
  neutral: {
    base: semantic.neutral,
    soft: semantic.neutralSoft,
    text: semantic.neutralText,
    glyph: semantic.neutralText,
  },
  /** Gold glyphs use `goldDeep` on `goldSoft`, as specified by decision D1. */
  gold: { base: brand.gold, soft: brand.goldSoft, text: brand.goldInk, glyph: brand.goldDeep },
} as const satisfies Record<string, TonePalette>;

/** Surface colours used by components that sit on or under a card. */
export const surfaceColors = {
  page: surface.background,
  card: surface.surface,
  muted: surface.muted,
  sunken: surface.sunken,
  inverse: brand.navySurface,
  textOnInverse: textColors.onDark,
} as const;
