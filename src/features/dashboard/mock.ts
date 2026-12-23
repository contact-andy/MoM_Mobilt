import type {
  DashboardPeriod,
  DashboardScope,
  DashboardSnapshot,
  KpiMetric,
  LicenceSummary,
  PeriodOption,
  RegionalPerformance,
  ReportSummary,
  RevenueSummary,
  ScopeOption,
  TrendPoint,
} from './types';

/**
 * Illustrative mock dashboard data.
 *
 * This is NOT real Ministry data. Totals are computed from their breakdowns so the
 * figures reconcile. The same source drives every card on the dashboard.
 */

export const PERIOD_OPTIONS: readonly PeriodOption[] = [
  { value: 'q1-2026', label: 'Q1 2026', shortLabel: 'Q1 2026' },
  { value: 'q4-2025', label: 'Q4 2025', shortLabel: 'Q4 2025' },
  { value: 'q3-2026', label: 'Q3 2026 (proj.)', shortLabel: 'Q3 2026' },
  { value: 'q2-2026', label: 'Q2 2026 (proj.)', shortLabel: 'Q2 2026' },
];

export const SCOPE_OPTIONS: readonly ScopeOption[] = [
  { value: 'national', label: 'All regions' },
  { value: 'oromia', label: 'Oromia' },
  { value: 'amhara', label: 'Amhara' },
  { value: 'tigray', label: 'Tigray' },
];

/** Scope multipliers applied to national figures to produce consistent regional views. */
const SCOPE_FACTORS: Record<DashboardScope, number> = {
  national: 1,
  oromia: 0.36,
  amhara: 0.27,
  tigray: 0.2,
};

/** Period multipliers to make period selection visibly change the data. */
const PERIOD_FACTORS: Record<DashboardPeriod, number> = {
  'q4-2025': 0.94,
  'q1-2026': 1,
  'q2-2026': 1.05,
  'q3-2026': 1.09,
};

const AS_OF: Record<DashboardPeriod, string> = {
  'q4-2025': '31 Dec 2025',
  'q1-2026': '23 Mar 2026',
  'q2-2026': '30 Jun 2026 (projected)',
  'q3-2026': '30 Sep 2026 (projected)',
};

interface NationalBase {
  readonly active: number;
  readonly expired: number;
  readonly suspended: number;
  readonly licenseFee: number;
  readonly royalties: number;
  readonly applicationFee: number;
  readonly penalty: number;
  readonly reportsDue: number;
  readonly reportsSubmitted: number;
  readonly reportsInReview: number;
  readonly reportsApproved: number;
  readonly reportsOverdue: number;
  readonly trend: readonly TrendPoint[];
  readonly regional: readonly RegionalPerformance[];
}

const BASE: Record<DashboardPeriod, NationalBase> = {
  'q4-2025': {
    active: 3210,
    expired: 402,
    suspended: 118,
    licenseFee: 1240000000,
    royalties: 980000000,
    applicationFee: 360000000,
    penalty: 180000000,
    reportsDue: 168,
    reportsSubmitted: 420,
    reportsInReview: 96,
    reportsApproved: 1210,
    reportsOverdue: 142,
    trend: [
      { label: 'Q3 24', licences: 3320, revenue: 1980000000, reports: 1640 },
      { label: 'Q4 24', licences: 3410, revenue: 2120000000, reports: 1725 },
      { label: 'Q1 25', licences: 3490, revenue: 2240000000, reports: 1790 },
      { label: 'Q2 25', licences: 3560, revenue: 2360000000, reports: 1840 },
      { label: 'Q3 25', licences: 3650, revenue: 2480000000, reports: 1910 },
      { label: 'Q4 25', licences: 3730, revenue: 2760000000, reports: 2036 },
    ],
    regional: [
      { region: 'Oromia', licences: 1340, revenue: 980000000 },
      { region: 'Amhara', licences: 980, revenue: 710000000 },
      { region: 'Tigray', licences: 740, revenue: 520000000 },
      { region: 'SNNPR', licences: 410, revenue: 310000000 },
      { region: 'Afar', licences: 260, revenue: 240000000 },
    ],
  },
  'q1-2026': {
    active: 3425,
    expired: 361,
    suspended: 128,
    licenseFee: 1480000000,
    royalties: 620000000,
    applicationFee: 220000000,
    penalty: 160000000,
    reportsDue: 142,
    reportsSubmitted: 386,
    reportsInReview: 88,
    reportsApproved: 1350,
    reportsOverdue: 118,
    trend: [
      { label: 'Q4 24', licences: 3410, revenue: 2120000000, reports: 1725 },
      { label: 'Q1 25', licences: 3490, revenue: 2240000000, reports: 1790 },
      { label: 'Q2 25', licences: 3560, revenue: 2360000000, reports: 1840 },
      { label: 'Q3 25', licences: 3650, revenue: 2480000000, reports: 1910 },
      { label: 'Q4 25', licences: 3730, revenue: 2760000000, reports: 2036 },
      { label: 'Q1 26', licences: 3914, revenue: 2480000000, reports: 2084 },
    ],
    regional: [
      { region: 'Oromia', licences: 1410, revenue: 892000000 },
      { region: 'Amhara', licences: 1055, revenue: 644000000 },
      { region: 'Tigray', licences: 790, revenue: 472000000 },
      { region: 'SNNPR', licences: 430, revenue: 285000000 },
      { region: 'Afar', licences: 229, revenue: 187000000 },
    ],
  },
  'q2-2026': {
    active: 3510,
    expired: 344,
    suspended: 121,
    licenseFee: 1540000000,
    royalties: 690000000,
    applicationFee: 235000000,
    penalty: 145000000,
    reportsDue: 136,
    reportsSubmitted: 402,
    reportsInReview: 84,
    reportsApproved: 1415,
    reportsOverdue: 103,
    trend: [
      { label: 'Q1 25', licences: 3490, revenue: 2240000000, reports: 1790 },
      { label: 'Q2 25', licences: 3560, revenue: 2360000000, reports: 1840 },
      { label: 'Q3 25', licences: 3650, revenue: 2480000000, reports: 1910 },
      { label: 'Q4 25', licences: 3730, revenue: 2760000000, reports: 2036 },
      { label: 'Q1 26', licences: 3914, revenue: 2480000000, reports: 2084 },
      { label: 'Q2 26', licences: 3975, revenue: 2610000000, reports: 2140 },
    ],
    regional: [
      { region: 'Oromia', licences: 1435, revenue: 940000000 },
      { region: 'Amhara', licences: 1075, revenue: 678000000 },
      { region: 'Tigray', licences: 805, revenue: 497000000 },
      { region: 'SNNPR', licences: 436, revenue: 301000000 },
      { region: 'Afar', licences: 224, revenue: 194000000 },
    ],
  },
  'q3-2026': {
    active: 3595,
    expired: 332,
    suspended: 115,
    licenseFee: 1610000000,
    royalties: 760000000,
    applicationFee: 248000000,
    penalty: 132000000,
    reportsDue: 128,
    reportsSubmitted: 418,
    reportsInReview: 79,
    reportsApproved: 1486,
    reportsOverdue: 94,
    trend: [
      { label: 'Q2 25', licences: 3560, revenue: 2360000000, reports: 1840 },
      { label: 'Q3 25', licences: 3650, revenue: 2480000000, reports: 1910 },
      { label: 'Q4 25', licences: 3730, revenue: 2760000000, reports: 2036 },
      { label: 'Q1 26', licences: 3914, revenue: 2480000000, reports: 2084 },
      { label: 'Q2 26', licences: 3975, revenue: 2610000000, reports: 2140 },
      { label: 'Q3 26', licences: 4042, revenue: 2750000000, reports: 2205 },
    ],
    regional: [
      { region: 'Oromia', licences: 1455, revenue: 988000000 },
      { region: 'Amhara', licences: 1092, revenue: 714000000 },
      { region: 'Tigray', licences: 818, revenue: 523000000 },
      { region: 'SNNPR', licences: 444, revenue: 318000000 },
      { region: 'Afar', licences: 233, revenue: 207000000 },
    ],
  },
};

function scaleCount(value: number, factor: number): number {
  return Math.max(0, Math.round(value * factor));
}

function scaleMoney(value: number, factor: number): number {
  // Round to nearest 100,000 ETB to keep numbers readable but consistent.
  return Math.max(0, Math.round((value * factor) / 100000) * 100000);
}

function buildLicences(
  base: NationalBase,
  scope: DashboardScope,
  period: DashboardPeriod,
): LicenceSummary {
  const scopeFactor = SCOPE_FACTORS[scope];
  const periodFactor = PERIOD_FACTORS[period];
  // Keep totals consistent by deriving from the scaled slices.
  const active = scaleCount(base.active, scopeFactor * periodFactor);
  const expired = scaleCount(base.expired, scopeFactor * (2 - periodFactor * 0.9));
  const suspended = scaleCount(base.suspended, scopeFactor * (1.05 - (periodFactor - 1) * 0.3));
  const slices = [
    { key: 'active' as const, label: 'Active', count: active, tone: 'success' as const },
    { key: 'expired' as const, label: 'Expired', count: expired, tone: 'warning' as const },
    { key: 'suspended' as const, label: 'Suspended', count: suspended, tone: 'danger' as const },
  ];
  return { total: slices.reduce((sum, s) => sum + s.count, 0), slices };
}

function buildRevenue(
  base: NationalBase,
  scope: DashboardScope,
  period: DashboardPeriod,
): RevenueSummary {
  const factor = SCOPE_FACTORS[scope] * PERIOD_FACTORS[period];
  const categories = [
    {
      key: 'licenseFee' as const,
      label: 'License fees',
      amount: scaleMoney(base.licenseFee, factor),
      tone: 'gold' as const,
    },
    {
      key: 'royalties' as const,
      label: 'Royalties',
      amount: scaleMoney(base.royalties, factor),
      tone: 'info' as const,
    },
    {
      key: 'applicationFee' as const,
      label: 'Application fees',
      amount: scaleMoney(base.applicationFee, factor),
      tone: 'warning' as const,
    },
    {
      key: 'penalty' as const,
      label: 'Penalties',
      amount: scaleMoney(base.penalty, factor),
      tone: 'neutral' as const,
    },
  ];
  return { total: categories.reduce((sum, c) => sum + c.amount, 0), categories };
}

function buildReports(
  base: NationalBase,
  scope: DashboardScope,
  period: DashboardPeriod,
): ReportSummary {
  const factor = SCOPE_FACTORS[scope] * PERIOD_FACTORS[period];
  // Overdue falls as later periods improve; due/submitted/in-review/approved scale by factor.
  const overdue = scaleCount(
    base.reportsOverdue,
    SCOPE_FACTORS[scope] * (2.05 - periodFactor(period)),
  );
  const slices = [
    {
      key: 'due' as const,
      label: 'Due',
      count: scaleCount(base.reportsDue, factor),
      tone: 'warning' as const,
    },
    {
      key: 'submitted' as const,
      label: 'Submitted',
      count: scaleCount(base.reportsSubmitted, factor),
      tone: 'info' as const,
    },
    {
      key: 'inReview' as const,
      label: 'In review',
      count: scaleCount(base.reportsInReview, factor),
      tone: 'gold' as const,
    },
    {
      key: 'approved' as const,
      label: 'Approved',
      count: scaleCount(base.reportsApproved, factor),
      tone: 'success' as const,
    },
    { key: 'overdue' as const, label: 'Overdue', count: overdue, tone: 'danger' as const },
  ];
  return { total: slices.reduce((sum, s) => sum + s.count, 0), slices };
}

function periodFactor(period: DashboardPeriod): number {
  return PERIOD_FACTORS[period];
}

const REGIONAL_SHARES: readonly { region: string; licenceShare: number; revenueShare: number }[] = [
  { region: 'Oromia', licenceShare: 0.36, revenueShare: 0.36 },
  { region: 'Amhara', licenceShare: 0.27, revenueShare: 0.26 },
  { region: 'Tigray', licenceShare: 0.2, revenueShare: 0.19 },
  { region: 'SNNPR', licenceShare: 0.11, revenueShare: 0.115 },
  { region: 'Afar', licenceShare: 0.06, revenueShare: 0.075 },
];

/** Distributes a total across regions, assigning any rounding remainder to the last row. */
function distribute(total: number, shares: readonly number[]): number[] {
  const values = shares.map((share) => Math.round(total * share));
  const remainder = total - values.reduce((sum, value) => sum + value, 0);
  const last = values.length - 1;
  if (last >= 0) values[last] = (values[last] ?? 0) + remainder;
  return values;
}

function buildRegional(licences: LicenceSummary, revenue: RevenueSummary): RegionalPerformance[] {
  const licenceCounts = distribute(
    licences.total,
    REGIONAL_SHARES.map((r) => r.licenceShare),
  );
  const revenueAmounts = distribute(
    revenue.total,
    REGIONAL_SHARES.map((r) => r.revenueShare),
  );
  return REGIONAL_SHARES.map((row, index) => ({
    region: row.region,
    licences: licenceCounts[index] ?? 0,
    revenue: revenueAmounts[index] ?? 0,
  }));
}

function buildTrend(
  base: NationalBase,
  licences: LicenceSummary,
  revenue: RevenueSummary,
  reports: ReportSummary,
): TrendPoint[] {
  const lastIndex = base.trend.length - 1;
  const anchor = base.trend[lastIndex];
  // Scale historical points to the same level as the current period, then set the final
  // point to the authoritative totals so the trend reconciles with the KPIs and regional sums.
  return base.trend.map((point, index) => {
    if (index === lastIndex) {
      return {
        label: point.label,
        licences: licences.total,
        revenue: revenue.total,
        reports: reports.total,
      };
    }
    const licenceRatio =
      (anchor?.licences ?? 0) === 0 ? 1 : point.licences / (anchor?.licences ?? 1);
    const revenueRatio = (anchor?.revenue ?? 0) === 0 ? 1 : point.revenue / (anchor?.revenue ?? 1);
    const reportsRatio = (anchor?.reports ?? 0) === 0 ? 1 : point.reports / (anchor?.reports ?? 1);
    return {
      label: point.label,
      licences: scaleCount(licences.total * licenceRatio, 1),
      revenue: scaleMoney(revenue.total * revenueRatio, 1),
      reports: scaleCount(reports.total * reportsRatio, 1),
    };
  });
}

function buildKpis(
  licences: LicenceSummary,
  revenue: RevenueSummary,
  reports: ReportSummary,
  period: DashboardPeriod,
): KpiMetric[] {
  const pf = PERIOD_FACTORS[period];
  const overdue = reports.slices.find((s) => s.key === 'overdue')?.count ?? 0;
  return [
    {
      id: 'total-licences',
      label: 'Total licences',
      value: licences.total,
      unit: 'count',
      deltaPercent: round1((pf - 0.94) * 12),
      caption: 'vs previous period',
      icon: 'document-text-outline',
      iconTone: 'gold',
    },
    {
      id: 'active-licences',
      label: 'Active licences',
      value: licences.slices.find((s) => s.key === 'active')?.count ?? 0,
      unit: 'count',
      deltaPercent: round1((pf - 0.93) * 10),
      caption: 'currently active',
      icon: 'shield-checkmark-outline',
      iconTone: 'success',
    },
    {
      id: 'revenue-collected',
      label: 'Revenue collected',
      value: revenue.total,
      unit: 'etb',
      deltaPercent: round1((pf - 0.96) * 18),
      caption: 'vs previous period',
      icon: 'cash-outline',
      iconTone: 'gold',
    },
    {
      id: 'overdue-reports',
      label: 'Overdue reports',
      value: overdue,
      unit: 'count',
      deltaPercent: round1((1.02 - pf) * 16),
      deltaTone: 'danger',
      caption: 'lower is better',
      icon: 'alert-circle-outline',
      iconTone: 'danger',
    },
  ];
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function buildAlerts(scope: DashboardScope): DashboardSnapshot['alerts'] {
  const regionLabel = SCOPE_OPTIONS.find((s) => s.value === scope)?.label ?? 'National';
  const prefix = scope === 'national' ? '' : `${regionLabel}: `;
  return [
    {
      id: 'alert-1',
      title: `${prefix}12 licences expiring within 30 days`,
      description: 'Renewal follow-up recommended for licences nearing expiry.',
      dateLabel: 'Today',
      severity: 'warning',
      tone: 'warning',
      href: '/(app)/(tabs)/licences',
    },
    {
      id: 'alert-2',
      title: `${prefix}Overdue compliance reports`,
      description: 'Operators with overdue periodic reports require review.',
      dateLabel: 'This week',
      severity: 'critical',
      tone: 'danger',
      href: '/(app)/(tabs)/reports',
    },
    {
      id: 'alert-3',
      title: `${prefix}Revenue posting below forecast`,
      description: 'Collections are below the period target in the selected scope.',
      dateLabel: 'This period',
      severity: 'info',
      tone: 'info',
      href: '/(app)/(tabs)/revenue',
    },
  ];
}

export function getDashboardSnapshot(
  period: DashboardPeriod,
  scope: DashboardScope,
): DashboardSnapshot {
  const base = BASE[period];
  const licences = buildLicences(base, scope, period);
  const revenue = buildRevenue(base, scope, period);
  const reports = buildReports(base, scope, period);
  return {
    period,
    scope,
    asOfLabel: AS_OF[period],
    kpis: buildKpis(licences, revenue, reports, period),
    licences,
    revenue,
    reports,
    trend: buildTrend(base, licences, revenue, reports),
    regional: buildRegional(licences, revenue),
    alerts: buildAlerts(scope),
  };
}

export const DEFAULT_PERIOD: DashboardPeriod = 'q1-2026';
export const DEFAULT_SCOPE: DashboardScope = 'national';
