import { useEffect, useRef, useState } from 'react';

import { ApiError } from '../api/errors';

import { stableKey } from './keys';
import { getRequestedDataSource, resolveDataService } from './resolve';
import type { DataQueryResult, DataSourcePair } from './types';

interface AsyncState<TResult> {
  readonly key: string;
  readonly data: TResult | null;
  readonly loading: boolean;
  readonly error: ApiError | null;
}

function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  return new ApiError({
    kind: 'network',
    message: error instanceof Error ? error.message : 'The request failed.',
  });
}

/**
 * Reads one feature resource from the active data source.
 *
 * - Mock services resolve synchronously, so screens keep their current
 *   rendering behaviour and tests need no async waiting.
 * - API services resolve in an effect, exposing loading and error states plus a
 *   `retry` callback.
 *
 * The selected implementation is decided by `resolveDataService`, so switching
 * `EXPO_PUBLIC_DATA_SOURCE` never requires UI changes.
 */
export function useDataQuery<TParams, TResult>(
  pair: DataSourcePair<TParams, TResult>,
  params: TParams,
): DataQueryResult<TResult> {
  const requested = getRequestedDataSource();
  const service = resolveDataService(pair, requested);
  const key = stableKey(params);

  const paramsRef = useRef(params);

  const [retryToken, setRetryToken] = useState(0);
  const [asyncState, setAsyncState] = useState<AsyncState<TResult>>({
    key: '',
    data: null,
    loading: true,
    error: null,
  });

  // Mock services are pure synchronous selectors; API services are handled below.
  const syncData = service.source === 'mock' ? (service.fetch(params) as TResult) : null;

  useEffect(() => {
    paramsRef.current = params;
  });

  useEffect(() => {
    if (service.source !== 'api') return;
    let cancelled = false;
    Promise.resolve(service.fetch(paramsRef.current)).then(
      (data) => {
        if (!cancelled) setAsyncState({ key, data, loading: false, error: null });
      },
      (error: unknown) => {
        if (!cancelled) {
          setAsyncState({ key, data: null, loading: false, error: toApiError(error) });
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [service, key, retryToken]);

  const retry = () => setRetryToken((token) => token + 1);

  if (service.source === 'mock') {
    return { data: syncData, loading: false, error: null, source: 'mock', retry };
  }

  const current = asyncState.key === key ? asyncState : null;
  return {
    data: current?.data ?? null,
    loading: current ? current.loading : true,
    error: current?.error ?? null,
    source: 'api',
    retry,
  };
}
