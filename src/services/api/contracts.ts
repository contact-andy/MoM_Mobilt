/**
 * Backend API contract registry.
 *
 * No endpoint documentation, OpenAPI/Swagger file or Postman collection exists in
 * this repository, and `EXPO_PUBLIC_API_BASE_URL` is still a placeholder. Rather
 * than guessing paths or response fields, each required read-only resource is
 * recorded here with its verification status. A resource can only be requested
 * once its contract is `verified` and a real `path` is recorded (see
 * `docs/api-integration.md`).
 */

export type ApiContractStatus = 'verified' | 'awaiting-backend-contract';

export interface ApiResourceContract {
  readonly id: string;
  readonly title: string;
  /** What the mobile UI needs from the resource. */
  readonly description: string;
  readonly status: ApiContractStatus;
  /** Verified endpoint path, or `null` while the contract is unknown. */
  readonly path: string | null;
  readonly notes: string;
}

function defineContract(input: Omit<ApiResourceContract, 'status' | 'path'>): ApiResourceContract {
  return { ...input, status: 'awaiting-backend-contract', path: null };
}

export const API_CONTRACTS = {
  authentication: defineContract({
    id: 'authentication',
    title: 'Authentication',
    description:
      'Sign in with Ministry credentials, sign out, and read the current user with roles, permissions and data scope.',
    notes:
      'No auth documentation exists. Token format, refresh behaviour, user/permission payload and error codes are all unconfirmed.',
  }),
  dashboardSummary: defineContract({
    id: 'dashboard-summary',
    title: 'Dashboard summary',
    description:
      'Executive KPIs, licence/revenue/report summaries, trend points, regional performance and recent alerts for a reporting period and scope.',
    notes:
      'Needs documented period/scope parameters and the response envelope for each summary block.',
  }),
  licences: defineContract({
    id: 'licences',
    title: 'Licence monitoring list',
    description:
      'Licence records with search, status, type, region and expiry filters plus pagination.',
    notes: 'Pagination and filter parameter names are undocumented.',
  }),
  licenceDetail: defineContract({
    id: 'licence-detail',
    title: 'Licence detail',
    description: 'A single licence with holder, region, dates, compliance summary and timeline.',
    notes: 'Timeline event shape and whether compliance counts are server-computed are unknown.',
  }),
  revenue: defineContract({
    id: 'revenue',
    title: 'Revenue monitoring',
    description:
      'Collected and outstanding amounts, collection rate, category/region/mineral/licence-type breakdowns, monthly and period comparisons, and transaction list.',
    notes:
      'Financial figures must be authoritative from the backend (product requirements §Revenue).',
  }),
  revenueTransaction: defineContract({
    id: 'revenue-transaction',
    title: 'Revenue transaction detail',
    description: 'A single read-only revenue transaction by reference.',
    notes: 'Reference format and whether amounts are integer minor units are unknown.',
  }),
  reports: defineContract({
    id: 'reports',
    title: 'Reports and compliance',
    description:
      'Report obligations with status, type, region, period filters and compliance aggregates.',
    notes: 'Status vocabulary and deadline rules must come from the backend.',
  }),
  reportDetail: defineContract({
    id: 'report-detail',
    title: 'Report detail',
    description: 'A single report with review status, dates and compliance observations.',
    notes: 'Observation/remark fields are undocumented.',
  }),
  alerts: defineContract({
    id: 'alerts',
    title: 'Alerts and notifications',
    description:
      'Consolidated alerts with category, priority, read state and related entity links.',
    notes: 'Read-state persistence and delivery mechanisms belong to a later phase.',
  }),
  analytics: defineContract({
    id: 'analytics',
    title: 'Executive analytics',
    description:
      'Cross-module aggregations: licence distribution and trends, revenue trends and breakdowns, compliance trends, regional comparisons and period comparisons.',
    notes:
      'Whether analytics is a dedicated endpoint or client-side aggregation of other resources is undecided.',
  }),
} as const satisfies Record<string, ApiResourceContract>;

export const API_CONTRACT_LIST: readonly ApiResourceContract[] = Object.values(API_CONTRACTS);

/** A resource is only callable with a verified contract and a concrete path. */
export function isContractAvailable(contract: ApiResourceContract): boolean {
  return contract.status === 'verified' && contract.path !== null;
}

export const AVAILABLE_CONTRACT_COUNT = API_CONTRACT_LIST.filter(isContractAvailable).length;
