export { DashboardScreen } from './components/DashboardScreen';
export {
  getDashboardSnapshot,
  DEFAULT_PERIOD,
  DEFAULT_SCOPE,
  PERIOD_OPTIONS,
  SCOPE_OPTIONS,
} from './mock';
export { formatCount, formatDeltaPercent, formatEtb, formatPercent, periodLabel } from './format';
export type {
  DashboardPeriod,
  DashboardScope,
  DashboardSnapshot,
  DashboardAlert,
  KpiMetric,
  LicenceSummary,
  ReportSummary,
  RevenueSummary,
  TrendPoint,
  RegionalPerformance,
} from './types';
