import { useMemo } from 'react';

import { API_CONTRACTS } from '@/services/api/contracts';
import {
  createApiService,
  createMockService,
  useDataQuery,
  type DataQueryResult,
} from '@/services/data-source';

import { buildAnalyticsSnapshot } from './mock';
import type { AnalyticsParams, AnalyticsSnapshot } from './types';

/**
 * Interchangeable analytics data sources.
 *
 * The mock service aggregates existing fixtures locally. The API service is bound
 * to the analytics contract and stays unavailable until the backend documents it
 * (docs/api-integration.md). The UI never imports the fixtures directly.
 */
export const analyticsDataSource = {
  mock: createMockService<AnalyticsParams, AnalyticsSnapshot>({
    id: 'analytics',
    load: (params) => buildAnalyticsSnapshot(params),
  }),
  api: createApiService<AnalyticsParams, AnalyticsSnapshot>({
    id: 'analytics',
    contract: API_CONTRACTS.analytics,
  }),
};

export function useAnalyticsSnapshot(params: AnalyticsParams): DataQueryResult<AnalyticsSnapshot> {
  const stableParams = useMemo(
    () => ({ period: params.period, scope: params.scope }),
    [params.period, params.scope],
  );
  return useDataQuery(analyticsDataSource, stableParams);
}
