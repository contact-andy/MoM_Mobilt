import {
  contrastRatio,
  meetsContrast,
  minimumContrast,
  parseHex,
  relativeLuminance,
} from '../contrast';

describe('parseHex', () => {
  it('parses six-digit and three-digit hex values', () => {
    expect(parseHex('#C59620')).toEqual({ r: 197, g: 150, b: 32 });
    expect(parseHex('#fff')).toEqual({ r: 255, g: 255, b: 255 });
  });

  it('rejects colour functions and malformed values', () => {
    expect(() => parseHex('rgba(0, 0, 0, 0.5)')).toThrow(/Unsupported colour/);
    expect(() => parseHex('#12345')).toThrow(/Unsupported colour/);
    expect(() => parseHex('transparent')).toThrow(/Unsupported colour/);
  });
});

describe('relativeLuminance and contrastRatio', () => {
  it('returns 0 for black and 1 for white', () => {
    expect(relativeLuminance('#000000')).toBeCloseTo(0, 6);
    expect(relativeLuminance('#FFFFFF')).toBeCloseTo(1, 6);
  });

  it('returns the maximum 21:1 for black on white, in either order', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
  });

  it('returns 1:1 for identical colours', () => {
    expect(contrastRatio('#071A33', '#071A33')).toBeCloseTo(1, 6);
  });

  it('matches the measured value for brand gold on white (2.71 : 1)', () => {
    expect(contrastRatio('#C59620', '#FFFFFF')).toBeCloseTo(2.71, 2);
  });
});

describe('thresholds', () => {
  it('exposes the WCAG 2.1 minimums for text, large text and non-text content', () => {
    expect(minimumContrast('text')).toBe(4.5);
    expect(minimumContrast('largeText')).toBe(3);
    expect(minimumContrast('nonText')).toBe(3);
  });

  it('applies the threshold for the requested level', () => {
    expect(meetsContrast('#C59620', '#FFFFFF', 'text')).toBe(false);
    expect(meetsContrast('#C59620', '#FFFFFF', 'nonText')).toBe(false);
    expect(meetsContrast('#8A6410', '#FFFFFF', 'text')).toBe(true);
    expect(meetsContrast('#64748B', '#FFFFFF', 'largeText')).toBe(true);
  });
});
