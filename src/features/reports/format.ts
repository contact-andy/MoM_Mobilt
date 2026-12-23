export { formatPercent } from '@/features/dashboard/format';

/** Formats a compliance percentage, e.g. "60.0%". */
export function formatRate(rate: number): string {
  return `${rate.toFixed(1)}%`;
}
