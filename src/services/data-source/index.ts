export { createApiService, createMockService } from './factories';
export type { ApiServiceConfig, MockServiceConfig } from './factories';
export { getRequestedDataSource, resolveDataService } from './resolve';
export { stableKey } from './keys';
export { useDataQuery } from './useDataQuery';
export type {
  ApiDataService,
  DataQueryResult,
  DataService,
  DataSourceKind,
  DataSourcePair,
  MaybeAsync,
} from './types';
