import { MOCK_LICENCES } from '@/features/licences';
import { getComplianceSnapshot } from '@/features/reports';
import { MOCK_TRANSACTIONS } from '@/features/revenue';

import {
  ALERT_CATEGORIES,
  ALERT_DATE_FILTERS,
  ALERT_PRIORITIES,
  DEFAULT_ALERT_FILTERS,
  DEFAULT_ALERT_COUNTS,
  MOCK_ALERTS,
  filterAlerts,
  getAlertById,
  getAlertDateBucket,
  getAlertSummary,
} from '../mock';

describe('alert fixture consistency', () => {
  it('uses unique IDs and illustrative descriptions', () => {
    expect(new Set(MOCK_ALERTS.map((a) => a.id)).size).toBe(MOCK_ALERTS.length);
    for (const alert of MOCK_ALERTS) {
      expect(alert.fullDescription).toMatch(/illustrative/i);
      expect(alert.shortDescription.length).toBeGreaterThan(0);
      expect(ALERT_CATEGORIES).toContain(alert.category);
      expect(ALERT_PRIORITIES.map((p) => p.priority)).toContain(alert.priority);
    }
  });

  it('derives alerts only from existing licence, report and revenue fixtures', () => {
    const overdues = getComplianceSnapshot().overdueReports.map((r) => r.reference);
    const rejected = getComplianceSnapshot()
      .reports.filter((r) => r.status === 'Rejected')
      .map((r) => r.reference);
    const outstanding = MOCK_TRANSACTIONS.filter((t) => t.status === 'Outstanding').map(
      (t) => t.reference,
    );

    for (const alert of MOCK_ALERTS) {
      const { relatedEntity } = alert;
      if (relatedEntity.type === 'licence') {
        const licence = MOCK_LICENCES.find((item) => item.id === relatedEntity.reference);
        expect(licence).toBeDefined();
        expect(relatedEntity.label).toBe(licence?.licenceNumber);
        expect(relatedEntity.href).toBe(`/licence/${licence?.id}`);
      } else if (relatedEntity.type === 'report') {
        expect([...overdues, ...rejected]).toContain(relatedEntity.reference);
        expect(relatedEntity.href).toBe(`/report/${relatedEntity.reference}`);
      } else if (relatedEntity.type === 'revenue') {
        expect(outstanding).toContain(relatedEntity.reference);
        expect(relatedEntity.href).toBe(`/revenue-transaction/${relatedEntity.reference}`);
      } else {
        expect(relatedEntity.reference).toBeUndefined();
        expect(relatedEntity.href).toBeUndefined();
      }
    }
  });
});

describe('alert aggregation', () => {
  it('reconciles total, unread, critical, category and priority counts', () => {
    const summary = getAlertSummary(MOCK_ALERTS);
    expect(summary.total).toBe(MOCK_ALERTS.length);
    expect(summary.unread).toBe(MOCK_ALERTS.filter((a) => !a.isRead).length);
    expect(summary.read + summary.unread).toBe(summary.total);
    expect(summary.critical).toBe(MOCK_ALERTS.filter((a) => a.priority === 'Critical').length);
    expect(Object.values(summary.byCategory).reduce((sum, n) => sum + n, 0)).toBe(summary.total);
    expect(Object.values(summary.byPriority).reduce((sum, n) => sum + n, 0)).toBe(summary.total);
    expect(DEFAULT_ALERT_COUNTS).toEqual({
      total: summary.total,
      unread: summary.unread,
      critical: summary.critical,
    });
  });

  it('assigns mutually exclusive date buckets that cover all alerts', () => {
    expect(ALERT_DATE_FILTERS).toEqual(['All', 'Today', 'Last 7 days', 'Older']);
    for (const bucket of ['Today', 'Last 7 days', 'Older'] as const) {
      expect(
        filterAlerts(MOCK_ALERTS, { ...DEFAULT_ALERT_FILTERS, date: bucket }).length,
      ).toBeGreaterThan(0);
    }
    expect(
      ALERT_DATE_FILTERS.slice(1)
        .map(
          (bucket) => filterAlerts(MOCK_ALERTS, { ...DEFAULT_ALERT_FILTERS, date: bucket }).length,
        )
        .reduce((sum, n) => sum + n, 0),
    ).toBe(MOCK_ALERTS.length);
    expect(getAlertDateBucket('2026-12-23T08:00:00Z')).toBe('Today');
    expect(getAlertDateBucket('2026-12-20T09:00:00Z')).toBe('Last 7 days');
    expect(getAlertDateBucket('2026-08-25T11:00:00Z')).toBe('Older');
  });
});

describe('alert filtering', () => {
  it('searches titles, descriptions and entity references', () => {
    expect(filterAlerts(MOCK_ALERTS, DEFAULT_ALERT_FILTERS)).toHaveLength(MOCK_ALERTS.length);
    const byReference = filterAlerts(MOCK_ALERTS, {
      ...DEFAULT_ALERT_FILTERS,
      search: 'RPT-2025-0103',
    });
    expect(byReference).toHaveLength(1);
    expect(byReference[0]?.category).toBe('Overdue reports');
    expect(
      filterAlerts(MOCK_ALERTS, { ...DEFAULT_ALERT_FILTERS, search: 'no-such-alert' }),
    ).toHaveLength(0);
  });

  it('combines category, priority, read state and date filters', () => {
    const results = filterAlerts(MOCK_ALERTS, {
      search: '',
      category: 'Overdue reports',
      priority: 'Critical',
      readState: 'Unread',
      date: 'Last 7 days',
    });
    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every(
        (a) =>
          a.category === 'Overdue reports' &&
          a.priority === 'Critical' &&
          !a.isRead &&
          getAlertDateBucket(a.createdAt) === 'Last 7 days',
      ),
    ).toBe(true);
  });

  it('looks up alerts by ID', () => {
    expect(getAlertById(MOCK_ALERTS, MOCK_ALERTS[0]?.id ?? '')).toBe(MOCK_ALERTS[0]);
    expect(getAlertById(MOCK_ALERTS, 'unknown')).toBeUndefined();
  });
});
