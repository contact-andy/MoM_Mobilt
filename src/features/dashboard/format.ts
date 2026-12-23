import type { DashboardPeriod, DashboardScope } from './types';

/** Formats an ETB amount in a compact, readable form. */
export function formatEtb(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) {
    const billions = abs / 1_000_000_000;
    return `${sign}ETB ${trimNumber(billions)}B`;
  }
  if (abs >= 1_000_000) {
    const millions = abs / 1_000_000;
    return `${sign}ETB ${trimNumber(millions)}M`;
  }
  return `${sign}ETB ${abs.toLocaleString('en-US')}`;
}

/** Formats a count with thousands separators. */
export function formatCount(value: number): string {
  return Math.round(value).toLocaleString('en-US');
}

/** Formats a signed percentage change, e.g. "+8.6%" or "-2.1%". */
export function formatDeltaPercent(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  const sign = rounded > 0 ? '+' : '';
  return `${sign}${rounded.toFixed(1)}%`;
}

/** Formats a share of a total as "NN.N%". Returns "0.0%" for a zero total. */
export function formatPercent(part: number, total: number): string {
  if (total <= 0) return '0.0%';
  return `${((part / total) * 100).toFixed(1)}%`;
}

export function periodLabel(period: DashboardPeriod): string {
  switch (period) {
    case 'q1-2026':
      return 'Q1 2026';
    case 'q2-2026':
      return 'Q2 2026';
    case 'q3-2026':
      return 'Q3 2026';
    case 'q4-2025':
      return 'Q4 2025';
  }
}

export function scopeLabel(scope: DashboardScope): string {
  switch (scope) {
    case 'national':
      return 'All regions';
    case 'oromia':
      return 'Oromia';
    case 'amhara':
      return 'Amhara';
    case 'tigray':
      return 'Tigray';
  }
}

function trimNumber(value: number): string {
  // Keep one decimal for values under 100, none for larger compact values.
  if (value >= 100) return Math.round(value).toString();
  const fixed = value.toFixed(1);
  return fixed.endsWith('.0') ? fixed.slice(0, -2) : fixed;
}
