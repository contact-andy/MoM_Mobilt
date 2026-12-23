import { env } from '@/config';

import type { DataService, DataSourceKind, DataSourcePair } from './types';

/** The data source requested by configuration (`EXPO_PUBLIC_DATA_SOURCE`). */
export function getRequestedDataSource(): DataSourceKind {
  return env.dataSource;
}

/**
 * Chooses the service to use.
 *
 * The API implementation is selected only when it was requested *and* its
 * backend contract is verified and available. Otherwise the mock service keeps
 * the UI working, so an unavailable endpoint never breaks a screen.
 */
export function resolveDataService<TParams, TResult>(
  pair: DataSourcePair<TParams, TResult>,
  requested: DataSourceKind = getRequestedDataSource(),
): DataService<TParams, TResult> {
  return requested === 'api' && pair.api.available ? pair.api : pair.mock;
}
