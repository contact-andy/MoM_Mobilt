import { API_CONTRACTS } from '@/services/api/contracts';
import { createApiService, createMockService, useDataQuery } from '@/services/data-source';

import { MOCK_LICENCES, getLicenceById } from './mock';
import type { Licence } from './types';

/** Interchangeable licence data sources. */
export const licenceListDataSource = {
  mock: createMockService<void, readonly Licence[]>({
    id: 'licences',
    load: () => MOCK_LICENCES,
  }),
  api: createApiService<void, readonly Licence[]>({
    id: 'licences',
    contract: API_CONTRACTS.licences,
  }),
};

export const licenceDetailDataSource = {
  mock: createMockService<string, Licence | undefined>({
    id: 'licence-detail',
    load: (id) => getLicenceById(id),
  }),
  api: createApiService<string, Licence | undefined>({
    id: 'licence-detail',
    contract: API_CONTRACTS.licenceDetail,
  }),
};

export function useLicences() {
  return useDataQuery(licenceListDataSource, undefined);
}

export function useLicence(id: string) {
  return useDataQuery(licenceDetailDataSource, id);
}
