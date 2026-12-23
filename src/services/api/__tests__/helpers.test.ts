import {
  API_CONTRACTS,
  API_CONTRACT_LIST,
  AVAILABLE_CONTRACT_COUNT,
  isContractAvailable,
} from '../contracts';
import { DEFAULT_PAGE_SIZE, normalizePagination, toPaginated } from '../pagination';
import { buildQueryString } from '../query';

describe('query encoding', () => {
  it('omits empty values and repeats array keys', () => {
    expect(
      buildQueryString({
        page: 2,
        search: '',
        status: undefined,
        region: null,
        active: false,
        types: ['a', 'b'],
      }),
    ).toBe('?page=2&active=false&types=a&types=b');
  });

  it('encodes keys and values and returns an empty string when nothing remains', () => {
    expect(buildQueryString({ q: 'a b&c' })).toBe('?q=a%20b%26c');
    expect(buildQueryString({})).toBe('');
    expect(buildQueryString()).toBe('');
  });
});

describe('pagination', () => {
  it('normalises invalid input', () => {
    expect(normalizePagination()).toEqual({ page: 1, pageSize: DEFAULT_PAGE_SIZE });
    expect(normalizePagination({ page: 0, pageSize: 0 })).toEqual({ page: 1, pageSize: 1 });
    expect(normalizePagination({ page: 2.9, pageSize: 500 })).toEqual({ page: 2, pageSize: 100 });
  });

  it('slices items and reports the envelope', () => {
    const items = Array.from({ length: 25 }, (_, index) => index);
    const first = toPaginated(items, { page: 1, pageSize: 10 });
    expect(first).toMatchObject({
      items: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      page: 1,
      pageSize: 10,
      total: 25,
      totalPages: 3,
      hasNextPage: true,
      hasPreviousPage: false,
    });
    const last = toPaginated(items, { page: 3, pageSize: 10 });
    expect(last.items).toHaveLength(5);
    expect(last.hasNextPage).toBe(false);
    expect(last.hasPreviousPage).toBe(true);
    expect(toPaginated([], { page: 1 })).toMatchObject({
      items: [],
      total: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
    });
  });
});

describe('api contracts', () => {
  it('records every required resource as awaiting a backend contract', () => {
    expect(API_CONTRACT_LIST.length).toBeGreaterThanOrEqual(9);
    expect(AVAILABLE_CONTRACT_COUNT).toBe(0);
    for (const contract of API_CONTRACT_LIST) {
      expect(contract.status).toBe('awaiting-backend-contract');
      expect(contract.path).toBeNull();
      expect(isContractAvailable(contract)).toBe(false);
      expect(contract.notes.length).toBeGreaterThan(0);
    }
    expect(API_CONTRACTS.analytics.id).toBe('analytics');
  });
});
