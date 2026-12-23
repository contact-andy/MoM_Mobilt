import { API_CONTRACTS } from '@/services/api/contracts';
import { createApiService, createMockService, useDataQuery } from '@/services/data-source';

import { getComplianceSnapshot, getReportByReference } from './mock';
import type { ComplianceSnapshot, ReportRecord } from './types';

/** Interchangeable reports and compliance data sources. */
export const complianceDataSource = {
  mock: createMockService<void, ComplianceSnapshot>({
    id: 'reports',
    load: () => getComplianceSnapshot(),
  }),
  api: createApiService<void, ComplianceSnapshot>({
    id: 'reports',
    contract: API_CONTRACTS.reports,
  }),
};

export const reportDetailDataSource = {
  mock: createMockService<string, ReportRecord | undefined>({
    id: 'report-detail',
    load: (reference) => getReportByReference(reference),
  }),
  api: createApiService<string, ReportRecord | undefined>({
    id: 'report-detail',
    contract: API_CONTRACTS.reportDetail,
  }),
};

export function useComplianceSnapshot() {
  return useDataQuery(complianceDataSource, undefined);
}

export function useReport(reference: string) {
  return useDataQuery(reportDetailDataSource, reference);
}
