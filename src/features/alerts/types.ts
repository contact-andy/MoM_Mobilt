/** Illustrative alert categories supported by the existing data models. */
export type AlertCategory =
  | 'Licence expiry'
  | 'Overdue reports'
  | 'Compliance issues'
  | 'Revenue/payment issues'
  | 'General system announcements';

export type AlertPriority = 'Critical' | 'High' | 'Medium' | 'Low';

export type AlertDateFilter = 'All' | 'Today' | 'Last 7 days' | 'Older';

export type RelatedEntityType = 'licence' | 'report' | 'revenue' | 'system';

export interface AlertRelatedEntity {
  readonly type: RelatedEntityType;
  readonly label: string;
  readonly reference?: string;
  /** Route to the supporting module or detail screen, when one exists. */
  readonly href?: string;
}

export interface AlertRecord {
  readonly id: string;
  readonly title: string;
  readonly shortDescription: string;
  readonly fullDescription: string;
  readonly category: AlertCategory;
  readonly priority: AlertPriority;
  /** ISO date-time in UTC. */
  readonly createdAt: string;
  readonly relatedEntity: AlertRelatedEntity;
  readonly isRead: boolean;
}

export interface AlertFilters {
  readonly search: string;
  readonly category: AlertCategory | 'All';
  readonly priority: AlertPriority | 'All';
  readonly readState: 'All' | 'Unread' | 'Read';
  readonly date: AlertDateFilter;
}
