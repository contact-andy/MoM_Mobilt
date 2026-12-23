import { toRoutePath } from '../navigation';

describe('toRoutePath', () => {
  it('resolves a tab group index to the root path', () => {
    expect(toRoutePath('/(tabs)')).toBe('/');
    expect(toRoutePath('/(app)/(tabs)')).toBe('/');
  });

  it('resolves a grouped path to the concrete route', () => {
    expect(toRoutePath('/(tabs)/licences')).toBe('/licences');
    expect(toRoutePath('/(app)/(tabs)/licences')).toBe('/licences');
  });

  it('leaves ungrouped paths unchanged', () => {
    expect(toRoutePath('/alerts')).toBe('/alerts');
    expect(toRoutePath('/audit-logs')).toBe('/audit-logs');
  });

  it('ignores trailing slashes', () => {
    expect(toRoutePath('/(tabs)/licences/')).toBe('/licences');
  });
});
