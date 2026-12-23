import { API_CONTRACTS } from '@/services/api/contracts';
import { createApiService, createMockService, useDataQuery } from '@/services/data-source';

import { getRevenueSnapshot, getRevenueTransaction } from './mock';
import type { RevenuePeriod, RevenueSnapshot, RevenueTransaction } from './types';

/** Interchangeable revenue data sources. */
export const revenueSnapshotDataSource = {
  mock: createMockService<RevenuePeriod, RevenueSnapshot>({
    id: 'revenue',
    load: (period) => getRevenueSnapshot(period),
  }),
  api: createApiService<RevenuePeriod, RevenueSnapshot>({
    id: 'revenue',
    contract: API_CONTRACTS.revenue,
  }),
};

export const revenueTransactionDataSource = {
  mock: createMockService<string, RevenueTransaction | undefined>({
    id: 'revenue-transaction',
    load: (reference) => getRevenueTransaction(reference),
  }),
  api: createApiService<string, RevenueTransaction | undefined>({
    id: 'revenue-transaction',
    contract: API_CONTRACTS.revenueTransaction,
  }),
};

export function useRevenueSnapshot(period: RevenuePeriod) {
  return useDataQuery(revenueSnapshotDataSource, period);
}

export function useRevenueTransaction(reference: string) {
  return useDataQuery(revenueTransactionDataSource, reference);
}
