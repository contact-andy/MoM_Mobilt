import type { Tone } from '@/types/ui';

/** Current licence status (monitoring only — no workflow state). */
export type LicenceStatus = 'Active' | 'Expired' | 'Suspended';

/** Broad category of a mining licence. */
export type LicenceType = 'Mining Lease' | 'Exploration Licence' | 'Small-Scale Mining Licence';

/** Expiry bucket used by expiry monitoring. */
export type ExpiryBucket = 'expired' | 'within30' | 'within90' | 'later';

export interface LicenceTimelineEvent {
  readonly id: string;
  readonly date: string;
  readonly title: string;
  readonly description: string;
  readonly tone: Tone;
}

export interface LicenceCompliance {
  /** Periodic reports due in the current reporting cycle. */
  readonly reportsDue: number;
  /** Reports submitted and approved. */
  readonly reportsSubmitted: number;
  /** Reports overdue. */
  readonly reportsOverdue: number;
  /** Indicative compliance note. */
  readonly note: string;
}

export interface Licence {
  readonly id: string;
  readonly licenceNumber: string;
  readonly holder: string;
  readonly mineral: string;
  readonly minerals: readonly string[];
  readonly type: LicenceType;
  readonly region: string;
  readonly location: string;
  readonly status: LicenceStatus;
  readonly grantDate: string;
  readonly expiryDate: string;
  /** Duration in years, when available. */
  readonly durationYears?: number;
  readonly compliance: LicenceCompliance;
  readonly timeline: readonly LicenceTimelineEvent[];
}

export interface LicenceFilters {
  readonly search: string;
  readonly status: LicenceStatus | 'All';
  readonly type: LicenceType | 'All';
  readonly region: string | 'All';
  readonly expiry: ExpiryBucket | 'All';
}
