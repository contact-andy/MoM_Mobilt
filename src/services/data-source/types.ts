import type { ApiResourceContract } from '../api/contracts';
import type { ApiError } from '../api/errors';

/** Which implementation of a feature data source is active. */
export type DataSourceKind = 'mock' | 'api';

export type MaybeAsync<T> = T | Promise<T>;

/**
 * A feature data source.
 *
 * Mock services must be synchronous and pure (in-memory selectors over the
 * illustrative fixtures); API services are asynchronous. The shared query hook
 * relies on this so existing screens keep rendering mock data without a loading
 * flash while API-backed screens get full loading/error states.
 */
export interface DataService<TParams, TResult> {
  readonly id: string;
  readonly source: DataSourceKind;
  fetch(params: TParams): MaybeAsync<TResult>;
}

/** API-backed service, bound to a contract that may not be verified yet. */
export interface ApiDataService<TParams, TResult> extends DataService<TParams, TResult> {
  readonly source: 'api';
  readonly contract: ApiResourceContract;
  readonly available: boolean;
}

/** Interchangeable mock and API implementations for one feature resource. */
export interface DataSourcePair<TParams, TResult> {
  readonly mock: DataService<TParams, TResult>;
  readonly api: ApiDataService<TParams, TResult>;
}

export interface DataQueryResult<TResult> {
  readonly data: TResult | null;
  readonly loading: boolean;
  readonly error: ApiError | null;
  readonly source: DataSourceKind;
  readonly retry: () => void;
}
