import type { ExpiryBucket, Licence } from './types';

/** Parses an ISO date string (YYYY-MM-DD) as a UTC calendar date. */
export function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, day ?? 1));
}

/**
 * Whole calendar days between `from` and `to`. A licence expiring on `from` has 0 days
 * remaining and is treated as expired.
 */
export function daysUntil(iso: string, from: Date = new Date()): number {
  const fromUtc = Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate());
  const expiryUtc = parseIsoDate(iso).getTime();
  return Math.round((expiryUtc - fromUtc) / 86_400_000);
}

/**
 * Expiry monitoring bucket, consistent with semantic status colours:
 * - `expired`  — already expired (or expiring today)
 * - `within30` — expiring within 30 days
 * - `within90` — expiring within 90 days
 * - `later`    — not approaching expiry
 */
export function getExpiryBucket(iso: string, from: Date = new Date()): ExpiryBucket {
  const days = daysUntil(iso, from);
  if (days <= 0) return 'expired';
  if (days <= 30) return 'within30';
  if (days <= 90) return 'within90';
  return 'later';
}

export const EXPIRY_BUCKET_LABELS: Record<ExpiryBucket, string> = {
  expired: 'Expired',
  within30: 'Expiring within 30 days',
  within90: 'Expiring within 90 days',
  later: 'Not approaching expiry',
};

export function getExpirySummary(licences: readonly Licence[], from: Date = new Date()) {
  const counts: Record<ExpiryBucket, number> = {
    expired: 0,
    within30: 0,
    within90: 0,
    later: 0,
  };
  for (const licence of licences) {
    counts[getExpiryBucket(licence.expiryDate, from)] += 1;
  }
  return counts;
}
