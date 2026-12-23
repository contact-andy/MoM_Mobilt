import type { DashboardPeriod } from '@/features/dashboard';
import type { Tone } from '@/types/ui';

/** Reporting periods match the executive dashboard conventions. */
export type RevenuePeriod = DashboardPeriod;

/** Revenue categories aligned with the dashboard revenue summary. */
export type RevenueCategoryKey = 'licenseFee' | 'royalties' | 'applicationFee' | 'penalty';

/** Read-only payment status recorded in the illustrative fixtures. */
export type PaymentStatus = 'Paid' | 'Outstanding';

export interface CategoryBreakdown {
  readonly key: RevenueCategoryKey;
  readonly label: string;
  readonly amount: number;
  readonly tone: Tone;
}

export interface NamedBreakdown {
  readonly name: string;
  readonly amount: number;
}

export interface MonthlyRevenuePoint {
  /** Short month label, e.g. "Oct". */
  readonly label: string;
  /** ISO year-month, e.g. "2025-10". */
  readonly month: string;
  readonly amount: number;
}

export interface PeriodComparisonPoint {
  readonly period: RevenuePeriod;
  readonly label: string;
  readonly collected: number;
  readonly outstanding: number;
}

export interface RevenueTransaction {
  /** Unique transaction reference number. */
  readonly reference: string;
  readonly date: string;
  readonly period: RevenuePeriod;
  readonly licenceNumber?: string;
  readonly holder?: string;
  readonly category: RevenueCategoryKey;
  readonly region: string;
  readonly mineral: string;
  readonly licenceType: string;
  /** Amount in ETB. */
  readonly amount: number;
  readonly status: PaymentStatus;
  readonly description: string;
}

export interface RevenueSnapshot {
  readonly period: RevenuePeriod;
  /** Collected revenue in the selected period. */
  readonly collected: number;
  /** Outstanding (unpaid) revenue in the selected period. */
  readonly outstanding: number;
  /** Collected revenue in the previous comparable period, if available. */
  readonly previousCollected: number | null;
  /** Percentage change in collected revenue vs the previous period. */
  readonly deltaPercent: number | null;
  /** Share of period billed revenue that is collected, 0–100. */
  readonly collectionRate: number;
  /** Collected revenue across all illustrative periods. */
  readonly cumulativeCollected: number;
  readonly byCategory: readonly CategoryBreakdown[];
  readonly byRegion: readonly NamedBreakdown[];
  readonly byMineral: readonly NamedBreakdown[];
  readonly byLicenceType: readonly NamedBreakdown[];
  readonly monthly: readonly MonthlyRevenuePoint[];
  readonly periodComparison: readonly PeriodComparisonPoint[];
  readonly transactions: readonly RevenueTransaction[];
}

export interface RevenueFilters {
  readonly search: string;
  readonly status: PaymentStatus | 'All';
  readonly category: RevenueCategoryKey | 'All';
  readonly region: string | 'All';
}
