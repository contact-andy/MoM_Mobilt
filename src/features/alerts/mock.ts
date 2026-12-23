import { EXPIRY_BUCKET_LABELS, getExpiryBucket } from '@/features/licences/expiry';
import { MOCK_LICENCES, MOCK_TODAY } from '@/features/licences/mock';
import { getComplianceSnapshot } from '@/features/reports/mock';
import { MOCK_TRANSACTIONS } from '@/features/revenue/mock';
import type { Tone } from '@/types/ui';

import type {
  AlertCategory,
  AlertDateFilter,
  AlertFilters,
  AlertPriority,
  AlertRecord,
  RelatedEntityType,
} from './types';

/**
 * Illustrative alerts derived from the existing licence, report and revenue fixtures.
 *
 * Alert text, priority and read state are illustrative monitoring metadata, NOT real
 * Ministry notifications. No push, SMS, email or backend delivery is modelled.
 */

export const ALERT_REFERENCE_DATE = '2026-12-23T12:00:00Z';

export const DEFAULT_ALERT_FILTERS: AlertFilters = {
  search: '',
  category: 'All',
  priority: 'All',
  readState: 'All',
  date: 'All',
};

export const ALERT_CATEGORIES: readonly AlertCategory[] = [
  'Licence expiry',
  'Overdue reports',
  'Compliance issues',
  'Revenue/payment issues',
  'General system announcements',
];

export const ALERT_PRIORITIES: readonly { priority: AlertPriority; tone: Tone }[] = [
  { priority: 'Critical', tone: 'danger' },
  { priority: 'High', tone: 'warning' },
  { priority: 'Medium', tone: 'gold' },
  { priority: 'Low', tone: 'info' },
];

export const ALERT_DATE_FILTERS: readonly AlertDateFilter[] = [
  'All',
  'Today',
  'Last 7 days',
  'Older',
];

const CATEGORY_SLUGS: Record<AlertCategory, string> = {
  'Licence expiry': 'licence-expiry',
  'Overdue reports': 'overdue-reports',
  'Compliance issues': 'compliance-issues',
  'Revenue/payment issues': 'revenue-issues',
  'General system announcements': 'announcement',
};

/** Alerts read in the initial illustrative state; all others start unread. */
const INITIALLY_READ_IDS: readonly string[] = [
  alertId('Licence expiry', 'lic-006'),
  alertId('Overdue reports', 'RPT-2025-0103'),
  alertId('Revenue/payment issues', 'REV-2026-3004'),
];

function alertId(category: AlertCategory, reference: string): string {
  return `alert-${CATEGORY_SLUGS[category]}-${reference.toLowerCase()}`;
}

function makeAlert(input: {
  category: AlertCategory;
  priority: AlertPriority;
  reference: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  createdAt: string;
  entityType: RelatedEntityType;
  entityLabel: string;
  href?: string;
}): AlertRecord {
  const id = alertId(input.category, input.reference);
  return {
    id,
    title: input.title,
    shortDescription: input.shortDescription,
    fullDescription: input.fullDescription,
    category: input.category,
    priority: input.priority,
    createdAt: input.createdAt,
    relatedEntity: {
      type: input.entityType,
      label: input.entityLabel,
      reference: input.entityType === 'system' ? undefined : input.reference,
      href: input.href,
    },
    isRead: INITIALLY_READ_IDS.includes(id),
  };
}

function buildAlerts(): AlertRecord[] {
  const alerts: AlertRecord[] = [];
  const referenceDate = new Date(`${MOCK_TODAY}T00:00:00Z`);

  // 1. Licence expiry — from actual mock expiry buckets (expired or within 30 days).
  for (const licence of MOCK_LICENCES) {
    const bucket = getExpiryBucket(licence.expiryDate, referenceDate);
    if (bucket !== 'expired' && bucket !== 'within30') continue;
    alerts.push(
      makeAlert({
        category: 'Licence expiry',
        priority: bucket === 'expired' ? 'Critical' : 'High',
        reference: licence.id,
        title: `${licence.licenceNumber}: ${EXPIRY_BUCKET_LABELS[bucket]}`,
        shortDescription: `${licence.holder} · expires ${licence.expiryDate} (illustrative).`,
        fullDescription: `Illustrative expiry monitoring alert for ${licence.licenceNumber} (${licence.holder}), ${licence.region}. Status: ${EXPIRY_BUCKET_LABELS[bucket]}, expiry date ${licence.expiryDate}. This is mock data, not an official Ministry expiry notice.`,
        createdAt: `${MOCK_TODAY}T08:00:00Z`,
        entityType: 'licence',
        entityLabel: licence.licenceNumber,
        href: `/licence/${licence.id}`,
      }),
    );
  }

  // 2. Overdue reports — from the compliance snapshot.
  for (const report of getComplianceSnapshot().overdueReports) {
    alerts.push(
      makeAlert({
        category: 'Overdue reports',
        priority: 'Critical',
        reference: report.reference,
        title: `Overdue: ${report.reportType}`,
        shortDescription: `${report.reference} · ${report.licenceNumber} · due ${report.dueDate}.`,
        fullDescription: `Illustrative overdue report alert for ${report.reference} (${report.reportType}) linked to ${report.licenceNumber}, ${report.licenceHolder}. Due date ${report.dueDate}; no submission recorded in the mock dataset.`,
        createdAt: '2026-12-20T09:00:00Z',
        entityType: 'report',
        entityLabel: report.reference,
        href: `/report/${report.reference}`,
      }),
    );
  }

  // 3. Compliance issues — from rejected report records.
  for (const report of getComplianceSnapshot().reports.filter((r) => r.status === 'Rejected')) {
    alerts.push(
      makeAlert({
        category: 'Compliance issues',
        priority: 'High',
        reference: report.reference,
        title: `Rejected report: ${report.reportType}`,
        shortDescription: `${report.reference} · ${report.licenceNumber} · compliance follow-up.`,
        fullDescription: `Illustrative compliance alert for ${report.reference} (${report.reportType}), associated with ${report.licenceNumber} (${report.licenceHolder}): ${report.complianceObservation ?? 'Review requested in the mock dataset.'}`,
        createdAt: `${report.submissionDate ?? report.dueDate}T10:30:00Z`,
        entityType: 'report',
        entityLabel: report.reference,
        href: `/report/${report.reference}`,
      }),
    );
  }

  // 4. Revenue/payment issues — from outstanding revenue transactions (two most recent).
  const outstanding = MOCK_TRANSACTIONS.filter((t) => t.status === 'Outstanding')
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 2);
  for (const transaction of outstanding) {
    alerts.push(
      makeAlert({
        category: 'Revenue/payment issues',
        priority: 'Medium',
        reference: transaction.reference,
        title: 'Outstanding revenue assessment',
        shortDescription: `${transaction.reference} · ${transaction.region} · ${transaction.mineral}.`,
        fullDescription: `Illustrative outstanding revenue alert for ${transaction.reference} dated ${transaction.date} in ${transaction.region} (${transaction.mineral}). Amount and status are illustrative mock figures; no payment action is available.`,
        createdAt: `${transaction.date}T11:00:00Z`,
        entityType: 'revenue',
        entityLabel: transaction.reference,
        href: `/revenue-transaction/${transaction.reference}`,
      }),
    );
  }

  // 5. General system announcement — no entity or workflow action.
  alerts.push(
    makeAlert({
      category: 'General system announcements',
      priority: 'Low',
      reference: 'mock-data-notice',
      title: 'Illustrative monitoring dataset',
      shortDescription: 'All figures and alerts in this app are mock data for review only.',
      fullDescription:
        'Illustrative system announcement: all dashboards, licence records, revenue transactions, reports and alerts in this app are mock data for product development and review. They are not official Ministry records and no notification delivery is configured.',
      createdAt: `${MOCK_TODAY}T07:00:00Z`,
      entityType: 'system',
      entityLabel: 'Executive Monitor',
    }),
  );

  return alerts;
}

export const MOCK_ALERTS: readonly AlertRecord[] = buildAlerts();

export const DEFAULT_ALERT_COUNTS = {
  total: MOCK_ALERTS.length,
  unread: MOCK_ALERTS.filter((alert) => !alert.isRead).length,
  critical: MOCK_ALERTS.filter((alert) => alert.priority === 'Critical').length,
};

/** UTC calendar-day difference between the reference date and a timestamp. */
export function daysSinceAlert(
  createdAt: string,
  reference: string = ALERT_REFERENCE_DATE,
): number {
  const ref = new Date(reference);
  const todayUtc = Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), ref.getUTCDate());
  const created = new Date(createdAt);
  const createdUtc = Date.UTC(
    created.getUTCFullYear(),
    created.getUTCMonth(),
    created.getUTCDate(),
  );
  return Math.round((todayUtc - createdUtc) / 86_400_000);
}

/** Mutually exclusive date buckets: Today, Last 7 days (1–7), Older (>7). */
export function getAlertDateBucket(
  createdAt: string,
  reference: string = ALERT_REFERENCE_DATE,
): Exclude<AlertDateFilter, 'All'> {
  const days = daysSinceAlert(createdAt, reference);
  if (days <= 0) return 'Today';
  if (days <= 7) return 'Last 7 days';
  return 'Older';
}

export function matchesAlertFilters(alert: AlertRecord, filters: AlertFilters): boolean {
  const query = filters.search.trim().toLowerCase();
  const searchable = [
    alert.title,
    alert.shortDescription,
    alert.fullDescription,
    alert.category,
    alert.priority,
    alert.relatedEntity.label,
    alert.relatedEntity.reference ?? '',
  ]
    .join(' ')
    .toLowerCase();

  if (query.length > 0 && !searchable.includes(query)) return false;
  if (filters.category !== 'All' && alert.category !== filters.category) return false;
  if (filters.priority !== 'All' && alert.priority !== filters.priority) return false;
  if (filters.readState === 'Unread' && alert.isRead) return false;
  if (filters.readState === 'Read' && !alert.isRead) return false;
  if (filters.date !== 'All' && getAlertDateBucket(alert.createdAt) !== filters.date) return false;
  return true;
}

export function filterAlerts(alerts: readonly AlertRecord[], filters: AlertFilters): AlertRecord[] {
  return alerts.filter((alert) => matchesAlertFilters(alert, filters));
}

export function getAlertSummary(alerts: readonly AlertRecord[]) {
  const byCategory = Object.fromEntries(
    ALERT_CATEGORIES.map((category) => [category, 0]),
  ) as Record<AlertCategory, number>;
  const byPriority = Object.fromEntries(
    ALERT_PRIORITIES.map(({ priority }) => [priority, 0]),
  ) as Record<AlertPriority, number>;
  let unread = 0;

  for (const alert of alerts) {
    byCategory[alert.category] += 1;
    byPriority[alert.priority] += 1;
    if (!alert.isRead) unread += 1;
  }

  return {
    total: alerts.length,
    unread,
    critical: byPriority.Critical,
    read: alerts.length - unread,
    byCategory,
    byPriority,
  };
}

export function getAlertById(alerts: readonly AlertRecord[], id: string): AlertRecord | undefined {
  return alerts.find((alert) => alert.id === id);
}
