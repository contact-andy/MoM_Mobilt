import { API_CONTRACTS } from '@/services/api/contracts';
import { createApiService, createMockService, useDataQuery } from '@/services/data-source';

import { getDashboardSnapshot } from './mock';
import type { DashboardPeriod, DashboardScope, DashboardSnapshot } from './types';

export interface DashboardParams {
  readonly period: DashboardPeriod;
  readonly scope: DashboardScope;
}

/** Interchangeable dashboard data sources (mock fixtures or the backend API). */
export const dashboardDataSource = {
  mock: createMockService<DashboardParams, DashboardSnapshot>({
    id: 'dashboard-summary',
    load: ({ period, scope }) => getDashboardSnapshot(period, scope),
  }),
  api: createApiService<DashboardParams, DashboardSnapshot>({
    id: 'dashboard-summary',
    contract: API_CONTRACTS.dashboardSummary,
  }),
};

export function useDashboardSnapshot(period: DashboardPeriod, scope: DashboardScope) {
  return useDataQuery(dashboardDataSource, { period, scope });
}
