import { formatCount, formatDeltaPercent, formatEtb } from '@/features/dashboard/format';

import type { AnalyticsUnit } from './types';

export { formatCount, formatDeltaPercent, formatEtb };

/** Formats a percentage with one decimal, e.g. "62.5%". */
export function formatRate(rate: number): string {
  return `${rate.toFixed(1)}%`;
}

/** Formats a metric value according to its unit. */
export function formatUnit(value: number, unit: AnalyticsUnit): string {
  switch (unit) {
    case 'etb':
      return formatEtb(value);
    case 'percent':
      return formatRate(value);
    case 'count':
      return formatCount(value);
  }
}

/** Formats a period delta, or an explicit no-comparison label. */
export function formatDelta(delta: number | null): string {
  return delta === null ? 'No prior period' : `${formatDeltaPercent(delta)} vs previous period`;
}
