import type { DashboardPeriod, DashboardScope } from '@/features/dashboard';
import { getDashboardSnapshot, PERIOD_OPTIONS, SCOPE_OPTIONS } from '@/features/dashboard/mock';
import type { LicenceStatus, LicenceType } from '@/features/licences';
import { MOCK_LICENCES } from '@/features/licences/mock';
import { isOnTimeReport, MOCK_REPORTS } from '@/features/reports/mock';
import type { RevenuePeriod, RevenueTransaction } from '@/features/revenue';
import {
  CHRONOLOGICAL_PERIODS,
  MOCK_TRANSACTIONS,
  REVENUE_CATEGORIES,
} from '@/features/revenue/mock';

import type {
  AnalyticsMetric,
  AnalyticsParams,
  AnalyticsSnapshot,
  ComplianceTrendPoint,
  CountTrendPoint,
  LicenceDistributionSlice,
  LicenceTypeSlice,
  NamedShare,
  PeriodComparisonRow,
  RegionalPerformanceRow,
  RevenueTrendPoint,
} from './types';

/**
 * Illustrative analytics aggregation.
 *
 * Every figure is derived from the existing local fixtures (licences, revenue
 * transactions and reports) so the analytics module never duplicates or
 * fabricates business data. NOT official Ministry statistics.
 */

const SCOPE_REGIONS: Record<DashboardScope, string | null> = {
  national: null,
  oromia: 'Oromia',
  amhara: 'Amhara',
  tigray: 'Tigray',
};

const LICENCE_STATUS_TONES: Record<LicenceStatus, AnalyticsMetric['tone']> = {
  Active: 'success',
  Expired: 'danger',
  Suspended: 'warning',
};

/** Region name for a dashboard scope, or `null` for the national view. */
export function regionForScope(scope: DashboardScope): string | null {
  return SCOPE_REGIONS[scope];
}

/** Percentage change; `null` when there is no positive baseline. */
export function percentChange(current: number, previous: number | null): number | null {
  if (previous === null || previous <= 0) return null;
  return ((current - previous) / previous) * 100;
}

/** Share of a total as a percentage (0 when the total is empty). */
export function shareOf(amount: number, total: number): number {
  return total === 0 ? 0 : (amount / total) * 100;
}

function periodLabel(period: RevenuePeriod): string {
  return PERIOD_OPTIONS.find((option) => option.value === period)?.label ?? period;
}

function scopeLabel(scope: DashboardScope): string {
  return SCOPE_OPTIONS.find((option) => option.value === scope)?.label ?? 'All regions';
}

function collectedOf(transactions: readonly RevenueTransaction[]): number {
  return transactions.filter((t) => t.status === 'Paid').reduce((sum, t) => sum + t.amount, 0);
}

function outstandingOf(transactions: readonly RevenueTransaction[]): number {
  return transactions
    .filter((t) => t.status === 'Outstanding')
    .reduce((sum, t) => sum + t.amount, 0);
}

function collectionRateOf(transactions: readonly RevenueTransaction[]): number {
  const collected = collectedOf(transactions);
  const billed = collected + outstandingOf(transactions);
  return billed === 0 ? 0 : (collected / billed) * 100;
}

function complianceRateOf(rows: readonly (typeof MOCK_REPORTS)[number][]): number {
  return rows.length === 0 ? 0 : (rows.filter(isOnTimeReport).length / rows.length) * 100;
}

function toNamedShares(
  transactions: readonly RevenueTransaction[],
  keyOf: (t: RevenueTransaction) => string,
  labelOf: (key: string) => string = (key) => key,
): NamedShare[] {
  const totals = new Map<string, number>();
  for (const transaction of transactions) {
    const key = keyOf(transaction);
    totals.set(key, (totals.get(key) ?? 0) + transaction.amount);
  }
  const total = Array.from(totals.values()).reduce((sum, amount) => sum + amount, 0);
  return Array.from(totals, ([key, amount]) => ({
    name: labelOf(key),
    amount,
    share: shareOf(amount, total),
  })).sort((a, b) => b.amount - a.amount || a.name.localeCompare(b.name));
}

/** Builds the complete analytics snapshot for a period and scope. */
export function buildAnalyticsSnapshot({ period, scope }: AnalyticsParams): AnalyticsSnapshot {
  const region = regionForScope(scope);
  const dashboard = getDashboardSnapshot(period, scope);

  const licences = region ? MOCK_LICENCES.filter((l) => l.region === region) : MOCK_LICENCES;
  const reports = region ? MOCK_REPORTS.filter((r) => r.region === region) : MOCK_REPORTS;
  const transactions = region
    ? MOCK_TRANSACTIONS.filter((t) => t.region === region)
    : MOCK_TRANSACTIONS;

  const periodTransactions = transactions.filter((t) => t.period === period);
  const collected = collectedOf(periodTransactions);
  const collectionRate = collectionRateOf(periodTransactions);
  const complianceRate = complianceRateOf(reports);
  const activeLicences = licences.filter((l) => l.status === 'Active').length;
  const activeRate = licences.length === 0 ? 0 : (activeLicences / licences.length) * 100;
  const overdueReports = reports.filter(
    (r) => r.status === 'Overdue' && r.period === period,
  ).length;

  const periodIndex = CHRONOLOGICAL_PERIODS.indexOf(period);
  const previousPeriod = periodIndex > 0 ? CHRONOLOGICAL_PERIODS[periodIndex - 1] : null;
  const previousTransactions = previousPeriod
    ? transactions.filter((t) => t.period === previousPeriod)
    : [];
  const previousCollected = previousPeriod ? collectedOf(previousTransactions) : null;
  const previousCompliance = previousPeriod
    ? complianceRateOf(reports.filter((r) => r.period === previousPeriod))
    : null;
  const currentCompliance = complianceRateOf(reports.filter((r) => r.period === period));
  const submittedIn = (rows: typeof reports) => rows.filter((r) => r.submissionDate).length;
  const previousSubmitted = previousPeriod
    ? submittedIn(reports.filter((r) => r.period === previousPeriod))
    : null;
  const currentSubmitted = submittedIn(reports.filter((r) => r.period === period));

  const metrics: AnalyticsMetric[] = [
    {
      id: 'licences',
      label: 'Licences',
      value: licences.length,
      unit: 'count',
      caption: `${scopeLabel(scope)} · all monitored licences`,
      deltaPercent: null,
      icon: 'document-text-outline',
      tone: 'gold',
    },
    {
      id: 'active-rate',
      label: 'Active licences',
      value: activeRate,
      unit: 'percent',
      caption: `${activeLicences} of ${licences.length} licences active`,
      deltaPercent: null,
      icon: 'checkmark-circle-outline',
      tone: 'success',
    },
    {
      id: 'revenue',
      label: 'Collected revenue',
      value: collected,
      unit: 'etb',
      caption: `${periodLabel(period)} · ETB`,
      deltaPercent: percentChange(collected, previousCollected),
      icon: 'cash-outline',
      tone: 'gold',
    },
    {
      id: 'collection-rate',
      label: 'Collection rate',
      value: collectionRate,
      unit: 'percent',
      caption: 'Collected ÷ (collected + outstanding)',
      deltaPercent: null,
      icon: 'trending-up-outline',
      tone: 'info',
    },
    {
      id: 'compliance-rate',
      label: 'Report compliance',
      value: complianceRate,
      unit: 'percent',
      caption: 'On-time submissions ÷ all reports in scope',
      deltaPercent: percentChange(currentCompliance, previousCompliance),
      icon: 'clipboard-outline',
      tone: 'success',
    },
    {
      id: 'overdue',
      label: 'Overdue reports',
      value: overdueReports,
      unit: 'count',
      caption: `${periodLabel(period)} · awaiting submission`,
      deltaPercent: null,
      icon: 'alert-circle-outline',
      tone: 'warning',
    },
  ];

  const comparison: PeriodComparisonRow[] = previousPeriod
    ? [
        {
          id: 'revenue',
          label: 'Collected revenue',
          current: collected,
          previous: previousCollected ?? 0,
          unit: 'etb',
          deltaPercent: percentChange(collected, previousCollected),
        },
        {
          id: 'compliance',
          label: 'Compliance rate',
          current: currentCompliance,
          previous: previousCompliance ?? 0,
          unit: 'percent',
          deltaPercent: percentChange(currentCompliance, previousCompliance),
        },
        {
          id: 'submitted',
          label: 'Reports submitted',
          current: currentSubmitted,
          previous: previousSubmitted ?? 0,
          unit: 'count',
          deltaPercent: percentChange(currentSubmitted, previousSubmitted),
        },
      ]
    : [];

  const licenceDistribution: LicenceDistributionSlice[] = (
    ['Active', 'Expired', 'Suspended'] as const
  ).map((status) => {
    const count = licences.filter((l) => l.status === status).length;
    return {
      status,
      count,
      share: shareOf(count, licences.length),
      tone: LICENCE_STATUS_TONES[status],
    };
  });

  const licenceTypeDistribution: LicenceTypeSlice[] = (
    ['Mining Lease', 'Exploration Licence', 'Small-Scale Mining Licence'] as LicenceType[]
  ).map((type) => ({
    type,
    count: licences.filter((l) => l.type === type).length,
  }));

  const licenceTrend: CountTrendPoint[] = dashboard.trend.map((point) => ({
    label: point.label,
    value: point.licences,
  }));

  const revenueTrend: RevenueTrendPoint[] = CHRONOLOGICAL_PERIODS.map((value) => {
    const rows = transactions.filter((t) => t.period === value);
    return {
      period: value,
      label: periodLabel(value),
      collected: collectedOf(rows),
      outstanding: outstandingOf(rows),
      collectionRate: collectionRateOf(rows),
    };
  });

  const complianceTrend: ComplianceTrendPoint[] = CHRONOLOGICAL_PERIODS.map((value) => {
    const rows = reports.filter((r) => r.period === value);
    return {
      period: value,
      label: periodLabel(value),
      total: rows.length,
      submitted: rows.filter((r) => r.submissionDate).length,
      approved: rows.filter((r) => r.status === 'Approved').length,
      overdue: rows.filter((r) => r.status === 'Overdue').length,
      complianceRate: complianceRateOf(rows),
    };
  }).filter((point) => point.total > 0);

  const regions = Array.from(new Set(MOCK_LICENCES.map((l) => l.region))).sort();
  const regionalPerformance: RegionalPerformanceRow[] = regions
    .filter((name) => region === null || name === region)
    .map((name) => {
      const regionLicences = MOCK_LICENCES.filter((l) => l.region === name);
      const regionReports = MOCK_REPORTS.filter((r) => r.region === name);
      const regionCollected = collectedOf(
        MOCK_TRANSACTIONS.filter((t) => t.region === name && t.period === period),
      );
      return {
        region: name,
        licences: regionLicences.length,
        activeLicences: regionLicences.filter((l) => l.status === 'Active').length,
        collected: regionCollected,
        reports: regionReports.length,
        compliantReports: regionReports.filter(isOnTimeReport).length,
        complianceRate: complianceRateOf(regionReports),
      };
    });

  const paidInPeriod = periodTransactions.filter((t) => t.status === 'Paid');
  const categoryLabels = new Map(REVENUE_CATEGORIES.map((c) => [c.key as string, c.label]));

  return {
    period,
    scope,
    periodLabel: periodLabel(period),
    scopeLabel: scopeLabel(scope),
    asOfLabel: dashboard.asOfLabel,
    metrics,
    comparison,
    comparisonLabel: previousPeriod
      ? `Compared with ${periodLabel(previousPeriod)}`
      : 'No earlier illustrative period to compare',
    licenceDistribution,
    licenceTypeDistribution,
    licenceTrend,
    revenueTrend,
    revenueByRegion: toNamedShares(paidInPeriod, (t) => t.region),
    revenueByCategory: toNamedShares(
      paidInPeriod,
      (t) => t.category,
      (key) => categoryLabels.get(key) ?? key,
    ),
    revenueByMineral: toNamedShares(paidInPeriod, (t) => t.mineral),
    complianceTrend,
    regionalPerformance,
    dataNotice:
      'Illustrative dataset derived from local mock fixtures. Not official Ministry statistics.',
  };
}

/** Default analytics selection, matching the dashboard defaults. */
export const DEFAULT_ANALYTICS_PERIOD: DashboardPeriod = 'q3-2026';
export const DEFAULT_ANALYTICS_SCOPE: DashboardScope = 'national';
