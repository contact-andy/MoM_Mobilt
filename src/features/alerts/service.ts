import { API_CONTRACTS } from '@/services/api/contracts';
import { createApiService, createMockService, useDataQuery } from '@/services/data-source';

import { MOCK_ALERTS } from './mock';
import type { AlertRecord } from './types';

/** Interchangeable alert data sources. Read state stays client-side. */
export const alertRecordsDataSource = {
  mock: createMockService<void, readonly AlertRecord[]>({
    id: 'alerts',
    load: () => MOCK_ALERTS,
  }),
  api: createApiService<void, readonly AlertRecord[]>({
    id: 'alerts',
    contract: API_CONTRACTS.alerts,
  }),
};

export function useAlertRecords() {
  return useDataQuery(alertRecordsDataSource, undefined);
}

/** Initial illustrative alerts for contexts rendered outside the provider. */
export function getFallbackAlertRecords(): readonly AlertRecord[] {
  return alertRecordsDataSource.mock.fetch(undefined) as readonly AlertRecord[];
}
