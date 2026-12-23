import type { DashboardPeriod, DashboardScope } from '@/features/dashboard';
import type { LicenceStatus, LicenceType } from '@/features/licences';
import type { RevenuePeriod } from '@/features/revenue';
import type { IconName, Tone } from '@/types/ui';

/** Analytics follows the dashboard's period and scope conventions. */
export interface AnalyticsParams {
  readonly period: DashboardPeriod;
  readonly scope: DashboardScope;
}

export type AnalyticsUnit = 'count' | 'etb' | 'percent';

export interface AnalyticsMetric {
  readonly id:
    'licences' | 'active-rate' | 'revenue' | 'collection-rate' | 'compliance-rate' | 'overdue';
  readonly label: string;
  readonly value: number;
  readonly unit: AnalyticsUnit;
  readonly caption: string;
  readonly deltaPercent: number | null;
  readonly icon: IconName;
  readonly tone: Tone;
}

export interface PeriodComparisonRow {
  readonly id: 'revenue' | 'compliance' | 'submitted';
  readonly label: string;
  readonly current: number;
  readonly previous: number;
  readonly unit: AnalyticsUnit;
  readonly deltaPercent: number | null;
}

export interface LicenceDistributionSlice {
  readonly status: LicenceStatus;
  readonly count: number;
  readonly share: number;
  readonly tone: Tone;
}

export interface LicenceTypeSlice {
  readonly type: LicenceType;
  readonly count: number;
}

export interface CountTrendPoint {
  readonly label: string;
  readonly value: number;
}

export interface RevenueTrendPoint {
  readonly period: RevenuePeriod;
  readonly label: string;
  readonly collected: number;
  readonly outstanding: number;
  readonly collectionRate: number;
}

export interface NamedShare {
  readonly name: string;
  readonly amount: number;
  readonly share: number;
}

export interface ComplianceTrendPoint {
  readonly period: RevenuePeriod;
  readonly label: string;
  readonly total: number;
  readonly submitted: number;
  readonly approved: number;
  readonly overdue: number;
  readonly complianceRate: number;
}

export interface RegionalPerformanceRow {
  readonly region: string;
  readonly licences: number;
  readonly activeLicences: number;
  readonly collected: number;
  readonly reports: number;
  readonly compliantReports: number;
  readonly complianceRate: number;
}

export interface AnalyticsSnapshot extends AnalyticsParams {
  readonly periodLabel: string;
  readonly scopeLabel: string;
  readonly asOfLabel: string;
  readonly metrics: readonly AnalyticsMetric[];
  readonly comparison: readonly PeriodComparisonRow[];
  readonly comparisonLabel: string;
  readonly licenceDistribution: readonly LicenceDistributionSlice[];
  readonly licenceTypeDistribution: readonly LicenceTypeSlice[];
  readonly licenceTrend: readonly CountTrendPoint[];
  readonly revenueTrend: readonly RevenueTrendPoint[];
  readonly revenueByRegion: readonly NamedShare[];
  readonly revenueByCategory: readonly NamedShare[];
  readonly revenueByMineral: readonly NamedShare[];
  readonly complianceTrend: readonly ComplianceTrendPoint[];
  readonly regionalPerformance: readonly RegionalPerformanceRow[];
  /** Clearly marks the dataset as illustrative. */
  readonly dataNotice: string;
}
