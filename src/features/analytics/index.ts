export { AnalyticsScreen } from './components/AnalyticsScreen';
export { useAnalyticsSnapshot, analyticsDataSource } from './service';
export {
  DEFAULT_ANALYTICS_PERIOD,
  DEFAULT_ANALYTICS_SCOPE,
  buildAnalyticsSnapshot,
  percentChange,
  regionForScope,
  shareOf,
} from './mock';
export { formatCount, formatDelta, formatEtb, formatRate, formatUnit } from './format';
export type {
  AnalyticsMetric,
  AnalyticsParams,
  AnalyticsSnapshot,
  AnalyticsUnit,
  ComplianceTrendPoint,
  CountTrendPoint,
  LicenceDistributionSlice,
  LicenceTypeSlice,
  NamedShare,
  PeriodComparisonRow,
  RegionalPerformanceRow,
  RevenueTrendPoint,
} from './types';
