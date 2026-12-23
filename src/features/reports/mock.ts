import { periodLabel } from '@/features/dashboard/format';
import { PERIOD_OPTIONS } from '@/features/dashboard/mock';
import { MOCK_LICENCES } from '@/features/licences/mock';
import type { RevenuePeriod } from '@/features/revenue';
import { CHRONOLOGICAL_PERIODS } from '@/features/revenue/mock';
import type { Tone } from '@/types/ui';

import type {
  ComplianceSnapshot,
  RegionalCompliance,
  ReportFilters,
  ReportRecord,
  ReportStatus,
  ReportStatusSlice,
  ReportType,
  ReportingTrendPoint,
  ReviewStatus,
} from './types';

/**
 * Illustrative report and compliance fixtures — NOT official Ministry records.
 *
 * References reuse IDs/numbers/holders from `src/features/licences/mock.ts` so that
 * monitoring views stay consistent across modules. All totals, status counts, compliance
 * rates and regional/trend figures are derived from `MOCK_REPORTS`.
 */

export const DEFAULT_REPORT_FILTERS: ReportFilters = {
  search: '',
  status: 'All',
  reportType: 'All',
  region: 'All',
  period: 'All',
};

export const REPORT_STATUSES: readonly ReportStatus[] = [
  'Due',
  'Submitted',
  'In Review',
  'Approved',
  'Rejected',
  'Overdue',
];

export const REPORT_TYPES: readonly ReportType[] = [
  'Annual Production Report',
  'Quarterly Progress Report',
  'Exploration Activity Report',
  'Environmental Compliance Report',
];

/** Explicit deadline rules per type; due dates are stored per record, not inferred here. */
export const REPORT_DEADLINE_RULES: Record<ReportType, string> = {
  'Annual Production Report': 'Annual; due 90 days after year end (illustrative rule).',
  'Quarterly Progress Report': 'Quarterly; due 30 days after quarter end (illustrative rule).',
  'Exploration Activity Report':
    'Per exploration cycle; due 30 days after cycle end (illustrative rule).',
  'Environmental Compliance Report':
    'Semi-annual; due 60 days after period end (illustrative rule).',
};

const STATUS_TONES: Record<ReportStatus, Tone> = {
  Due: 'neutral',
  Submitted: 'info',
  'In Review': 'gold',
  Approved: 'success',
  Rejected: 'danger',
  Overdue: 'warning',
};

function reviewStatusOf(status: ReportStatus): ReviewStatus {
  switch (status) {
    case 'Due':
    case 'Overdue':
      return 'Not submitted';
    case 'Submitted':
    case 'In Review':
      return 'Pending review';
    case 'Approved':
      return 'Reviewed — accepted';
    case 'Rejected':
      return 'Reviewed — rejected';
  }
}

interface ReportSpec {
  readonly reference: string;
  readonly licenceId: string;
  readonly reportType: ReportType;
  readonly period: RevenuePeriod;
  readonly dueDate: string;
  readonly submissionDate?: string;
  readonly status: ReportStatus;
  readonly complianceObservation?: string;
}

const REPORT_SPECS: readonly ReportSpec[] = [
  // Q4 2025
  {
    reference: 'RPT-2025-0101',
    licenceId: 'lic-001',
    reportType: 'Annual Production Report',
    period: 'q4-2025',
    dueDate: '2025-11-30',
    submissionDate: '2025-11-20',
    status: 'Approved',
  },
  {
    reference: 'RPT-2025-0102',
    licenceId: 'lic-002',
    reportType: 'Exploration Activity Report',
    period: 'q4-2025',
    dueDate: '2025-12-15',
    submissionDate: '2025-12-10',
    status: 'In Review',
  },
  {
    reference: 'RPT-2025-0103',
    licenceId: 'lic-003',
    reportType: 'Quarterly Progress Report',
    period: 'q4-2025',
    dueDate: '2025-12-31',
    status: 'Overdue',
    complianceObservation: 'Illustrative: submission not recorded by the due date.',
  },
  {
    reference: 'RPT-2025-0104',
    licenceId: 'lic-004',
    reportType: 'Environmental Compliance Report',
    period: 'q4-2025',
    dueDate: '2025-12-20',
    submissionDate: '2025-12-18',
    status: 'Approved',
  },
  {
    reference: 'RPT-2025-0105',
    licenceId: 'lic-005',
    reportType: 'Quarterly Progress Report',
    period: 'q4-2025',
    dueDate: '2025-12-31',
    submissionDate: '2025-12-22',
    status: 'Rejected',
    complianceObservation: 'Illustrative: resubmission requested for a missing annex.',
  },

  // Q1 2026
  {
    reference: 'RPT-2026-0201',
    licenceId: 'lic-001',
    reportType: 'Quarterly Progress Report',
    period: 'q1-2026',
    dueDate: '2026-04-30',
    submissionDate: '2026-04-22',
    status: 'Approved',
  },
  {
    reference: 'RPT-2026-0202',
    licenceId: 'lic-006',
    reportType: 'Annual Production Report',
    period: 'q1-2026',
    dueDate: '2026-03-31',
    status: 'Overdue',
    complianceObservation: 'Illustrative: outstanding obligation on an expired licence.',
  },
  {
    reference: 'RPT-2026-0203',
    licenceId: 'lic-007',
    reportType: 'Environmental Compliance Report',
    period: 'q1-2026',
    dueDate: '2026-03-15',
    submissionDate: '2026-03-12',
    status: 'Submitted',
  },
  {
    reference: 'RPT-2026-0204',
    licenceId: 'lic-008',
    reportType: 'Exploration Activity Report',
    period: 'q1-2026',
    dueDate: '2026-03-30',
    submissionDate: '2026-03-28',
    status: 'Approved',
  },
  {
    reference: 'RPT-2026-0205',
    licenceId: 'lic-002',
    reportType: 'Quarterly Progress Report',
    period: 'q1-2026',
    dueDate: '2026-04-30',
    submissionDate: '2026-04-25',
    status: 'In Review',
  },

  // Q2 2026
  {
    reference: 'RPT-2026-0301',
    licenceId: 'lic-001',
    reportType: 'Quarterly Progress Report',
    period: 'q2-2026',
    dueDate: '2026-07-30',
    submissionDate: '2026-07-21',
    status: 'Approved',
  },
  {
    reference: 'RPT-2026-0302',
    licenceId: 'lic-003',
    reportType: 'Environmental Compliance Report',
    period: 'q2-2026',
    dueDate: '2026-06-30',
    status: 'Overdue',
    complianceObservation: 'Illustrative: environmental attachment outstanding.',
  },
  {
    reference: 'RPT-2026-0303',
    licenceId: 'lic-004',
    reportType: 'Quarterly Progress Report',
    period: 'q2-2026',
    dueDate: '2026-07-30',
    submissionDate: '2026-07-29',
    status: 'Submitted',
  },
  {
    reference: 'RPT-2026-0304',
    licenceId: 'lic-005',
    reportType: 'Exploration Activity Report',
    period: 'q2-2026',
    dueDate: '2026-06-30',
    submissionDate: '2026-06-24',
    status: 'Rejected',
    complianceObservation: 'Illustrative: suspended licence; compliance review pending.',
  },
  {
    reference: 'RPT-2026-0305',
    licenceId: 'lic-007',
    reportType: 'Quarterly Progress Report',
    period: 'q2-2026',
    dueDate: '2026-07-30',
    submissionDate: '2026-07-27',
    status: 'In Review',
  },

  // Q3 2026
  {
    reference: 'RPT-2026-0401',
    licenceId: 'lic-001',
    reportType: 'Quarterly Progress Report',
    period: 'q3-2026',
    dueDate: '2026-10-30',
    status: 'Due',
  },
  {
    reference: 'RPT-2026-0402',
    licenceId: 'lic-002',
    reportType: 'Exploration Activity Report',
    period: 'q3-2026',
    dueDate: '2026-10-15',
    submissionDate: '2026-10-10',
    status: 'Approved',
  },
  {
    reference: 'RPT-2026-0403',
    licenceId: 'lic-004',
    reportType: 'Environmental Compliance Report',
    period: 'q3-2026',
    dueDate: '2026-11-15',
    submissionDate: '2026-11-05',
    status: 'Submitted',
  },
  {
    reference: 'RPT-2026-0404',
    licenceId: 'lic-008',
    reportType: 'Quarterly Progress Report',
    period: 'q3-2026',
    dueDate: '2026-10-30',
    status: 'Due',
  },
  {
    reference: 'RPT-2026-0405',
    licenceId: 'lic-007',
    reportType: 'Annual Production Report',
    period: 'q3-2026',
    dueDate: '2026-11-30',
    status: 'Due',
  },
];

function reportingPeriodOf(period: RevenuePeriod): string {
  return PERIOD_OPTIONS.find((option) => option.value === period)?.shortLabel ?? period;
}

export const MOCK_REPORTS: readonly ReportRecord[] = REPORT_SPECS.map((spec) => {
  const licence = MOCK_LICENCES.find((item) => item.id === spec.licenceId);
  if (!licence) {
    throw new Error(
      `Illustrative report ${spec.reference} references unknown licence ${spec.licenceId}`,
    );
  }
  return {
    reference: spec.reference,
    licenceId: licence.id,
    licenceNumber: licence.licenceNumber,
    licenceHolder: licence.holder,
    region: licence.region,
    licenceType: licence.type,
    reportType: spec.reportType,
    period: spec.period,
    reportingPeriod: reportingPeriodOf(spec.period),
    dueDate: spec.dueDate,
    ...(spec.submissionDate ? { submissionDate: spec.submissionDate } : {}),
    status: spec.status,
    reviewStatus: reviewStatusOf(spec.status),
    deadlineRule: REPORT_DEADLINE_RULES[spec.reportType],
    ...(spec.complianceObservation ? { complianceObservation: spec.complianceObservation } : {}),
  };
});

export const REPORT_REGIONS: readonly string[] = Array.from(
  new Set(MOCK_REPORTS.map((report) => report.region)),
).sort();

/** On-time submitted reports: Submitted / In Review / Approved with submissionDate <= dueDate. */
export function isOnTimeReport(report: ReportRecord): boolean {
  if (
    report.status !== 'Submitted' &&
    report.status !== 'In Review' &&
    report.status !== 'Approved'
  ) {
    return false;
  }
  return report.submissionDate !== undefined && report.submissionDate <= report.dueDate;
}

function rate(part: number, total: number): number {
  return total === 0 ? 0 : (part / total) * 100;
}

/** Definitions used by all compliance figures in the module. */
export function getComplianceSnapshot(
  reports: readonly ReportRecord[] = MOCK_REPORTS,
): ComplianceSnapshot {
  const statusCounts = Object.fromEntries(REPORT_STATUSES.map((status) => [status, 0])) as Record<
    ReportStatus,
    number
  >;
  for (const report of reports) statusCounts[report.status] += 1;

  const statusDistribution: ReportStatusSlice[] = REPORT_STATUSES.map((status) => ({
    status,
    count: statusCounts[status],
    tone: STATUS_TONES[status],
  }));

  const onTimeCount = reports.filter(isOnTimeReport).length;
  const overdueReports = reports.filter((report) => report.status === 'Overdue');

  const regionNames = Array.from(new Set(reports.map((report) => report.region))).sort();
  const regional: RegionalCompliance[] = regionNames.map((region) => {
    const rows = reports.filter((report) => report.region === region);
    const onTime = rows.filter(isOnTimeReport).length;
    const overdue = rows.filter((report) => report.status === 'Overdue').length;
    return {
      region,
      total: rows.length,
      onTime,
      overdue,
      complianceRate: rate(onTime, rows.length),
    };
  });

  const trend: ReportingTrendPoint[] = CHRONOLOGICAL_PERIODS.map((period) => {
    const rows = reports.filter((report) => report.period === period);
    const onTime = rows.filter(isOnTimeReport).length;
    const overdue = rows.filter((report) => report.status === 'Overdue').length;
    return {
      period,
      label: periodLabel(period),
      total: rows.length,
      onTime,
      overdue,
      complianceRate: rate(onTime, rows.length),
    };
  }).filter((point) => point.total > 0);

  return {
    total: reports.length,
    statusCounts,
    statusDistribution,
    complianceRate: rate(onTimeCount, reports.length),
    onTimeCount,
    overdueCount: overdueReports.length,
    overdueReports,
    regional,
    trend,
    reports: [...reports].sort(
      (a, b) => b.dueDate.localeCompare(a.dueDate) || b.reference.localeCompare(a.reference),
    ),
  };
}

export function matchesReportFilters(report: ReportRecord, filters: ReportFilters): boolean {
  const query = filters.search.trim().toLowerCase();
  const searchable = [
    report.reference,
    report.reportType,
    report.licenceNumber,
    report.licenceHolder,
    report.region,
    report.reportingPeriod,
    report.status,
  ]
    .join(' ')
    .toLowerCase();

  if (query.length > 0 && !searchable.includes(query)) return false;
  if (filters.status !== 'All' && report.status !== filters.status) return false;
  if (filters.reportType !== 'All' && report.reportType !== filters.reportType) return false;
  if (filters.region !== 'All' && report.region !== filters.region) return false;
  if (filters.period !== 'All' && report.period !== filters.period) return false;
  return true;
}

export function filterReports(
  reports: readonly ReportRecord[],
  filters: ReportFilters,
): ReportRecord[] {
  return reports.filter((report) => matchesReportFilters(report, filters));
}

export function getReportByReference(reference: string): ReportRecord | undefined {
  return MOCK_REPORTS.find((report) => report.reference === reference);
}
