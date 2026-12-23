import { brand, border, chart, semantic, surface, text } from '@/constants/theme/colors';
import { tonePalettes } from '@/constants/theme/tones';
import { meetsContrast, type ContrastLevel } from '@/utils/contrast';

import { buttonVariantPalettes } from '../Button';

/**
 * Every foreground/background pair that a shipped component renders. These read the real
 * token and component values, so a future edit that breaks WCAG fails the build.
 *
 * Disabled controls are exempt from WCAG contrast (1.4.3), so they are not listed.
 */
interface Pair {
  readonly name: string;
  readonly foreground: string;
  readonly background: string;
  readonly level: ContrastLevel;
}

const WHITE = surface.surface;

const readableText: Pair[] = [
  {
    name: 'primary text on page',
    foreground: text.primary,
    background: surface.background,
    level: 'text',
  },
  { name: 'primary text on card', foreground: text.primary, background: WHITE, level: 'text' },
  {
    name: 'secondary text on page',
    foreground: text.secondary,
    background: surface.background,
    level: 'text',
  },
  { name: 'secondary text on card', foreground: text.secondary, background: WHITE, level: 'text' },
  {
    name: 'secondary text on muted',
    foreground: text.secondary,
    background: surface.muted,
    level: 'text',
  },
  {
    name: 'secondary text on sunken',
    foreground: text.secondary,
    background: surface.sunken,
    level: 'text',
  },
  { name: 'link (goldInk) on card', foreground: text.link, background: WHITE, level: 'text' },
  { name: 'white on navy', foreground: text.onDark, background: brand.navy, level: 'text' },
  {
    name: 'white on navy surface',
    foreground: text.onDark,
    background: brand.navySurface,
    level: 'text',
  },
];

const buttons: Pair[] = (
  Object.entries(buttonVariantPalettes) as [
    keyof typeof buttonVariantPalettes,
    (typeof buttonVariantPalettes)[keyof typeof buttonVariantPalettes],
  ][]
)
  .filter(([, palette]) => palette.background !== 'transparent')
  .map(([variant, palette]) => ({
    name: `button ${variant}`,
    foreground: palette.foreground,
    background: palette.background,
    level: 'text' as const,
  }));

const ghostButton: Pair = {
  name: 'button ghost on card',
  foreground: buttonVariantPalettes.ghost.foreground,
  background: WHITE,
  level: 'text',
};

const toneTexts: Pair[] = (
  Object.entries(tonePalettes) as [
    keyof typeof tonePalettes,
    (typeof tonePalettes)[keyof typeof tonePalettes],
  ][]
).flatMap(([tone, palette]) => [
  {
    name: `${tone} text on soft`,
    foreground: palette.text,
    background: palette.soft,
    level: 'text' as const,
  },
  {
    name: `${tone} text on card`,
    foreground: palette.text,
    background: WHITE,
    level: 'text' as const,
  },
  {
    name: `${tone} glyph on soft`,
    foreground: palette.glyph,
    background: palette.soft,
    level: 'nonText' as const,
  },
]);

const nonText: Pair[] = [
  { name: 'focus ring on card', foreground: border.focus, background: WHITE, level: 'nonText' },
  {
    name: 'input boundary on card',
    foreground: border.strong,
    background: WHITE,
    level: 'nonText',
  },
  ...chart.series.map((series, index) => ({
    name: `chart series ${index + 1} on card`,
    foreground: series,
    background: WHITE,
    level: 'nonText' as const,
  })),
  {
    name: 'progress fill on track',
    foreground: tonePalettes.gold.text,
    background: surface.sunken,
    level: 'nonText',
  },
  {
    name: 'success progress fill on track',
    foreground: tonePalettes.success.text,
    background: surface.sunken,
    level: 'nonText',
  },
  {
    name: 'status dot (success base) on soft',
    foreground: semantic.success,
    background: tonePalettes.success.soft,
    level: 'nonText',
  },
];

const ALL_PAIRS: Pair[] = [...readableText, ...buttons, ghostButton, ...toneTexts, ...nonText];

describe('contrast of shipped component token pairs', () => {
  it.each(ALL_PAIRS.map((pair) => [pair.name, pair] as const))('%s', (_name, pair) => {
    expect(meetsContrast(pair.foreground, pair.background, pair.level)).toBe(true);
  });

  it('keeps gold #C59620 out of every text pair (brand fill only)', () => {
    const textPairs = ALL_PAIRS.filter((pair) => pair.level === 'text');
    const offenders = textPairs.filter(
      (pair) => pair.foreground.toUpperCase() === brand.gold.toUpperCase(),
    );
    expect(offenders.map((pair) => pair.name)).toEqual([]);
  });
});
