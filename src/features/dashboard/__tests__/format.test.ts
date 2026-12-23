import { formatCount, formatDeltaPercent, formatEtb, formatPercent } from '../format';

describe('dashboard format helpers', () => {
  it('formats ETB amounts compactly', () => {
    expect(formatEtb(2_480_000_000)).toBe('ETB 2.5B');
    expect(formatEtb(620_000_000)).toBe('ETB 620M');
    expect(formatEtb(850_000)).toBe('ETB 850,000');
  });

  it('formats counts and percents', () => {
    expect(formatCount(4286)).toBe('4,286');
    expect(formatDeltaPercent(8.64)).toBe('+8.6%');
    expect(formatDeltaPercent(-2.1)).toBe('-2.1%');
    expect(formatPercent(25, 200)).toBe('12.5%');
    expect(formatPercent(1, 0)).toBe('0.0%');
  });
});
