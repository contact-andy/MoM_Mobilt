import {
  DEFAULT_PERIOD,
  DEFAULT_SCOPE,
  PERIOD_OPTIONS,
  SCOPE_OPTIONS,
  getDashboardSnapshot,
} from '../mock';

describe('dashboard mock data', () => {
  it('exposes the default period and scope options', () => {
    expect(DEFAULT_PERIOD).toBe('q1-2026');
    expect(DEFAULT_SCOPE).toBe('national');
    expect(PERIOD_OPTIONS.length).toBeGreaterThanOrEqual(2);
    expect(SCOPE_OPTIONS.map((s) => s.value)).toContain('national');
  });

  it('keeps licence status totals consistent with their slices for every period/scope', () => {
    for (const period of PERIOD_OPTIONS) {
      for (const scope of SCOPE_OPTIONS) {
        const snapshot = getDashboardSnapshot(period.value, scope.value);
        const sum = snapshot.licences.slices.reduce((acc, s) => acc + s.count, 0);
        expect(sum).toBe(snapshot.licences.total);
        expect(snapshot.licences.total).toBeGreaterThan(0);
        for (const slice of snapshot.licences.slices) {
          expect(slice.count).toBeGreaterThanOrEqual(0);
        }
      }
    }
  });

  it('keeps revenue totals consistent with category amounts for every period/scope', () => {
    for (const period of PERIOD_OPTIONS) {
      for (const scope of SCOPE_OPTIONS) {
        const snapshot = getDashboardSnapshot(period.value, scope.value);
        const sum = snapshot.revenue.categories.reduce((acc, c) => acc + c.amount, 0);
        expect(sum).toBe(snapshot.revenue.total);
        expect(snapshot.revenue.total).toBeGreaterThan(0);
      }
    }
  });

  it('keeps report status totals consistent with their slices for every period/scope', () => {
    for (const period of PERIOD_OPTIONS) {
      for (const scope of SCOPE_OPTIONS) {
        const snapshot = getDashboardSnapshot(period.value, scope.value);
        const sum = snapshot.reports.slices.reduce((acc, s) => acc + s.count, 0);
        expect(sum).toBe(snapshot.reports.total);
        expect(snapshot.reports.total).toBeGreaterThan(0);
      }
    }
  });

  it('reconciles regional sums and the final trend point with the headline totals', () => {
    for (const period of PERIOD_OPTIONS) {
      for (const scope of SCOPE_OPTIONS) {
        const snapshot = getDashboardSnapshot(period.value, scope.value);
        expect(snapshot.regional.reduce((sum, r) => sum + r.licences, 0)).toBe(
          snapshot.licences.total,
        );
        expect(snapshot.regional.reduce((sum, r) => sum + r.revenue, 0)).toBe(
          snapshot.revenue.total,
        );
        const last = snapshot.trend[snapshot.trend.length - 1];
        expect(last?.licences).toBe(snapshot.licences.total);
        expect(last?.revenue).toBe(snapshot.revenue.total);
        expect(last?.reports).toBe(snapshot.reports.total);
      }
    }
  });

  it('produces six trend points with non-negative values', () => {
    const snapshot = getDashboardSnapshot('q1-2026', 'national');
    expect(snapshot.trend).toHaveLength(6);
    for (const point of snapshot.trend) {
      expect(point.licences).toBeGreaterThan(0);
      expect(point.revenue).toBeGreaterThan(0);
      expect(point.reports).toBeGreaterThan(0);
    }
  });

  it('scopes reduce counts relative to national for the same period', () => {
    const national = getDashboardSnapshot('q1-2026', 'national');
    const oromia = getDashboardSnapshot('q1-2026', 'oromia');
    expect(oromia.licences.total).toBeLessThan(national.licences.total);
    expect(oromia.revenue.total).toBeLessThan(national.revenue.total);
    expect(oromia.reports.total).toBeLessThan(national.reports.total);
  });

  it('includes the report-status categories required by the Q1 decision', () => {
    const snapshot = getDashboardSnapshot('q1-2026', 'national');
    expect(snapshot.reports.slices.map((s) => s.key)).toEqual([
      'due',
      'submitted',
      'inReview',
      'approved',
      'overdue',
    ]);
  });

  it('uses Licence/Report trend series (no Applications)', () => {
    const snapshot = getDashboardSnapshot('q1-2026', 'national');
    const keys = Object.keys(snapshot.trend[0] ?? {});
    expect(keys).toEqual(['label', 'licences', 'revenue', 'reports']);
    expect(keys).not.toContain('applications');
  });
});
