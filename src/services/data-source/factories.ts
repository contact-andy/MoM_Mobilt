import { isContractAvailable } from '../api/contracts';
import { ApiError } from '../api/errors';
import { getApiClient } from '../api/runtime';
import type { ApiClient } from '../api/types';

import { stableKey } from './keys';
import type { ApiDataService, DataService } from './types';

export interface MockServiceConfig<TParams, TResult> {
  readonly id: string;
  /** Pure, synchronous selector over illustrative fixtures. */
  readonly load: (params: TParams) => TResult;
}

/**
 * Creates a synchronous data source backed by the illustrative fixtures.
 *
 * Results are memoised per parameter key so screens that call the source on
 * every render stay cheap. The loader must therefore be pure.
 */
export function createMockService<TParams, TResult>(
  config: MockServiceConfig<TParams, TResult>,
): DataService<TParams, TResult> {
  let cachedKey: string | null = null;
  let cachedValue: TResult;
  return {
    id: config.id,
    source: 'mock',
    fetch(params: TParams): TResult {
      const key = stableKey(params);
      if (cachedKey !== key) {
        cachedValue = config.load(params);
        cachedKey = key;
      }
      return cachedValue;
    },
  };
}

export interface ApiServiceConfig<TParams, TResult> {
  readonly id: string;
  readonly contract: import('../api/contracts').ApiResourceContract;
  /**
   * Maps the domain parameters to a real request once the contract is verified.
   * Omitted while no endpoint is documented, so the service fails safely instead
   * of guessing a path.
   */
  readonly request?: (client: ApiClient, params: TParams) => Promise<TResult>;
}

/**
 * Creates an API-backed data source bound to a contract.
 *
 * While the contract is unverified the service reports `available: false` and
 * rejects with a contract error if called directly.
 */
export function createApiService<TParams, TResult>(
  config: ApiServiceConfig<TParams, TResult>,
): ApiDataService<TParams, TResult> {
  const available = isContractAvailable(config.contract);
  return {
    id: config.id,
    source: 'api',
    contract: config.contract,
    available,
    async fetch(params: TParams): Promise<TResult> {
      if (!config.request || !available) {
        throw ApiError.contractMissing(config.contract.title);
      }
      return config.request(getApiClient(), params);
    },
  };
}
