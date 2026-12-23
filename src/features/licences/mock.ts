import { getExpiryBucket } from './expiry';
import type {
  Licence,
  LicenceFilters,
  LicenceStatus,
  LicenceTimelineEvent,
  LicenceType,
  ExpiryBucket,
} from './types';

/**
 * Illustrative mock licence data.
 *
 * These are NOT real Ministry records. Names, licence numbers, dates and compliance
 * figures are fabricated for product development and review only. The dataset is kept
 * separate from UI so an API service can replace it later.
 *
 * Dates are relative to a fixed illustrative reference date so expiry buckets remain
 * deterministic in tests and demos: 2026-12-23.
 */
export const MOCK_TODAY = '2026-12-23';

function makeTimeline(
  id: string,
  grantDate: string,
  options: { renewed?: string; suspended?: string; statusChanged?: string; expired?: string },
): Licence['timeline'] {
  const events: LicenceTimelineEvent[] = [
    {
      id: `${id}-granted`,
      date: grantDate,
      title: 'Licence granted',
      description: 'Illustrative grant event.',
      tone: 'success',
    },
  ];
  if (options.renewed) {
    events.push({
      id: `${id}-renewed`,
      date: options.renewed,
      title: 'Renewed',
      description: 'Illustrative renewal event.',
      tone: 'info',
    });
  }
  if (options.suspended) {
    events.push({
      id: `${id}-suspended`,
      date: options.suspended,
      title: 'Status changed — suspended',
      description: 'Illustrative suspension event.',
      tone: 'warning',
    });
  }
  if (options.statusChanged) {
    events.push({
      id: `${id}-status`,
      date: options.statusChanged,
      title: 'Status changed',
      description: 'Illustrative status review event.',
      tone: 'info',
    });
  }
  if (options.expired) {
    events.push({
      id: `${id}-expired`,
      date: options.expired,
      title: 'Expired',
      description: 'Illustrative expiry event.',
      tone: 'danger',
    });
  }
  return events.sort((a, b) => a.date.localeCompare(b.date));
}

export const MOCK_LICENCES: readonly Licence[] = [
  {
    id: 'lic-001',
    licenceNumber: 'ML-ET-2021-0142',
    holder: 'Abyssinia Minerals PLC',
    mineral: 'Gold',
    minerals: ['Gold', 'Silver'],
    type: 'Mining Lease',
    region: 'Oromia',
    location: 'West Shewa Zone, Ambo',
    status: 'Active',
    grantDate: '2021-03-15',
    expiryDate: '2029-03-14',
    durationYears: 8,
    compliance: {
      reportsDue: 4,
      reportsSubmitted: 4,
      reportsOverdue: 0,
      note: 'All periodic reports submitted for the current cycle (illustrative).',
    },
    timeline: makeTimeline('lic-001', '2021-03-15', { renewed: '2025-03-15' }),
  },
  {
    id: 'lic-002',
    licenceNumber: 'EL-ET-2020-0387',
    holder: 'Rift Valley Exploration Ltd.',
    mineral: 'Potash',
    minerals: ['Potash', 'Lithium'],
    type: 'Exploration Licence',
    region: 'Afar',
    location: 'Afar Depression, Gewane',
    status: 'Active',
    grantDate: '2020-06-01',
    expiryDate: '2027-01-10',
    durationYears: 3,
    compliance: {
      reportsDue: 2,
      reportsSubmitted: 2,
      reportsOverdue: 0,
      note: 'Exploration progress reports up to date (illustrative).',
    },
    timeline: makeTimeline('lic-002', '2020-06-01', { statusChanged: '2024-01-10' }),
  },
  {
    id: 'lic-003',
    licenceNumber: 'SML-ET-2022-0091',
    holder: 'Tigray Artisanal Cooperative',
    mineral: 'Gold',
    minerals: ['Gold'],
    type: 'Small-Scale Mining Licence',
    region: 'Tigray',
    location: 'Central Tigray, Adwa',
    status: 'Active',
    grantDate: '2022-02-20',
    expiryDate: '2027-01-15',
    durationYears: 5,
    compliance: {
      reportsDue: 4,
      reportsSubmitted: 3,
      reportsOverdue: 1,
      note: 'One quarterly report overdue (illustrative).',
    },
    timeline: makeTimeline('lic-003', '2022-02-20', {}),
  },
  {
    id: 'lic-004',
    licenceNumber: 'ML-ET-2018-0064',
    holder: 'Blue Nile Cement & Limestone PLC',
    mineral: 'Limestone',
    minerals: ['Limestone', 'Clay'],
    type: 'Mining Lease',
    region: 'Amhara',
    location: 'North Shewa, Dessie',
    status: 'Active',
    grantDate: '2018-09-01',
    expiryDate: '2027-02-28',
    durationYears: 7,
    compliance: {
      reportsDue: 4,
      reportsSubmitted: 4,
      reportsOverdue: 0,
      note: 'Compliant for the current reporting cycle (illustrative).',
    },
    timeline: makeTimeline('lic-004', '2018-09-01', { renewed: '2024-09-01' }),
  },
  {
    id: 'lic-005',
    licenceNumber: 'EL-ET-2019-0221',
    holder: 'Southern Rift Nickel Resources',
    mineral: 'Nickel',
    minerals: ['Nickel', 'Cobalt'],
    type: 'Exploration Licence',
    region: 'SNNPR',
    location: 'Sidama Zone, Yirgalem',
    status: 'Suspended',
    grantDate: '2019-11-12',
    expiryDate: '2028-05-10',
    durationYears: 3,
    compliance: {
      reportsDue: 3,
      reportsSubmitted: 1,
      reportsOverdue: 2,
      note: 'Suspended pending illustrative compliance review.',
    },
    timeline: makeTimeline('lic-005', '2019-11-12', {
      renewed: '2023-05-10',
      suspended: '2026-08-18',
    }),
  },
  {
    id: 'lic-006',
    licenceNumber: 'SML-ET-2017-0048',
    holder: 'Oromia Quarry Operators',
    mineral: 'Construction stone',
    minerals: ['Construction stone'],
    type: 'Small-Scale Mining Licence',
    region: 'Oromia',
    location: 'East Shewa, Bishoftu',
    status: 'Expired',
    grantDate: '2017-04-03',
    expiryDate: '2026-11-30',
    durationYears: 5,
    compliance: {
      reportsDue: 4,
      reportsSubmitted: 2,
      reportsOverdue: 2,
      note: 'Expired; illustrative compliance follow-up pending.',
    },
    timeline: makeTimeline('lic-006', '2017-04-03', {
      renewed: '2022-04-03',
      expired: '2026-11-30',
    }),
  },
  {
    id: 'lic-007',
    licenceNumber: 'ML-ET-2016-0119',
    holder: 'Central Highlands Iron Ore PLC',
    mineral: 'Iron ore',
    minerals: ['Iron ore'],
    type: 'Mining Lease',
    region: 'Amhara',
    location: 'West Gojjam, Bahir Dar',
    status: 'Active',
    grantDate: '2016-08-22',
    expiryDate: '2027-02-20',
    durationYears: 10,
    compliance: {
      reportsDue: 4,
      reportsSubmitted: 3,
      reportsOverdue: 1,
      note: 'Approaching expiry; illustrative renewal monitoring.',
    },
    timeline: makeTimeline('lic-007', '2016-08-22', { renewed: '2022-08-22' }),
  },
  {
    id: 'lic-008',
    licenceNumber: 'EL-ET-2024-0510',
    holder: 'Afar Salt & Gypsum Ventures',
    mineral: 'Gypsum',
    minerals: ['Gypsum', 'Salt'],
    type: 'Exploration Licence',
    region: 'Afar',
    location: 'Afar Depression, Abala',
    status: 'Active',
    grantDate: '2024-05-10',
    expiryDate: '2027-03-18',
    durationYears: 2,
    compliance: {
      reportsDue: 2,
      reportsSubmitted: 2,
      reportsOverdue: 0,
      note: 'Up to date (illustrative).',
    },
    timeline: makeTimeline('lic-008', '2024-05-10', {}),
  },
];

export const LICENCE_STATUSES: readonly LicenceStatus[] = ['Active', 'Expired', 'Suspended'];
export const LICENCE_TYPES: readonly LicenceType[] = [
  'Mining Lease',
  'Exploration Licence',
  'Small-Scale Mining Licence',
];
export const LICENCE_REGIONS: readonly string[] = Array.from(
  new Set(MOCK_LICENCES.map((licence) => licence.region)),
).sort();

export const DEFAULT_LICENCE_FILTERS: LicenceFilters = {
  search: '',
  status: 'All',
  type: 'All',
  region: 'All',
  expiry: 'All',
};

/** True when the licence matches every active filter. */
export function matchesLicenceFilters(
  licence: Licence,
  filters: LicenceFilters,
  today?: Date,
): boolean {
  const query = filters.search.trim().toLowerCase();
  const searchable = [
    licence.licenceNumber,
    licence.holder,
    licence.mineral,
    ...licence.minerals,
    licence.type,
    licence.region,
    licence.location,
  ]
    .join(' ')
    .toLowerCase();

  if (query.length > 0 && !searchable.includes(query)) return false;
  if (filters.status !== 'All' && licence.status !== filters.status) return false;
  if (filters.type !== 'All' && licence.type !== filters.type) return false;
  if (filters.region !== 'All' && licence.region !== filters.region) return false;
  if (filters.expiry !== 'All') {
    const date = today ?? new Date(`${MOCK_TODAY}T00:00:00Z`);
    if (getExpiryBucket(licence.expiryDate, date) !== (filters.expiry as ExpiryBucket))
      return false;
  }
  return true;
}

export function filterLicences(
  licences: readonly Licence[],
  filters: LicenceFilters,
  today?: Date,
): Licence[] {
  return licences.filter((licence) => matchesLicenceFilters(licence, filters, today));
}

export function getLicenceById(id: string): Licence | undefined {
  return MOCK_LICENCES.find((licence) => licence.id === id);
}
