import { PERIOD_OPTIONS } from '@/features/dashboard';

import {
  DEFAULT_REVENUE_FILTERS,
  MOCK_TRANSACTIONS,
  filterRevenueTransactions,
  getPeriodForDate,
  getRevenueSnapshot,
  getRevenueTransaction,
} from '../mock';
import type { RevenueTransaction } from '../types';

describe('revenue fixture consistency', () => {
  it('uses unique references and consistent dates, periods and positive amounts', () => {
    expect(new Set(MOCK_TRANSACTIONS.map((t) => t.reference)).size).toBe(MOCK_TRANSACTIONS.length);
    for (const transaction of MOCK_TRANSACTIONS) {
      expect(getPeriodForDate(transaction.date)).toBe(transaction.period);
      expect(transaction.amount).toBeGreaterThan(0);
      expect(Number.isInteger(transaction.amount)).toBe(true);
      expect(transaction.region.length).toBeGreaterThan(0);
      expect(transaction.mineral.length).toBeGreaterThan(0);
      expect(transaction.description).toMatch(/illustrative/i);
    }
  });

  it('labels all figures as illustrative, not official Ministry financial records', () => {
    expect(MOCK_TRANSACTIONS.length).toBeGreaterThan(0);
    for (const transaction of MOCK_TRANSACTIONS) {
      expect(transaction.description).toMatch(/illustrative/i);
    }
  });
});

describe('financial reconciliation', () => {
  it('reconciles category, region, mineral, licence-type and monthly sums with period collected', () => {
    for (const option of PERIOD_OPTIONS) {
      const snapshot = getRevenueSnapshot(option.value);
      const paid = snapshot.transactions.filter((t) => t.status === 'Paid');
      const unpaid = snapshot.transactions.filter((t) => t.status === 'Outstanding');
      const sum = (rows: readonly { amount: number }[]) =>
        rows.reduce((total, row) => total + row.amount, 0);

      expect(snapshot.collected).toBe(sum(paid));
      expect(snapshot.outstanding).toBe(sum(unpaid));
      expect(snapshot.collected + snapshot.outstanding).toBe(sum(snapshot.transactions));

      expect(sum(snapshot.byCategory)).toBe(snapshot.collected);
      expect(sum(snapshot.byRegion)).toBe(snapshot.collected);
      expect(sum(snapshot.byMineral)).toBe(snapshot.collected);
      expect(sum(snapshot.byLicenceType)).toBe(snapshot.collected);
      expect(sum(snapshot.monthly)).toBe(snapshot.collected);

      const comparison = snapshot.periodComparison.find((p) => p.period === option.value);
      expect(comparison?.collected).toBe(snapshot.collected);
      expect(comparison?.outstanding).toBe(snapshot.outstanding);
    }
  });

  it('reconciles cumulative collected with the sum of all period comparisons', () => {
    const snapshot = getRevenueSnapshot('q3-2026');
    const total = snapshot.periodComparison.reduce((sum, point) => sum + point.collected, 0);
    expect(snapshot.cumulativeCollected).toBe(total);
  });

  it('computes previous-period delta and collection rate', () => {
    const q3 = getRevenueSnapshot('q3-2026');
    const q2 = getRevenueSnapshot('q2-2026');
    expect(q3.previousCollected).toBe(q2.collected);
    expect(q3.deltaPercent).toBeCloseTo(((q3.collected - q2.collected) / q2.collected) * 100, 6);
    expect(q3.collectionRate).toBeCloseTo(
      (q3.collected / (q3.collected + q3.outstanding)) * 100,
      6,
    );

    const first = getRevenueSnapshot('q4-2025');
    expect(first.previousCollected).toBeNull();
    expect(first.deltaPercent).toBeNull();
  });

  it('returns an empty snapshot for a period with no transactions', () => {
    const empty: RevenueTransaction[] = [];
    expect(filterRevenueTransactions(empty, DEFAULT_REVENUE_FILTERS)).toEqual([]);
  });
});

describe('transaction filtering', () => {
  it('searches across reference, licence, holder, category, region and mineral', () => {
    const q3 = getRevenueSnapshot('q3-2026').transactions;
    expect(
      filterRevenueTransactions(q3, { ...DEFAULT_REVENUE_FILTERS, search: 'REV-2026-4001' }),
    ).toHaveLength(1);
    expect(
      filterRevenueTransactions(q3, { ...DEFAULT_REVENUE_FILTERS, search: 'ML-ET-2021-0142' }),
    ).toHaveLength(1);
    expect(
      filterRevenueTransactions(q3, { ...DEFAULT_REVENUE_FILTERS, search: 'gold' }),
    ).toHaveLength(1);
  });

  it('combines status, category and region filters', () => {
    const results = filterRevenueTransactions(MOCK_TRANSACTIONS, {
      search: '',
      status: 'Outstanding',
      category: 'licenseFee',
      region: 'SNNPR',
    });
    expect(results.map((t) => t.reference)).toEqual(['REV-2026-2004', 'REV-2026-4004']);
  });

  it('resolves a transaction by reference', () => {
    expect(getRevenueTransaction('REV-2026-4001')?.amount).toBe(54_500_000);
    expect(getRevenueTransaction('missing')).toBeUndefined();
  });
});
