import { daysUntil, getExpiryBucket, getExpirySummary } from '../expiry';
import {
  DEFAULT_LICENCE_FILTERS,
  MOCK_LICENCES,
  MOCK_TODAY,
  filterLicences,
  getLicenceById,
} from '../mock';

const today = new Date(`${MOCK_TODAY}T00:00:00Z`);

describe('licence mock data', () => {
  it('uses unique ids and licence numbers', () => {
    expect(new Set(MOCK_LICENCES.map((l) => l.id)).size).toBe(MOCK_LICENCES.length);
    expect(new Set(MOCK_LICENCES.map((l) => l.licenceNumber)).size).toBe(MOCK_LICENCES.length);
  });

  it('has internally consistent holder, minerals and dates', () => {
    for (const licence of MOCK_LICENCES) {
      expect(licence.holder.length).toBeGreaterThan(0);
      expect(licence.minerals.length).toBeGreaterThan(0);
      expect(licence.minerals).toContain(licence.mineral);
      expect(licence.expiryDate >= licence.grantDate).toBe(true);
      expect(
        licence.compliance.reportsSubmitted + licence.compliance.reportsOverdue,
      ).toBeLessThanOrEqual(licence.compliance.reportsDue + 1);
      expect(licence.timeline.length).toBeGreaterThan(0);
      expect(licence.timeline[0]?.title).toBe('Licence granted');
    }
  });

  it('uses status consistent with expiry dates', () => {
    for (const licence of MOCK_LICENCES) {
      if (licence.status === 'Expired') {
        expect(getExpiryBucket(licence.expiryDate, today)).toBe('expired');
      } else {
        expect(getExpiryBucket(licence.expiryDate, today)).not.toBe('expired');
      }
    }
  });

  it('reconciles status counts with the fixture', () => {
    const counts = getExpirySummary(MOCK_LICENCES, today);
    const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
    expect(total).toBe(MOCK_LICENCES.length);
    expect(counts.expired).toBe(MOCK_LICENCES.filter((l) => l.status === 'Expired').length);
  });
});

describe('expiry calculations', () => {
  it('classifies expired, within 30, within 90 and later', () => {
    expect(daysUntil('2026-12-23', today)).toBe(0);
    expect(getExpiryBucket('2026-12-23', today)).toBe('expired');
    expect(getExpiryBucket('2026-12-24', today)).toBe('within30');
    expect(getExpiryBucket('2027-01-22', today)).toBe('within30');
    expect(getExpiryBucket('2027-01-23', today)).toBe('within90');
    expect(getExpiryBucket('2027-03-23', today)).toBe('within90');
    expect(getExpiryBucket('2027-03-24', today)).toBe('later');
  });
});

describe('licence filtering', () => {
  it('returns every licence with default filters', () => {
    expect(filterLicences(MOCK_LICENCES, DEFAULT_LICENCE_FILTERS, today)).toHaveLength(
      MOCK_LICENCES.length,
    );
  });

  it('searches across number, holder, mineral, type and region', () => {
    expect(
      filterLicences(MOCK_LICENCES, { ...DEFAULT_LICENCE_FILTERS, search: 'abyssinia' }, today),
    ).toHaveLength(1);
    expect(
      filterLicences(MOCK_LICENCES, { ...DEFAULT_LICENCE_FILTERS, search: 'potash' }, today),
    ).toHaveLength(1);
    expect(
      filterLicences(MOCK_LICENCES, { ...DEFAULT_LICENCE_FILTERS, search: 'oromia' }, today),
    ).toHaveLength(2);
  });

  it('combines status, type, region and expiry filters', () => {
    const results = filterLicences(
      MOCK_LICENCES,
      {
        search: '',
        status: 'Active',
        type: 'Mining Lease',
        region: 'Amhara',
        expiry: 'within90',
      },
      today,
    );
    expect(results.map((l) => l.id)).toEqual(['lic-004', 'lic-007']);
  });

  it('resolves a licence by id', () => {
    expect(getLicenceById('lic-001')?.licenceNumber).toBe('ML-ET-2021-0142');
    expect(getLicenceById('missing')).toBeUndefined();
  });
});
