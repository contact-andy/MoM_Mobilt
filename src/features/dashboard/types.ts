import type { IconName, Tone } from '@/types/ui';

/** Reporting period shown on the executive dashboard. */
export type DashboardPeriod = 'q1-2026' | 'q2-2026' | 'q3-2026' | 'q4-2025';

/** Permitted data scope. Values are illustrative until the backend is authoritative. */
export type DashboardScope = 'national' | 'oromia' | 'amhara' | 'tigray';

export interface PeriodOption {
  readonly value: DashboardPeriod;
  readonly label: string;
  readonly shortLabel: string;
}

export interface ScopeOption {
  readonly value: DashboardScope;
  readonly label: string;
}

export type LicenceStatusKey = 'active' | 'expired' | 'suspended';

export interface KpiMetric {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  /** Unit used when formatting the value. */
  readonly unit: 'count' | 'etb';
  /** Percentage change vs the previous comparable period. Positive = higher than before. */
  readonly deltaPercent: number;
  /**
   * Tone for the delta. Defaults by direction in the UI, but set explicitly when an
   * increase is bad (e.g. overdue reports).
   */
  readonly deltaTone?: Tone;
  readonly caption: string;
  readonly icon: IconName;
  readonly iconTone: Tone;
}

export interface LicenceStatusSlice {
  readonly key: LicenceStatusKey;
  readonly label: string;
  readonly count: number;
  readonly tone: Tone;
}

export interface LicenceSummary {
  readonly total: number;
  readonly slices: readonly LicenceStatusSlice[];
}

export type ReportStatusKey = 'due' | 'submitted' | 'inReview' | 'approved' | 'overdue';

export interface ReportStatusSlice {
  readonly key: ReportStatusKey;
  readonly label: string;
  readonly count: number;
  readonly tone: Tone;
}

export interface ReportSummary {
  /** Total report obligations in the period. Must equal the sum of slice counts. */
  readonly total: number;
  readonly slices: readonly ReportStatusSlice[];
}

export type RevenueCategoryKey = 'licenseFee' | 'royalties' | 'applicationFee' | 'penalty';

export interface RevenueCategory {
  readonly key: RevenueCategoryKey;
  readonly label: string;
  readonly amount: number;
  readonly tone: Tone;
}

export interface RevenueSummary {
  /** Total revenue in ETB. Must equal the sum of category amounts. */
  readonly total: number;
  readonly categories: readonly RevenueCategory[];
}

export interface TrendPoint {
  readonly label: string;
  readonly licences: number;
  readonly revenue: number;
  readonly reports: number;
}

export interface RegionalPerformance {
  readonly region: string;
  readonly licences: number;
  readonly revenue: number;
}

export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface DashboardAlert {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly dateLabel: string;
  readonly severity: AlertSeverity;
  readonly tone: Tone;
  /** Where the alert should take the user. */
  readonly href: string;
}

export interface DashboardSnapshot {
  readonly period: DashboardPeriod;
  readonly scope: DashboardScope;
  readonly asOfLabel: string;
  readonly kpis: readonly KpiMetric[];
  readonly licences: LicenceSummary;
  readonly revenue: RevenueSummary;
  readonly reports: ReportSummary;
  readonly trend: readonly TrendPoint[];
  readonly regional: readonly RegionalPerformance[];
  readonly alerts: readonly DashboardAlert[];
}
