import { MOCK_LICENCES } from '@/features/licences';

import {
  DEFAULT_REPORT_FILTERS,
  MOCK_REPORTS,
  REPORT_DEADLINE_RULES,
  REPORT_STATUSES,
  filterReports,
  getComplianceSnapshot,
  getReportByReference,
  isOnTimeReport,
} from '../mock';

describe('report fixture consistency', () => {
  it('uses unique references and consistent licence references', () => {
    expect(new Set(MOCK_REPORTS.map((r) => r.reference)).size).toBe(MOCK_REPORTS.length);
    for (const report of MOCK_REPORTS) {
      const licence = MOCK_LICENCES.find((item) => item.id === report.licenceId);
      expect(licence).toBeDefined();
      expect(report.licenceNumber).toBe(licence?.licenceNumber);
      expect(report.licenceHolder).toBe(licence?.holder);
      expect(report.region).toBe(licence?.region);
      expect(report.licenceType).toBe(licence?.type);
      expect(report.deadlineRule).toBe(REPORT_DEADLINE_RULES[report.reportType]);
    }
  });

  it('models submission dates and compliance observations consistently', () => {
    for (const report of MOCK_REPORTS) {
      const unsubmitted = report.status === 'Due' || report.status === 'Overdue';
      expect(report.submissionDate === undefined).toBe(unsubmitted);
      if (report.submissionDate) {
        expect(report.submissionDate <= report.dueDate).toBe(true);
      }
      if (report.complianceObservation) {
        expect(report.complianceObservation).toMatch(/illustrative/i);
      }
    }
  });
});

describe('compliance calculations', () => {
  it('reconciles status counts with the total number of reports', () => {
    const snapshot = getComplianceSnapshot();
    const sum = REPORT_STATUSES.reduce((total, status) => total + snapshot.statusCounts[status], 0);
    expect(sum).toBe(snapshot.total);
    expect(snapshot.statusDistribution.reduce((total, slice) => total + slice.count, 0)).toBe(
      snapshot.total,
    );
    expect(new Set(REPORT_STATUSES).size).toBe(6);
  });

  it('defines on-time compliance as submitted/in review/approved on or before due date', () => {
    const snapshot = getComplianceSnapshot();
    const expectedOnTime = MOCK_REPORTS.filter(isOnTimeReport).length;
    expect(expectedOnTime).toBe(
      snapshot.statusCounts.Submitted +
        snapshot.statusCounts['In Review'] +
        snapshot.statusCounts.Approved,
    );
    expect(snapshot.onTimeCount).toBe(expectedOnTime);
    expect(snapshot.complianceRate).toBeCloseTo((expectedOnTime / snapshot.total) * 100, 6);
    expect(snapshot.overdueReports.map((r) => r.reference)).toEqual(
      MOCK_REPORTS.filter((r) => r.status === 'Overdue').map((r) => r.reference),
    );
    expect(snapshot.overdueCount).toBe(snapshot.statusCounts.Overdue);
  });

  it('reconciles regional and trend aggregates with the overall compliance snapshot', () => {
    const snapshot = getComplianceSnapshot();
    expect(snapshot.regional.reduce((total, row) => total + row.total, 0)).toBe(snapshot.total);
    expect(snapshot.regional.reduce((total, row) => total + row.onTime, 0)).toBe(
      snapshot.onTimeCount,
    );
    expect(snapshot.regional.reduce((total, row) => total + row.overdue, 0)).toBe(
      snapshot.overdueCount,
    );
    expect(snapshot.trend.reduce((total, point) => total + point.total, 0)).toBe(snapshot.total);
    expect(snapshot.trend.reduce((total, point) => total + point.onTime, 0)).toBe(
      snapshot.onTimeCount,
    );
    expect(snapshot.trend.reduce((total, point) => total + point.overdue, 0)).toBe(
      snapshot.overdueCount,
    );
    for (const row of snapshot.regional) {
      expect(row.complianceRate).toBeCloseTo((row.onTime / row.total) * 100, 6);
    }
    for (const point of snapshot.trend) {
      expect(point.complianceRate).toBeCloseTo((point.onTime / point.total) * 100, 6);
    }
  });

  it('handles an empty report dataset without dividing by zero', () => {
    const empty = getComplianceSnapshot([]);
    expect(empty.total).toBe(0);
    expect(empty.complianceRate).toBe(0);
    expect(empty.regional).toEqual([]);
    expect(empty.trend).toEqual([]);
  });
});

describe('report filtering', () => {
  it('matches default filters and searches references, licence numbers and holders', () => {
    expect(filterReports(MOCK_REPORTS, DEFAULT_REPORT_FILTERS)).toHaveLength(MOCK_REPORTS.length);
    expect(
      filterReports(MOCK_REPORTS, { ...DEFAULT_REPORT_FILTERS, search: 'RPT-2026-0401' }),
    ).toHaveLength(1);
    expect(
      filterReports(MOCK_REPORTS, { ...DEFAULT_REPORT_FILTERS, search: 'Abyssinia' }),
    ).toHaveLength(4);
    expect(
      filterReports(MOCK_REPORTS, { ...DEFAULT_REPORT_FILTERS, search: 'ML-ET-2021-0142' }),
    ).toHaveLength(4);
  });

  it('combines status, type, region and period filters', () => {
    const results = filterReports(MOCK_REPORTS, {
      search: '',
      status: 'Overdue',
      reportType: 'Quarterly Progress Report',
      region: 'Tigray',
      period: 'q4-2025',
    });
    expect(results.map((r) => r.reference)).toEqual(['RPT-2025-0103']);
  });

  it('resolves a report by reference', () => {
    expect(getReportByReference('RPT-2026-0401')?.status).toBe('Due');
    expect(getReportByReference('missing')).toBeUndefined();
  });
});
