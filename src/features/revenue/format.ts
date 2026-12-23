import { formatDeltaPercent, formatEtb, formatPercent } from '@/features/dashboard/format';
import { PERIOD_OPTIONS } from '@/features/dashboard/mock';

import type { RevenuePeriod } from './types';

/** Revenue figures are always expressed in Ethiopian Birr (ETB). */
export { formatDeltaPercent, formatEtb, formatPercent };

/** Matches dashboard period labels, including projected-period markers. */
export function periodLabel(period: RevenuePeriod): string {
  return PERIOD_OPTIONS.find((option) => option.value === period)?.label ?? period;
}

/** Formats a collection rate percentage, e.g. "82.5%". */
export function formatRate(rate: number): string {
  return `${rate.toFixed(1)}%`;
}
