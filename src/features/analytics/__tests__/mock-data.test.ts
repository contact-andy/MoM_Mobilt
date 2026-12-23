import { MOCK_LICENCES } from '@/features/licences/mock';
import { isOnTimeReport, MOCK_REPORTS } from '@/features/reports/mock';
import {
  CHRONOLOGICAL_PERIODS,
  MOCK_TRANSACTIONS,
  REVENUE_CATEGORIES,
} from '@/features/revenue/mock';

import {
  DEFAULT_ANALYTICS_PERIOD,
  DEFAULT_ANALYTICS_SCOPE,
  buildAnalyticsSnapshot,
  percentChange,
  regionForScope,
  shareOf,
} from '../mock';

const snapshot = buildAnalyticsSnapshot({
  period: DEFAULT_ANALYTICS_PERIOD,
  scope: DEFAULT_ANALYTICS_SCOPE,
});

const metric = (id: string) => snapshot.metrics.find((item) => item.id === id);

const paidFor = (period: string, region: string | null) =>
  MOCK_TRANSACTIONS.filter(
    (t) => t.period === period && t.status === 'Paid' && (region === null || t.region === region),
  ).reduce((sum, t) => sum + t.amount, 0);

const outstandingFor = (period: string, region: string | null) =>
  MOCK_TRANSACTIONS.filter(
    (t) =>
      t.period === period && t.status === 'Outstanding' && (region === null || t.region === region),
  ).reduce((sum, t) => sum + t.amount, 0);

describe('analytics helpers', () => {
  it('computes percentage change and shares with safe zero baselines', () => {
    expect(percentChange(120, 100)).toBeCloseTo(20, 10);
    expect(percentChange(80, 100)).toBeCloseTo(-20, 10);
    expect(percentChange(10, null)).toBeNull();
    expect(percentChange(10, 0)).toBeNull();
    expect(shareOf(25, 100)).toBe(25);
    expect(shareOf(1, 0)).toBe(0);
  });

  it('maps dashboard scopes to fixture regions', () => {
    expect(regionForScope('national')).toBeNull();
    expect(regionForScope('oromia')).toBe('Oromia');
    expect(regionForScope('amhara')).toBe('Amhara');
    expect(regionForScope('tigray')).toBe('Tigray');
  });
});

describe('analytics snapshot reconciliation', () => {
  it('derives KPI metrics from the existing fixtures', () => {
    const active = MOCK_LICENCES.filter((l) => l.status === 'Active').length;
    const collected = paidFor(DEFAULT_ANALYTICS_PERIOD, null);
    const outstanding = outstandingFor(DEFAULT_ANALYTICS_PERIOD, null);
    const onTime = MOCK_REPORTS.filter(isOnTimeReport).length;

    expect(metric('licences')?.value).toBe(MOCK_LICENCES.length);
    expect(metric('active-rate')?.value).toBeCloseTo((active / MOCK_LICENCES.length) * 100, 10);
    expect(metric('revenue')?.value).toBe(collected);
    expect(metric('collection-rate')?.value).toBeCloseTo(
      (collected / (collected + outstanding)) * 100,
      10,
    );
    expect(metric('compliance-rate')?.value).toBeCloseTo((onTime / MOCK_REPORTS.length) * 100, 10);
    expect(metric('overdue')?.value).toBe(
      MOCK_REPORTS.filter((r) => r.status === 'Overdue' && r.period === DEFAULT_ANALYTICS_PERIOD)
        .length,
    );
  });

  it('reconciles licence distribution and type mix with the licence count', () => {
    const total = snapshot.licenceDistribution.reduce((sum, slice) => sum + slice.count, 0);
    expect(total).toBe(MOCK_LICENCES.length);
    expect(snapshot.licenceTypeDistribution.reduce((sum, slice) => sum + slice.count, 0)).toBe(
      MOCK_LICENCES.length,
    );
    for (const slice of snapshot.licenceDistribution) {
      expect(slice.count).toBe(MOCK_LICENCES.filter((l) => l.status === slice.status).length);
      expect(slice.share).toBeCloseTo((slice.count / MOCK_LICENCES.length) * 100, 10);
    }
    expect(snapshot.licenceDistribution.reduce((sum, slice) => sum + slice.share, 0)).toBeCloseTo(
      100,
      10,
    );
  });

  it('reconciles every revenue breakdown with collected revenue', () => {
    const collected = metric('revenue')?.value ?? 0;
    for (const breakdown of [
      snapshot.revenueByCategory,
      snapshot.revenueByRegion,
      snapshot.revenueByMineral,
    ]) {
      expect(breakdown.reduce((sum, item) => sum + item.amount, 0)).toBe(collected);
      expect(breakdown.reduce((sum, item) => sum + item.share, 0)).toBeCloseTo(100, 10);
      for (const item of breakdown) {
        expect(item.share).toBeCloseTo((item.amount / collected) * 100, 10);
      }
    }
    const categoryLabels = new Set(REVENUE_CATEGORIES.map((c) => c.label));
    for (const item of snapshot.revenueByCategory) {
      expect(categoryLabels.has(item.name)).toBe(true);
    }
  });

  it('reconciles the revenue trend with all illustrative transactions', () => {
    expect(snapshot.revenueTrend.map((p) => p.period)).toEqual([...CHRONOLOGICAL_PERIODS]);
    expect(snapshot.revenueTrend.reduce((sum, p) => sum + p.collected, 0)).toBe(
      MOCK_TRANSACTIONS.filter((t) => t.status === 'Paid').reduce((sum, t) => sum + t.amount, 0),
    );
    expect(snapshot.revenueTrend.reduce((sum, p) => sum + p.outstanding, 0)).toBe(
      MOCK_TRANSACTIONS.filter((t) => t.status === 'Outstanding').reduce(
        (sum, t) => sum + t.amount,
        0,
      ),
    );
    for (const point of snapshot.revenueTrend) {
      const billed = point.collected + point.outstanding;
      expect(point.collectionRate).toBeCloseTo(
        billed === 0 ? 0 : (point.collected / billed) * 100,
        10,
      );
    }
  });

  it('reconciles the compliance trend with the report fixtures', () => {
    expect(snapshot.complianceTrend.reduce((sum, p) => sum + p.total, 0)).toBe(MOCK_REPORTS.length);
    for (const point of snapshot.complianceTrend) {
      const rows = MOCK_REPORTS.filter((r) => r.period === point.period);
      expect(point.total).toBe(rows.length);
      expect(point.submitted).toBe(rows.filter((r) => r.submissionDate).length);
      expect(point.approved).toBe(rows.filter((r) => r.status === 'Approved').length);
      expect(point.overdue).toBe(rows.filter((r) => r.status === 'Overdue').length);
      expect(point.complianceRate).toBeCloseTo(
        rows.length === 0 ? 0 : (rows.filter(isOnTimeReport).length / rows.length) * 100,
        10,
      );
    }
  });

  it('reconciles regional performance rows with licences and reports', () => {
    expect(snapshot.regionalPerformance.reduce((sum, row) => sum + row.licences, 0)).toBe(
      MOCK_LICENCES.length,
    );
    expect(snapshot.regionalPerformance.reduce((sum, row) => sum + row.reports, 0)).toBe(
      MOCK_REPORTS.length,
    );
    for (const row of snapshot.regionalPerformance) {
      const reports = MOCK_REPORTS.filter((r) => r.region === row.region);
      expect(row.activeLicences).toBeLessThanOrEqual(row.licences);
      expect(row.collected).toBe(paidFor(DEFAULT_ANALYTICS_PERIOD, row.region));
      expect(row.compliantReports).toBe(reports.filter(isOnTimeReport).length);
      expect(row.complianceRate).toBeCloseTo(
        reports.length === 0 ? 0 : (row.compliantReports / reports.length) * 100,
        10,
      );
    }
  });

  it('compares with the previous chronological period and stops at the earliest', () => {
    const earliest = buildAnalyticsSnapshot({ period: 'q4-2025', scope: 'national' });
    expect(earliest.comparison).toEqual([]);
    expect(earliest.comparisonLabel).toMatch(/earlier/i);

    const revenueRow = snapshot.comparison.find((row) => row.id === 'revenue');
    const current = paidFor(DEFAULT_ANALYTICS_PERIOD, null);
    const previous = paidFor('q2-2026', null);
    expect(revenueRow?.current).toBe(current);
    expect(revenueRow?.previous).toBe(previous);
    expect(revenueRow?.deltaPercent).toBe(percentChange(current, previous));
  });

  it('restricts regional figures to the selected scope', () => {
    const tigray = buildAnalyticsSnapshot({ period: DEFAULT_ANALYTICS_PERIOD, scope: 'tigray' });
    expect(tigray.regionalPerformance.map((row) => row.region)).toEqual(['Tigray']);
    expect(tigray.metrics.find((m) => m.id === 'licences')?.value).toBe(
      MOCK_LICENCES.filter((l) => l.region === 'Tigray').length,
    );
    expect(tigray.metrics.find((m) => m.id === 'revenue')?.value).toBe(
      paidFor(DEFAULT_ANALYTICS_PERIOD, 'Tigray'),
    );
  });

  it('labels the dataset as illustrative', () => {
    expect(snapshot.dataNotice).toMatch(/illustrative/i);
    expect(snapshot.dataNotice).toMatch(/not official/i);
  });
});
