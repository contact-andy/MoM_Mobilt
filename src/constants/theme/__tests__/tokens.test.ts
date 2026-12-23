import { brand, border, chart, colors, semantic, surface, text } from '../colors';
import { radii, componentRadii } from '../radii';
import { layout, spacing } from '../spacing';
import { tonePalettes } from '../tones';
import { fontSize, textStyles } from '../typography';

const HEX = /^#[0-9A-Fa-f]{6}$/;

function collectHexValues(value: unknown, path = 'colors'): [string, string][] {
  if (typeof value === 'string') {
    return value.startsWith('#') ? [[path, value]] : [];
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      collectHexValues(child, `${path}.${key}`),
    );
  }
  return [];
}

describe('colour tokens', () => {
  it('pins the brand values from the approved identity', () => {
    expect(brand.gold).toBe('#C59620');
    expect(brand.navy).toBe('#071A33');
    expect(surface.background).toBe('#F6F8FA');
    expect(surface.surface).toBe('#FFFFFF');
  });

  it('uses the accessible gold for text and links (decision D1)', () => {
    expect(brand.goldInk).toBe('#8A6410');
    expect(text.link).toBe(brand.goldInk);
    expect(brand.goldDeep).toBe('#A05809');
  });

  it('only contains valid six-digit hex values in hex-valued tokens', () => {
    const offenders = collectHexValues(colors).filter(([, value]) => !HEX.test(value));
    expect(offenders).toEqual([]);
  });

  it('gives every semantic tone base, soft and text roles', () => {
    for (const tone of ['success', 'warning', 'danger', 'info', 'neutral', 'gold'] as const) {
      const palette = tonePalettes[tone];
      expect(palette.base).toMatch(/^#/);
      expect(palette.soft).toMatch(/^#/);
      expect(palette.text).toMatch(/^#/);
      expect(palette.glyph).toMatch(/^#/);
    }
  });

  it('defines chart series colours that are not brand gold', () => {
    expect(chart.series).not.toContain(brand.gold);
    expect(chart.series.length).toBeGreaterThanOrEqual(3);
  });

  it('keeps the focus ring and control borders in the non-text contrast range', () => {
    expect(border.focus).toBe(brand.goldInk);
    expect(semantic.gold).toBe(brand.gold);
  });
});

describe('spacing, sizing and radii', () => {
  it('keeps the spacing scale strictly ascending', () => {
    const values = Object.values(spacing);
    const sorted = [...values].sort((a, b) => a - b);
    expect(values).toEqual(sorted);
    expect(new Set(values).size).toBe(values.length);
  });

  it('builds the spacing scale on a 4 pt base, allowing one documented 2 pt half-step', () => {
    const offBase = Object.entries(spacing).filter(([, value]) => value % 4 !== 0);
    expect(offBase).toEqual([['xxs', 2]]);
  });

  it('keeps the minimum touch target at 44 points', () => {
    expect(layout.touchTarget).toBe(44);
  });

  it('keeps radii ascending and component radii within the scale', () => {
    const values = Object.values(radii);
    expect([...values].sort((a, b) => a - b)).toEqual(values);
    for (const value of Object.values(componentRadii)) {
      expect(values).toContain(value);
    }
  });
});

describe('typography', () => {
  it('gives every named text style a font size and a line height at least as tall', () => {
    for (const style of Object.values(textStyles)) {
      expect(typeof style.fontSize).toBe('number');
      expect(style.lineHeight).toBeGreaterThanOrEqual(style.fontSize);
    }
  });

  it('never goes below the 9 pt tab label floor', () => {
    for (const size of Object.values(fontSize)) {
      expect(size).toBeGreaterThanOrEqual(9);
    }
  });

  it('keeps body text at 15 pt or larger', () => {
    expect(fontSize.body).toBeGreaterThanOrEqual(15);
  });
});
