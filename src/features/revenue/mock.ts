import { PERIOD_OPTIONS } from '@/features/dashboard/mock';
import type { Tone } from '@/types/ui';

import type {
  CategoryBreakdown,
  MonthlyRevenuePoint,
  NamedBreakdown,
  PaymentStatus,
  PeriodComparisonPoint,
  RevenueCategoryKey,
  RevenueFilters,
  RevenuePeriod,
  RevenueSnapshot,
  RevenueTransaction,
} from './types';

/**
 * Illustrative revenue fixtures — NOT official Ministry financial records.
 *
 * Every figure is fabricated for product development and review. All figures are in
 * Ethiopian Birr (ETB). Transactions are the single source of truth: collected revenue,
 * outstanding amounts, category/region/mineral/licence-type breakdowns, monthly trends
 * and period comparisons are all aggregated from these records so they reconcile exactly.
 */

export const DEFAULT_REVENUE_PERIOD: RevenuePeriod = 'q3-2026';

/** Chronological order used for previous-period comparisons and trend bars. */
export const CHRONOLOGICAL_PERIODS: readonly RevenuePeriod[] = [
  'q4-2025',
  'q1-2026',
  'q2-2026',
  'q3-2026',
];

export const REVENUE_CATEGORIES: readonly {
  key: RevenueCategoryKey;
  label: string;
  tone: Tone;
}[] = [
  { key: 'licenseFee', label: 'License fees', tone: 'gold' },
  { key: 'royalties', label: 'Royalties', tone: 'info' },
  { key: 'applicationFee', label: 'Application fees', tone: 'warning' },
  { key: 'penalty', label: 'Penalties', tone: 'neutral' },
];

interface TransactionSpec {
  readonly reference: string;
  readonly date: string;
  readonly licenceNumber?: string;
  readonly holder?: string;
  readonly category: RevenueCategoryKey;
  readonly region: string;
  readonly mineral: string;
  readonly licenceType: string;
  readonly amount: number;
  readonly status: PaymentStatus;
  readonly description: string;
}

/** Maps a calendar month within the illustrative range to its reporting quarter. */
export function getPeriodForDate(date: string): RevenuePeriod {
  const month = date.slice(0, 7);
  switch (month) {
    case '2025-10':
    case '2025-11':
    case '2025-12':
      return 'q4-2025';
    case '2026-01':
    case '2026-02':
    case '2026-03':
      return 'q1-2026';
    case '2026-04':
    case '2026-05':
    case '2026-06':
      return 'q2-2026';
    case '2026-07':
    case '2026-08':
    case '2026-09':
      return 'q3-2026';
    default:
      return 'q3-2026';
  }
}

const TRANSACTION_SPECS: readonly TransactionSpec[] = [
  // Q4 2025 (Oct–Dec)
  {
    reference: 'REV-2025-1001',
    date: '2025-10-14',
    licenceNumber: 'ML-ET-2021-0142',
    holder: 'Abyssinia Minerals PLC',
    category: 'royalties',
    region: 'Oromia',
    mineral: 'Gold',
    licenceType: 'Mining Lease',
    amount: 42_000_000,
    status: 'Paid',
    description: 'Illustrative quarterly royalty assessment.',
  },
  {
    reference: 'REV-2025-1002',
    date: '2025-10-28',
    licenceNumber: 'EL-ET-2020-0387',
    holder: 'Rift Valley Exploration Ltd.',
    category: 'licenseFee',
    region: 'Afar',
    mineral: 'Potash',
    licenceType: 'Exploration Licence',
    amount: 12_500_000,
    status: 'Paid',
    description: 'Illustrative exploration licence fee.',
  },
  {
    reference: 'REV-2025-1003',
    date: '2025-11-11',
    licenceNumber: 'ML-ET-2018-0064',
    holder: 'Blue Nile Cement & Limestone PLC',
    category: 'royalties',
    region: 'Amhara',
    mineral: 'Limestone',
    licenceType: 'Mining Lease',
    amount: 31_000_000,
    status: 'Paid',
    description: 'Illustrative mineral royalty payment.',
  },
  {
    reference: 'REV-2025-1004',
    date: '2025-11-25',
    licenceNumber: 'SML-ET-2022-0091',
    holder: 'Tigray Artisanal Cooperative',
    category: 'applicationFee',
    region: 'Tigray',
    mineral: 'Gold',
    licenceType: 'Small-Scale Mining Licence',
    amount: 3_200_000,
    status: 'Outstanding',
    description: 'Illustrative outstanding fee balance.',
  },
  {
    reference: 'REV-2025-1005',
    date: '2025-12-09',
    licenceNumber: 'EL-ET-2019-0221',
    holder: 'Southern Rift Nickel Resources',
    category: 'licenseFee',
    region: 'SNNPR',
    mineral: 'Nickel',
    licenceType: 'Exploration Licence',
    amount: 9_800_000,
    status: 'Paid',
    description: 'Illustrative annual licence fee.',
  },
  {
    reference: 'REV-2025-1006',
    date: '2025-12-19',
    licenceNumber: 'SML-ET-2017-0048',
    holder: 'Oromia Quarry Operators',
    category: 'penalty',
    region: 'Oromia',
    mineral: 'Construction stone',
    licenceType: 'Small-Scale Mining Licence',
    amount: 1_400_000,
    status: 'Paid',
    description: 'Illustrative late-filing penalty.',
  },

  // Q1 2026 (Jan–Mar)
  {
    reference: 'REV-2026-2001',
    date: '2026-01-13',
    licenceNumber: 'ML-ET-2021-0142',
    holder: 'Abyssinia Minerals PLC',
    category: 'royalties',
    region: 'Oromia',
    mineral: 'Gold',
    licenceType: 'Mining Lease',
    amount: 46_500_000,
    status: 'Paid',
    description: 'Illustrative quarterly royalty assessment.',
  },
  {
    reference: 'REV-2026-2002',
    date: '2026-01-27',
    licenceNumber: 'EL-ET-2024-0510',
    holder: 'Afar Salt & Gypsum Ventures',
    category: 'applicationFee',
    region: 'Afar',
    mineral: 'Gypsum',
    licenceType: 'Exploration Licence',
    amount: 4_100_000,
    status: 'Paid',
    description: 'Illustrative permitting fee.',
  },
  {
    reference: 'REV-2026-2003',
    date: '2026-02-10',
    licenceNumber: 'ML-ET-2018-0064',
    holder: 'Blue Nile Cement & Limestone PLC',
    category: 'royalties',
    region: 'Amhara',
    mineral: 'Limestone',
    licenceType: 'Mining Lease',
    amount: 34_200_000,
    status: 'Paid',
    description: 'Illustrative mineral royalty payment.',
  },
  {
    reference: 'REV-2026-2004',
    date: '2026-02-24',
    licenceNumber: 'EL-ET-2019-0221',
    holder: 'Southern Rift Nickel Resources',
    category: 'licenseFee',
    region: 'SNNPR',
    mineral: 'Nickel',
    licenceType: 'Exploration Licence',
    amount: 10_400_000,
    status: 'Outstanding',
    description: 'Illustrative outstanding annual fee.',
  },
  {
    reference: 'REV-2026-2005',
    date: '2026-03-12',
    licenceNumber: 'ML-ET-2016-0119',
    holder: 'Central Highlands Iron Ore PLC',
    category: 'royalties',
    region: 'Amhara',
    mineral: 'Iron ore',
    licenceType: 'Mining Lease',
    amount: 28_600_000,
    status: 'Paid',
    description: 'Illustrative royalty collection.',
  },
  {
    reference: 'REV-2026-2006',
    date: '2026-03-26',
    licenceNumber: 'SML-ET-2022-0091',
    holder: 'Tigray Artisanal Cooperative',
    category: 'penalty',
    region: 'Tigray',
    mineral: 'Gold',
    licenceType: 'Small-Scale Mining Licence',
    amount: 1_900_000,
    status: 'Paid',
    description: 'Illustrative compliance penalty.',
  },

  // Q2 2026 (Apr–Jun)
  {
    reference: 'REV-2026-3001',
    date: '2026-04-15',
    licenceNumber: 'ML-ET-2021-0142',
    holder: 'Abyssinia Minerals PLC',
    category: 'royalties',
    region: 'Oromia',
    mineral: 'Gold',
    licenceType: 'Mining Lease',
    amount: 51_000_000,
    status: 'Paid',
    description: 'Illustrative quarterly royalty assessment.',
  },
  {
    reference: 'REV-2026-3002',
    date: '2026-04-29',
    licenceNumber: 'EL-ET-2020-0387',
    holder: 'Rift Valley Exploration Ltd.',
    category: 'licenseFee',
    region: 'Afar',
    mineral: 'Potash',
    licenceType: 'Exploration Licence',
    amount: 13_200_000,
    status: 'Paid',
    description: 'Illustrative exploration licence fee.',
  },
  {
    reference: 'REV-2026-3003',
    date: '2026-05-13',
    licenceNumber: 'ML-ET-2018-0064',
    holder: 'Blue Nile Cement & Limestone PLC',
    category: 'royalties',
    region: 'Amhara',
    mineral: 'Limestone',
    licenceType: 'Mining Lease',
    amount: 36_800_000,
    status: 'Paid',
    description: 'Illustrative mineral royalty payment.',
  },
  {
    reference: 'REV-2026-3004',
    date: '2026-05-27',
    licenceNumber: 'SML-ET-2017-0048',
    holder: 'Oromia Quarry Operators',
    category: 'applicationFee',
    region: 'Oromia',
    mineral: 'Construction stone',
    licenceType: 'Small-Scale Mining Licence',
    amount: 2_600_000,
    status: 'Outstanding',
    description: 'Illustrative outstanding fee balance.',
  },
  {
    reference: 'REV-2026-3005',
    date: '2026-06-11',
    licenceNumber: 'EL-ET-2019-0221',
    holder: 'Southern Rift Nickel Resources',
    category: 'licenseFee',
    region: 'SNNPR',
    mineral: 'Nickel',
    licenceType: 'Exploration Licence',
    amount: 10_900_000,
    status: 'Paid',
    description: 'Illustrative annual licence fee.',
  },
  {
    reference: 'REV-2026-3006',
    date: '2026-06-24',
    licenceNumber: 'ML-ET-2016-0119',
    holder: 'Central Highlands Iron Ore PLC',
    category: 'royalties',
    region: 'Amhara',
    mineral: 'Iron ore',
    licenceType: 'Mining Lease',
    amount: 30_400_000,
    status: 'Paid',
    description: 'Illustrative royalty collection.',
  },

  // Q3 2026 (Jul–Sep)
  {
    reference: 'REV-2026-4001',
    date: '2026-07-14',
    licenceNumber: 'ML-ET-2021-0142',
    holder: 'Abyssinia Minerals PLC',
    category: 'royalties',
    region: 'Oromia',
    mineral: 'Gold',
    licenceType: 'Mining Lease',
    amount: 54_500_000,
    status: 'Paid',
    description: 'Illustrative quarterly royalty assessment.',
  },
  {
    reference: 'REV-2026-4002',
    date: '2026-07-28',
    licenceNumber: 'EL-ET-2024-0510',
    holder: 'Afar Salt & Gypsum Ventures',
    category: 'applicationFee',
    region: 'Afar',
    mineral: 'Gypsum',
    licenceType: 'Exploration Licence',
    amount: 4_500_000,
    status: 'Paid',
    description: 'Illustrative permitting fee.',
  },
  {
    reference: 'REV-2026-4003',
    date: '2026-08-11',
    licenceNumber: 'ML-ET-2018-0064',
    holder: 'Blue Nile Cement & Limestone PLC',
    category: 'royalties',
    region: 'Amhara',
    mineral: 'Limestone',
    licenceType: 'Mining Lease',
    amount: 38_900_000,
    status: 'Paid',
    description: 'Illustrative mineral royalty payment.',
  },
  {
    reference: 'REV-2026-4004',
    date: '2026-08-25',
    licenceNumber: 'EL-ET-2019-0221',
    holder: 'Southern Rift Nickel Resources',
    category: 'licenseFee',
    region: 'SNNPR',
    mineral: 'Nickel',
    licenceType: 'Exploration Licence',
    amount: 11_300_000,
    status: 'Outstanding',
    description: 'Illustrative outstanding annual fee.',
  },
  {
    reference: 'REV-2026-4005',
    date: '2026-09-09',
    licenceNumber: 'EL-ET-2020-0387',
    holder: 'Rift Valley Exploration Ltd.',
    category: 'licenseFee',
    region: 'Afar',
    mineral: 'Potash',
    licenceType: 'Exploration Licence',
    amount: 13_800_000,
    status: 'Paid',
    description: 'Illustrative exploration licence fee.',
  },
  {
    reference: 'REV-2026-4006',
    date: '2026-09-22',
    licenceNumber: 'ML-ET-2016-0119',
    holder: 'Central Highlands Iron Ore PLC',
    category: 'penalty',
    region: 'Amhara',
    mineral: 'Iron ore',
    licenceType: 'Mining Lease',
    amount: 2_100_000,
    status: 'Paid',
    description: 'Illustrative compliance penalty.',
  },
];

export const MOCK_TRANSACTIONS: readonly RevenueTransaction[] = TRANSACTION_SPECS.map((spec) => ({
  ...spec,
  period: getPeriodForDate(spec.date),
}));

export const DEFAULT_REVENUE_FILTERS: RevenueFilters = {
  search: '',
  status: 'All',
  category: 'All',
  region: 'All',
};

export const REVENUE_REGIONS: readonly string[] = Array.from(
  new Set(MOCK_TRANSACTIONS.map((t) => t.region)),
).sort();

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function monthLabel(month: string): string {
  const index = Number(month.slice(5, 7)) - 1;
  return MONTH_NAMES[index] ?? month;
}

function groupAmounts(
  transactions: readonly RevenueTransaction[],
  keyOf: (t: RevenueTransaction) => string,
): Map<string, number> {
  const totals = new Map<string, number>();
  for (const transaction of transactions) {
    const key = keyOf(transaction);
    totals.set(key, (totals.get(key) ?? 0) + transaction.amount);
  }
  return totals;
}

function toNamedBreakdown(totals: Map<string, number>): NamedBreakdown[] {
  return Array.from(totals, ([name, amount]) => ({ name, amount })).sort(
    (a, b) => b.amount - a.amount || a.name.localeCompare(b.name),
  );
}

/** Builds a fully reconciled revenue snapshot for a reporting period. */
export function getRevenueSnapshot(period: RevenuePeriod): RevenueSnapshot {
  const periodTransactions = MOCK_TRANSACTIONS.filter((t) => t.period === period);
  const collectedTransactions = periodTransactions.filter((t) => t.status === 'Paid');
  const outstandingTransactions = periodTransactions.filter((t) => t.status === 'Outstanding');
  const collected = collectedTransactions.reduce((sum, t) => sum + t.amount, 0);
  const outstanding = outstandingTransactions.reduce((sum, t) => sum + t.amount, 0);
  const billed = collected + outstanding;

  const periodIndex = CHRONOLOGICAL_PERIODS.indexOf(period);
  const previousPeriod = periodIndex > 0 ? CHRONOLOGICAL_PERIODS[periodIndex - 1] : undefined;
  const previousCollected = previousPeriod
    ? MOCK_TRANSACTIONS.filter((t) => t.period === previousPeriod && t.status === 'Paid').reduce(
        (sum, t) => sum + t.amount,
        0,
      )
    : null;
  const deltaPercent =
    previousCollected && previousCollected > 0
      ? ((collected - previousCollected) / previousCollected) * 100
      : null;

  const categoryTotals = groupAmounts(collectedTransactions, (t) => t.category);
  const byCategory: CategoryBreakdown[] = REVENUE_CATEGORIES.map((category) => ({
    ...category,
    amount: categoryTotals.get(category.key) ?? 0,
  }));

  const monthlyTotals = groupAmounts(collectedTransactions, (t) => t.date.slice(0, 7));
  const monthly: MonthlyRevenuePoint[] = Array.from(monthlyTotals, ([month, amount]) => ({
    month,
    label: monthLabel(month),
    amount,
  })).sort((a, b) => a.month.localeCompare(b.month));

  const periodComparison: PeriodComparisonPoint[] = CHRONOLOGICAL_PERIODS.map((value) => {
    const rows = MOCK_TRANSACTIONS.filter((t) => t.period === value);
    return {
      period: value,
      label: PERIOD_OPTIONS.find((option) => option.value === value)?.label ?? value,
      collected: rows.filter((t) => t.status === 'Paid').reduce((sum, t) => sum + t.amount, 0),
      outstanding: rows
        .filter((t) => t.status === 'Outstanding')
        .reduce((sum, t) => sum + t.amount, 0),
    };
  });

  const transactions = [...periodTransactions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.reference.localeCompare(a.reference),
  );

  return {
    period,
    collected,
    outstanding,
    previousCollected,
    deltaPercent,
    collectionRate: billed === 0 ? 0 : (collected / billed) * 100,
    cumulativeCollected: MOCK_TRANSACTIONS.filter((t) => t.status === 'Paid').reduce(
      (sum, t) => sum + t.amount,
      0,
    ),
    byCategory,
    byRegion: toNamedBreakdown(groupAmounts(collectedTransactions, (t) => t.region)),
    byMineral: toNamedBreakdown(groupAmounts(collectedTransactions, (t) => t.mineral)),
    byLicenceType: toNamedBreakdown(groupAmounts(collectedTransactions, (t) => t.licenceType)),
    monthly,
    periodComparison,
    transactions,
  };
}

/** True when a transaction satisfies every active filter. */
export function matchesRevenueFilters(
  transaction: RevenueTransaction,
  filters: RevenueFilters,
): boolean {
  const query = filters.search.trim().toLowerCase();
  const searchable = [
    transaction.reference,
    transaction.licenceNumber ?? '',
    transaction.holder ?? '',
    transaction.category,
    REVENUE_CATEGORIES.find((c) => c.key === transaction.category)?.label ?? '',
    transaction.region,
    transaction.mineral,
    transaction.licenceType,
    transaction.description,
  ]
    .join(' ')
    .toLowerCase();

  if (query.length > 0 && !searchable.includes(query)) return false;
  if (filters.status !== 'All' && transaction.status !== filters.status) return false;
  if (filters.category !== 'All' && transaction.category !== filters.category) return false;
  if (filters.region !== 'All' && transaction.region !== filters.region) return false;
  return true;
}

export function filterRevenueTransactions(
  transactions: readonly RevenueTransaction[],
  filters: RevenueFilters,
): RevenueTransaction[] {
  return transactions.filter((transaction) => matchesRevenueFilters(transaction, filters));
}

export function getRevenueTransaction(reference: string): RevenueTransaction | undefined {
  return MOCK_TRANSACTIONS.find((transaction) => transaction.reference === reference);
}
