import { act, renderHook } from '@testing-library/react-native';

import { API_CONTRACTS } from '../../api/contracts';
import { ApiError } from '../../api/errors';
import { createApiService, createMockService } from '../factories';
import { stableKey } from '../keys';
import { getRequestedDataSource, resolveDataService } from '../resolve';
import type { ApiDataService, DataSourcePair } from '../types';
import { useDataQuery } from '../useDataQuery';

const contract = API_CONTRACTS.analytics;

function pairWith<TParams, TResult>(
  mockLoad: (params: TParams) => TResult,
  apiFetch: (params: TParams) => Promise<TResult>,
  available = true,
): DataSourcePair<TParams, TResult> {
  const api: ApiDataService<TParams, TResult> = {
    id: 'test',
    source: 'api',
    contract,
    available,
    fetch: apiFetch,
  };
  return {
    mock: createMockService({ id: 'test', load: mockLoad }),
    api,
  };
}

describe('data source resolution', () => {
  it('defaults to the configured mock source', () => {
    expect(getRequestedDataSource()).toBe('mock');
  });

  it('selects the API only when requested and available', () => {
    const pair = pairWith(
      () => 'mock',
      async () => 'api',
    );
    expect(resolveDataService(pair, 'mock').source).toBe('mock');
    expect(resolveDataService(pair, 'api').source).toBe('api');
  });

  it('falls back to mock when the API contract is unavailable', () => {
    const pair = pairWith(
      () => 'mock',
      async () => 'api',
      false,
    );
    const service = resolveDataService(pair, 'api');
    expect(service.source).toBe('mock');
    expect(service.fetch(undefined)).toBe('mock');
  });

  it('rejects with a contract error when an unavailable API service is called directly', async () => {
    const service = createApiService<void, string>({ id: 'test', contract });
    expect(service.available).toBe(false);
    await expect(service.fetch(undefined)).rejects.toMatchObject({
      kind: 'contract',
      code: 'contract-missing',
    });
  });
});

describe('mock services', () => {
  it('memoises pure loaders per parameter key', () => {
    const load = jest.fn((params: { page: number }) => params.page * 10);
    const service = createMockService({ id: 'test', load });
    expect(service.fetch({ page: 1 })).toBe(10);
    expect(service.fetch({ page: 1 })).toBe(10);
    expect(load).toHaveBeenCalledTimes(1);
    expect(service.fetch({ page: 2 })).toBe(20);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('builds order-independent parameter keys', () => {
    expect(stableKey({ b: 1, a: [2, 3] })).toBe(stableKey({ a: [2, 3], b: 1 }));
    expect(stableKey(undefined)).toBe('undefined');
    expect(stableKey('q3-2026')).toBe('"q3-2026"');
  });
});

describe('useDataQuery', () => {
  it('returns mock data synchronously without a loading state', async () => {
    const pair = pairWith(
      () => 'mock-value',
      async () => 'api-value',
    );
    const { result } = await renderHook(() => useDataQuery(pair, undefined));
    expect(result.current).toMatchObject({
      data: 'mock-value',
      loading: false,
      error: null,
      source: 'mock',
    });
  });

  it('loads API data asynchronously and exposes a loading state first', async () => {
    let resolveFetch: (value: string) => void = () => undefined;
    const apiFetch = () =>
      new Promise<string>((resolve) => {
        resolveFetch = resolve;
      });
    const pair = pairWith(() => 'mock-value', apiFetch);
    // Swap the mock for the API service to exercise the asynchronous branch
    // while the configured source remains 'mock'.
    const { result } = await renderHook(() => useDataQuery({ ...pair, mock: pair.api }, undefined));
    expect(result.current.loading).toBe(true);

    await act(async () => {
      resolveFetch('api-value');
    });
    expect(result.current).toMatchObject({
      data: 'api-value',
      loading: false,
      error: null,
      source: 'api',
    });
  });

  it('exposes API errors and retries', async () => {
    let attempt = 0;
    const apiFetch = jest.fn(async () => {
      attempt += 1;
      if (attempt === 1) throw new ApiError({ kind: 'network', message: 'offline' });
      return 'recovered';
    });
    const pair = pairWith(() => 'mock-value', apiFetch);
    const { result } = await renderHook(() => useDataQuery({ ...pair, mock: pair.api }, undefined));
    await act(async () => {});
    expect(result.current.error?.kind).toBe('network');
    expect(result.current.data).toBeNull();

    await act(async () => {
      result.current.retry();
    });
    await act(async () => {});
    expect(result.current.error).toBeNull();
    expect(result.current.data).toBe('recovered');
    expect(apiFetch).toHaveBeenCalledTimes(2);
  });
});
