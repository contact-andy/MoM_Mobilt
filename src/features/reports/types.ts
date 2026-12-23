import type { RevenuePeriod } from '@/features/revenue';
import type { Tone } from '@/types/ui';

/** Current monitoring status of a report (read-only). */
export type ReportStatus = 'Due' | 'Submitted' | 'In Review' | 'Approved' | 'Rejected' | 'Overdue';

/** Supported illustrative report types, each with its own explicit deadline rule. */
export type ReportType =
  | 'Annual Production Report'
  | 'Quarterly Progress Report'
  | 'Exploration Activity Report'
  | 'Environmental Compliance Report';

export type ReviewStatus =
  'Not submitted' | 'Pending review' | 'Reviewed — accepted' | 'Reviewed — rejected';

export interface ReportRecord {
  readonly reference: string;
  readonly licenceId: string;
  readonly licenceNumber: string;
  readonly licenceHolder: string;
  readonly region: string;
  readonly licenceType: string;
  readonly reportType: ReportType;
  /** Reporting period key aligned with dashboard/revenue reporting periods. */
  readonly period: RevenuePeriod;
  /** Human-readable reporting period label, e.g. "Q2 2026". */
  readonly reportingPeriod: string;
  readonly dueDate: string;
  readonly submissionDate?: string;
  readonly status: ReportStatus;
  readonly reviewStatus: ReviewStatus;
  /** Explicit deadline rule for this report type — not inferred globally. */
  readonly deadlineRule: string;
  /** Observation stored in the fixture; absent when no remark is modelled. */
  readonly complianceObservation?: string;
}

export interface ReportStatusSlice {
  readonly status: ReportStatus;
  readonly count: number;
  readonly tone: Tone;
}

export interface RegionalCompliance {
  readonly region: string;
  readonly total: number;
  /** Reports Submitted, In Review or Approved with submissionDate on or before dueDate. */
  readonly onTime: number;
  readonly overdue: number;
  readonly complianceRate: number;
}

export interface ReportingTrendPoint {
  readonly period: RevenuePeriod;
  readonly label: string;
  readonly total: number;
  readonly onTime: number;
  readonly overdue: number;
  readonly complianceRate: number;
}

export interface ComplianceSnapshot {
  readonly total: number;
  readonly statusCounts: Record<ReportStatus, number>;
  readonly statusDistribution: readonly ReportStatusSlice[];
  /** On-time submitted / total × 100 (see `docs/development-plan.md` Phase 6). */
  readonly complianceRate: number;
  readonly onTimeCount: number;
  readonly overdueCount: number;
  readonly overdueReports: readonly ReportRecord[];
  readonly regional: readonly RegionalCompliance[];
  readonly trend: readonly ReportingTrendPoint[];
  readonly reports: readonly ReportRecord[];
}

export interface ReportFilters {
  readonly search: string;
  readonly status: ReportStatus | 'All';
  readonly reportType: ReportType | 'All';
  readonly region: string | 'All';
  readonly period: RevenuePeriod | 'All';
}
